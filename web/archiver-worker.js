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
  }
  return out;
};

self.onmessage = (event) => {
  const data = event.data;
  if (data && data.arkven === 'port') {
    port = data.port;
    pace = data.pace || {};
    return;
  }
  handler.onmessage(event);
};
