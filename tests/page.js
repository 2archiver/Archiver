/* Page-level checks in a DOM: the real index.html, the real scripts, a static
   host (no backend), and the two things people reported in 5.7.

   Why this exists: the suites in this directory test modules. The bug that
   people actually hit — "search mode does not work at all" — only appeared when
   the whole page booted, because the search module is injected by another
   script and has to install over the engine's server-only search before the
   first question. That interaction is not visible to a module test.

   jsdom is not a repository dependency (the project ships no npm build step),
   so this suite SKIPS with a clear line when jsdom is not installed, and runs
   fully when it is:

       npm install --no-save jsdom && node tests/page.js
*/
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');

let JSDOM, VirtualConsole;
try {
  ({ JSDOM, VirtualConsole } = require('jsdom'));
} catch (_) {
  /* 6.1: CI never installed jsdom, so this suite skipped there with exit 0 and
     its checks never ran. Locally a skip is still fine; in CI it is a failure. */
  if (process.env.CI) {
    console.error('page: jsdom is not installed in CI; run `npm install --no-save jsdom` before `make test`');
    process.exit(1);
  }
  console.log('page: skipped (jsdom not installed — `npm install --no-save jsdom` to run it)');
  process.exit(0);
}

const ROOT = path.join(__dirname, '..', 'web');
let checks = 0;
function check(ok, message) {
  if (!ok) console.log('  FAIL  ' + message);
  assert.ok(ok, message);
  checks++;
  console.log('  ok    ' + message);
}

const sleep = (ms) => new Promise(r => setTimeout(r, ms));

function loadPage(options) {
  const o = options || {};
  let html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8')
    .replace(/src="static\//g, 'src="file://' + ROOT + '/')
    .replace(/href="static\//g, 'href="file://' + ROOT + '/');
  const problems = [];
  const calls = [];
  const vc = new VirtualConsole();
  vc.on('jsdomError', (e) => problems.push(e.message || String(e)));
  vc.on('error', (...args) => problems.push('console.error: ' + args.join(' ')));
  const json = (value) => new Response(JSON.stringify(value), {
    status: 200, headers: { 'content-type': 'application/json' }
  });

  const dom = new JSDOM(html, {
    url: 'https://2archiver.github.io/Archiver/',
    runScripts: 'dangerously',
    resources: 'usable',
    pretendToBeVisual: true,
    virtualConsole: vc,
    beforeParse(win) {
      Object.defineProperty(win.navigator, 'hardwareConcurrency', { value: o.cores || 8, configurable: true });
      win.fetch = async (input) => {
        const url = String(input && input.url !== undefined ? input.url : input);
        calls.push(url);
        if (/api\//.test(url)) return new Response('', { status: 404 });
        if (/wikipedia\.org/.test(url) && /list=search/.test(url)) {
          return json({ query: { search: [{ title: 'Silk Road', snippet: 'A network of <b>trade</b> routes.' }] } });
        }
        if (/wikipedia\.org/.test(url) && /prop=extracts/.test(url)) {
          return json({ query: { pages: { 1: {
            title: 'Silk Road',
            extract: 'The Silk Road was a network of Eurasian trade routes active from the second century BCE.',
            fullurl: 'https://en.wikipedia.org/wiki/Silk_Road'
          } } } });
        }
        if (/hn\.algolia/.test(url)) return json({ hits: [] });
        return new Response('', { status: 404 });
      };
      win.HTMLCanvasElement.prototype.getContext = () => null;   // jsdom has no canvas; the page copes without one
      win.matchMedia = () => ({ matches: false, addEventListener() {}, removeEventListener() {} });
    }
  });
  return { dom, win: dom.window, doc: dom.window.document, problems, calls };
}

async function waitForAnswer(doc, pattern) {
  for (let i = 0; i < 100; i++) {
    await sleep(100);
    const rows = doc.querySelectorAll('.msg-row.ai');
    if (rows.length && pattern.test(rows[rows.length - 1].textContent) && !doc.querySelector('.think-live')) {
      return rows[rows.length - 1];
    }
  }
  const rows = doc.querySelectorAll('.msg-row.ai');
  return rows.length ? rows[rows.length - 1] : null;
}

(async () => {
  const p = loadPage();
  await new Promise((r) => p.win.addEventListener('load', r));
  await sleep(400);
  const { win, doc, problems, calls } = p;

  /* ---- the page boots, with the browser search installed ---- */
  check(!!win.Archiver, 'the engine loaded');
  check(win.Archiver.__browserSearchWired === true, 'browser search installed over the server-only search');
  check(problems.length === 0, 'no script errors at boot' + (problems.length ? ': ' + problems[0] : ''));

  /* ---- 6.1.2: hidden model buttons stay hidden ---- */
  /* .btn { display: inline-flex } beat the browser's [hidden] rule, so Pause,
     Cancel and Retry showed at all times, even with nothing to pause or retry. */
  check(/\[hidden\]\s*\{\s*display:\s*none\s*!important;\s*\}/.test(doc.documentElement.innerHTML), 'a [hidden] rule beats author display rules');
  const hiddenBtns = ['pauseModelBtn', 'cancelModelBtn', 'retryModel'].map((id) => doc.getElementById(id)).filter((el) => el && el.hidden);
  check(hiddenBtns.length > 0, 'some model buttons are hidden at boot');
  check(hiddenBtns.every((el) => win.getComputedStyle(el).display === 'none'), 'hidden model buttons are not displayed: '
    + hiddenBtns.map((el) => el.id + '=' + win.getComputedStyle(el).display).join(', '));

  /* ---- the sidebar rail cannot be scrolled sideways (6.1.1 blank-rail fix) ---- */
  const css = Array.from(doc.querySelectorAll('style')).map((el) => el.textContent).join('\n');
  check(/\.sidebar,\s*\.side-mid\s*\{\s*overflow:\s*clip;/.test(css), 'the sidebar and its middle use overflow: clip');
  const sideMid = doc.querySelector('#sidebar .side-mid');
  let guarded = 0;
  for (const el of [doc.getElementById('sidebar'), sideMid]) {
    let v = 40;
    Object.defineProperty(el, 'scrollLeft', { configurable: true, get: () => v, set: (x) => { v = x; } });
    el.dispatchEvent(new win.Event('scroll'));
    if (v === 0) guarded++;
  }
  check(guarded === 2, 'a sideways scroll of the rail is put back to 0');

  /* ---- SEARCH is a real control ---- */
  const webBtn = doc.getElementById('toggleSearch');
  check(webBtn.getAttribute('aria-pressed') === 'true', 'Web is on for a first visit');
  webBtn.click();
  check(webBtn.getAttribute('aria-pressed') === 'false' && win.localStorage.getItem('archiver.web') === 'off', 'turning it off is reported and kept');
  webBtn.click();
  check(webBtn.getAttribute('aria-pressed') === 'true', 'and it turns back on');
  Object.defineProperty(win.navigator, 'onLine', { value: false, configurable: true });
  win.dispatchEvent(new win.Event('offline'));
  check(/Offline/.test(webBtn.textContent) && !webBtn.classList.contains('on'), 'without a connection the switch says so');
  Object.defineProperty(win.navigator, 'onLine', { value: true, configurable: true });
  win.dispatchEvent(new win.Event('online'));
  check(/Web/.test(webBtn.textContent) && webBtn.classList.contains('on'), 'and recovers with it');

  /* ---- a search on a static host answers from the web ---- */
  const input = doc.getElementById('chatInput');
  input.value = 'Search the web for the history of the Silk Road';
  input.dispatchEvent(new win.Event('input', { bubbles: true }));
  doc.getElementById('sendBtn').click();
  const row = await waitForAnswer(doc, /Eurasian trade routes/);
  check(!!row, 'the answer arrived');
  check(/Eurasian trade routes/.test(row.textContent), 'the answer carries the fetched text');
  const links = Array.from(row.querySelectorAll('a')).map((a) => a.getAttribute('href'));
  check(links.includes('https://en.wikipedia.org/wiki/Silk_Road'), 'the Wikipedia source is linked');
  check(calls.filter((u) => u.includes('wikipedia.org')).length >= 1, 'Wikipedia was called directly from the page');
  check(doc.querySelectorAll('.toast.err').length === 0, 'no error toast');
  check(!doc.querySelector('.think-live'), 'the thinking indicator was removed when the answer landed');

  /* ---- a stored card is a source that opens in place ---- */
  input.value = 'when did world war 2 end';
  input.dispatchEvent(new win.Event('input', { bubbles: true }));
  doc.getElementById('sendBtn').click();
  const cardRow = await waitForAnswer(doc, /8 May 1945/);
  const cardBox = cardRow && cardRow.querySelector('details.src-card');
  check(!!cardBox && /Arkven card/.test(cardBox.textContent) && /8 May 1945/.test(cardBox.querySelector('p').textContent), 'the card can be read under the answer');

  /* ---- quiet mode: switch, persistence, coalesced paints ---- */
  const eco = doc.getElementById('ecoToggle');
  check(!!eco && eco.checked, 'quiet mode is on by default in Settings');
  eco.checked = false;
  eco.dispatchEvent(new win.Event('change', { bubbles: true }));
  await sleep(30);
  check(win.ArchiverPrep.snapshot().quiet === false, 'switching quiet mode off reaches the controller');
  check(win.Archiver.quietMode() === false, 'switching quiet mode off reaches the engine');
  check(win.localStorage.getItem('archiver.quiet') === 'off', 'the choice is stored');
  eco.checked = true;
  eco.dispatchEvent(new win.Event('change', { bubbles: true }));
  await sleep(30);
  check(win.ArchiverPrep.snapshot().quiet === true, 'switching it back on reaches the controller');

  let paints = 0;
  const status = win.Archiver.status;
  win.Archiver.status = function () { paints++; return status.apply(this, arguments); };
  await sleep(300);          // let any paint already scheduled by the last answer land
  const baseline = paints;
  /* Every controller emission is one progress tick; 40 of them in a burst is
     what a download produces in a second. */
  for (let i = 0; i < 40; i++) win.ArchiverPrep.setQuiet(true);
  await sleep(700);
  const burst = paints - baseline;
  check(burst >= 1, 'preparation ticks still repaint at least once (' + burst + ')');
  check(burst <= 6, 'a burst of preparation ticks repaints a handful of times, not forty (' + burst + ')');

  /* ---- streaming: plain text while it arrives, markdown once at the end ----
     This is the shape of the "Edge crawls while the model is loaded" report:
     the answer used to be re-parsed as markdown on every animation frame. */
  {
    const chat = win.Archiver.chat;
    win.Archiver.chat = async function (message, history, opts) {
      const pieces = ['The Silk Road ', 'was **a network** ', 'of routes.\n\n', '- one\n', '- two\n'];
      for (const piece of pieces) {
        opts.onDelta(piece);
        await new Promise((r) => setTimeout(r, 20));
      }
      return pieces.join('');
    };
    doc.getElementById('toggleSearch').click();        // back off: no web call
    await sleep(20);
    const streamInput = doc.getElementById('chatInput');
    streamInput.value = 'Tell me about the Silk Road routes';
    streamInput.dispatchEvent(new win.Event('input', { bubbles: true }));
    doc.getElementById('sendBtn').click();
    /* Mid-stream: the bubble holds plain text (the ** is still literal) and a cursor. */
    let mid = null;
    for (let i = 0; i < 40; i++) {
      await sleep(25);
      const rows = doc.querySelectorAll('.msg-row.ai');
      const last = rows[rows.length - 1];
      if (last && /Silk Road was/.test(last.textContent) && !/one/.test(last.textContent)) { mid = last; break; }
    }
    check(!!mid, 'the answer is painted while it arrives');
    check(mid && /\*\*a network\*\*/.test(mid.textContent), 'mid-stream paint is plain text, not re-parsed markdown');
    check(mid && !!mid.querySelector('.cursor-blink'), 'the streaming cursor is present mid-answer');
    const done = await waitForAnswer(doc, /one/);
    check(!!done && !!done.querySelector('b'), 'the finished answer is rendered as markdown');
    check(!done || !done.querySelector('.cursor-blink'), 'the cursor is gone once the answer is complete');
    win.Archiver.chat = chat;
  }

  /* ---- 7.0: what used to need a server works without one ---- */
  {
    const persona = doc.getElementById('setPersona');
    persona.value = 'Answer in one line.';
    persona.dispatchEvent(new win.Event('input', { bubbles: true }));
    await sleep(700);
    check(JSON.parse(win.localStorage.getItem('archiver.settings.v1')).persona === 'Answer in one line.', 'instructions for the model are saved in the browser');
    check(doc.querySelectorAll('.toast.err').length === 0, 'and saving them reports no server error');
    let saved = null;
    win.ArchiverDownload.save = (text, name) => { saved = { name, data: JSON.parse(text) }; };
    doc.getElementById('exportArchive').click();
    check(saved && /^arkven-backup-.*\.json$/.test(saved.name) && saved.data.chats.length === 1 && saved.data.chats[0].messages.length >= 4, 'the backup holds the chat and its messages');
    win.confirm = () => true;
    doc.getElementById('restoreDefaults').click();
    await sleep(50);
    check(persona.value === '' && win.localStorage.getItem('archiver.settings.v1') === null, 'reset clears them');
    check(win.localStorage.getItem('archiver_sessions_v3').length > 10, 'and keeps the chats');
  }

  /* ---- Diagnostics: the reason the GPU is not used, in a sentence ---- */
  {
    doc.getElementById('runtimeChip').click();
    await sleep(200);
    const card = doc.querySelector('.gpu-card');
    check(!!card && /GPU/.test(card.querySelector('.verdict').textContent), 'the chip opens Diagnostics on the GPU verdict');
    for (let i = 0; i < 30 && card.querySelector('.why').textContent.length < 20; i++) await sleep(100);
    check(card.querySelector('.why').textContent.length > 20, 'with a reason: ' + card.querySelector('.why').textContent);
    check(!!doc.getElementById('gpuTest'), 'and a test to run');
    check(!/Archiver(?! until| before)/.test(doc.getElementById('shell').textContent + card.textContent), 'the old name is gone from the screen');
    doc.querySelector('#archiverDiag .icon-btn').click();
    check(!doc.getElementById('archiverDiag'), 'and closes');
  }

  /* ---- a hidden tab gives the runtime back, after the delay ---- */
  Object.defineProperty(doc, 'visibilityState', { configurable: true, get: () => 'hidden' });
  doc.dispatchEvent(new win.Event('visibilitychange'));
  let unloaded = 0;
  const unload = win.Archiver.unload;
  win.Archiver.unload = function () { unloaded++; return unload.apply(this, arguments); };
  await sleep(200);
  check(unloaded === 0, 'nothing is released immediately when the tab is hidden');

  console.log('\npage: ' + checks + ' checks passed');
  process.exit(0);
})().catch((err) => {
  console.log('page suite failed: ' + ((err && err.stack) || err));
  process.exit(1);
});
