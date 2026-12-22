/* Lab worker: loads one WebLLM build and runs one prompt, stock or paced. */
const q = new URL(self.location).searchParams;
const lost = { at: 0, reason: null, message: null };
let device = null;
const t00 = performance.now();
if (typeof GPUAdapter !== 'undefined') {
  const rd = GPUAdapter.prototype.requestDevice;
  GPUAdapter.prototype.requestDevice = async function (d) {
    device = await rd.call(this, d);
    device.lost.then(i => { lost.at = performance.now() - t00; lost.reason = i.reason; lost.message = i.message; postMessage({ lost }); });
    return device;
  };
}
async function heavy(dev, n, iters) {
  const m = dev.createShaderModule({ code: `@group(0) @binding(0) var<storage,read_write> b: array<f32>;
  @compute @workgroup_size(64) fn main(@builtin(global_invocation_id) g: vec3u){ var x=f32(g.x)*0.001; for(var i=0u;i<${iters}u;i++){ x=sin(x)+cos(x*1.3); } b[g.x]=x; }` });
  const p = await dev.createComputePipelineAsync({ layout: 'auto', compute: { module: m, entryPoint: 'main' } });
  const buf = dev.createBuffer({ size: 65536 * 4, usage: GPUBufferUsage.STORAGE });
  const bg = dev.createBindGroup({ layout: p.getBindGroupLayout(0), entries: [{ binding: 0, resource: { buffer: buf } }] });
  const t = performance.now();
  for (let i = 0; i < n; i++) { const e = dev.createCommandEncoder(); const c = e.beginComputePass(); c.setPipeline(p); c.setBindGroup(0, bg); c.dispatchWorkgroups(1024); c.end(); dev.queue.submit([e.finish()]); }
  const r = await Promise.race([dev.queue.onSubmittedWorkDone().then(() => 'done', e => 'rejected ' + e), dev.lost.then(i => 'lost ' + i.reason + ' ' + i.message), new Promise(r => setTimeout(() => r('timeout'), 40000))]);
  return { r, ms: Math.round(performance.now() - t) };
}
async function adapterState() {
  try { const a = navigator.gpu && await navigator.gpu.requestAdapter(); return a ? 'adapter' : (navigator.gpu ? 'null' : 'no navigator.gpu'); } catch (e) { return 'threw ' + e; }
}
async function run() {
  const mode = q.get('mode');
  if (mode === 'env') {
    const a = navigator.gpu && await navigator.gpu.requestAdapter();
    if (!a) return { adapter: await adapterState() };
    const lim = {}; for (const k of ['maxBufferSize', 'maxStorageBufferBindingSize', 'maxComputeWorkgroupStorageSize', 'maxStorageBuffersPerShaderStage', 'maxComputeInvocationsPerWorkgroup']) lim[k] = a.limits[k];
    return { info: { vendor: a.info?.vendor, arch: a.info?.architecture, desc: a.info?.description }, features: [...a.features], lim };
  }
  if (mode === 'heavy') {
    const a = await navigator.gpu.requestAdapter(); if (!a) return { adapter: 'null' };
    const d = await a.requestDevice();
    const one = await heavy(d, 1, +q.get('iters'));
    const many = await heavy(d, +q.get('n'), +q.get('iters'));
    await new Promise(r => setTimeout(r, 1500));
    return { one, many, sameWorkerAdapterAfter: await adapterState() };
  }
  if (mode === 'state') return { adapter: await adapterState() };
  // llm
  const lib = await import(q.get('lib'));
  const { WebWorkerMLCEngineHandler, MLCEngine, prebuiltAppConfig } = lib;
  const id = q.get('model');
  const rec = prebuiltAppConfig.model_list.find(m => m.model_id === id);
  const engine = new MLCEngine({ appConfig: { model_list: [rec], useIndexedDBCache: false }, initProgressCallback: r => postMessage({ progress: r.text }) });
  const t0 = performance.now();
  await engine.reload(id, { context_window_size: +(q.get('ctx') || 4096) });
  const loadMs = Math.round(performance.now() - t0);
  const pipe = engine.loadedModelIdToPipeline.get(id);
  const compiledChunk = pipe.prefillChunkSize;
  const chunks = [];
  if (q.get('pace') === '1') {
    const mod = await import('/static/archiver-gpu-pace.js');
    mod.pacePrefill(pipe, { onChunk: c => chunks.push([c.tokens, Math.round(c.ms)]) });
  }
  const prompt = 'The harbour town woke slowly. '.repeat(+q.get('rep')) + '\nIn one short sentence, what woke slowly?';
  let out = ''; let first = 0; const t1 = performance.now(); let n = 0;
  const work = (async () => {
    const s = await engine.chat.completions.create({ messages: [{ role: 'system', content: 'You answer briefly.' }, { role: 'user', content: prompt }], stream: true, temperature: 0, max_tokens: +(q.get('max') || 48), stream_options: { include_usage: true } });
    let usage = null;
    for await (const c of s) { if (c.choices[0]?.delta?.content) { if (!first) first = performance.now() - t1; out += c.choices[0].delta.content; n++; } if (c.usage) usage = c.usage; }
    return usage;
  })();
  const usage = await Promise.race([work.catch(e => ({ error: String(e && e.message || e) })), new Promise(r => setTimeout(() => r({ error: 'timeout 90s' }), 90000))]);
  return { loadMs, compiledChunk, chunks: chunks.length > 14 ? [...chunks.slice(0, 8), '…' + chunks.length, ...chunks.slice(-3)] : chunks, maxChunkMs: Math.max(0, ...chunks.map(c => c[1])), firstMs: Math.round(first), totalMs: Math.round(performance.now() - t1), out, usage, lost, adapterAfter: await adapterState() };
}
run().then(r => postMessage({ result: r }), e => postMessage({ result: { error: String(e && e.stack || e), lost } }));
