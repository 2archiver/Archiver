/* How often is the answer among what the model is handed? No model runs here: the built
   page searches and picks in a real browser, and the notes are checked for the known
   answer. Fast enough to tune on hundreds of questions.
     node tests/live/retrieve.mjs <built site> nq-dev:200 0/8 [show]                      */
import path from 'node:path'; import { chromium } from 'playwright'; import { serve } from '../gpu/serve.mjs'; import { publicSet } from './public.mjs';
const [, , site, set = 'nq-dev:200', shard = '0/1', show] = process.argv, [k0, of] = shard.split('/').map(Number);
const server = await serve(8130, path.resolve(site)), b = await chromium.launch(), ctx = await b.newContext({ timezoneId: 'Australia/Brisbane', locale: 'en-AU' }), page = await ctx.newPage();
let limited = 0, asked = 0; const codes = {};
page.on('response', (r) => { if (/wikipedia\.org/.test(r.url())) { asked++; codes[r.status()] = (codes[r.status()] || 0) + 1; if (r.status() === 429) limited++; } });
await page.goto('http://localhost:8130/Archiver/'); await page.waitForFunction(() => window.Archiver && window.ArchiverBrowserSearch && window.crossOriginIsolated, null, { timeout: 60000 });
const qs = (await publicSet(set)).filter((_, i) => i % of === k0), sizes = [500, 900, 1400], got = sizes.map(() => 0);
let read = 0, top1 = 0, n = 0, chars = 0, ms = 0; const lines = [];
for (const item of qs) {
  const r = await page.evaluate(async ([q, sizes]) => {
    const t = performance.now(), T = ArkvenTools; let r; try { r = await ArchiverBrowserSearch.search(q, 3, new AbortController().signal); } catch (e) { r = { errors: [e.message] }; }
    const docs = r.docs || [], took = performance.now() - t;
    return { took, errors: r.errors || [], names: docs.map((d) => d.name), whole: docs.map((d) => d.name + ' ' + d.text + ' ' + (d.facts || []).join(' ')),
      notes: sizes.map((m) => T.best(q, docs, m).map((p) => p.page + ': ' + p.text).join('\n')),
      top: T.best(q, docs, 500).map((p) => '[' + p.score.toFixed(1) + (p.fact ? ' box' : p.lead ? ' lead' : '') + '] ' + p.text.slice(0, 170)),
      ranked: T.rank(q, docs).slice(0, 400).map((p) => [p.score.toFixed(1) + (p.fact ? ' box' : p.lead ? ' lead' : ''), p.page + ' > ' + p.section, T.clean(p.text).slice(0, 400)]) };
  }, [item.q, sizes]);
  const ok = (t) => item.has[0].test(t), hits = r.notes.map(ok), inAll = r.whole.some(ok);
  n++; ms += r.took; if (inAll) read++; if (r.whole[0] && ok(r.whole[0])) top1++; hits.forEach((h, i) => { if (h) got[i]++; }); chars += r.notes[1].length;
  if (!hits[1]) { const at = r.ranked.findIndex((p) => ok(p[2])); lines.push((inAll ? 'PICK ' : 'FIND ') + item.id + ' | ' + item.q + ' | ' + item.want.slice(0, 2).join(' / ') + ' | ' + r.names.join('; ') + (r.errors.length ? ' | ' + r.errors.join(',') : '')
    + (show && inAll ? '\n      ' + r.top.join('\n      ') + '\n      WANT ' + (at < 0 ? '(not in one piece)' : '#' + at + ' [' + r.ranked[at][0] + '] ' + r.ranked[at][1] + ': ' + r.ranked[at][2].slice(0, 230)) : '')); }
}
console.log(lines.sort().join('\n'));
console.log('RETRIEVE ' + set + ' of ' + n + ': in what was read ' + read + ', in the first page ' + top1 + ', in the notes at ' + sizes.map((m, i) => m + ' characters ' + got[i]).join(', ') + ', notes at 900 average ' + Math.round(chars / n) + ', told to slow down ' + limited + ' of ' + asked + ' ' + JSON.stringify(codes) + ', mean ' + Math.round(ms / n) + ' ms');
await b.close(); server.close(); process.exit();
