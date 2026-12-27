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
/* SWEEP=60 tries that many random mixes of the weights on the same pages. */
let seed = 5; const rnd = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff;
const RANGE = { piece: [160, 380], bm: [0.6, 3], cover: [1.5, 5], pair: [0, 1.5], section: [0.3, 1], title: [0.2, 1], also: [0, 0.8], type: [0.4, 2], open: [0, 1.6], lead: [0, 1.2], fact: [0, 1.6], prior: [0, 2], web: [0, 3], floor: [1.2, 4] };
const mixes = [{}].concat(Array.from({ length: Number(process.env.SWEEP) || 0 }, () => Object.fromEntries(Object.entries(RANGE).map(([k, [a, b]]) => [k, +(a + (b - a) * rnd()).toFixed(2)])))), tally = mixes.map(() => [0, 0]);
let read = 0, top1 = 0, n = 0, chars = 0, ms = 0; const lines = [];
for (const item of qs) {
  const r = await page.evaluate(async ([q, sizes, mixes]) => {
    const t = performance.now(), T = ArkvenTools; let r; try { r = await ArchiverBrowserSearch.search(q, 3, new AbortController().signal); } catch (e) { r = { errors: [e.message] }; }
    const docs = r.docs || [], took = performance.now() - t;
    const base = Object.assign({}, T.weights), tried = mixes.length < 2 ? [] : mixes.map((m) => { Object.assign(T.weights, base, m); return [700, 1100].map((z) => T.best(q, docs, z).map((p) => p.page + ': ' + p.text).join('\n')); }); Object.assign(T.weights, base);
    return { tried, took, errors: r.errors || [], names: docs.map((d) => d.name), whole: docs.map((d) => d.name + ' ' + d.text + ' ' + (d.facts || []).join(' ')),
      notes: sizes.map((m) => T.best(q, docs, m).map((p) => p.page + ': ' + p.text).join('\n')),
      top: T.best(q, docs, 500).map((p) => '[' + p.score.toFixed(1) + (p.fact ? ' box' : p.lead ? ' lead' : '') + '] ' + p.text.slice(0, 170)),
      ranked: T.rank(q, docs).slice(0, 400).map((p) => [p.score.toFixed(1) + (p.fact ? ' box' : p.lead ? ' lead' : ''), p.page + ' > ' + p.section, T.clean(p.text).slice(0, 400)]) };
  }, [item.q, sizes, mixes]);
  const ok = (t) => item.has[0].test(t), hits = r.notes.map(ok), inAll = r.whole.some(ok);
  r.tried.forEach((t, i) => t.forEach((x, j) => { if (ok(x)) tally[i][j]++; }));
  n++; ms += r.took; if (inAll) read++; if (r.whole[0] && ok(r.whole[0])) top1++; hits.forEach((h, i) => { if (h) got[i]++; }); chars += r.notes[1].length;
  if (!hits[1]) { const at = r.ranked.findIndex((p) => ok(p[2])); lines.push((inAll ? 'PICK ' : 'FIND ') + item.id + ' | ' + item.q + ' | ' + item.want.slice(0, 2).join(' / ') + ' | ' + r.names.join('; ') + (r.errors.length ? ' | ' + r.errors.join(',') : '')
    + (show && inAll ? '\n      ' + r.top.join('\n      ') + '\n      WANT ' + (at < 0 ? '(not in one piece)' : '#' + at + ' [' + r.ranked[at][0] + '] ' + r.ranked[at][1] + ': ' + r.ranked[at][2].slice(0, 230)) : '')); }
}
console.log(lines.sort().join('\n'));
console.log('RETRIEVE ' + set + ' of ' + n + ': in what was read ' + read + ', in the first page ' + top1 + ', in the notes at ' + sizes.map((m, i) => m + ' characters ' + got[i]).join(', ') + ', notes at 900 average ' + Math.round(chars / n) + ', told to slow down ' + limited + ' of ' + asked + ' ' + JSON.stringify(codes) + ', mean ' + Math.round(ms / n) + ' ms');
if (mixes.length > 1) mixes.forEach((m, i) => console.log('MIX ' + tally[i].join(' ') + ' ' + JSON.stringify(m)));
await b.close(); server.close(); process.exit();
