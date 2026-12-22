/* GPU pieces without a GPU: the pacing maths, the paced prefill, the capability check's
   reasons and the crash ledger. The real thing runs on WebKit in the GPU workflow. */
const assert = require('node:assert/strict');
const fs = require('fs'), path = require('path'), vm = require('vm');
const { pathToFileURL } = require('url');
const WEB = path.join(__dirname, '..', 'web');
let passed = 0, failed = 0;
async function test(name, fn) {
  try { await fn(); passed++; console.log('  ok    ' + name); }
  catch (e) { failed++; console.log('  FAIL  ' + name + '\n        ' + String(e && e.stack || e).split('\n').slice(0, 5).join('\n        ')); }
}
const Probe = (() => { const c = vm.createContext({ performance, setTimeout, clearTimeout, document: {}, console }); c.self = c; vm.runInContext(fs.readFileSync(path.join(WEB, 'archiver-gpu-probe.js'), 'utf8'), c); return c.ArkvenGpuProbe; })();

(async () => {
  const src = fs.readFileSync(path.join(WEB, 'archiver-gpu-pace.js'), 'utf8');
  const { PACE, nextPiece, pacePrefill } = await import('data:text/javascript;base64,' + Buffer.from(src).toString('base64'));

  /* A pretend WebLLM pipeline: reading costs msPerToken, and the clock is the test's. */
  function pipeline(msPerToken, opts) {
    const o = opts || {};
    const log = { sizes: [], ms: [], ids: [], syncs: 0, resets: 0 };
    let clock = 0;
    performance.now = () => clock;
    return { log, prefillChunkSize: o.chunk || 1024,
      tvm: { beginScope() {}, endScope() {}, detachFromCurrentScope: x => x, attachToCurrentScope: x => x },
      device: { sync: async () => { log.syncs++; const n = log.sizes[log.sizes.length - 1]; const ms = n * (typeof msPerToken === 'function' ? msPerToken(log.sizes.length) : msPerToken) + (log.sizes.length === 1 ? o.first || 0 : 0); clock += ms; log.ms.push(ms); } },
      resetChat() { log.resets++; },
      async embedAndForward(input, length) { log.sizes.push(length); log.ids.push(...[].concat(...input)); return 'logits after ' + log.ids.length; } };
  }
  const ids = n => Array.from({ length: n }, (_, i) => i);

  await test('the whole prompt is read, in order, and the last piece answers', async () => {
    const p = pipeline(1);
    pacePrefill(p);
    assert.equal(await p.embedAndForward([ids(700), ids(300)], 1000), 'logits after 1000');
    assert.deepEqual(p.log.ids, [...ids(700), ...ids(300)]);
    assert.equal(p.log.syncs, p.log.sizes.length, 'the GPU is waited for after every piece');
  });
  await test('on a slow phone (5 ms a token) no piece comes near Safari\u2019s three seconds', async () => {
    const p = pipeline(5, { first: 900 });
    pacePrefill(p);
    await p.embedAndForward([ids(1200)], 1200);
    assert.ok(Math.max(...p.log.ms) < 1200, 'longest ' + Math.max(...p.log.ms));
    assert.ok(p.log.sizes[1] >= 16, 'a slow first piece (building shaders) does not shrink the next');
    assert.ok(p.log.sizes.slice(2, -1).every(n => n <= 140));
  });
  await test('a GPU that slows down five times mid-prompt is given smaller pieces at once', async () => {
    const p = pipeline(i => (i > 6 ? 10 : 2));
    pacePrefill(p);
    await p.embedAndForward([ids(3000)], 3000);
    assert.ok(Math.max(...p.log.ms) < 3000, 'longest ' + Math.max(...p.log.ms));
    assert.ok(p.log.sizes[8] <= 60);
  });
  await test('a fast GPU grows to big pieces quickly', async () => {
    const p = pipeline(0.2);
    pacePrefill(p);
    await p.embedAndForward([ids(4000)], 4000);
    assert.ok(p.log.sizes.length <= 13, p.log.sizes.join(','));
    assert.ok(Math.max(...p.log.sizes) <= PACE.maxTokens);
  });
  await test('a decode step is passed straight through', async () => {
    const p = pipeline(1);
    pacePrefill(p);
    await p.embedAndForward([[7]], 1);
    assert.equal(p.log.syncs, 0);
  });
  await test('Stop during reading ends it and clears the half-read prompt', async () => {
    const p = pipeline(1);
    let stop = false;
    pacePrefill(p, { stopped: () => stop, onChunk: () => { stop = true; } });
    await assert.rejects(p.embedAndForward([ids(500)], 500), { name: 'AbortError' });
    assert.equal(p.log.sizes.length, 1);
    assert.equal(p.log.resets, 1);
  });
  await test('a WebLLM build without the step to pace is refused, not run unpaced', () => {
    assert.throws(() => pacePrefill({}), /no prefill step/);
    assert.equal(nextPiece(8, 60000), PACE.minTokens);
  });
  await test('the vendored WebLLM still has that step', () => {
    const lib = fs.readFileSync(path.join(WEB, 'vendor', 'web-llm-0.2.89.js'), 'utf8');
    for (const need of ['embedAndForward(inputData, inputDataLen)', 'this.prefillChunkSize', 'loadedModelIdToPipeline', 'this.interruptSignal']) assert.ok(lib.includes(need), need);
  });

  /* ---- reasons ---- */
  const GOOD = { maxStorageBufferBindingSize: 256 * 1048576, maxBufferSize: 256 * 1048576, maxComputeWorkgroupStorageSize: 32768, maxStorageBuffersPerShaderStage: 10 };
  const gpu = (over, dev) => ({ requestAdapter: async () => Object.assign({ features: new Set(['shader-f16']), limits: GOOD, info: { vendor: 'apple' }, requestDevice: async () => Object.assign({ pushErrorScope() {}, popErrorScope: async () => null, createBuffer: () => ({ destroy() {} }), destroy() {} }, dev) }, over) });
  await test('each way of having no GPU has its own code and its own sentence', async () => {
    const seen = new Set();
    for (const [code, g, env] of [
      ['no-api', undefined], ['no-adapter', { requestAdapter: async () => null }],
      ['fallback', gpu({ isFallbackAdapter: true })], ['limits', gpu({ limits: Object.assign({}, GOOD, { maxBufferSize: 1048576 }) })],
      ['memory', gpu({}, { popErrorScope: async () => ({ message: 'out' }) })], ['memory', gpu(), { deviceMemory: 1 }],
      ['error', gpu({ requestDevice: async () => { throw new Error('no device'); } })]]) {
      const r = await Probe.probe(g, env);
      assert.equal(r.ok, false); assert.equal(r.code, code); assert.ok(r.reason.length > 30, r.reason);
      seen.add(r.reason);
    }
    assert.equal(seen.size, 7);
    assert.match((await Probe.probe({ requestAdapter: async () => { throw new Error('boom'); } })).reason, /boom/);
    const ok = await Probe.probe(gpu());
    assert.equal(ok.ok, true); assert.equal(ok.f16, true); assert.equal(ok.gpu.vendor, 'apple');
  });

  /* ---- the page's side ---- */
  function host(store, over) {
    const c = Object.assign({ setTimeout, clearTimeout, URL, Promise, console, navigator: {}, addEventListener() {}, document: { baseURI: 'http://localhost/x/' },
      localStorage: { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); } } }, over);
    vm.createContext(c); c.globalThis = c;
    vm.runInContext(fs.readFileSync(path.join(WEB, 'archiver-gpu.js'), 'utf8'), c);
    return c.ArkvenGpu;
  }
  await test('"no adapter" is only believed after a second new worker says it too', async () => {
    const made = [];
    class W { constructor(u) { made.push(u); } postMessage() { const r = made.length === 1 ? { ok: false, code: 'no-adapter', reason: 'x' } : { ok: true, code: 'ok' }; setTimeout(() => this.onmessage({ data: { type: 'done', result: r } }), 0); } terminate() {} }
    const g = host({}, { Worker: W });
    g.timing.gapMs = 1;
    const v = await g.check();
    assert.equal(v.ok, true); assert.equal(v.tries, 2);
    assert.equal(made[0], 'http://localhost/x/static/archiver-gpu-probe.js');
  });
  await test('the ledger counts pages that died, forgives on request, and ignores a tab that is alive', async () => {
    const store = {};
    let g = host(store); await g.ready();
    for (let i = 0; i < 2; i++) { g.begin('start'); g = host(store); await g.ready(); }
    assert.match(g.blocked(), /2 times/);
    g.forgive(); assert.equal(g.blocked(), '');
    g.begin('start'); g.end(); g = host(store); await g.ready();
    assert.equal(g.ledger().crashes, 0, 'a clean end is not a crash');
    g.begin('start');
    const id = g.ledger().open.id;
    g = host(store, { navigator: { locks: { query: async () => ({ held: [{ name: 'arkven-gpu-' + id }] }) } } }); await g.ready();
    assert.equal(g.ledger().crashes, 0, 'the other tab still holds its lock');
  });

  console.log('\n' + passed + ' passed, ' + failed + ' failed');
  process.exit(failed ? 1 : 0);
})();
