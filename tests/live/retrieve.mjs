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
/* RERANK=<gguf url>;<name> scores the 32 likeliest pieces again with a small reranking or
   embedding model, on the CPU runtime the page already ships. */
const models = (process.env.RERANK || '').split(' ').filter(Boolean);
for (const m of models) console.log('MODEL ' + m + ' ' + await page.evaluate(async (url) => {
  try {
    const mod = await import(new URL('static/vendor/wllama-3.6.1.js', document.baseURI).href), w = new mod.Wllama({ default: Archiver.RUNTIMES.wasmBinary }), rank = /rerank/i.test(url), t = performance.now();
    const list = await (await fetch('https://huggingface.co/api/models/' + url.split('/').slice(3, 5).join('/') + '/tree/main')).json().catch(() => []);
    await w.loadModelFromUrl(url, { n_ctx: 512, n_batch: 512, n_ubatch: 512, n_gpu_layers: 0, n_threads: 3, embeddings: true, ...(rank ? { pooling_type: 'rank' } : {}) });
    (window.__rr = window.__rr || []).push({ w, rank, url }); return Math.round(performance.now() - t) + ' ms; ' + list.map((f) => f.path + ' ' + Math.round((f.size || 0) / 1e6) + 'MB').join(', ');
  } catch (e) { return 'failed ' + e.message; }
}, m));
const again = models.map(() => ({})), rrMs = models.map(() => 0);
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
    const second = [];
    for (const m of window.__rr || []) {
      const top = T.rank(q, docs).slice(0, 32), t0 = performance.now(); let sc = [];
      const say = (p) => (p.page + (p.section ? ', ' + p.section : '') + ': ' + T.clean(p.text)).slice(0, 700);
      try {
        if (m.rank) { const r = await m.w.createRerank({ query: q, documents: top.map(say) }); r.results.forEach((x) => { sc[x.index] = x.relevance_score != null ? x.relevance_score : x.score; }); }
        else {
          const emb = async (x) => { const r = await m.w.createEmbedding({ input: x }); let v = r.data[0].embedding; if (Array.isArray(v[0])) v = v[0]; const n = Math.sqrt(v.reduce((a, b) => a + b * b, 0)); return v.map((y) => y / n); };
          const e = await emb(/bge|arctic/i.test(m.url) ? 'Represent this sentence for searching relevant passages: ' + q : q);
          for (let i = 0; i < top.length; i++) { const v = await emb(say(top[i])); sc[i] = v.reduce((a, b, k) => a + b * e[k], 0); }
        }
      } catch (err) { second.push({ err: err.message }); continue; }
      const took = performance.now() - t0, norm = (a) => { const mn = a.reduce((x, y) => x + y, 0) / a.length, sd = Math.sqrt(a.reduce((x, y) => x + (y - mn) ** 2, 0) / a.length) || 1; return a.map((x) => (x - mn) / sd); };
      const A = norm(sc), B = norm(top.map((p) => p.score)), out = {};
      for (const w of [0.3, 0.5, 0.7, 0.85, 1]) { const order = top.map((p, i) => ({ p, s: w * A[i] + (1 - w) * B[i] })).sort((x, y) => y.s - x.s);
        for (const z of [500, 900, 1400]) { let size = 0; const pick = []; for (const o of order) { const x = T.clean(o.p.text); if (size + x.length > z && size) continue; pick.push(o.p.page + ': ' + x); size += x.length; } out[w + '@' + z] = pick.join('\n'); } }
      second.push({ took, out });
    }
    return { second, tried, took, errors: r.errors || [], names: docs.map((d) => d.name), whole: docs.map((d) => d.name + ' ' + d.text + ' ' + (d.facts || []).join(' ')),
      notes: sizes.map((m) => T.best(q, docs, m).map((p) => p.page + ': ' + p.text).join('\n')),
      top: T.best(q, docs, 500).map((p) => '[' + p.score.toFixed(1) + (p.fact ? ' box' : p.lead ? ' lead' : '') + '] ' + p.text.slice(0, 170)),
      ranked: T.rank(q, docs).slice(0, 400).map((p) => [p.score.toFixed(1) + (p.fact ? ' box' : p.lead ? ' lead' : ''), p.page + ' > ' + p.section, T.clean(p.text).slice(0, 400)]) };
  }, [item.q, sizes, mixes]);
  const ok = (t) => item.has[0].test(t), hits = r.notes.map(ok), inAll = r.whole.some(ok);
  r.tried.forEach((t, i) => t.forEach((x, j) => { if (ok(x)) tally[i][j]++; }));
  r.second.forEach((x, i) => { if (x.err) { again[i].err = x.err; return; } rrMs[i] += x.took; for (const [k, v] of Object.entries(x.out)) if (ok(v)) again[i][k] = (again[i][k] || 0) + 1; });
  n++; ms += r.took; if (inAll) read++; if (r.whole[0] && ok(r.whole[0])) top1++; hits.forEach((h, i) => { if (h) got[i]++; }); chars += r.notes[1].length;
  if (!hits[1]) { const at = r.ranked.findIndex((p) => ok(p[2])); lines.push((inAll ? 'PICK ' : 'FIND ') + item.id + ' | ' + item.q + ' | ' + item.want.slice(0, 2).join(' / ') + ' | ' + r.names.join('; ') + (r.errors.length ? ' | ' + r.errors.join(',') : '')
    + (show && inAll ? '\n      ' + r.top.join('\n      ') + '\n      WANT ' + (at < 0 ? '(not in one piece)' : '#' + at + ' [' + r.ranked[at][0] + '] ' + r.ranked[at][1] + ': ' + r.ranked[at][2].slice(0, 230)) : '')); }
}
console.log(lines.sort().join('\n'));
console.log('RETRIEVE ' + set + ' of ' + n + ': in what was read ' + read + ', in the first page ' + top1 + ', in the notes at ' + sizes.map((m, i) => m + ' characters ' + got[i]).join(', ') + ', notes at 900 average ' + Math.round(chars / n) + ', told to slow down ' + limited + ' of ' + asked + ' ' + JSON.stringify(codes) + ', mean ' + Math.round(ms / n) + ' ms');
models.forEach((m, i) => console.log('AGAIN ' + m.split('/').pop() + ' ' + JSON.stringify(again[i]) + ' ' + Math.round(rrMs[i] / n) + ' ms'));
if (mixes.length > 1) mixes.forEach((m, i) => console.log('MIX ' + tally[i].join(' ') + ' ' + JSON.stringify(m)));
await b.close(); server.close(); process.exit();
