/* How often is the answer among what the model is handed? No model runs here: the page's
   own search and picking code is given public questions, and the notes are checked for the
   known answer. Fast enough to tune on hundreds of questions.
     node tests/live/retrieve.mjs nq-dev:200 [show]                                        */
import fs from 'node:fs'; import vm from 'node:vm'; import { publicSet, flat } from './public.mjs';
const [, , set = 'nq-dev:200', shard = '0/1', show] = process.argv, [k0, of] = shard.split('/').map(Number); let limited = 0;
const ctx = { console, setTimeout, clearTimeout, setInterval: () => 0, clearInterval() {}, URL, AbortController, DOMException, Intl, Date, navigator: { onLine: true }, crypto: globalThis.crypto,
  fetch: async (u, o) => { for (let k = 0; ; k++) { const r = await fetch(u, { ...o, headers: { 'user-agent': 'ArkvenTests/1.0 (browser app test run)' } }); if (r.status !== 429 || k > 2) return r; limited++; await new Promise((ok) => setTimeout(ok, 1500)); } } };
ctx.self = ctx; ctx.window = ctx; vm.createContext(ctx);
for (const f of ['archiver-tools.js', 'archiver-browser-search.js']) vm.runInContext(fs.readFileSync(new URL('../../web/' + f, import.meta.url), 'utf8'), ctx);
const T = ctx.ArkvenTools, S = ctx.ArchiverBrowserSearch, qs = (await publicSet(set)).filter((_, i) => i % of === k0);
const sizes = [500, 900, 1400], got = sizes.map(() => 0); let read = 0, top1 = 0, n = 0, chars = 0; const lines = [];
async function one(item) {
  let r; try { r = await S.search(item.q, 3, new AbortController().signal); } catch (e) { r = { docs: [], errors: [e.message] }; }
  const docs = r.docs || [], ok = (t) => item.has[0].test(t), all = docs.map((d) => d.name + ' ' + d.text + ' ' + (d.facts || []).join(' ')).join(' ');
  const inAll = ok(all), notes = sizes.map((m) => T.best(item.q, docs, m).map((p) => p.page + ': ' + p.text).join('\n')), hits = notes.map(ok);
  n++; if (inAll) read++; hits.forEach((h, i) => { if (h) got[i]++; }); chars += notes[1].length; if (docs[0] && ok(docs[0].text + ' ' + docs[0].facts.join(' '))) top1++;
  if (!hits[1]) lines.push((inAll ? 'PICK ' : 'FIND ') + item.id + ' | ' + item.q + ' | ' + item.want.slice(0, 2).join(' / ') + ' | ' + docs.map((d) => d.name).join('; ') + (r.errors && r.errors.length ? ' | ' + r.errors.join(',') : '') + (show && inAll ? '\n      ' + T.best(item.q, docs, 500).map((p) => '[' + p.score.toFixed(1) + (p.fact ? ' box' : p.lead ? ' lead' : '') + '] ' + p.text.slice(0, 170)).join('\n      ')
    + '\n      WANT ' + (T.rank(item.q, docs).map((p, i) => ({ i, p })).filter((x) => ok(x.p.text)).slice(0, 1).map((x) => '#' + x.i + ' [' + x.p.score.toFixed(1) + (x.p.fact ? ' box' : x.p.lead ? ' lead' : '') + '] ' + x.p.page + ' > ' + x.p.section + ': ' + T.clean(x.p.text).slice(0, 220))[0] || '(split)') : ''));
}
for (const x of qs) { await one(x); await new Promise((ok) => setTimeout(ok, 400)); }
console.log(lines.sort().join('\n'));
console.log('RETRIEVE ' + set + ' of ' + n + ': in what was read ' + read + ', in the first page ' + top1 + ', in the notes at ' + sizes.map((m, i) => m + ' characters ' + got[i]).join(', ') + ', notes at 900 average ' + Math.round(chars / n) + ', told to slow down ' + limited);
