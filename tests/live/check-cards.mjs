/* Checks drafted cards against their Wikipedia article: every number, date and name in a
   card has to appear in the article it cites. Prints what does not, for a person to look at.
   node tests/live/check-cards.mjs <built site> <cards.json> 0/6 */
import fs from 'node:fs'; import path from 'node:path'; import { chromium } from 'playwright'; import { serve } from '../gpu/serve.mjs';
const [, , site, file, shard = '0/1'] = process.argv, [k0, of] = shard.split('/').map(Number);
const server = await serve(8140, path.resolve(site)), b = await chromium.launch(), page = await b.newPage();
await page.goto('http://localhost:8140/Archiver/'); await page.waitForFunction(() => window.ArkvenTools && window.crossOriginIsolated, null, { timeout: 60000 }); await page.waitForTimeout(1500);
const cards = JSON.parse(fs.readFileSync(file, 'utf8')).filter((_, i) => i % of === k0);
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const WORDS = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty'.split(' ');
const plain = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’‘ʻ`]/g, "'").replace(/&nbsp;|\u00a0|&thinsp;/g, ' ').replace(/[–−—]/g, '-').replace(/(\d),(?=\d{3})/g, '$1').toLowerCase().replace(/\s+/g, ' ');
function claims(text) {
  const out = []; let t = text;
  t = t.replace(new RegExp('(\\d{1,2}) (' + MONTHS.join('|') + ')( \\d{4})?', 'g'), (m, d, mo, y) => { out.push({ date: [d, mo, y ? y.trim() : ''], show: m }); return ' . '; });
  for (const m of t.matchAll(/\d[\d,]*(?:\.\d+)?/g)) out.push({ num: m[0].replace(/,/g, '').replace(/\.$/, ''), show: m[0] });
  for (const m of t.matchAll(/\b(three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty)\b/gi)) out.push({ word: m[0].toLowerCase(), show: m[0] });
  for (const s of t.split(/(?<=[.!?;:])\s+/)) { const body = s.replace(/^\W*\w+/, (w) => (/^\W*(?:The|It|Its|In|A|An|He|She|They|His|Her|Their|There|This|On|At|After|When|Most|Some|Only|One|Both|About|Early|Many)$/.test(w) ? ' ' : w));
    for (const m of body.matchAll(/\b[A-ZÀ-Þ][\wÀ-ÿ'’.-]*(?:\s+(?:of|the|de|da|von|van|al|and the)?\s*[A-ZÀ-Þ][\wÀ-ÿ'’-]*)*/g)) out.push({ name: m[0].replace(/['’]s$|[.,]$/, ''), show: m[0] }); }
  return out;
}
function holds(c, art) {
  if (c.num) return new RegExp('(?<![\\d.])' + c.num.replace('.', '\\.') + '(?![\\d]|\\.\\d)').test(art) || (WORDS[+c.num] && art.includes(WORDS[+c.num]));
  if (c.word) return art.includes(c.word) || new RegExp('(?<!\\d)' + WORDS.indexOf(c.word) + '(?!\\d)').test(art);
  if (c.date) { const [d, mo, y] = c.date, m = mo.toLowerCase(), n = MONTHS.indexOf(mo) + 1;
    return [d + ' ' + m + (y ? ' ' + y : ''), m + ' ' + d + (y ? ', ' + y : ''), m + ' ' + d + (y ? ' ' + y : '')].some((x) => art.includes(x)) || (y && new RegExp(y + '\\|0?' + n + '\\|0?' + d + '\\b').test(art)) || (y && art.includes(y) && (art.includes(d + ' ' + m) || art.includes(m + ' ' + d))); }
  const n = plain(c.name); if (art.includes(n)) return true;
  return n.split(/\s+/).filter((w) => !/^(?:of|the|de|and)$/.test(w)).every((w) => art.includes(w));
}
let i = 0, bad = 0;
async function one(card) {
  const r = await page.evaluate(async (title) => {
    const get = async (q) => { for (let k = 0; k < 4; k++) { try { const x = await fetch('https://en.wikipedia.org/w/api.php?format=json&origin=*&redirects=1&' + q); if (x.ok) return x.json(); } catch (_) {} await new Promise((r) => setTimeout(r, 1500 * (k + 1))); } return null; };
    const e = encodeURIComponent(title), [a, w] = await Promise.all([get('action=query&prop=extracts&explaintext=1&titles=' + e), get('action=query&prop=revisions&rvslots=main&rvprop=content&titles=' + e)]);
    const first = (d) => d && d.query && Object.values(d.query.pages)[0];
    const p = first(a), q = first(w); if (!p || p.missing != null) return null;
    return { name: p.title, text: (p.extract || '') + '\n' + ((q && q.revisions && q.revisions[0].slots.main['*']) || '') };
  }, card.title);
  if (!r) { bad++; return console.log('CARD ' + JSON.stringify({ title: card.title, gone: true })); }
  const art = plain(r.name + '\n' + r.text), miss = claims(card.a).filter((c) => !holds(c, art)).map((c) => c.show);
  const moved = plain(r.name) !== plain(card.title.replace(/_/g, ' ')) ? r.name : undefined;
  const thin = r.text.length < 1500 || /\{\{(?:disambiguation|hndis|dab)/i.test(r.text) || undefined;
  if (miss.length || thin) bad++;
  if (miss.length || moved || thin) console.log('CARD ' + JSON.stringify({ title: card.title, moved, thin, miss }));
}
await Promise.all(Array.from({ length: 4 }, async () => { while (i < cards.length) await one(cards[i++]); }));
console.log('CARDS ' + cards.length + ' checked, ' + bad + ' to look at'); await b.close(); server.close(); process.exit();
