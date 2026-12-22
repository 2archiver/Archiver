/* Arkven — asks this device's GPU what it can do, from a worker that is thrown away.

   Never from the page. On Safari, once WebKit's GPU process has stopped, the
   navigator.gpu object of that page (or worker) answers "no adapter" from then on
   (https://bugs.webkit.org/show_bug.cgi?id=331190). A new worker has a new
   navigator.gpu, so asking from a fresh worker each time gives today's answer and
   not the memory of an old failure.

   Every way this can fail has its own code and its own sentence. The old Diagnostics
   panel folded three different failures into "Not available (normal on Safari)".

   Messages in:  { cmd: 'probe' }     quick: adapter, limits, one 64 MB buffer
                 { cmd: 'selftest' }  the same, then real arithmetic, checked, and
                                      several seconds of work in short pieces
   Messages out: { type: 'progress', step } and { type: 'done', result } */
(function (root) {
  'use strict';

  var MB = 1024 * 1024;

  /* What the pinned 0.5B 4-bit model needs from WebLLM. */
  var NEEDS = {
    storageBinding: 128 * MB,
    buffer: 256 * MB,
    canary: 64 * MB,
    workgroupStorage: 32 * 1024,
    storageBuffersPerStage: 10
  };

  var UA = String((root.navigator || {}).userAgent || '');
  var SAFARI = /Safari|AppleWebKit/.test(UA) && !/Chrom(e|ium)|CriOS|Edg|Android/.test(UA);
  var REASONS = {
    'no-api': 'This browser is not offering its GPU to web pages (navigator.gpu is missing). '
      + (SAFARI ? 'In Safari that means Lockdown Mode is on, the WebGPU feature flag is off, or the version is older than 26.' : 'It may be too old, or WebGPU may be switched off in its settings.'),
    'no-adapter': SAFARI
      ? 'Safari has WebGPU but handed over no GPU. It does this after its GPU process has stopped; closing this tab and opening the site again starts a new one.'
      : 'The browser has WebGPU but found no GPU it can use. Graphics acceleration may be off in its settings, or the graphics driver may be blocked.',
    'fallback': 'WebGPU only offered a software (fallback) adapter, which is slower than the CPU runtime.',
    'lost': 'The GPU stopped while it was being tested.',
    'error': 'The GPU check failed.'
  };

  function fail(code, reason, extra) {
    var out = { ok: false, code: code, reason: reason || REASONS[code] || REASONS.error };
    for (var k in extra || {}) out[k] = extra[k];
    return out;
  }

  function describe(adapter) {
    var info = adapter.info || {};
    var lim = adapter.limits || {};
    var has = function (f) { try { return !!(adapter.features && adapter.features.has(f)); } catch (_) { return false; } };
    return {
      vendor: String(info.vendor || ''), architecture: String(info.architecture || ''), description: String(info.description || ''),
      fallback: !!(adapter.isFallbackAdapter || info.isFallbackAdapter),
      f16: has('shader-f16'), subgroups: has('subgroups'),
      limits: {
        maxBufferSize: lim.maxBufferSize || 0,
        maxStorageBufferBindingSize: lim.maxStorageBufferBindingSize || 0,
        maxComputeWorkgroupStorageSize: lim.maxComputeWorkgroupStorageSize,
        maxStorageBuffersPerShaderStage: lim.maxStorageBuffersPerShaderStage
      }
    };
  }

  /* Which limit is too small for the model, in words; '' when none is. */
  function limitProblem(gpu) {
    var l = gpu.limits;
    var mib = function (n) { return Math.round((n || 0) / MB) + ' MB'; };
    if ((l.maxStorageBufferBindingSize || 0) < NEEDS.storageBinding) return 'This GPU allows only ' + mib(l.maxStorageBufferBindingSize) + ' storage bindings; the model needs 128 MB.';
    if ((l.maxBufferSize || 0) < NEEDS.buffer) return 'This GPU caps buffers at ' + mib(l.maxBufferSize) + '; the model runtime needs 256 MB.';
    if (typeof l.maxComputeWorkgroupStorageSize === 'number' && l.maxComputeWorkgroupStorageSize < NEEDS.workgroupStorage) return 'This GPU offers ' + l.maxComputeWorkgroupStorageSize + ' bytes of workgroup storage; the model runtime needs 32768.';
    if (typeof l.maxStorageBuffersPerShaderStage === 'number' && l.maxStorageBuffersPerShaderStage < NEEDS.storageBuffersPerStage) return 'This GPU allows ' + l.maxStorageBuffersPerShaderStage + ' storage buffers per shader; the model runtime needs 10.';
    return '';
  }

  /* 'low-power' first, then without the hint: some WebKit versions refuse the hint
     even where a usable adapter exists. */
  async function findAdapter(gpu) {
    var calls = 0;
    var threw = '';
    var tries = [{ powerPreference: 'low-power' }, undefined];
    for (var i = 0; i < tries.length; i++) {
      calls++;
      try {
        var a = await (tries[i] ? gpu.requestAdapter(tries[i]) : gpu.requestAdapter());
        if (a) return { adapter: a, calls: calls };
      } catch (e) { threw = String((e && e.message) || e); }
    }
    return { adapter: null, calls: calls, threw: threw };
  }

  async function probe(gpu, env) {
    var e = env || {};
    try {
      if (!gpu || typeof gpu.requestAdapter !== 'function') return fail('no-api', '', { adapterCalls: 0 });
      var found = await findAdapter(gpu);
      if (!found.adapter) return fail('no-adapter', found.threw ? REASONS['no-adapter'] + ' (' + found.threw + ')' : '', { adapterCalls: found.calls });
      var info = describe(found.adapter);
      var extra = { adapterCalls: found.calls, gpu: info };
      if (info.fallback && !e.allowFallback) return fail('fallback', '', extra);
      var short = limitProblem(info);
      if (short) return fail('limits', short, extra);
      if (typeof e.deviceMemory === 'number' && e.deviceMemory > 0 && e.deviceMemory < 2) {
        return fail('memory', 'This device reports under 2 GB of memory, so the lighter CPU runtime is safer.', extra);
      }
      if (typeof found.adapter.requestDevice === 'function') {
        var device = null;
        try {
          device = await found.adapter.requestDevice({
            requiredLimits: { maxStorageBufferBindingSize: NEEDS.storageBinding, maxBufferSize: NEEDS.buffer }
          });
          if (device.pushErrorScope) device.pushErrorScope('out-of-memory');
          var buf = device.createBuffer({ size: NEEDS.canary, usage: 0x0080 /* STORAGE */ });
          var err = device.popErrorScope ? await device.popErrorScope() : null;
          buf.destroy();
          if (err) return fail('memory', 'The GPU refused a 64 MB test buffer (' + (err.message || 'out of memory') + ').', extra);
        } finally {
          try { if (device) device.destroy(); } catch (_) {}
        }
      }
      return { ok: true, code: 'ok', reason: '', adapterCalls: found.calls, f16: info.f16, gpu: info };
    } catch (err2) {
      return fail('error', 'The GPU check failed: ' + ((err2 && err2.message) || 'unknown error') + '.');
    }
  }

  /* ---- self-test: does this GPU really compute, and does it survive real work? -- */

  var KERNEL =
    'struct P { n: u32, rounds: u32 };\n' +
    '@group(0) @binding(0) var<storage, read> a: array<f32>;\n' +
    '@group(0) @binding(1) var<storage, read> b: array<f32>;\n' +
    '@group(0) @binding(2) var<storage, read_write> c: array<f32>;\n' +
    '@group(0) @binding(3) var<uniform> p: P;\n' +
    '@compute @workgroup_size(8, 8) fn main(@builtin(global_invocation_id) id: vec3u) {\n' +
    '  let n = p.n; var s = 0.0;\n' +
    '  for (var r = 0u; r < p.rounds; r++) {\n' +
    '    s = 0.0;\n' +
    '    for (var k = 0u; k < n; k++) { s += a[id.y * n + k] * b[k * n + ((id.x + r) % n)]; }\n' +
    '  }\n' +
    '  c[id.y * n + id.x] = s;\n' +
    '}';

  function raceLost(device, promise) {
    return Promise.race([promise, device.lost.then(function (i) {
      var e = new Error('device lost: ' + (i.reason || 'unknown') + (i.message ? ' (' + i.message + ')' : ''));
      e.lost = true;
      throw e;
    })]);
  }

  async function selftest(gpu, env, progress) {
    var say = progress || function () {};
    var t = function () { return performance.now(); };
    say('Asking for the GPU');
    var first = await probe(gpu, env);
    if (!first.ok) return first;
    var out = { ok: false, code: 'error', reason: '', f16: first.f16, gpu: first.gpu, checks: [] };
    var device = null, where = '';
    try {
      var found = await findAdapter(gpu);
      if (!found.adapter) return fail('no-adapter', '', { gpu: first.gpu });
      device = await found.adapter.requestDevice({
        requiredLimits: { maxStorageBufferBindingSize: NEEDS.storageBinding, maxBufferSize: NEEDS.buffer },
        requiredFeatures: first.f16 ? ['shader-f16'] : []
      });

      /* 1. A 256 x 256 matrix product with whole numbers, compared with the CPU. */
      say('Checking arithmetic');
      var n = 256, size = n * n * 4;
      var A = new Float32Array(n * n), B = new Float32Array(n * n);
      for (var i = 0; i < n * n; i++) { A[i] = (i * 7) % 11; B[i] = (i * 5) % 13; }
      var usage = root.GPUBufferUsage;
      var mk = function (bytes, use) { return device.createBuffer({ size: bytes, usage: use }); };
      var bufA = mk(size, usage.STORAGE | usage.COPY_DST), bufB = mk(size, usage.STORAGE | usage.COPY_DST);
      var bufC = mk(size, usage.STORAGE | usage.COPY_SRC), bufR = mk(size, usage.MAP_READ | usage.COPY_DST);
      var uni = mk(16, usage.UNIFORM | usage.COPY_DST);
      device.queue.writeBuffer(bufA, 0, A); device.queue.writeBuffer(bufB, 0, B);
      var module = device.createShaderModule({ code: KERNEL });
      var pipe = await raceLost(device, device.createComputePipelineAsync({ layout: 'auto', compute: { module: module, entryPoint: 'main' } }));
      var bind = device.createBindGroup({ layout: pipe.getBindGroupLayout(0), entries: [bufA, bufB, bufC, uni].map(function (b, k) { return { binding: k, resource: { buffer: b } }; }) });
      var submit = function (rounds, copy) {
        device.queue.writeBuffer(uni, 0, new Uint32Array([n, rounds, 0, 0]));
        var enc = device.createCommandEncoder(), pass = enc.beginComputePass();
        pass.setPipeline(pipe); pass.setBindGroup(0, bind); pass.dispatchWorkgroups(n / 8, n / 8); pass.end();
        if (copy) enc.copyBufferToBuffer(bufC, 0, bufR, 0, size);
        device.queue.submit([enc.finish()]);
      };
      submit(1, true);
      await raceLost(device, bufR.mapAsync(root.GPUMapMode.READ));
      var C = new Float32Array(bufR.getMappedRange().slice(0));
      bufR.unmap();
      var wrong = 0;
      for (var y = 0; y < n; y += 17) for (var x = 0; x < n; x += 13) {
        var s = 0;
        for (var k = 0; k < n; k++) s += A[y * n + k] * B[k * n + x];
        if (Math.abs(s - C[y * n + x]) > 0.5) wrong++;
      }
      if (wrong) { out.code = 'arithmetic'; out.reason = 'The GPU returned ' + wrong + ' wrong results in a test calculation.'; return out; }
      out.checks.push('Arithmetic matches the CPU');

      /* 2. About 5 seconds of work in pieces of at most ~400 ms, waiting after each.
         Queued all at once, this is what makes Safari 27.2 stop its GPU process. */
      say('Running five seconds of paced work');
      var rounds = 1, longest = 0, pieces = 0, done = 0, t0 = t();
      while (t() - t0 < 5000) {
        var p0 = t();
        where = ', ' + ((p0 - t0) / 1000).toFixed(1) + ' s into the paced work (' + pieces + ' pieces done, longest ' + Math.round(longest) + ' ms, last size ' + rounds + ')';
        submit(rounds, false);
        await raceLost(device, device.queue.onSubmittedWorkDone());
        var ms = t() - p0;
        longest = Math.max(longest, ms); pieces++; done += rounds;
        rounds = Math.max(1, Math.min(rounds * 2, Math.floor(rounds * 350 / Math.max(ms, 0.5)), 4096));
      }
      var secs = (t() - t0) / 1000;
      out.speed = Math.round(done * 2 * n * n * n / secs / 1e9 * 10) / 10;   // billions of multiply-adds x2 per second
      out.pieces = pieces;
      out.longestMs = Math.round(longest);
      out.checks.push('Stayed up through ' + secs.toFixed(1) + ' s of work in ' + pieces + ' pieces (longest ' + Math.round(longest) + ' ms)');

      /* 3. Room for the model: 320 MB in the 64 MB buffers a model would use. */
      say('Reserving memory for the model');
      where = ' while reserving memory for the model';
      var held = [];
      device.pushErrorScope('out-of-memory');
      for (var h = 0; h < 5; h++) { var big = mk(NEEDS.canary, usage.STORAGE | usage.COPY_DST); device.queue.writeBuffer(big, NEEDS.canary - 4, new Uint32Array([1])); held.push(big); }
      var oom = await raceLost(device, device.popErrorScope());
      await raceLost(device, device.queue.onSubmittedWorkDone());
      held.forEach(function (b) { b.destroy(); });
      if (oom) { out.code = 'memory'; out.reason = 'The GPU could not hold 320 MB for the model (' + (oom.message || 'out of memory') + ').'; return out; }
      out.checks.push('Held 320 MB for the model');
      out.ok = true; out.code = 'ok';
      return out;
    } catch (err) {
      out.code = err && err.lost ? 'lost' : 'error';
      out.reason = (err && err.lost ? 'The GPU stopped during the test: ' : 'The GPU test failed: ') + String((err && err.message) || err) + where + '.';
      return out;
    } finally {
      try { if (device) device.destroy(); } catch (_) {}
    }
  }

  root.ArkvenGpuProbe = { probe: probe, selftest: selftest, limitProblem: limitProblem, NEEDS: NEEDS, REASONS: REASONS };

  /* In a worker: answer messages. Loaded anywhere else (tests), only the functions above exist. */
  if (typeof root.document === 'undefined' && typeof root.postMessage === 'function') {
    root.onmessage = function (event) {
      var d = (event && event.data) || {};
      if (d.cmd !== 'probe' && d.cmd !== 'selftest') return;
      var nav = root.navigator || {};
      var env = { deviceMemory: nav.deviceMemory, allowFallback: !!d.allowFallback };
      var run = d.cmd === 'probe' ? probe(nav.gpu, env) : selftest(nav.gpu, env, function (step) { root.postMessage({ type: 'progress', step: step }); });
      run.then(function (result) { root.postMessage({ type: 'done', result: result }); });
    };
  }
})(typeof self !== 'undefined' ? self : globalThis);
