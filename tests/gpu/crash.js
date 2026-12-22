/* Test only: keeps more than three seconds of GPU work queued, which makes WebKit end its
   GPU process. Served by serve.mjs as __crash.js; never part of the site.
   Few, heavy command buffers on purpose: Metal's queue holds 64, and filling it blocks
   the thread that WebKit's watchdog timer runs on, so the watchdog never fires. */
(async () => {
  const adapter = await navigator.gpu.requestAdapter();
  const d = await adapter.requestDevice();
  let lost = '';
  d.lost.then((i) => { lost = 'lost: ' + i.reason; });
  const buf = d.createBuffer({ size: 262144, usage: GPUBufferUsage.STORAGE });
  const seen = [];
  for (const [count, loops] of [[32, 80000], [16, 400000], [1, 4000000]]) {
    const m = d.createShaderModule({ code: `@group(0) @binding(0) var<storage,read_write> b: array<f32>;
      @compute @workgroup_size(64) fn main(@builtin(global_invocation_id) g: vec3u){ var x=f32(g.x)*0.001; for(var i=0u;i<${loops}u;i++){ x=sin(x)+cos(x*1.3); } b[g.x]=x; }` });
    const p = await d.createComputePipelineAsync({ layout: 'auto', compute: { module: m, entryPoint: 'main' } });
    const bg = d.createBindGroup({ layout: p.getBindGroupLayout(0), entries: [{ binding: 0, resource: { buffer: buf } }] });
    const t = performance.now();
    for (let i = 0; i < count; i++) {
      const e = d.createCommandEncoder(), c = e.beginComputePass();
      c.setPipeline(p); c.setBindGroup(0, bg); c.dispatchWorkgroups(1024); c.end();
      d.queue.submit([e.finish()]);
    }
    const done = await Promise.race([
      d.queue.onSubmittedWorkDone().then(() => 'finished', () => 'rejected'),
      d.lost.then(() => 'lost'),
      new Promise((r) => setTimeout(() => r('silent'), 18000))]);
    seen.push(count + ' x ' + loops + ': ' + done + ' after ' + Math.round(performance.now() - t) + ' ms');
    if (lost || done === 'lost') break;
  }
  const again = await navigator.gpu.requestAdapter().catch(() => null);
  postMessage((lost || (again ? 'alive' : 'lost: no adapter afterwards')) + ' (' + seen.join('; ') + ')');
})().catch((e) => postMessage('error: ' + e));
