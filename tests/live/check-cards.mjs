/* Checks cards against their Wikipedia article: every number, date and name in a
   card has to appear in the article it cites. Prints what does not, for a person to look at.
   node tests/live/check-cards.mjs <built site> - 0/6 */
import fs from 'node:fs'; import path from 'node:path'; import { chromium } from 'playwright'; import { serve } from '../gpu/serve.mjs';
const [, , site, file, shard = '0/1'] = process.argv, [k0, of] = shard.split('/').map(Number);
const server = await serve(8140, path.resolve(site)), b = await chromium.launch(), page = await b.newPage();
await page.goto('http://localhost:8140/Archiver/'); await page.waitForFunction(() => window.ArkvenTools && window.crossOriginIsolated, null, { timeout: 60000 }); await page.waitForTimeout(1500);
/* With no file, the shipped cards that cite Wikipedia. */
const all = file && file !== '-' ? JSON.parse(fs.readFileSync(file, 'utf8')) : await page.evaluate(() => ARCHIVER_KB.cards.filter((c) => /^(?:land|state|element|fact)-/.test(c.id)).map((c) => ({ title: decodeURIComponent(c.src[0].split('/wiki/')[1]).replace(/_/g, ' '), a: c.a })));
const cards = all.filter((_, i) => i % of === k0);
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
/* Being somewhere in the article is not enough: the number or date has to stand near words
   of the sentence it was used in. */
const root = (w) => (w.length > 5 ? w.slice(0, 5) : w);
function near(card, art) {
  const out = [], title = plain(card.title).split(/[^a-z0-9]+/).map(root);
  for (const line of card.a.split(/(?<=[.!?])\s+(?=[A-Z])/)) {
    const words = plain(line).split(/[^a-z0-9]+/).filter((w) => w.length > 3 && !/^(?:about|with|from|that|this|were|which|their|have|into|than|when|over|also|after|before|most|main|country|known|first|called)$/.test(w)).map(root).filter((w) => !title.includes(w) && !/^\d/.test(w));
    for (const c of claims(line)) {
      if (c.name || c.word) continue;
      const key = c.num ? c.num : (c.date[2] || c.date[0] + ' ' + c.date[1].toLowerCase()), re = new RegExp('(?<![\\d.])' + key.replace('.', '\\.') + '(?!\\d)', 'g');
      let best = 0, m, k = 0; while ((m = re.exec(art)) && k++ < 400) { const at = art.slice(Math.max(0, m.index - 220), m.index + 220); best = Math.max(best, new Set(words.filter((w) => at.includes(w))).size); }
      if (k && best < Math.min(2, words.length)) out.push(c.show + ' (' + best + ' of ' + words.length + ')');
    }
  }
  return out;
}
let i = 0, bad = 0;
async function one(card) {
  const r = await page.evaluate(async (title) => {
    const get = async (q) => { for (let k = 0; k < 7; k++) { try { const x = await fetch('https://en.wikipedia.org/w/api.php?format=json&origin=*&redirects=1&' + q); if (x.ok) return x.json(); } catch (_) {} await new Promise((r) => setTimeout(r, 2500 * (k + 1))); } return null; };
    const e = encodeURIComponent(title), [a, w] = await Promise.all([get('action=query&prop=extracts&explaintext=1&titles=' + e), get('action=query&prop=revisions&rvslots=main&rvprop=content&titles=' + e)]);
    const first = (d) => d && d.query && Object.values(d.query.pages)[0];
    const p = first(a), q = first(w); if (!p || p.missing != null) return null;
    return { name: p.title, extract: p.extract || '', text: (p.extract || '') + '\n' + ((q && q.revisions && q.revisions[0].slots.main['*']) || '') };
  }, card.title);
  if (!r) { bad++; return console.log('CARD ' + JSON.stringify({ title: card.title, gone: true })); }
  const art = plain(r.name + '\n' + r.text), miss = claims(card.a).filter((c) => !holds(c, art)).map((c) => c.show);
  const moved = plain(r.name) !== plain(card.title.replace(/_/g, ' ')) ? r.name : undefined;
  const thin = r.text.length < 1500 || /\{\{(?:disambiguation|hndis|dab)/i.test(r.text) || undefined;
  const far = near(card, art);
  if (miss.length || thin || far.length) bad++;
  const says = [];
  for (const c of miss.concat(far.map((x) => x.replace(/ \(.*$/, '')))) {
    const line = card.a.split(/(?<=[.!?])\s+(?=[A-Z])/).find((x) => x.includes(c)) || card.a, w = plain(line).split(/[^a-z0-9]+/).filter((x) => x.length > 3).map(root);
    const top = r.extract.split(/(?<=[.!?])\s+|\n+/).map((x) => { const p = plain(x); return [w.filter((y) => p.includes(y)).length / Math.sqrt(8 + p.length / 12) + (/\d/.test(c) && /\d/.test(p) ? 0.15 : 0), x]; }).sort((a, b) => b[0] - a[0])[0];
    if (top) says.push(top[1].slice(0, 260));
  }
  if (says.length) console.log('SAYS ' + JSON.stringify({ title: card.title, miss: miss.concat(far), says: [...new Set(says)] }));
  if (moved || thin) console.log('CARD ' + JSON.stringify({ title: card.title, moved, thin, miss, far }));
}
await Promise.all(Array.from({ length: 3 }, async () => { while (i < cards.length) await one(cards[i++]); }));
console.log('CARDS ' + cards.length + ' checked, ' + bad + ' to look at'); await b.close(); server.close(); process.exit();
