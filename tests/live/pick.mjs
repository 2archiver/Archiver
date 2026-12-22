/* Can the small model choose a tool by itself? It is shown the list and asked for one
   name. The page's own rules (archiver-tools.js) are scored on the same messages. */
import { chromium } from 'playwright'; import path from 'node:path'; import { serve } from '../gpu/serve.mjs';
const SET = [['what is 48 * 19', 'maths'], ['whats 15% off 80 bucks', 'maths'], ['how many km is 26 miles', 'units'], ['180 cm in feet', 'units'], ['how many days until christmas', 'dates'], ['what day was 1 january 2000', 'dates'], ['what time is it in london', 'time zones'],
  ['will it rain in sydney tomorrow', 'weather'], ['do i need a jacket in melbourne today', 'weather'], ['50 euros in aud', 'currency'], ['what does ubiquitous mean', 'dictionary'], ['whats going on in the news', 'news'], ['who is the president of france', 'search'],
  ['how does a jet engine work', 'search'], ['how many e in cheese', 'letters'], ['write a haiku about the sea', 'none'], ['hey man', 'none'], ['fix the grammar: he go to shop', 'none'], ['is it ok to eat before bed', 'search'], ['tell me a joke', 'none']];
const site = path.resolve(process.argv[2]), server = await serve(8120, site);
const b = await chromium.launch(); const page = await b.newPage(); await page.goto('http://localhost:8120/Archiver/');
await page.waitForFunction(() => window.Archiver && window.crossOriginIsolated, null, { timeout: 60000 });
const out = await page.evaluate(async (SET) => {
  const now = new Date(), map = { weather: 'weather', zone: 'time zones', currency: 'currency', define: 'dictionary', fact: 'search', news: 'news', read: 'read' };
  const mod = await import(new URL('static/vendor/wllama-3.6.1.js', document.baseURI).href);
  const w = new mod.Wllama({ default: Archiver.RUNTIMES.wasmBinary });
  await w.loadModelFromUrl(Archiver.WASM_SOURCES[0], { n_ctx: 2048, n_gpu_layers: 0 });
  const rows = [];
  for (const [q, want] of SET) {
    const r = await w.createChatCompletion({ messages: [{ role: 'system', content: 'Pick the one tool that fits the message. Tools: maths (sums and percentages), units (convert measurements), dates (days and calendars), time zones (time in a place), weather, currency (exchange rates), dictionary (word meanings), news, letters (count letters in a word), search (facts about the world), none (chat and writing). Reply with only the tool name.' }, { role: 'user', content: q }], temperature: 0, max_tokens: 8, stream: false });
    const said = String(r.choices[0].message.content).toLowerCase().trim();
    const t = ArkvenTools.route(q, { now });
    let rule = t.facts[0] ? t.facts[0].tool : t.net[0] ? map[t.net[0].tool] : '';
    if (!rule) rule = Archiver.wantsWeb(q) ? 'search' : 'none';
    rows.push([q, want, said, rule]);
  }
  return rows;
}, SET);
let m = 0, r = 0; for (const [q, want, said, rule] of out) { if (said.startsWith(want)) m++; if (rule === want) r++; console.log('PICK ' + q + ' | want ' + want + ' | model: ' + said + ' | page: ' + rule); }
console.log('PICK TOTAL model ' + m + ' of ' + out.length + ', page rules ' + r + ' of ' + out.length);
await b.close(); server.close(); process.exit();
