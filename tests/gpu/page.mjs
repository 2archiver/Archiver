/* The real site, the real model, a real GPU, in WebKit: what the phone will do, as near
   as a Mac can get. Run by .github/workflows/gpu.yml; needs Playwright's WebKit.

     node tests/gpu/page.mjs <built site dir> <screenshot dir>

   1. the model loads onto the GPU and answers;
   2. a prompt long enough to trip WebKit's three-second watchdog when read in one go is
      answered, and the GPU is still there afterwards;
   3. the stock runtime crashes the GPU process with a long prompt, and the next question
      is answered on the GPU again, without a page reload;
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
  const layout = await page.evaluate(() => { const r = (q) => document.querySelector(q).getBoundingClientRect(); return {
    overflow: document.documentElement.scrollWidth - innerWidth, send: innerHeight - r('#sendBtn').bottom, lastAsk: r('.input-dock').top - r('#chips button:last-child').bottom,
    font: document.fonts.check('16px Archivo'), title: Math.round(r('h1').height), plumage: document.querySelector('#plumage').width }; });
  say('layout', layout);
  assert.ok(layout.overflow <= 0 && layout.send >= 0 && layout.lastAsk >= 0 && layout.font && layout.plumage > 300, 'the start page fits an iPhone 14 screen');
  say('selftest before the model', await page.evaluate(() => Archiver.gpu.selftest()));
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
  const story = 'The harbour town woke slowly and the boats went out before the light came. '.repeat(small ? 24 : 56);
  a = await ask('Write one sentence that says what this text describes: ' + story); say('long', a);
  assert.equal(a.runtime, 'on-device gpu'); assert.deepEqual(a.steps, [], 'without losing the GPU on the way');
  s = await state(); say('after long', s);
  say('selftest beside the model', await page.evaluate(() => Archiver.gpu.selftest())); say('state after it', await state());
  assert.equal(s.backend, 'webgpu');

  /* The real fault: the stock runtime reads a long prompt in one go in a worker of its own.
     WebKit ends its GPU process for it, which takes the page's model down as well. If this
     machine is fast enough to survive one read, a longer one follows. */
  const id = await page.evaluate(() => Archiver.status().identity.activeModelId);
  const crash = await page.evaluate(async ({ id, line }) => {
    const seen = [];
    for (const times of [170, 230]) {
      const said = await new Promise((resolve) => {
        const w = new Worker('__unpaced.js', { type: 'module' });
        const end = (m) => { clearTimeout(timer); w.terminate(); resolve(m); };
        const timer = setTimeout(() => end('timeout'), 120000);
        w.onerror = (e) => end('worker error: ' + e.message); w.onmessage = (e) => end(e.data);
        w.postMessage({ id, prompt: line.repeat(times) });
      });
      seen.push(said); if (/^lost/.test(said)) break;
    }
    return seen;
  }, { id, line: 'The harbour town woke slowly and the boats went out before the light came. ' });
  say('crash', crash); await page.waitForTimeout(2500);
  const after = await state(); say('state after crash', after);
  const brought = /^lost/.test(crash[crash.length - 1]);
  if (!brought) say('note', 'this machine read the whole prompt inside the limit, so there was no crash to recover from');
  {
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
  say('result', brought ? 'all checks passed, with the GPU process lost and recovered' : 'all checks passed, without a crash to recover from');
} catch (e) { say('FAILED', String((e && e.stack) || e)); process.exitCode = 1; }
await ctx.close().catch(() => {}); server.close(); process.exit();
