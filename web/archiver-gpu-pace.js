/* Arkven — keeps every piece of GPU work short.

   Why this exists. WebKit runs a watchdog on each WebGPU command buffer: if one has
   not finished about three seconds after it was committed, WebKit ends its own GPU
   process. Until WebKit changeset 328314 (1 December 2026) the clock also counted
   the time a buffer spent queued behind earlier ones, so it is the total amount of
   queued work that matters, not the size of any single step. Once the GPU process
   is gone the page loses its device and, until changeset 327008, navigator.gpu in
   that page answers null for good — which is what "Not available" meant in the old
   Diagnostics panel on an iPhone.
     https://bugs.webkit.org/show_bug.cgi?id=333642
     https://bugs.webkit.org/show_bug.cgi?id=331190

   WebLLM reads a prompt in one pass of up to its compiled chunk size (1024 or 2048
   tokens) and queues all of it before it waits. On a phone that is several seconds
   of work. This module cuts the same pass into short pieces, waits for the GPU after
   each one, and sizes the next piece from how long the last one really took. The
   key/value cache carries over between pieces, so the model reads the same prompt and
   produces the same answer.

   It is applied on every browser, so the code that runs on a phone is the code the
   desktop runs too; a fast GPU simply grows to large pieces after a few steps. */

export const PACE = {
  firstTokens: 16,     // the first piece, before anything has been measured
  minTokens: 8,
  maxTokens: 512,
  targetMs: 500,       // inside three seconds even if the next piece runs five times slower
  settle: 2            // the first pieces after a start also build the shaders, so a slow
                       // one says little about the speed of the next: hold, do not shrink
};

/* The next piece: aim at targetMs, never more than double, react at once when a piece
   ran long (heat, low-power mode, another app using the GPU). */
export function nextPiece(tokens, ms, pace) {
  const p = Object.assign({}, PACE, pace);
  const perToken = Math.max(ms, 0.05) / Math.max(1, tokens);
  const ideal = Math.floor(p.targetMs / perToken);
  const next = Math.min(ideal, tokens * 2, p.maxTokens);
  return Math.max(p.minTokens, next);
}

export function pacePrefill(pipeline, options) {
  const o = options || {};
  if (!pipeline || typeof pipeline.embedAndForward !== 'function' || !pipeline.device || !pipeline.tvm) {
    throw new Error('This WebLLM build has no prefill step to pace.');
  }
  if (pipeline.__arkvenPaced) return pipeline.__arkvenPaced;
  const forward = pipeline.embedAndForward.bind(pipeline);
  const cap = Math.max(1, pipeline.prefillChunkSize);
  const pace = Object.assign({}, PACE, o.pace);
  const state = { tokens: Math.min(pace.firstTokens, cap), settle: pace.settle, longestMs: 0, pieces: 0, readTokens: 0, readMs: 0 };

  pipeline.embedAndForward = async function (input, length, ...rest) {
    /* One token is a decode step, and image input cannot be cut: both go straight through. */
    if (length <= 1 || !input.every(part => Array.isArray(part))) return forward(input, length, ...rest);
    const ids = input.length === 1 ? input[0] : [].concat(...input);
    const tvm = pipeline.tvm;
    let logits = null;
    for (let at = 0; at < ids.length;) {
      if (typeof o.stopped === 'function' && o.stopped()) {
        /* A half-read prompt must not stay in the key/value cache for the next question. */
        if (typeof pipeline.resetChat === 'function') pipeline.resetChat();
        throw new DOMException('Stopped', 'AbortError');
      }
      const piece = ids.slice(at, at + Math.min(state.tokens, cap));
      const last = at + piece.length >= ids.length;
      const t0 = performance.now();
      tvm.beginScope();
      let out;
      try {
        out = await forward([piece], piece.length, ...rest);
        if (last) out = tvm.detachFromCurrentScope(out);
      } finally {
        tvm.endScope();
      }
      if (last) logits = tvm.attachToCurrentScope(out) || out;
      await pipeline.device.sync();
      const ms = performance.now() - t0;
      at += piece.length;
      state.pieces++;
      state.readTokens += piece.length;
      state.readMs += ms;
      state.longestMs = Math.max(state.longestMs, ms);
      if (piece.length >= 4) {
        const next = nextPiece(piece.length, ms, pace);
        const settling = state.settle > 0 && ms < 2000;
        if (state.settle > 0) state.settle--;
        state.tokens = Math.min(cap, settling ? Math.max(next, state.tokens) : next);
      }
      if (typeof o.onChunk === 'function') o.onChunk({ tokens: piece.length, ms, done: at, total: ids.length });
    }
    return logits;
  };
  pipeline.__arkvenPaced = state;
  return state;
}
