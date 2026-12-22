import { webkit, chromium } from 'playwright'; import os from 'node:os'; import path from 'node:path'; import fs from 'node:fs';
import { serve } from './serve.mjs';
const which = process.env.LAB_BROWSER || 'webkit';
const s = await serve(8091, { '/v89/': process.env.V89 || '/tmp/v89/package/lib/' });
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'lab-'));
const T = which === 'webkit' ? webkit : chromium;
let ctx;
const open = async () => { ctx = await T.launchPersistentContext(dir, { headless: false }); const p = ctx.pages()[0] || await ctx.newPage(); await p.goto('http://localhost:8091/lab/lab.html'); return p; };
const say = (k, v) => console.log('LAB ' + k + ' ' + JSON.stringify(v));
let p = await open();
say('version', [which, ctx.browser()?.version?.(), await p.evaluate(() => navigator.userAgent)]);
say('env', await p.evaluate(() => go('mode=env')));
say('pageAdapterBefore', await p.evaluate(() => pageAdapter()));
if (process.env.LAB_HEAVY !== '0') {
  for (const [n, it] of [[60, 20000], [400, 20000], [1500, 20000]]) {
    const r = await p.evaluate(q => go(q, 60000), `mode=heavy&n=${n}&iters=${it}`);
    say('heavy ' + n, r);
    if (/lost|timeout/.test(r.many?.r || r.error || '')) {
      say('  same page', await p.evaluate(() => pageAdapter()));
      say('  fresh worker', await p.evaluate(() => go('mode=state', 15000)));
      await p.reload(); say('  after reload, page', await p.evaluate(() => pageAdapter()));
      say('  after reload, worker', await p.evaluate(() => go('mode=state', 15000)));
      break;
    }
  }
}
await ctx.close(); 
const f16 = process.env.LAB_F16 !== '0';
const model = 'Qwen2.5-0.5B-Instruct-q4' + (f16 ? 'f16' : 'f32') + '_1-MLC';
for (const [name, lib, pace, rep] of [['80 paced', '/static/vendor/web-llm-0.2.80.js', 1, 400], ['89 paced', '/v89/index.js', 1, 400], ['80 stock', '/static/vendor/web-llm-0.2.80.js', 0, 400], ['89 stock', '/v89/index.js', 0, 400], ['89 paced short', '/v89/index.js', 1, 3], ['80 paced short', '/static/vendor/web-llm-0.2.80.js', 1, 3]]) {
  p = await open();
  say(name, await p.evaluate(q => go(q, 240000), new URLSearchParams({ mode: 'llm', lib, pace, rep, model }).toString()));
  await ctx.close();
}
s.close(); process.exit(0);
