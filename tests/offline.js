const assert = require('node:assert/strict');
const { performance } = require('node:perf_hooks');
const A = require('./ui_check');
let checks = 0;
function check(ok, message) { assert.ok(ok, message); checks++; }
(async () => {
  check(A.version === '7.1' && A.status().version === '7.1' && A.name === 'Arkven 7.1', 'runtime version');
  check(A.__ctx.ARCHIVER_KB.version === '5.5', 'corpus version');
  for (const [query, expected] of [
    ['2 + 3 * 4', '14'], ['(2 + 3) * 4', '20'], ['2^3^2', '512'],
    ['-2^2', '-4'], ['(-2)^2', '4'], ['3 * -2', '-6'], ['2^-2', '0.25'],
    ['calculate 18% of 250', '45'], ['50% * 80', '40'], ['1,000 / 4', '250'], ['5 plus 5 is', '10'], ['square root of 144', '12'], ['5!', '120'],
    ['.5 + .25', '0.75'], ['2 × (3 + 4)', '14'], ['what is 8 ÷ 2?', '4'],
  ]) check(A.reply(query).text.endsWith(' = ' + expected), query + ' -> ' + A.reply(query).text);
  check(A.reply('100 c to f').text === '100 °C = 212 °F', 'temperature conversion');
  check(A.reply('convert 10 km to miles').text === '10 km = 6.2137 miles', 'distance conversion');
  check(/no defined answer/.test(A.reply('1 / 0').text), 'undefined arithmetic');
  check(A.reply('what is time complexity').kind !== 'tool', 'not a clock query');
  check(A.reply('what date was d-day').kind !== 'tool', 'not today');
  check(A.reply('what time is it').kind === 'tool', 'actual clock query');
  for (const query of ['compare Python and JavaScript', 'RAM vs SSD', 'difference between mitosis and meiosis', 'compare HTTP with HTTPS']) {
    A.reset(); check(A.reply(query).kind === 'comparison', query);
  }
  check(A.reply('compare python and zzzzzzz').kind === 'clarify', 'no invented comparison');
  A.reset();
  check(A.reply('hey bro explain photosynthesis in one sentence').text.split(/(?<=[.!?])\s+/).length === 1, 'informal single-sentence instruction');
  check((A.reply('explain photosynthesis in 2 bullet points').text.match(/^- /gm) || []).length === 2, 'bullet count');
  const summary = A.reply('Summarize: The test failed. We need to fix the test. Kim will review the fix. Release is Friday.');
  check(summary.kind === 'reading' && summary.text.includes('Key sentences'), 'honest extractive summary');
  const tasks = A.reply('Extract action items: Kim will fix the bug. The sky is blue. We need to review the patch.');
  check(tasks.text.includes('Kim will fix') && !tasks.text.includes('sky'), 'task extraction');
  check(/could not identify/.test(A.reply('extract tasks: The sky is blue.').text), 'no fabricated action items');
  check(A.reply('count words: one two three').text === '3 words.', 'word count');
  check(A.reply('write a poem about rain').kind === 'capability', 'generation request never answered by unrelated lookup');
  A.reset(); check(A.reply('make it shorter').kind === 'clarify', 'empty follow-up clarification');
  A.reply('what was the battle of stalingrad');
  A.reset(); check(!/stalingrad/i.test(A.reply('why did it happen').text), 'reset clears subject');
  check(/not consciousness|not.*conscious/.test(A.reply('are you self aware').text), 'honest awareness');
  check(/No model is loaded/.test(A.reply('who are you').text) && !/Qwen 2\.5/.test(A.reply('who are you').text), 'honest unloaded status: no model is named as running');
  check(A.reply('cards').text.includes(String(A.count())), 'dynamic corpus count');
  check(/server/.test(A.reply('your memory').text), 'accurate storage disclosure');

  let fetches = 0;
  A.__ctx.__fetch = () => { fetches++; throw Error('Unexpected network'); };
  const start = performance.now();
  /* Offline and with no model: what the page can find is shown, and never called a written answer. */
  for (const [q, want] of [['2+2', /2 \+ 2 = 4/], ['what is mitosis', /chromosome/], ['when did world war 2 end', /8 May 1945/], ['hey yo', /model has to write this one/], ['write a poem about rain', /model has to write this one/]]) {
    let output = '';
    const answer = await A.chat(q, [], { search: false, onDelta: d => { output += d; } });
    check(answer === output, `delta integrity: ${q}`);
    check(want.test(answer), `${q} -> ${answer}`);
    check(A.trace().runtime === 'no model', 'the trail says no model ran');
  }
  check(fetches === 0, 'WEB off means no engine network requests');
  console.log(`5 local turns: ${(performance.now() - start).toFixed(1)} ms`);
  const controller = new AbortController(); controller.abort();
  await assert.rejects(() => A.chat('hello', [], { signal: controller.signal }), { name: 'AbortError' }); checks++;
  A.__ctx.__fetch = (_, { signal }) => new Promise((resolve, reject) => {
    signal.addEventListener('abort', () => reject(new DOMException('Stopped', 'AbortError')));
  });
  const during = new AbortController();
  const pending = A.chat('search battle of kursk', [], { signal: during.signal });
  during.abort();
  await assert.rejects(() => pending, { name: 'AbortError' }); checks++;
  check(A.sources().length === 0, 'stopped search has no stale sources');
  A.__ctx.__fetch = async () => { throw Error('offline'); };
  check(/news sources could not be used|nothing usable/i.test(await A.chat('latest headlines today', [], { search: true })), 'a failed look-up is named: ' + await A.chat('latest headlines today', [], { search: true }));
  check((await A.chat('what is mitosis', [], { search: true })).includes('chromosome'), 'failed search for stable facts falls back to local knowledge');
  check((await A.chat('what is mitosis', [], { search: false })).includes('chromosome'), 'local knowledge remains available with WEB off');
  await assert.rejects(() => A.load(), /WebGPU/); checks++;
  check(!A.status().loading && A.mode() === 'grounded', 'unsupported GPU does not wedge instant mode');
  console.log(`${checks} offline/cancellation checks passed`);
})().catch(e => { console.error(e); process.exit(1); });
