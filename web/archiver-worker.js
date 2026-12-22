/* The GPU model worker. Same-origin, version-pinned runtime; only model files come from
   other hosts.

   WebLLM's own handler does the inference. Around it, this file adds the three things
   a phone needs (see archiver-gpu-pace.js for the reasons):

   * prompts are read in short pieces, so no queue of GPU work outlives WebKit's timer;
   * a lost GPU is reported to the page the moment it happens. WebLLM only logs it, and
     a read that was waiting for the GPU can then wait for ever;
   * reading progress is reported, so the page can show it.

   The page talks to WebLLM over the worker's normal messages. Everything Arkven-specific
   goes over a separate MessagePort, handed over in the first message, so neither side
   has to guess whose message it is looking at. */
import { WebWorkerMLCEngineHandler } from './vendor/web-llm-0.2.89.js';
import { pacePrefill } from './archiver-gpu-pace.js';

let port = null;
let pace = {};
const tell = (message) => { try { if (port) port.postMessage(message); } catch (_) {} };

if (typeof GPUAdapter !== 'undefined') {
  const requestDevice = GPUAdapter.prototype.requestDevice;
  GPUAdapter.prototype.requestDevice = async function (descriptor) {
    const device = await requestDevice.call(this, descriptor);
    device.lost.then((info) => tell({ type: 'lost', reason: (info && info.reason) || 'unknown', message: (info && info.message) || '' }));
    device.addEventListener('uncapturederror', (event) => tell({ type: 'gpu-error', message: String((event.error && event.error.message) || event.error) }));
    return device;
  };
}

const handler = new WebWorkerMLCEngineHandler();
const engine = handler.engine;
const reload = engine.reload.bind(engine);
engine.reload = async (...args) => {
  const out = await reload(...args);
  const pipelines = engine.loadedModelIdToPipeline;
  if (!pipelines || !pipelines.size) throw new Error('WebGPU model did not finish loading.');
  for (const pipeline of pipelines.values()) {
    /* Never run unpaced: if this build cannot be paced, starting fails and the page
       moves to the CPU runtime. */
    pacePrefill(pipeline, {
      pace,
      stopped: () => engine.interruptSignal === true,
      onChunk: (c) => tell({ type: 'read', done: c.done, total: c.total, tokens: c.tokens, ms: Math.round(c.ms) })
    });
    await rehearse(pipeline);
  }
  return out;
};

/* The first pass through the model also builds the GPU's own version of every shader,
   which took over a second in WebKit. Doing it here, on a few throwaway tokens, makes it
   part of loading and not of the reader's first question, and leaves the pacing with a
   measured speed to start from. */
async function rehearse(pipeline) {
  const ids = Array.from({ length: 96 }, (_, i) => 100 + i);
  const tvm = pipeline.tvm;
  tvm.beginScope();
  try {
    await pipeline.embedAndForward([ids], ids.length);
    await pipeline.embedAndForward([[100]], 1);
    await pipeline.device.sync();
  } finally { tvm.endScope(); }
  pipeline.resetChat();
}

self.onmessage = (event) => {
  const data = event.data;
  if (data && data.arkven === 'port') {
    port = data.port;
    pace = data.pace || {};
    return;
  }
  handler.onmessage(event);
};
