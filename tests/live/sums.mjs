/* Which way of asking gets the best line of arithmetic out of the model? Runs the model
   alone on public story sums.   node tests/live/sums.mjs <built site> svamp-dev:100 0/5 */
import path from 'node:path'; import { chromium } from 'playwright'; import { serve } from '../gpu/serve.mjs'; import { publicSet } from './public.mjs';
const [, , site, set, shard = '0/1'] = process.argv, [k0, of] = shard.split('/').map(Number);
const server = await serve(8140, path.resolve(site)), b = await chromium.launch(), page = await b.newPage();
await page.goto('http://localhost:8140/Archiver/'); await page.waitForFunction(() => window.Archiver && window.crossOriginIsolated, null, { timeout: 60000 });
const qs = (await publicSet(set)).filter((_, i) => i % of === k0);
await page.evaluate(async () => { const mod = await import(new URL('static/vendor/wllama-3.6.1.js', document.baseURI).href); window.w = new mod.Wllama({ default: Archiver.RUNTIMES.wasmBinary }); await w.loadModelFromUrl(Archiver.WASM_SOURCES[0], { n_ctx: 2048, n_gpu_layers: 0, n_threads: 3 }); });
const more = [['There are 14 boys and 9 girls in a class with 30 chairs. How many more boys than girls are there?', '14 - 9'], ['Ann had some money. She was given $6 and now has $21. How much did she have at first?', '21 - 6'], ['A farm has 8 rows of 12 trees and 5 cows. How many trees are on the farm?', '8 * 12'], ['Ben ate 3 apples and 7 grapes in the morning and 4 apples at night. How many apples did he eat?', '3 + 4'], ['72 eggs are packed into boxes. Each box holds 6 eggs. How many boxes are needed?', '72 / 6']];
const tally = {}; const add = (k, v) => { tally[k] = (tally[k] || 0) + (v ? 1 : 0); };
for (const item of qs) {
  const r = await page.evaluate(async ([q, more]) => {
    const T = ArkvenTools, base = T.sumPrompt(q), last = base.pop(), shots = more.flatMap(([a, b]) => [{ role: 'user', content: a }, { role: 'assistant', content: b }]);
    const ways = { seven: [...base, last], twelve: [...base, ...shots, last],
      words: [{ role: 'system', content: 'Turn the problem into one line of arithmetic. First say in a few words what is asked, then write the arithmetic after an equals sign. Ignore numbers that are not needed.' },
        ...[...base.slice(1), ...shots].map((m, i, all) => (m.role === 'assistant' ? { role: 'assistant', content: 'Asked: ' + all[i - 1].content.split(/(?<=[.!])\s+/).pop().replace(/^How (?:many|much) /i, '').replace(/\?$/, '') + ' = ' + m.content } : m)), last] };
    const ask = async (messages, temperature) => String((await w.createChatCompletion({ messages, temperature, top_p: 0.9, max_tokens: 40, stream: false })).choices[0].message.content);
    const out = {};
    for (const [k, m] of Object.entries(ways)) {
      const read = (x) => T.readSum(k === 'words' ? x.replace(/^[^=]*=/, '') : x, q), said = await ask(m, 0), g = read(said); out[k] = [g && g.value, said];
      const votes = [g]; for (let i = 0; i < 4; i++) votes.push(read(await ask(m, 0.6)));
      const win = (n) => { const c = new Map(); votes.slice(0, n).forEach((v) => { if (v) c.set(v.value, (c.get(v.value) || 0) + 1); }); return [...c].sort((a, b) => b[1] - a[1]).map((x) => x[0])[0]; };
      out[k + ' vote3'] = [win(3)]; out[k + ' vote5'] = [win(5)];
    }
    return out;
  }, [item.q, more]);
  for (const [k, v] of Object.entries(r)) add(k, v[0] != null && Math.abs(v[0] - Number(item.want[0])) < 0.01);
  if (Math.abs((r.twelve[0] ?? 1e9) - Number(item.want[0])) > 0.01) console.log('SUM ' + item.q.slice(0, 260) + ' | want ' + item.eq + ' | ' + r.seven[1] + ' | ' + r.twelve[1] + ' | ' + r.words[1]);
}
console.log('SUMS ' + qs.length + ' ' + JSON.stringify(tally)); await b.close(); server.close(); process.exit();
