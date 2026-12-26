/* Asks the built page the question set in a real browser, with the real model and the real
   web. Runs on any machine: without a GPU the page uses its CPU runtime, which is the same
   model with the same prompt.

     node tests/live/ask.mjs <built site> <label> [web on|off] [shard/of]                    */
import { chromium, webkit } from 'playwright'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
import { serve } from '../gpu/serve.mjs'; 
const SET = process.env.ASK_SET || '';
const { publicSet } = await import('./public.mjs');
const { QUESTIONS } = /^(?:nq|svamp)-/.test(SET) ? { QUESTIONS: await publicSet(SET) }
  : await import({ new: './questions-new.mjs', last: './questions-last.mjs', web: './questions-web.mjs', dev: './questions-dev.mjs', fresh: './questions-fresh.mjs' }[SET] || './questions.mjs');
const [, , site, label = 'page', web = 'on', shard = '0/1'] = process.argv;
const [k, of] = shard.split('/').map(Number);
const port = 8100 + k, server = await serve(port, path.resolve(site));
const T = process.env.GPU_BROWSER === 'webkit' ? webkit : chromium;
const ctx = await T.launchPersistentContext(fs.mkdtempSync(path.join(os.tmpdir(), 'ask-')), { headless: process.env.GPU_BROWSER !== 'webkit', viewport: { width: 390, height: 844 }, timezoneId: 'Australia/Brisbane', locale: 'en-AU' });
const page = ctx.pages()[0] || await ctx.newPage();
page.on('pageerror', (e) => console.log('ASK pageerror ' + e.message));
await page.goto('http://localhost:' + port + '/Archiver/');
await page.waitForFunction(() => window.Archiver && window.crossOriginIsolated, null, { timeout: 60000 });
await page.waitForTimeout(1500);
/* Every version is timed with the same number of threads. */
await page.evaluate((lab) => { try { Archiver.setQuietMode(false); } catch (_) {} window.ARKVEN_LAB = lab; }, JSON.parse(process.env.ASK_LAB || '{}'));
const t0 = Date.now();
await page.evaluate(() => { Archiver.load().catch(() => {}); });
await page.waitForFunction(() => Archiver.status().aiState === 'ready', null, { timeout: 400000, polling: 500 });
console.log('ASK ' + label + ' model ready in ' + Math.round((Date.now() - t0) / 1000) + ' s on ' + await page.evaluate(() => Archiver.status().backend + ' ' + Archiver.status().modelPretty));
const PUBLIC = /^(?:nq|svamp)-/.test(SET); let good = 0, checked = 0, held = 0, ms = 0, first = 0, prompt = 0; const rows = [];
const ask = (q, history, on) => page.evaluate(async ([q, history, on]) => {
  const t = performance.now(); let text;
  const timer = setTimeout(() => Archiver.cancelLoad && 0, 1);
  try { text = await Archiver.chat(q, history, { search: on, onDelta() {}, onReset() {} }); } catch (e) { text = 'ERROR ' + e.message; }
  clearTimeout(timer);
  const tr = Archiver.trace() || {};
  return { text, ms: Math.round(performance.now() - t), runtime: tr.runtime, first: tr.output && tr.output.firstMs, prompt: tr.budget && tr.budget.promptTokens, check: tr.check, steps: tr.steps, given: tr.given, sources: Archiver.sources().map((s) => s.title + ' (' + s.source + ')') };
}, [q, history, on]);
for (const [i, item] of QUESTIONS.entries()) {
  if (i % of !== k) continue;
  const history = [];
  for (const b of item.before || []) { const r = await ask(b, history, web === 'on'); history.push({ role: 'user', content: b }, { role: 'archiver', content: r.text }); }
  const r = await ask(item.q, history, web === 'on');
  const miss = (item.has || []).filter((x) => !x.test(r.text)).map(String).concat((item.not || []).filter((x) => x.test(r.text)).map((x) => 'not ' + x));
  /* A forecast or a price with no source behind it is made up, however plausible it reads. */
  if ((item.kind === 'live' || item.id === 'follow-weather') && item.has && !r.sources.length) miss.push('no source');
  if (PUBLIC && item.kind === 'nq' && item.has[0].test(String(r.given || ''))) held++;
  ms += r.ms; first += r.first || 0; prompt += r.prompt || 0;
  const counts = (item.has || item.not) && true; if (counts) { checked++; if (!miss.length) good++; }
  rows.push({ id: item.id, kind: item.kind, ok: counts ? !miss.length : null, q: item.q, ...r });
  console.log('ASK ' + label + ' | ' + item.id + ' | ' + (counts ? (miss.length ? 'MISS ' + miss.join(' ') : 'ok') : 'read') + ' | ' + r.runtime + ' | ' + r.ms + ' ms, first ' + r.first + ', prompt ' + r.prompt + ' | ' + JSON.stringify(r.text.slice(0, 700)) + ' | ' + r.sources.join('; ') + (r.check && (r.check.missing || r.check.extra) ? ' | CHECK ' + JSON.stringify(r.check) : '') + (r.steps || []).filter((s) => /written again|made up|not state|not in the notes|Tried |but |tool’s own/.test(s)).map((s) => ' | STEP ' + s.slice(0, 220)).join(''));
  if (miss.length) console.log('ASK ' + label + ' given | ' + item.id + ' | ' + JSON.stringify(String(r.given || '').slice(0, 2600)));
}
const n = Math.max(1, rows.length);
console.log('ASK ' + label + ' ' + (SET || 'old') + ' TOTAL ' + good + ' of ' + checked + ' checked answers right' + (PUBLIC && held ? ', answer in the notes ' + held : '') + ' | mean ' + Math.round(ms / n) + ' ms, first word ' + Math.round(first / n) + ' ms, prompt ' + Math.round(prompt / n) + ' tokens');
await ctx.close(); server.close(); process.exit();
