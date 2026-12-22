# Browser support matrix (Arkven 7.1)

## What 7.0 changed: the GPU in WebKit

WebKit runs a watchdog on every WebGPU command buffer and ends its GPU process when one
is not finished about three seconds after it was committed. Until changeset 328314 (1
December 2026, [bug 333642](https://bugs.webkit.org/show_bug.cgi?id=333642)) that clock
also counts the time spent behind earlier buffers, so it is the amount of *queued* work
that matters. Afterwards `navigator.gpu` in that page or worker returns no adapter until
it is reloaded ([bug 331190](https://bugs.webkit.org/show_bug.cgi?id=331190), fixed in
changeset 327008). Safari 27.2 has both.

| Measured in WebKit 27.2 on a Mac runner, 2,427-token prompt | Result |
|---|---|
| WebLLM 0.2.89 as published | GPU process lost, no answer |
| WebLLM 0.2.89, paced | answered; longest piece 1.3 s, writing about 6.6 tokens a second |
| WebLLM 0.2.80, paced | answered; longest piece 0.6 s, writing about 4.4 tokens a second |
| Same page after a crash | no adapter |
| New worker after a crash | adapter returned |

So: prompts are read in pieces (`archiver-gpu-pace.js`), all GPU access is in workers that
can be replaced (`archiver-gpu-probe.js`, `archiver-worker.js`), and a lost GPU restarts
the model once before the CPU runtime takes over (`archiver-prep.js`).

A Mac cannot show an iPhone's memory limit. On a phone, Diagnostics → Test the GPU and one
answer marked "GPU" are the confirmation.

## What 5.7 changed, per browser

- **Search runs in the page, not through a server.** The browser sources (the
  list since 7.1 is in the README) are reached directly,
  each with its own deadline, and a static host is probed once per session
  rather than before every search. This is the path Safari, Edge and a
  github.io visitor takes.
- **Quiet mode is on by default.** The CPU runtime asks for about half the
  cores (four at most; three on a phone), preparation progress is painted at
  most four times a second, and idle work waits for a running answer. Settings
  → On-device model has the switch.
- **A released runtime says so.** A hidden tab, memory pressure or 2.5 minutes
  idle releases the runtime. The stored model files are kept, and the next
  question restarts from local storage with no download.
- **Streaming is plain text until the answer is complete**, so a long reply no
  longer re-parses its own markdown on every frame.

## 5.5 limits, stated plainly

- **Model identity is per runtime.** The status line says which runtime is
  running: `GPU (WebGPU)` or `CPU (WebAssembly)`. It names the model that is
  actually loaded, and says `No model loaded.` before a model starts.
- **The CPU runtime needs cross-origin isolation.** Without
  `SharedArrayBuffer` (no COOP/COEP, or the Pages bootstrap has not run yet),
  the CPU runtime is not started and the reason says so. The CPU path is not
  claimed to work without isolation.
- **Safari.** WebGPU availability varies by iOS and macOS version. The CPU path
  depends on the same isolation rules. Neither was tested on a real iPhone in
  5.5. The limits here are documented, not measured.
- **Weight downloads.** The first generative request downloads the model. Real
  weight downloads were not run in the 5.5 test environment.


Arkven picks a runtime per device at the moment a request first needs the
model. It does not start a model worker on page open in Safari. On other browsers,
only a previously cached model is restored after first paint; new downloads
wait for a request.

**Runtime choice (4.2, unchanged in 4.3):** WebLLM on WebGPU only when *all* of these pass,
otherwise wllama (llama.cpp → WebAssembly, CPU):

1. `navigator.gpu.requestAdapter()` returns an adapter (null or a throw → WASM);
2. the adapter is not a software fallback (`isFallbackAdapter`);
3. `maxStorageBufferBindingSize` and `maxBufferSize` are ≥ 128 MiB (the pinned
   Qwen 2.5 0.5B q4 build is WebLLM `low_resource_required`);
4. `navigator.deviceMemory`, where reported, is ≥ 2 GB;
5. a device created with those limits accepts a 64 MiB storage-buffer canary
   allocation without an out-of-memory error.

WASM is used only when `WebAssembly.validate()` accepts a minimal module (this
catches Edge "Enhanced security"/strict mode and locked-down profiles that
expose the object but refuse to compile). If neither runtime is usable, the
page shows what its cards, tools and Web found, labelled as not a written answer,
and gives the reason.

The whole probe result is visible in **Settings → Diagnostics** (or `#diag`,
or Ctrl/⌘+Shift+D).

## Versions assumed — verify before relying on them

| Fact | Assumed | Where to verify |
|---|---|---|
| Chrome/Edge desktop WebGPU | on by default since 113 (Win/macOS/ChromeOS); Linux still behind flags on many GPUs | chromestatus.com |
| Chrome Android WebGPU | since 121 on Android 12+ with Qualcomm/ARM GPUs | chromestatus.com |
| Safari WebGPU | on by default in **Safari 26** (macOS Tahoe 26, iOS/iPadOS 26, visionOS 26), released Sept 2025; off in Safari ≤ 18.x | WebKit / Safari 26 release notes |
| Firefox WebGPU | on by default on Windows since **141**; macOS (Apple Silicon) since ~145; Linux/Android still pending | Mozilla release notes |
| WebLLM | 0.2.89 (vendored) | `web/vendor/` |
| wllama | 3.6.1 (vendored, one `.wasm`; threads are used only if that build and `crossOriginIsolated` allow) | `web/vendor/` |
| Render free | 512 MB RAM, 0.1 CPU, spin-down after 15 min idle, ephemeral FS, no disks | render.com/docs/free |

## Matrix

| Browser | Runtime it normally gets | Threads (SharedArrayBuffer) | Notes |
|---|---|---|---|
| **Chrome desktop** (113+) | WebGPU | yes (COOP/COEP) | Best path. Linux often lacks an adapter → WASM. |
| **Edge desktop** (113+, Win/macOS) | WebGPU; WASM on D3D12 adapters under the 128 MiB binding limit | yes | *Enhanced security / strict mode* disables the WASM JIT; if `WebAssembly.validate` fails the UI says so and stays on instant tools. Sleeping/discarded tabs: a discarded tab reloads the page and the worker is recreated lazily on the next generative request; the `pagehide` handler already releases workers. Copilot sidebar/PWA windows may get a smaller storage quota — Diagnostics shows quota vs. usage. |
| **Firefox** (141+ Windows, macOS Apple Silicon) | WebGPU where enabled, else WASM | yes | Linux/Android: WASM. No `deviceMemory`. |
| **Safari macOS** 26+ | WebGPU if the probe passes, else WASM | yes (with COOP/COEP) | Safari ≤ 18: WASM. No `deviceMemory`, so the canary allocation is the memory check. ITP may evict Cache/OPFS storage after 7 days without a visit — the model then simply re-downloads with the normal progress UI; Diagnostics shows whether weights are cached. |
| **Safari iOS/iPadOS** 26+ (and *every* iOS browser — all are WebKit) | WebGPU if the probe passes, else WASM | yes | Per-tab memory ceiling: the default model is already the smallest tier (0.5B, ~400–490 MB), WASM context is capped at 2048 tokens with a q8 KV cache. Background tabs are throttled/suspended; generation resumes only when visible. iOS < 26: WASM. |
| **Android Chrome** 121+ | WebGPU on supported GPUs, else WASM | yes | Low-memory phones (deviceMemory < 2) go to WASM. |

## Cross-origin isolation

The server sends `Cross-Origin-Opener-Policy: same-origin` and
`Cross-Origin-Embedder-Policy: require-corp` (Safari does not implement
`credentialless`, so `require-corp` is the portable choice) plus
`Cross-Origin-Resource-Policy: same-origin` on everything it serves. Model
weights are fetched with `fetch()` (CORS mode) from Hugging Face / GitHub raw,
which send `Access-Control-Allow-Origin: *`, so they pass COEP. Set
`ARCHIVER_COEP=off` or `credentialless` to change this without a code edit.

On **GitHub Pages**, which cannot send response headers, a same-origin service
worker (`web/archiver-coi-sw.js`) stamps the same two headers on documents *and*
worker scripts, and the page reloads once on a browser's first visit. Desktop
Chrome and Edge need this too — they only expose `SharedArrayBuffer` in an
isolated page. See [PAGES.md](PAGES.md).

## Manual test checklist

Run on a fresh profile (or after "Remove the model files" in Diagnostics).

**Every browser**
- [ ] Web on, then "search the web for the history of the Silk Road": sources appear with links, and the answer leads with the fetched text.
- [ ] Search with the model loading in the background: the page still scrolls and the composer still accepts typing.
- [ ] Settings shows "Go easy on this device", on.
- [ ] Page opens; no model download starts until a generative prompt.
- [ ] Diagnostics opens from Settings, `#diag` and Ctrl/⌘+Shift+D; Escape closes; focus lands on Close.
- [ ] `Cross-origin isolated: true` in Diagnostics.
- [ ] A generative prompt shows the runtime (WebGPU/WASM) and reason in the audit trail.
- [ ] Reload → model loads from cache; Diagnostics lists cached stores.
- [ ] "Remove the model files" empties the stores; next prompt re-downloads with progress.
- [ ] Web search still answers; search with no evidence says so.
- [ ] DevTools console shows no CSP report-only violations for normal use.

**Edge**
- [ ] Search works on a static host with no server (github.io): the first search probes `api/search` once, later searches do not.
- [ ] While weights download, scroll the changelog and type in the composer: both stay responsive.
- [ ] Hide the tab for two minutes, come back: Diagnostics says the model was released, and the next question restarts it without a download.
- [ ] Windows, D3D12: Diagnostics shows adapter limits; a < 128 MiB binding routes to WASM with a reason.
- [ ] `edge://settings/privacy` → Enhanced security *Strict* → site not excepted: WASM validate false, one-line explanation, instant tools still work.
- [ ] Put tab to sleep (`edge://discards` → Discard), return, send a prompt: worker recreated, answer arrives.
- [ ] Installed as app / in sidebar: Diagnostics quota shown; model still downloads or explains quota.

**Safari macOS / iOS**
- [ ] WEB on, ask a question: Wikipedia results appear within about ten seconds, or the trail names the failure (*timeout*, *blocked*).
- [ ] Opening the page does not start a worker (Web Inspector → no worker listed).
- [ ] Cached model, iPhone: ask a generated question, then a search — the interface stays usable while the CPU runtime is loaded.
- [ ] Safari 26: WebGPU chosen when the probe passes; Safari 18: WASM with "does not expose WebGPU".
- [ ] iPhone: 0.5B model loads without the tab reloading; long chat stays within budget.
- [ ] Background the tab mid-generation, come back: generation completes or can be retried cleanly.
- [ ] After a restart/redeploy of the server the "Server storage was reset… your browser copy is intact" banner appears once.
