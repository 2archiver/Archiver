/* Arkven — the page's side of the GPU.

   Three jobs, none of which touch navigator.gpu on this page:

   * ask a throw-away worker what the GPU can do (archiver-gpu-probe.js), and ask a
     second new one before believing "no GPU", because Safari's GPU process needs a
     moment to come back after it has stopped;
   * keep a small ledger in localStorage, so a phone that closes the whole tab while
     the model starts is not sent round the same loop on every visit;
   * say how big the model's working memory should be on this device.

   Exposed as globalThis.ArkvenGpu. */
(function (root) {
  'use strict';

  var LEDGER_KEY = 'archiver.gpu.v1';
  var PROBE_WORKER = 'static/archiver-gpu-probe.js';
  var MAX_CRASHES = 2;
  var timing = { attemptMs: 5000, gapMs: 700, selftestMs: 60000 };

  function url(p) {
    try { return new URL(p, root.document && root.document.baseURI).href; } catch (_) { return '/' + p; }
  }
  function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function appleMobile() {
    var nav = root.navigator || {};
    return /iPad|iPhone|iPod/.test(String(nav.userAgent || '')) || (nav.platform === 'MacIntel' && nav.maxTouchPoints > 1);
  }

  /* One job in one new worker. Resolves with the worker's result, always. */
  function runWorker(cmd, limitMs, onStep) {
    return new Promise(function (resolve) {
      var worker = null;
      var timer = null;
      var done = false;
      function finish(result) {
        if (done) return;
        done = true;
        clearTimeout(timer);
        try { if (worker) worker.terminate(); } catch (_) {}
        resolve(result);
      }
      if (typeof root.Worker !== 'function') {
        finish({ ok: false, code: 'no-worker', reason: 'This browser has no background workers, and WebGPU models run in one.' });
        return;
      }
      try { worker = new root.Worker(url(PROBE_WORKER)); } catch (e) {
        finish({ ok: false, code: 'error', reason: 'The GPU check could not start a worker: ' + ((e && e.message) || e) + '.' });
        return;
      }
      timer = setTimeout(function () {
        finish({ ok: false, code: 'timeout', reason: 'The GPU did not answer within ' + Math.round(limitMs / 1000) + ' seconds.' });
      }, limitMs);
      worker.onmessage = function (event) {
        var d = (event && event.data) || {};
        if (d.type === 'progress') { if (onStep) onStep(d.step); }
        else if (d.type === 'done') finish(d.result);
      };
      worker.onerror = function (event) {
        finish({ ok: false, code: 'error', reason: 'The GPU check could not run: ' + ((event && event.message) || 'its file did not load') });
      };
      worker.postMessage({ cmd: cmd });
    });
  }

  var last = null;      // the newest verdict, for Diagnostics
  async function check() {
    var verdict = await runWorker('probe', timing.attemptMs);
    var tries = 1;
    /* "No adapter", an error or silence can be a GPU process that is just restarting. */
    if (!verdict.ok && /^(no-adapter|timeout|error|lost)$/.test(verdict.code)) {
      await sleep(timing.gapMs);
      verdict = await runWorker('probe', timing.attemptMs);
      tries++;
    }
    verdict.tries = tries;
    verdict.at = Date.now();
    last = verdict;
    return verdict;
  }

  async function selftest(onStep) {
    var result = await runWorker('selftest', timing.selftestMs, onStep);
    result.at = Date.now();
    if (result.ok) last = Object.assign({}, last, { ok: true, code: 'ok', reason: '', gpu: result.gpu, f16: result.f16, at: result.at });
    return result;
  }

  /* ---- ledger -------------------------------------------------------------
     { v, open: { what, at, id }, crashes, stop: { code, reason, at }, ran: at }
     `open` is written before the GPU starts something heavy and removed after it. If
     a page opens and finds one left behind, the browser closed the previous page in
     the middle of it. A Web Lock with the same id tells that apart from another tab
     that is simply still working. */
  function read() { try { return JSON.parse(root.localStorage.getItem(LEDGER_KEY)) || {}; } catch (_) { return {}; } }
  function write(l) { try { root.localStorage.setItem(LEDGER_KEY, JSON.stringify(l)); } catch (_) {} }
  var release = null;

  function begin(what) {
    end();
    var id = Math.random().toString(36).slice(2);
    var l = read();
    l.open = { what: what, at: Date.now(), id: id };
    write(l);
    try {
      var locks = root.navigator && root.navigator.locks;
      if (locks) locks.request('arkven-gpu-' + id, function () { return new Promise(function (r) { release = r; }); }).catch(function () {});
    } catch (_) {}
  }
  function end() {
    var l = read();
    if (l.open) { delete l.open; write(l); }
    if (release) { release(); release = null; }
  }
  /* The model produced text on the GPU: whatever happened before is over. */
  function worked() {
    var l = read();
    if (l.crashes || l.stop || !l.ran || Date.now() - l.ran > 3600000) { l.crashes = 0; delete l.stop; l.ran = Date.now(); write(l); }
  }
  function stopped(code, reason) {
    var l = read();
    l.stop = { code: code, reason: String(reason || '').slice(0, 300), at: Date.now() };
    write(l);
  }
  function forgive() { var l = read(); l.crashes = 0; delete l.stop; delete l.open; write(l); }
  function blocked() {
    var l = read();
    return (l.crashes || 0) >= MAX_CRASHES
      ? 'The browser closed this page ' + l.crashes + ' times in a row while the GPU was working on the model, so the CPU runtime is used instead.' : '';
  }
  var settled = (async function () {
    var l = read();
    if (!l.open) return;
    try {
      var locks = root.navigator && root.navigator.locks;
      if (locks && typeof locks.query === 'function') {
        var name = 'arkven-gpu-' + l.open.id;
        var q = await locks.query();
        if ((q.held || []).some(function (k) { return k.name === name; })) return;   // another tab, alive
      }
    } catch (_) {}
    l = read();
    if (!l.open) return;
    l.crashes = (l.crashes || 0) + 1;
    l.stop = { code: 'page-closed', reason: 'The browser closed the page while the GPU was ' + (l.open.what === 'answer' ? 'writing an answer.' : 'starting the model.'), at: l.open.at };
    delete l.open;
    write(l);
  })();
  if (root.addEventListener) root.addEventListener('pagehide', end);

  root.ArkvenGpu = {
    check: check, selftest: selftest, last: function () { return last; },
    begin: begin, end: end, worked: worked, stopped: stopped, forgive: forgive, blocked: blocked, ledger: read,
    ready: function () { return settled; },
    /* A phone's browser closes a tab that uses too much memory. Half the context
       halves the model's working memory there. */
    small: function () {
      var nav = root.navigator || {};
      if (appleMobile()) return true;
      if (nav.userAgentData && typeof nav.userAgentData.mobile === 'boolean') return nav.userAgentData.mobile;
      try { return !!(root.matchMedia && root.matchMedia('(any-pointer: coarse) and (hover: none)').matches); } catch (_) { return false; }
    },
    timing: timing
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);
