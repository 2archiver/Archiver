/* Test only: queues far more than three seconds of GPU work at once, which makes WebKit
   end its GPU process. Served by serve.mjs as __crash.js; never part of the site. */
(async () => {
  const adapter = await navigator.gpu.requestAdapter();
  const d = await adapter.requestDevice();
  d.lost.then((i) => postMessage('lost: ' + i.reason));
  const m = d.createShaderModule({ code: `@group(0) @binding(0) var<storage,read_write> b: array<f32>;
    @compute @workgroup_size(64) fn main(@builtin(global_invocation_id) g: vec3u){ var x=f32(g.x)*0.001; for(var i=0u;i<80000u;i++){ x=sin(x)+cos(x*1.3); } b[g.x]=x; }` });
  const p = await d.createComputePipelineAsync({ layout: 'auto', compute: { module: m, entryPoint: 'main' } });
  const buf = d.createBuffer({ size: 262144, usage: GPUBufferUsage.STORAGE });
  const bg = d.createBindGroup({ layout: p.getBindGroupLayout(0), entries: [{ binding: 0, resource: { buffer: buf } }] });
  for (let i = 0; i < 1500; i++) {
    const e = d.createCommandEncoder(), c = e.beginComputePass();
    c.setPipeline(p); c.setBindGroup(0, bg); c.dispatchWorkgroups(1024); c.end();
    d.queue.submit([e.finish()]);
  }
  const done = await Promise.race([d.queue.onSubmittedWorkDone().then(() => 'survived', (e) => 'rejected: ' + e), new Promise((r) => setTimeout(() => r("silent"), 50000))]);
  const again = await navigator.gpu.requestAdapter().catch(() => null);
  postMessage(again ? done : 'lost: no adapter afterwards (' + done + ')');
})().catch((e) => postMessage('error: ' + e));
