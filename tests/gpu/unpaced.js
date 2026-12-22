/* Test only, served by serve.mjs next to the site and never part of it: the stock runtime
   without Arkven's pacing, reading a long prompt in one go. That is what makes WebKit end
   its GPU process, so this is the real fault and not an imitation of it. */
import { MLCEngine, prebuiltAppConfig } from './static/vendor/web-llm-0.2.89.js';
const rd = GPUAdapter.prototype.requestDevice;
GPUAdapter.prototype.requestDevice = async function (d) {
  const device = await rd.call(this, d);
  device.lost.then((i) => postMessage('lost: ' + i.reason + ' ' + i.message));
  return device;
};
self.onmessage = async ({ data }) => {
  try {
    const engine = new MLCEngine({ appConfig: { model_list: [prebuiltAppConfig.model_list.find((r) => r.model_id === data.id)], cacheBackend: 'cache' } });
    await engine.reload(data.id, { context_window_size: 4096 });
    const t = performance.now();
    const r = await engine.chat.completions.create({ messages: [{ role: 'user', content: data.prompt }], max_tokens: 8 });
    await new Promise((x) => setTimeout(x, 1500));
    postMessage('survived: read ' + r.usage.prompt_tokens + ' tokens in ' + Math.round(performance.now() - t) + ' ms');
  } catch (e) { setTimeout(() => postMessage('error: ' + (e && e.message)), 1500); }
};
