/* Arkven — client diagnostics and storage-reset notice.

   Opens with #diag in the URL, Ctrl/Cmd+Shift+D, or the "Diagnostics" button
   in Settings. Prints what a bug report needs: browser, WebGPU adapter info and
   limits, WebAssembly features, cross-origin isolation, storage quota/usage,
   cached model bytes. Nothing here is sent anywhere; "Copy" puts the report on
   the clipboard for the user to paste.

   Deliberately passive on page open: it never requests a GPU device, never
   starts a model worker (Safari hotfix rule) and only runs the probes when the
   panel is opened. 7.0: it asks about the GPU from a new worker, never from this
   page (on Safari a page that lost its GPU is told "none" from then on), says which
   of the possible reasons it is, and has a test to run. The only work on load is one cheap /api/health read that
   compares the server's database stamp with the one this browser last saw. */
(function () {
  'use strict';

  const SEEN_KEY = 'archiver.server.db_created_at';
  let lastReset = '';
  let server = null;
  let panel = null;
  let probe = null;       // the last GPU check
  let lastTest = null;    // the last self-test

  const SIMD = new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11]);
  const THREADS = new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,5,4,1,3,1,1,10,11,1,9,0,65,0,254,16,2,0,26,11]);
  const BASIC = new Uint8Array([0,97,115,109,1,0,0,0]);

  const fmtBytes = (n) => {
    if (!(n >= 0)) return 'unknown';
    const u = ['B', 'KB', 'MB', 'GB', 'TB']; let i = 0;
    while (n >= 1024 && i < u.length - 1) { n /= 1024; i++; }
    return n.toFixed(i ? 1 : 0) + ' ' + u[i];
  };
  const safe = (fn, dflt) => { try { return fn(); } catch (_) { return dflt; } };

  function browserName() {
    const ua = navigator.userAgent || '';
    const brands = safe(() => (navigator.userAgentData && navigator.userAgentData.brands) || [], []);
    const brand = brands.map((b) => b.brand + ' ' + b.version).filter((b) => !/Not.?A.?Brand|Chromium/i.test(b)).join(', ');
    const ios = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    let name = brand;
    if (!name) {
      const m = ua.match(/Edg\/([\d.]+)/) || ua.match(/Firefox\/([\d.]+)/) || ua.match(/Chrome\/([\d.]+)/);
      if (/Edg\//.test(ua)) name = 'Edge ' + m[1];
      else if (/Firefox\//.test(ua)) name = 'Firefox ' + m[1];
      else if (/Chrome\//.test(ua) && !/CriOS/.test(ua)) name = 'Chrome ' + m[1];
      else if (/Safari\//.test(ua)) name = 'Safari ' + ((ua.match(/Version\/([\d.]+)/) || [])[1] || '');
      else name = 'Unknown browser';
    }
    return { name, ios, ua };
  }

  const G = () => safe(() => window.Archiver.gpu, null);
  async function gpuInfo() {
    if (!G()) return { ok: false, code: 'error', reason: 'The app did not start, so the GPU could not be checked.' };
    return G().check();
  }
  const mac = () => navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;
  const place = () => (/iPhone|Android.*Mobile/.test(navigator.userAgent) ? 'phone' : /iPad|Android/.test(navigator.userAgent) || mac() ? 'tablet' : 'computer');
  /* Safari reports a frozen iOS version, so only the device is named. */
  const device = (b) => (/iPhone/.test(b.ua) ? ' on iPhone' : b.ios ? ' on iPad' : '');

  /* What is true about the GPU right now, as one line and one reason. */
  function gpuVerdict(engine, probe) {
    const prep = engine.prep || {};
    const ready = engine.aiState === 'ready';
    if (ready && engine.backend === 'webgpu') return { line: 'The model is running on this ' + place() + '’s GPU.', why: '' };
    const reason = prep.gpuReason || '';
    if (ready) {
      return { retry: true, line: 'The model is running on the CPU, not the GPU.',
        why: reason || (probe && !probe.ok ? probe.reason : probe ? 'The GPU answers now, so trying it again may work.' : '') };
    }
    if (reason) return { retry: true, line: 'The GPU is not being used.', why: reason };
    if (!probe) return { line: 'Checking the GPU…', why: '' };
    if (!probe.ok) return { line: 'The GPU is not available to this page.', why: probe.reason };
    const busy = /checking|downloading|verifying|initializing/.test(prep.phase || '');
    return { line: 'The GPU is available.', why: busy ? 'The model is being loaded onto it now.' : 'The model is not loaded yet. It starts with your first question.' };
  }

  function wasmInfo() {
    const has = typeof WebAssembly === 'object';
    return {
      available: has,
      compiles: has && safe(() => WebAssembly.validate(BASIC), false),
      simd: has && safe(() => WebAssembly.validate(SIMD), false),
      threads: has && safe(() => WebAssembly.validate(THREADS), false) && typeof SharedArrayBuffer === 'function',
      sharedArrayBuffer: typeof SharedArrayBuffer === 'function',
      hardwareConcurrency: navigator.hardwareConcurrency || 'unknown',
      deviceMemory: navigator.deviceMemory ? navigator.deviceMemory + ' GB (hint)' : 'not reported (Safari/Firefox never report it)'
    };
  }

  async function storageInfo() {
    const out = { persisted: 'unknown', quota: 'unknown', usage: 'unknown', caches: [], opfs: [] };
    try {
      if (navigator.storage && navigator.storage.estimate) {
        const e = await navigator.storage.estimate();
        out.quota = fmtBytes(e.quota); out.usage = fmtBytes(e.usage);
      }
      if (navigator.storage && navigator.storage.persisted) out.persisted = await navigator.storage.persisted();
    } catch (_) {}
    try {
      if (self.caches) {
        for (const name of await caches.keys()) {
          const c = await caches.open(name);
          const keys = await c.keys();
          out.caches.push(name + ' (' + keys.length + ' entries)');
        }
      }
    } catch (_) {}
    try {
      if (navigator.storage && navigator.storage.getDirectory) {
        const root = await navigator.storage.getDirectory();
        for await (const [name, handle] of root.entries()) {
          let size = '';
          if (handle.kind === 'file') { try { size = ' ' + fmtBytes((await handle.getFile()).size); } catch (_) {} }
          out.opfs.push(name + size);
        }
      }
    } catch (_) {}
    return out;
  }

  function summary() {
    const b = browserName();
    const w = wasmInfo();
    const engine = safe(() => window.Archiver.status(), null) || {};
    const prep = engine.prep || {};
    const ready = engine.aiState === 'ready';
    const isolated = window.crossOriginIsolated === true;
    const rows = [];
    const add = (state, label, detail) => rows.push({ state, label, detail });
    add(ready ? 'on' : prep.phase === 'failed' ? 'warn' : '', 'Model', ready ? engine.modelPretty + ' on the ' + (engine.backend === 'wasm' ? 'CPU' : 'GPU')
      : (prep.error && prep.error.message) || prep.reason || 'Not loaded');
    add(isolated ? 'on' : 'warn', 'CPU runtime', !w.available ? 'This browser has no WebAssembly'
      : isolated ? 'Available' + (w.simd ? '' : ', without SIMD, so slower') : 'Not available: the page is not isolated yet. Reload once.');
    add(prep.durable === false ? 'warn' : 'on', 'Storage', prep.durable === false ? 'This browser will not keep the model after this visit' : 'The model is kept between visits');
    add(navigator.onLine === false ? 'warn' : 'on', 'Connection', navigator.onLine === false ? 'Offline' : 'Online');
    add('', 'Browser', b.name + device(b));
    if (server) add('on', 'Server', 'Reachable' + (lastReset ? '. Its storage was reset recently; your browser copy is safe' : ''));
    return rows;
  }

  async function report() {
    const b = browserName();
    const engine = safe(() => window.Archiver && window.Archiver.status && window.Archiver.status(), null);
    const lines = [];
    const push = (k, v) => lines.push(k + ': ' + (typeof v === 'object' ? JSON.stringify(v) : v));
    push('Arkven', (window.Archiver && window.Archiver.version) || 'unknown');
    push('Browser', b.name + (b.ios ? ' (iOS/iPadOS WebKit)' : ''));
    push('User agent', b.ua);
    push('Secure context', window.isSecureContext);
    push('Cross-origin isolated', window.crossOriginIsolated === true);
    push('Visibility', document.visibilityState);
    push('Online', navigator.onLine);
    push('Data saver', safe(() => !!navigator.connection.saveData, false));
    push('GPU check', probe || await gpuInfo());
    push('GPU state', safe(() => { const g = G().state(); return { code: g.code, reason: g.reason, lastError: g.lastError, ledger: g.ledger, context: g.context }; }, 'unknown'));
    if (lastTest) push('GPU test', lastTest);
    push('WebAssembly', wasmInfo());
    push('Storage', await storageInfo());
    let info = null;
    try { info = window.Archiver && window.Archiver.diagnostics ? await window.Archiver.diagnostics() : null; } catch (_) {}
    if (info) {
      push('Runtime', info.runtime);
      push('Preparation', info.preparation);
      push('Model files', (info.storage && info.storage.entries) || []);
      push('Manifest', (info.storage && info.storage.manifest) || {});
    }
    if (engine) push('Engine', engine);
    if (lastReset) push('Server storage reset seen', lastReset);
    return lines.join('\n');
  }

  async function clearModelFiles() {
    if (window.Archiver && typeof window.Archiver.clearModelFiles === 'function') {
      await window.Archiver.clearModelFiles();
      return true;
    }
    return false;
  }

  function clearLocalChats() {
    let removed = 0;
    try {
      for (const key of Object.keys(localStorage)) {
        if (/^archiver_(sessions_v3|msgs_v3_.+|active_sid_v3)$/.test(key)) {
          localStorage.removeItem(key);
          removed++;
        }
      }
    } catch (_) {}
    return removed;
  }

  function el(tag, attrs, text) {
    const e = document.createElement(tag);
    for (const k in attrs || {}) e.setAttribute(k, attrs[k]);
    if (text) e.textContent = text;
    return e;
  }

  /* The self-test: real arithmetic, five seconds of work in short pieces, room for the
     model. It holds memory of its own, so a loaded model is let go first. */
  async function runTest(box, button, refresh) {
    const A = window.Archiver;
    const st = safe(() => A.status(), {});
    if (/checking|downloading|verifying|initializing/.test((st.prep || {}).phase || '')) {
      box.textContent = 'The model is loading. Run the test when it has finished.';
      return;
    }
    button.disabled = true;
    const say = (t) => { box.textContent = t + '…'; };
    say('Starting');
    try {
      if (st.aiState === 'ready') await A.unload('memory');
      lastTest = await A.gpu.selftest(say);
    } catch (e) { lastTest = { ok: false, code: 'error', reason: String((e && e.message) || e), at: Date.now() }; }
    button.disabled = false;
    button.textContent = 'Test the GPU again';
    paintTest(box);
    refresh();
  }

  function paintTest(box) {
    const t = lastTest;
    box.textContent = '';
    if (!t) return;
    const b = browserName();
    box.append(el('b', { class: 'head ' + (t.ok ? 'good' : 'bad') }, t.ok ? 'GPU test passed' : 'GPU test failed'));
    const list = el('ul');
    for (const c of t.checks || []) list.append(el('li', {}, c));
    if (t.speed) list.append(el('li', {}, 'Speed: ' + t.speed + ' billion operations a second'));
    if (!t.ok) list.append(el('li', {}, t.reason));
    box.append(list, el('p', { class: 'stamp' }, 'Arkven ' + ((window.Archiver && window.Archiver.version) || '') + ' · ' + b.name + device(b)
      + ' · ' + new Date(t.at || Date.now()).toLocaleString()));
  }

  async function open() {
    if (panel) { panel.remove(); panel = null; }
    const back = document.activeElement;
    const sheet = panel = el('div', { class: 'sheet on', id: 'archiverDiag' });
    const inner = el('div', { class: 'sheet-in', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'diagTitle' });
    const head = el('header', { class: 'sheet-head' });
    const close = el('button', { type: 'button', class: 'icon-btn', 'aria-label': 'Close diagnostics' });
    close.innerHTML = '<svg aria-hidden="true"><use href="#i-x"/></svg>';
    head.append(el('h2', { id: 'diagTitle' }, 'Diagnostics'), close);
    const body = el('div', { class: 'sheet-body' });

    const card = el('section', { class: 'gpu-card' });
    const verdict = el('p', { class: 'verdict', role: 'status' }), why = el('p', { class: 'why' }), chip = el('p', { class: 'chipline' });
    const test = el('button', { type: 'button', class: 'btn sm primary', id: 'gpuTest' }, lastTest ? 'Test the GPU again' : 'Test the GPU');
    const again = el('button', { type: 'button', class: 'btn sm', id: 'gpuAgain' }, 'Try the GPU again');
    const acts = el('div', { class: 'row-btns' });
    acts.append(test, again);
    const result = el('div', { class: 'gpu-test', id: 'gpuResult', role: 'status' });
    result.hidden = !lastTest;
    paintTest(result);
    card.append(verdict, why, chip, acts, result);

    const list = el('div', { class: 'diag-list', role: 'list' });
    const raw = el('details', { class: 'diag-raw' });
    const pre = el('pre', { tabindex: '0' }, 'Collecting…');
    raw.append(el('summary', {}, 'Everything, as text'), pre);
    const row = el('div', { class: 'row-btns' });
    const copy = el('button', { type: 'button', class: 'btn sm' }, 'Copy the report');
    const clear = el('button', { type: 'button', class: 'btn sm danger' }, 'Remove the model files');
    row.append(copy, clear);
    body.append(card, list, row, raw);
    inner.append(head, body);
    sheet.append(inner);

    const paint = () => {
      if (panel !== sheet) return;
      const v = gpuVerdict(safe(() => window.Archiver.status(), {}), probe);
      verdict.textContent = v.line;
      why.textContent = v.why; why.hidden = !v.why;
      again.hidden = !v.retry;
      const g = probe && probe.gpu;
      chip.hidden = !g;
      if (g) chip.textContent = [g.description || [g.vendor, g.architecture].filter(Boolean).join(' ') || 'GPU', g.f16 ? 'half precision' : 'no half precision', 'buffers up to ' + fmtBytes(g.limits.maxBufferSize)].join(' · ');
      list.textContent = '';
      for (const r of summary()) {
        const it = el('div', { class: 'diag-row', role: 'listitem' });
        it.append(el('span', { class: 'dot ' + r.state }), el('b', {}, r.label), el('span', {}, r.detail));
        list.append(it);
      }
    };
    const refresh = async () => { paint(); pre.textContent = await report(); };
    paint();
    document.body.appendChild(sheet);
    close.focus({ preventScroll: true });
    const unsubscribe = safe(() => window.ArchiverPrep.subscribe(paint), null);

    const done = () => {
      if (unsubscribe) unsubscribe();
      sheet.remove();
      if (panel === sheet) panel = null;
      if (location.hash === '#diag') history.replaceState(null, '', location.pathname + location.search);
      try { if (back && back.focus) back.focus({ preventScroll: true }); } catch (_) {}
    };
    close.onclick = done;
    sheet.addEventListener('click', (e) => { if (e.target === sheet) done(); });
    sheet.addEventListener('keydown', (e) => { if (e.key === 'Escape') { e.stopPropagation(); done(); } });
    test.onclick = () => { result.hidden = false; runTest(result, test, refresh); };
    again.onclick = async () => {
      again.disabled = true;
      try { await window.Archiver.gpu.retry(); } catch (_) {}
      again.disabled = false;
      probe = safe(() => G().state().last, probe) || probe;
      refresh();
    };
    copy.onclick = async () => {
      try { await navigator.clipboard.writeText(await report()); copy.textContent = 'Copied'; }
      catch (_) { raw.open = true; copy.textContent = 'Select the text below'; }
    };
    clear.onclick = async () => {
      if (!confirm('Remove the downloaded model from this browser? Chats and settings are kept. It downloads again when it is needed.')) return;
      clear.textContent = (await clearModelFiles()) ? 'Removed' : 'Nothing to remove';
      refresh();
    };
    probe = await gpuInfo();
    refresh();
  }

  async function checkServerReset() {
    try {
      const r = await fetch(new URL('api/health', document.baseURI).href, { cache: 'no-store', credentials: 'same-origin' });
      if (!r.ok) return;
      const h = await r.json();
      server = h;
      const stamp = String(h.db_created_at || '');
      if (!stamp) return;
      const seen = localStorage.getItem(SEEN_KEY);
      const hadLocal = Object.keys(localStorage).some((k) => /^archiver_(sessions|msgs)_v\d/.test(k));
      if (seen && seen !== stamp && hadLocal) lastReset = new Date().toISOString();
      localStorage.setItem(SEEN_KEY, stamp);
    } catch (_) {}
  }

  function wire() {
    if (location.hash === '#diag' || /[?&]diag\b/.test(location.search)) open();
    window.addEventListener('hashchange', () => { if (location.hash === '#diag') open(); });
    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'D' || e.key === 'd')) { e.preventDefault(); open(); }
    });
    const btn = document.getElementById('openDiagnostics');
    if (btn) btn.addEventListener('click', open);
    setTimeout(checkServerReset, 1500);
  }

  window.ArchiverDiag = { open, report, clearModelFiles, clearLocalChats };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wire); else wire();
})();
