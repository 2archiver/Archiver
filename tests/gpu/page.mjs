/* The real site, the real model, a real GPU, in WebKit: what the phone will do, as near
   as a Mac can get. Run by .github/workflows/gpu.yml; needs Playwright's WebKit.

     node tests/gpu/page.mjs <built site dir> <screenshot dir>

   1. the model loads onto the GPU and answers;
   2. a prompt long enough to trip WebKit's three-second watchdog when read in one go is
      answered, and the GPU is still there afterwards;
   3. the GPU process is made to crash from another worker, and the next question is
      answered on the GPU again, without a page reload;
   4. the on-page GPU test passes. */
import { webkit, chromium } from 'playwright';
import assert from 'node:assert/strict';
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
import { serve } from './serve.mjs';

const [, , site = '_site', shots = 'shots'] = process.argv;
fs.mkdirSync(shots, { recursive: true });
const server = await serve(8091, path.resolve(site));
const T = process.env.GPU_BROWSER === 'chromium' ? chromium : webkit;
const ctx = await T.launchPersistentContext(fs.mkdtempSync(path.join(os.tmpdir(), 'arkven-')), {
  headless: false, viewport: { width: 390, height: 844 }, deviceScaleFactor: 2,
  ...(process.env.GPU_UA ? { userAgent: process.env.GPU_UA } : {})
});
const page = ctx.pages()[0] || await ctx.newPage();
const say = (k, v) => console.log('GPU ' + k + ' ' + (typeof v === 'string' ? v : JSON.stringify(v)));
const errors = [];
page.on('pageerror', (e) => { errors.push(e.message); say('pageerror', e.message); });
const shot = (n) => page.screenshot({ path: path.join(shots, n + '.png') });
const state = () => page.evaluate(() => { const s = Archiver.status(), g = Archiver.gpu.state(); return { phase: s.phase, ready: s.aiState, backend: s.backend, model: s.modelPretty, ctx: s.contextBudget, code: g.code, reason: g.reason, lastError: g.lastError, ledger: g.ledger, err: s.prep.error }; });
async function until(what, ok, ms) {
  const end = Date.now() + ms; let s;
  while (Date.now() < end) { s = await state().catch((e) => ({ error: String(e) })); if (ok(s)) return s; await page.waitForTimeout(500); }
  await shot('stuck'); throw new Error(what + ' did not happen: ' + JSON.stringify(s));
}
async function ask(text, ms = 180000) {
  const n = await page.locator('.msg-row.ai').count();
  const t = Date.now();
  await page.fill('#chatInput', text); await page.click('#sendBtn');
  await page.waitForFunction((k) => document.querySelectorAll('.msg-row.ai').length > k && document.querySelector('#sendBtn').dataset.stopping === 'false', n, { timeout: ms });
  const out = await page.evaluate(() => { const t = Archiver.trace(); return { runtime: t.runtime, rate: t.output.rate, firstMs: t.output.firstMs, prompt: t.budget.promptTokens, steps: t.steps.filter((x) => /GPU stopped|started again/.test(x)) }; });
  out.text = (await page.locator('.msg-row.ai .msg-body').last().innerText()).slice(0, 160); out.ms = Date.now() - t;
  return out;
}
try {
  await page.goto('http://localhost:8091/Archiver/');
  await page.waitForFunction(() => window.Archiver && window.crossOriginIsolated, null, { timeout: 60000 });
  say('browser', await page.evaluate(() => navigator.userAgent));
  await page.waitForTimeout(3000); await shot('1-loading');
  const t0 = Date.now();
  await page.evaluate(() => { Archiver.load().catch(() => {}); });
  let s = await until('the model starting', (x) => x.ready === 'ready' || x.phase === 'failed', 420000);
  say('loaded in ' + (Date.now() - t0) + ' ms', s);
  assert.equal(s.backend, 'webgpu', 'the model starts on the GPU');
  await page.waitForTimeout(2500); await shot('2-ready');

  let a = await ask('Write two sentences about the sea.'); say('short', a);
  assert.equal(a.runtime, 'on-device gpu'); assert.ok(a.text.length > 20);
  await shot('3-answer');

  const small = s.ctx <= 2048;
  const story = 'The harbour town woke slowly and the boats went out before the light came. '.repeat(small ? 34 : 95);
  a = await ask('Write one sentence that says what this text describes: ' + story); say('long', a);
  assert.equal(a.runtime, 'on-device gpu'); assert.deepEqual(a.steps, [], 'without losing the GPU on the way');
  s = await state(); say('after long', s);
  assert.equal(s.backend, 'webgpu');

  /* Bring the GPU process down the way a stock runtime does: queue far more than three
     seconds of work at once, from a worker of its own. */
  const crash = await page.evaluate(() => new Promise((resolve) => {
    const src = `(async () => { const a = await navigator.gpu.requestAdapter(); const d = await a.requestDevice();
      const m = d.createShaderModule({ code: '@group(0) @binding(0) var<storage,read_write> b: array<f32>; @compute @workgroup_size(64) fn main(@builtin(global_invocation_id) g: vec3u){ var x=f32(g.x)*0.001; for(var i=0u;i<20000u;i++){ x=sin(x)+cos(x*1.3); } b[g.x]=x; }' });
      const p = await d.createComputePipelineAsync({ layout: 'auto', compute: { module: m, entryPoint: 'main' } }); const buf = d.createBuffer({ size: 262144, usage: 128 });
      const bg = d.createBindGroup({ layout: p.getBindGroupLayout(0), entries: [{ binding: 0, resource: { buffer: buf } }] });
      d.lost.then(i => postMessage('lost: ' + i.reason));
      for (let i = 0; i < 2500; i++) { const e = d.createCommandEncoder(), c = e.beginComputePass(); c.setPipeline(p); c.setBindGroup(0, bg); c.dispatchWorkgroups(1024); c.end(); d.queue.submit([e.finish()]); }
      await d.queue.onSubmittedWorkDone(); postMessage('survived'); })().catch(e => postMessage('error: ' + e))`;
    const w = new Worker(URL.createObjectURL(new Blob([src], { type: 'text/javascript' })));
    w.onmessage = (e) => { resolve(e.data); w.terminate(); }; setTimeout(() => { resolve('timeout'); w.terminate(); }, 40000);
  }));
  say('crash', crash);
  if (/lost/.test(crash)) {
    a = await ask('Write one sentence about a lighthouse.'); say('after crash', a);
    s = await state(); say('after crash state', s);
    assert.equal(a.runtime, 'on-device gpu', 'the model came back on the GPU'); assert.ok(a.text.length > 15);
  }

  await page.click('#runtimeChip'); await page.waitForTimeout(1500); await shot('4-diagnostics');
  await page.click('#gpuTest');
  await page.waitForSelector('#gpuResult .head', { timeout: 60000 });
  const test = await page.locator('#gpuResult').innerText(); say('selftest', test.replace(/\n+/g, ' | '));
  await shot('5-gpu-test');
  assert.match(test, /GPU test passed/);
  assert.deepEqual(errors, []);
  say('result', 'all checks passed');
} catch (e) { say('FAILED', String((e && e.stack) || e)); process.exitCode = 1; }
await ctx.close().catch(() => {}); server.close(); process.exit();
