/* Which way of asking gets the best line of arithmetic out of the model? Runs the model
   alone on public story sums.   node tests/live/sums.mjs <built site> svamp-dev:100 0/5 */
import path from 'node:path'; import { chromium } from 'playwright'; import { serve } from '../gpu/serve.mjs'; import { publicSet } from './public.mjs';
const [, , site, set, shard = '0/1'] = process.argv, [k0, of] = shard.split('/').map(Number);
const server = await serve(8140, path.resolve(site)), b = await chromium.launch(), page = await b.newPage();
await page.goto('http://localhost:8140/Archiver/'); await page.waitForFunction(() => window.Archiver && window.crossOriginIsolated, null, { timeout: 60000 });
const qs = (await publicSet(set)).filter((_, i) => i % of === k0);
await page.evaluate(async () => { const mod = await import(new URL('static/vendor/wllama-3.6.1.js', document.baseURI).href); window.w = new mod.Wllama({ default: Archiver.RUNTIMES.wasmBinary }); await w.loadModelFromUrl(Archiver.WASM_SOURCES[0], { n_ctx: 2048, n_gpu_layers: 0, n_threads: 3 }); });
let right = 0, none = 0;
for (const item of qs) {
  const [got, said] = await page.evaluate(async (q) => { const T = ArkvenTools, x = String((await w.createChatCompletion({ messages: T.sumPrompt(q), temperature: 0, max_tokens: 40, stream: false })).choices[0].message.content); return [T.readSum(x, q), x]; }, item.q);
  const ok = got && Math.abs(got.value - Number(item.want[0])) < 0.01; if (ok) right++; if (!got) none++;
  console.log('SUM ' + (ok ? 'OK' : 'MISS') + ' | ' + item.q.slice(0, 300) + ' | want ' + item.eq + ' | ' + said.split('\n')[0] + ' | ' + (got ? got.expr : 'none'));
}
console.log('SUMS ' + qs.length + ' ' + right + ' right, no sum ' + none); await b.close(); server.close(); process.exit();
