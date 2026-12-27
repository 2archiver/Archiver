## 7.2 — 2026-12-27

**Better notes for the same model.** The model is the same, Qwen 2.5 0.5B Instruct. Engine, preparation controller and shell cache are **7.2**.

### Finding the part that answers
- For a question the page now reads up to three whole Wikipedia articles and their fact boxes, cuts them and any nearby cards into pieces, and scores every piece against the question: which of its words appear and how rare they are, whether it holds the kind of thing asked for (a person, a date, a number), and where it stands in the article. Before, it took passages from one article.
- The model gets about 500 characters of notes and a shorter instruction, where it used to get about 1,000. On 60 public questions the shorter form was no worse and took about half the time.
- Single facts from Wikidata cover more kinds (inventor, composer, language, symbol, highest point and others). The entry has to be the thing asked about: "the capital of Alabama" no longer lands on Jefferson County, Alabama.
- Questions about code are looked up on **Stack Overflow**, through its public API, and the code is passed on as it was written.

### Taking a question apart
- Two questions in one message are looked up one after the other, and the second knows what the first found.
- A fact inside a question ("when was the author of Dune born") is looked up first.
- For a sum told as a story the model says what is asked and writes one line of arithmetic, and the page works it out. The page refuses a line with numbers that are not in the story.

### Your earlier chats
- A question about you ("when is my exam") is answered from what you wrote in an earlier chat in this browser. Nothing from those chats goes into a web search, and Settings has a switch.

### Cards
- **2,128 cards, none repeated.** 997 are new: every country, the US states, the elements, Australia, history, people, animals, space, books, films, games, sport, faith, food and science. Each one cites the Wikipedia article it was checked against; `tests/live/check-cards.mjs` looks up every number, date and name in it.
- 430 of the 1,561 cards in 7.1 were exact copies of 20 others, added in September. They are gone.

### Start page
- The suggested questions are gone, with their code. The page shows the name, the state of the model and the message box.

### Tests
- Compared with 7.1 on the same day, with the same model on GitHub's CPU runners, on questions neither version was tuned on, each scored the first time it was asked:

| Questions | 7.1 | 7.2 |
|---|---|---|
| 55 everyday questions, Web on | 41 | 43 |
| the same 55, Web off | 31 | 40 |
| 100 from Natural Questions, Web on | 24 | 24 |
| 40 story sums from SVAMP | 19 | 19 |

- With Web on the two are level: a point or two is chance. The gains are with Web off, where the new cards help, and in the wait. The first word came after 19 seconds instead of 28 on the public questions, with prompts of about 380 tokens instead of 710.
- Of the 55, those that need two lookups went from 2 to 5 of 7. The six everyday sums, asked with Web on and off, went from 6 to 10 of 12. The public sums did not improve.
- Ten questions about code, written along with the Stack Overflow lookup and so not a fair test: 4 for 7.1, 8 for 7.2.
- **Tried and left out.** Asking the model for the same sum three or five times did not help. A small reranker and an embedding model each found about 4 more answers in 100, for 36 MB more to download and 4 to 6 seconds more a question.
- **What the model still gets wrong.** It can take the wrong name or date from a right article (it gave the 1842 eruption of Mount St. Helens and not 1980), and it misreads about half of the harder story sums. An answer to a code question is short and can leave out part of the code.
- In WebKit on a Mac, both as itself and with an iPhone's screen and name, the new page loaded the model on the GPU and answered a short and a long prompt there. The last step of that check, which crashes the GPU on purpose, closed the test's own page, as it did in 7.1, so the check as a whole still fails. It has not been run on a real iPhone.

## 7.1 — 2026-12-23

**The model writes every answer, and it has much more to work from.** The model is the same, Qwen 2.5 0.5B Instruct. Engine, preparation controller and shell cache are **7.1**.

### No more instant answers
- A stored card, a sum, a greeting or a repeated question used to be answered without the model. Now the page gathers the material and the model writes from it, on the GPU where there is one. The answer cache is gone.
- The model starts loading while the sources are being fetched. If the GPU is not available the same model writes on the CPU, and if no model can run at all the page shows what it found and says that it is not a written answer.
- `teach:`, `forget:` and "what have you learned" are commands, not questions, and still act at once.

### More of the web
- **Whole Wikipedia articles**, cut down to the passages about the question, instead of the first lines; general web search through **Mwmbl**; single facts from **Wikidata**; definitions from **Wiktionary**; weather from **Open-Meteo**; exchange rates from **Frankfurter**; news from Wikipedia's news lists, then Hacker News; the README of a GitHub project.
- All of them are asked straight from the browser, without a key and without a proxy. A link to a site that does not let other pages read it gets that answer, and a request to paste the text.
- **Web is on until it is turned off**, and the first lookup says so. Offline, the button says Offline and nothing is sent.

### Tools
- Sums, percentages, dates, time zones, units and letter counts are worked out by the page and handed to the model.
- The page chooses the tool. In a test of 20 messages the model chose right 6 times and the page's rules 17 times (`tests/live/pick.mjs`).
- What comes back from the web is quoted text: it is stripped of markup and chat markers, never chooses a tool and is never followed to another address.

### Checks on what the model wrote
- An answer that leaves out a tool's result, or holds a number or a date that is not in its sources, is written again once. After that a tool's own line replaces it, or the answer names what does not match.
- Sentences that share almost nothing with the sources are taken out, and a model that starts to repeat itself is stopped.
- Every source is listed under the answer. A card opens in place, so the answer can be compared with it.

### Tests
- `tests/live/ask.mjs` asks the built page real questions with the real model and the real web, and looks for the key facts in the answer. Three sets of new questions, each scored the first time it was asked and before anything it showed was fixed: 20 of 24, 15 of 22 and 18 of 20. Version 7.0, as it shipped with Web off, got 8, 8 and 12. The first set, which the prompts were tuned on, went from 23 to 38 of 41.
- **What the model still gets wrong.** It can pick the wrong name or date from an article (it said Elisha Gray invented the telephone), join two true facts into a false sentence, leave details out, and fail sums told as a story ("all but 9 run away").
- `tests/tools.js` covers the tools and hostile or broken sources.
- The WebKit check now crashes the GPU with the stock runtime and a long prompt, which is Safari's real fault, and expects the next answer on the GPU. It has not completed yet: GitHub had no Mac free for it.
- The GPU test in Diagnostics says how far it got if the GPU stops during it.

## 7.0 — 2026-12-23

**Archiver is now Arkven.** New name, new site, and a fix for running the model on the GPU in Safari. Engine, preparation controller and shell cache are **7.0**. Chats, settings and downloaded weights carry over: every storage key keeps its old name.

### The GPU in Safari
- **Cause.** WebKit ends its GPU process when a command buffer is not finished about three seconds after it was committed, and up to Safari 27.2 the time spent queued counts (WebKit bug 333642). WebLLM reads a prompt in one pass and queues all of it. After that, `navigator.gpu` in the same page or worker answers null for good (bug 331190), which the old Diagnostics reported as "Not available (normal on Safari)". Reproduced in WebKit 27.2 on a Mac: stock WebLLM 0.2.89 lost the device on a 2,427-token prompt; the same prompt read in pieces was answered.
- **Paced reading** (`web/archiver-gpu-pace.js`): prompts are read in pieces sized to about half a second from the speed just measured, waiting for the GPU after each.
- **New workers** (`web/archiver-gpu-probe.js`, `web/archiver-gpu.js`): the page never asks its own `navigator.gpu`. Every check runs in a new worker, and "no GPU" is believed only after a second one agrees.
- **Losing the GPU is noticed and handled.** WebLLM only logs a lost device and can then wait for ever. The model worker now reports it, the model restarts on the GPU once, and the question is asked again if nothing had been shown. A second loss moves to the CPU. A GPU taken away in the background is a release, not a fault.
- **A phone that keeps closing the tab** while the GPU starts gets the CPU runtime after two times in a row, with a button to try the GPU again.
- **Phones use a 2,048-token context** on the GPU (4,096 elsewhere) and the short persona, for less memory and a sooner first word.
- **WebLLM 0.2.80 → 0.2.89.** About twice the writing speed in the same WebKit test. The weights are the same files; the small compiled library downloads once more.
- **Diagnostics** gives the reason in one sentence and has a GPU test: checked arithmetic, five seconds of paced work and room for the model.

### The site
- Black, one typeface (Archivo, served from this site), laid out for a phone first. The feathers on the start page take on colour as the model loads.
- One Web switch instead of two, one place that says what the model runs on, and the record of how an answer was made folded to one line. The theme picker is gone.
- Lists in answers no longer start with an empty bullet when a blank line comes before them.

### Fixed on github.io, where there is no server
- Instructions for the model, Reset settings and the backup of all chats failed with "serverless". They now work in the browser.
- An update no longer waits behind a button inside Settings: a worker of the same release is let in quietly, and a newer one shows a bar above the message box.
- The "New chat" shortcut on the installed app starts a new chat; the shortcut to the memory bank removed in 5.3 is gone.

### Checks
- `.github/workflows/gpu.yml` runs the built site in WebKit on a Mac with the real model, crashes the GPU process and expects an answer afterwards. It cannot stand in for a phone: memory limits there are tighter.
- `tests/gpu-units.js` covers the pacing, the reasons and the crash ledger. A changelog check in `tests/pages.js` that could never fail now runs.

## 6.2 — 2026-12-11

Fixes from testing 6.1 on Safari on iPhone 14 and in a desktop Chromium browser. Engine, preparation controller and shell cache are **6.2**.

- **Model panel buttons:** `.btn { display: inline-flex }` overrode the browser's own `[hidden]` rule, so Pause, Cancel and Retry showed at all times (Prepare now too, next to a ready model). Pressing Cancel or Pause with nothing running marked preparation as cancelled, and later questions then skipped the model. A global `[hidden] { display: none !important; }` fixes it.
- **Size on WebGPU:** WebLLM start-up progress was written through `setProgress(pct, 100)`, which replaced the model size with 100 bytes, so the panel showed "Size 0 MB". Progress now sets the percentage only.
- **Stuck WebGPU restart:** a WebGPU start from files already in the cache reports progress every few seconds, so it now gives up after 45 seconds of silence (`cachedInitStallMs`) and moves to the CPU runtime, instead of waiting the 3-minute first-download limit. Seen on Safari on iPhone after the model was released in the background.
- **One-word questions:** a single word was answered as a confident card when one card shared that word ("test" got the DNA-test card, "car" the self-driving card). A one-word question now gets a card only when it is one of that card's own phrases; otherwise it is a hedged closest match in instant mode and goes to the model in chat.
- **Sidebar rail no longer goes blank:** after a click on New chat or after closing Settings the collapsed rail went empty. Its rows are wider than the rail, and `overflow: hidden` let the browser scroll the box sideways to show the focused control. The sidebar now uses `overflow: clip`, with a scroll guard for browsers that lack it.

## 6.1 — 2026-12-11

Fixes found by testing 6.0 on the live GitHub Pages site. Engine, preparation controller and shell cache are **6.1**.

- **Web answers lead with the right source:** `web/archiver-browser-search.js` now asks Wikipedia for a few more hits and re-ranks them by how many of the question's words the title carries (extra words cost a little; ties keep Wikipedia's order). A "who won / winner / champion" question prefers a "final" page and pushes group, qualifying and squad pages back. Before, "Who won the 2026 FIFA World Cup?" led with the Group A intro and the model named two group-stage teams.
- **Quiet mode controls the CPU thread count:** `cpuThreads()` in `web/archiver-quiet.js` never read the quiet setting, so turning it off changed nothing. Off a phone, quiet off now uses every core but one (capped at eight). llama.cpp fixes threads at load, so the engine releases a loaded CPU runtime whose count no longer matches (after the current answer, if one is running) and the next question restarts it from local files.
- **Speed figure times decoding only:** the answer path used to divide the answer by prefill + decode together (0.2 tok/s on a 2-core machine). It now reports time to the first word separately and tokens/second from the first word on.
- **Collapsed desktop sidebar:** the session list, Clear history and the INDEX meter are hidden in the 60px rail instead of rendering squashed and clipped. The phone drawer is unchanged.
- **CI runs the page suite:** the test job installs jsdom, and `tests/page.js` now fails in CI instead of skipping when jsdom is missing. The test job runs Node 22 (Node 20 is end of life), the version the suite passes on locally.

## 6.0 — 2026-11-23

iPhone Safari (iOS 16.4+) & reliability release. Branded **Archiver 6** across the website; engine, preparation controller and shell cache are **6.0**.

- **No regex lookbehind literals:** Replaced lookbehind splits in `web/archiver-comprehension.js` and `web/archiver-engine.js` with loop-based sentence splitting so Safari 16.0–16.3 does not throw a parse-time `SyntaxError` and 16.4+ stays clean.
- **OPFS on Safari without global `FileSystemFileHandle`:** `web/archiver-prep.js` now detects OPFS via `navigator.storage.getDirectory` + worker sync-access capability instead of requiring the global `FileSystemFileHandle` constructor.
- **Resilient COI bootstrap on WebKit:** `scripts/build_pages.py` now waits up to 14 s for Service Worker activation on WebKit and does not spend its one reload while the worker is still starting.
- **Mobile UI & clipboard:** Scoped standalone `user-select: none` to chrome only, added inner scroll to the mobile sidebar, and added an `execCommand('copy')` fallback.

## 5.7 — 2026-11-13

Search and performance release. Engine, preparation controller and shell cache are **Archiver 5.7**.

### Browser search actually works (github.io, Safari, Edge)
- The origin is probed once per page session and the result is remembered in `sessionStorage`; a static host goes straight to Wikipedia and Hacker News instead of waiting up to 6 s for `api/search` to refuse. A live server still wins when there is one, and a server that fails falls back instead of ending the turn.
- Every source has its own deadline (6 s, 9 s on a slow link). A dropped connection is retried once. Failures are categorised — `timeout`, `blocked (HTTP 403)`, `HTTP 5xx` — so the trail says what happened instead of "nothing found".
- Wikipedia and Hacker News are raced rather than chained, and a source that timed out is not asked a second question (which used to double the wait).
- Aborting a search aborts the requests underneath it. A slow source is no longer mistaken for a reader cancel, which is what made an ordinary search report nothing at all.

### Answers that lead with the source
- With WEB on, fetched sources lead and a bundled card follows as a labelled aside. Before, a matching local card was printed above the web read.
- The evidence-gap reply now names WEB as a working control ("turn on WEB … or paste a source") instead of claiming server search is unavailable.

### Quiet mode — the page stays usable while the model runs
- Progress repaints are coalesced to four a second; a preparation tick used to repaint ~20 DOM nodes several times a second.
- The CPU runtime asks for about half the cores (capped at four; three on a phone) through the new `web/archiver-quiet.js` policy, which also exposes a cooperative yielder for long local work.
- Idle work waits for a running answer, an idle runtime is released after 2.5 minutes, and a hidden tab releases its runtime after one minute so Edge does not discard a page with a Wasm heap still resident.
- A released runtime reports why it was released and keeps its stored files; the next question restarts it from local storage with no download.
- Settings → On-device model has the switch ("Lower CPU priority while the model is loaded", on by default).
- The answer stream is plain text while it arrives and is parsed as markdown once, when it is complete. Re-parsing the whole reply on every animation frame was competing with the model for the main thread on a laptop.
- The GitHub Pages service worker collapses concurrent revalidations of the same script into one fetch (each caller still gets its own copy), so a cold open does not pay a dozen isolated round trips on Safari.
- A browser without shared memory *and* without WebAssembly threads gets `not-supported` from the isolation bootstrap instead of one pointless reload.

### Tests
- New `tests/search.js` runs the search module against a modelled network: static-host probe once, hanging source, dropped connection retry, blocked source, abort, server-wins. New `tests/quiet.js` covers the yielder, the CPU thread budget and the memory gates. Both run in `make test`.
- New `tests/page.js` boots the real `index.html` against a static host: SEARCH is a real control, a question is answered from a fetched Wikipedia page with its link, quiet mode round-trips through Settings and `localStorage`, a burst of preparation ticks paints once, the stream is plain text until the answer is complete, and a hidden tab is not released immediately. It skips with a printed line when jsdom is not installed (jsdom is not a repository dependency).
- `tests/sw.js` gains the concurrent-revalidation case; `tests/pages.js` gains the stream/cursor, changelog structure, quiet-switch, answer-policy and CSP-adjacent assertions.

### Grounding
- The answer cache policy is `grounding-5.7`: an answer stored when the bundled card led is regenerated instead of replayed, because the rules that produced it changed.
- `connect-src` now allows `https://en.wikipedia.org` and `https://hn.algolia.com`, so browser search still works when the CSP is enforced (`ARCHIVER_CSP=enforce`) rather than report-only.

### Not finished, stated plainly
- Not tested on a real iPhone or Edge device in this environment. The page-level behaviour is exercised in a DOM model and in the VM harness; the device checklist in `docs/BROWSER-SUPPORT.md` still applies.
- Quiet mode's idle release is a timer policy, not a measurement of a particular laptop's responsiveness.

## 5.6 — 2026-11-11

Cleanup release focused on the public GitHub Pages experience. Engine, prep, and shell are **Archiver 5.6**.

### Browser search on github.io
- WEB uses the backend when available, then falls back to browser-side Wikipedia and Hacker News search on static Pages.
- Results retain source links and the existing grounding shape; server search remains preferred when available.

### Cleaner first impression
- Generation tuning and the Discord invite have been removed from the page.
- The main screen identifies Archiver without displaying the Qwen model; model details remain in smaller text in Settings.
- Version labels and identity lines are Archiver 5.6.
- The auto-distill control is removed from Settings.

### Model preparation
- Automatic preparation downloads and initialises the on-device model after the page opens when connection, storage, and user settings allow.

### Safari / iPhone diagnostics
- The diagnostics panel uses safe-area spacing, dynamic viewport sizing, and touch scrolling on iPhone.

### Pages
- Shell cache uses `archiver-shell-v5.6.0`.

## 5.5 — 2026-10-08

Archiver 5.5 is the Archiver application. The models it runs are open models
published by Qwen (Qwen 2.5 0.5B Instruct as primary, Qwen 3 0.6B as the
automatic fallback). Archiver did not train them, and the app says so.

### Identity is metadata, not a guess

- `Archiver.status()` publishes an identity descriptor (app, app version, phase,
  selected and active model, quantization, backend, runtime and version,
  answer method, artifact revision). It is published only after a model has
  initialised successfully and is cleared on unload or failure.
- Labels: `Archiver 5.5 · Qwen 2.5 0.5B Instruct · GPU (WebGPU)`,
  `Archiver 5.5 · Qwen 2.5 0.5B Instruct · CPU (WebAssembly)`, the Qwen 3
  fallback as `Archiver 5.5 · Qwen 3 0.6B · CPU (WebAssembly)`, and
  `Archiver 5.5 · No model loaded.` when nothing is running. Direct card answers
  say `Local knowledge card · No model used for this answer.`
- "What model are you?", "are you Qwen?" and version questions are answered from
  that metadata. They never download a model.
- The generated prompt carries the same identity line, so the model is told
  the truth about itself at the moment it answers.

### Factual questions are routed before any model runs

- Exact aliases win over fuzzy matches. Substring matching is gone.
- A fuzzy match counts only when the query differs from a card word by one
  letter (a typo). Words that merely share a prefix (`internet`,
  `intermittent`, `interest`) no longer collide.
- Generic verbs and response-shaping words (`work`, `happen`, `detail`) are not
  evidence and no longer pull unrelated cards into the answer.
- A strong card answers directly, without generation, and its answer is
  finalised before display.
- A factual question with no reliable local or live evidence gets this
  reply, with no model call: "I don't have reliable information about that
  here. Paste a source, or use WEB when server search is available."
- The factual "give your best take anyway" persona line is retired. Retired
  persona text stays in the migration list, so saved settings still upgrade.
- An explicit new name overrides an earlier subject. A pronoun follow-up
  ("his books") resolves to the subject of the earlier turn.
- Cards are passed into the prompt whole (up to a 2,400-character budget), not
  cut at 650 characters, and are labelled as reference data. Instructions
  inside reference data are text to read, not commands.

### Knowledge corpus: 1,561 cards

- New: `lit-mishima-overview`, `lit-mishima-works`, `lit-mishima-dates`,
  `lit-mishima-politics-1970`, `hist-hitler-overview`.
- Corrected: `ww2-hitler-death` keeps its ID and no longer says "Führer since
  1933". He became chancellor in 1933 and Führer in 1934.

### Answers and cache

- Stored answers carry a policy revision (`grounding-5.5`). Answers stored
  under an older policy are not replayed; they are regenerated. Model files,
  chats and taught cards are untouched.

### Pages and browsers

- The shell cache is `archiver-shell-v5.5.0`. The service worker removes only
  its own older `archiver-shell-*` caches.
- Browser support notes are in `docs/BROWSER-SUPPORT.md`. Pages notes are in
  `docs/PAGES.md`.

### Not finished in 5.5 (stated plainly)

- Not tested on a real iPhone or Safari device. Safari and WebAssembly limits
  are documented, not measured.
- No real weight downloads were run in this environment. Inference is stubbed
  in the automated tests.
- Factual accuracy of the new cards was not checked against the source pages
  in this environment.
- Creative prompts about a topic can still get no card evidence if the topic
  only weakly matches a card. This is a threshold, and it was not tuned here.
- No reload-loop test was added for Pages.

## Public site & UX — 2026-10-02

### GitHub Pages is the public front door

- **Public destination: <https://2archiver.github.io/Archiver/>.** The README and Pages guide now make GitHub Pages the public front door. It serves the static, local-first client; the Render deployment remains available for server-backed live search and cross-device sync.
- **Clear about the trade-off, without the boot interruption.** On GitHub Pages, local knowledge, the on-device model and browser-stored chats still work; server search and sync do not. The app no longer interrupts first launch with a backend warning, and the redundant model/sync footer and persistent shortcut hint are gone. Useful in-progress status messages remain.
- **Local UI comes first.** Server detection runs after the local interface and cached conversation are ready, so a slow or absent backend does not hold the screen hostage.
- **Safari viewport fallback restored.** Layout uses `-webkit-fill-available` on older iOS Safari, `100dvh` where supported, and `100vh` as the baseline fallback.
- **Markup cleanup.** Removed an accidental duplicate fragment after the closing HTML document.

## Pages — 2026-10-02

### github.io 404 fixed — the workflow now owns the Pages source and verifies the live site

- **Why <https://2archiver.github.io/Archiver/> answered GitHub's 404 page.** The Pages source was on *Deploy from a branch* (`main` / `docs`), so GitHub's built-in builder ran on the same push as the `Pages` workflow, finished two minutes after it, and replaced the app with its own build of `docs/` — five rendered markdown files and no `index.html`. `/Archiver/PAGES.html` answered 200 while `/Archiver/` 404'd, and the workflow's deploy job was green throughout: `actions/deploy-pages` had published the artifact, then something else published over it.
- **The source is asserted, not assumed.** `scripts/ensure_pages_source.py` runs before every build on `main`: no-op when the source is *GitHub Actions*, an idempotent `PUT …/pages build_type=workflow` when it is a branch, `POST` when Pages is not enabled at all, and a loud failure naming **Settings → Pages** if the call is refused. `actions/configure-pages@v5` with `enablement: true` cannot do this — it returns an existing site unchanged, so it changes nothing on a branch-sourced repository.
- **A queued built-in build is waited out** after such a switch, so the workflow's artifact is the last one published for that commit.
- **The deploy now verifies the site it just published.** `scripts/verify_pages_site.py` fetches the reported `page_url` and requires the app shell plus a 200 for `manifest.json`, `favicon.svg`, `archiver-coi-sw.js`, `static/archiver-engine.js`, `static/archiver-worker.js` and `static/vendor/wllama-3.6.1.wasm`, retrying for two minutes. A replaced site is now a red run instead of a silent 404.
- **A daily run re-asserts and re-verifies** (`cron: '17 6 * * *'`), repairing a site replaced by a later settings change within a day.

## Model — 2026-10-02

### Lighter default model for static hosting — Qwen2.5-0.5B first, Qwen3-0.6B as fallback

- **The default model is Qwen2.5-0.5B-Instruct again**, on both runtimes (`Qwen2.5-0.5B-Instruct-q4f16_1-MLC` / `-q4f32_1-MLC` on WebGPU; `qwen2.5-0.5b-instruct` `q4_0` / `q4_k_m` / `q8_0` GGUF on WebAssembly). WebLLM's catalogue lists ~945 MB of GPU memory for it against ~1.4 GB for Qwen3-0.6B (q4f16_1). The CPU download is the same size either way (~429 MB at Q4_0).
- **Qwen3-0.6B is now only the automatic fallback**, tried when every Qwen2.5 artifact is missing or blocked. Branding is unchanged: it is still Archiver 5.3.
- **Qwen3-only switches are gated to Qwen3.** `extra_body.enable_thinking` (WebGPU), `chat_template_kwargs` and `/no_think` (CPU) are sent only while the Qwen3 fallback is active; WebLLM 0.2.80 would otherwise write an empty `<think></think>` block into Qwen2.5's prompt as plain text.
- **A warm start trusts only the primary model.** A persisted Qwen3 entry from an earlier 5.x build is invalidated, so the page never claims a cache hit for weights the browser does not hold.
- **Pages fix: worker scripts are isolated too.** The COI service worker only stamped navigations, so on an isolated page Chrome refused to start the WebGPU model worker (`net::ERR_BLOCKED_BY_RESPONSE`). It now stamps dedicated and shared worker scripts as well, and hands opaque responses back untouched. Checked in headless Chromium 153 against a header-less static host (see `docs/PAGES.md`).
- **Knowledge cards and in-app notes** name the current model.

## Pages — 2026-10-01

### Static GitHub Pages deployment — https://2archiver.github.io/Archiver/

- **The frontend now also ships with no backend.** `scripts/build_pages.py` + a `Pages` workflow publish `web/` to GitHub Pages; the safety gate refuses to emit databases, Python sources, `.env`/`.git` or key files.
- **Host-agnostic paths.** Asset refs are document-relative and fetches rebase through `ABS()`, so one build of `web/` serves correctly from `/` (Render) and `/Archiver/` (Pages). PWA `start_url`/`scope` are relative, so a Pages install can never claim the whole `github.io` origin.
- **Honest static mode.** A boot probe detects the missing server: sync is skipped silently, search fails through the existing "no usable sources" path, and export explains itself. The current UX performs this probe after the local UI is ready and does not show a startup warning.
- **Shared memory on a header-less host.** The Pages build injects a one-time `archiver-coi-sw.js` bootstrap that synthesizes the COOP/COEP isolation the WebAssembly runtime needs (Pages cannot send headers); a page that is already isolated never reloads. The wasm preflight now fails with a named cause *before* downloading weights.

## 5.3 — 2026-09-29

### Qwen3 model, no memories, refresh-free, redesigned

- **Model upgraded to Qwen3-0.6B** on both runtimes, with automatic fallback to Qwen2.5-0.5B if a Qwen3 artifact is missing or CORS-blocked.
- **Memories removed** — no durable memory store; chats still live in this browser and may sync to this app's server.
- **No more random refresh** — the model worker is kept warm through tab backgrounding, screen lock and WebGPU device loss.
- **Corpus — 1,556 cards**, a 5.3 expansion with new cards across science, technology, culture and current events.
- **Search recovers faster** — provider cooldown 120s (was 600s); single-result queries trigger a second-chance search.
- **Model warms sooner** — GPU preparation after 5 characters (was 8).
- **Redesigned interface** — refreshed design system, clearer layout, better contrast and spacing.

## 5.2 — 2026-09-29

### Faster, more reliable, Safari-ready

- **3 questions on start page** — down from 6, clearer first-run experience, 3-col desktop / 1-col mobile grid.
- **Simpler changelog** — short, readable release notes in-app and in CHANGELOG.md.
- **Online search fixed** — wake hint, 75s timeout with retry, provider cooldown, empty report now synthesises a reading from sources, sources shown even without model, unverified flag works.
- **GPU chat fixed** — WebGPU probe hardened (f16 fallback, canary allocation), device-lost recovery, interrupt/cancel works on both runtimes, streaming coalescer fixed, progress shown when cached.
- **GPU blank answers fixed** — the WebGPU path now tells WebLLM `extra_body: { enable_thinking: false }` (the same switch the CPU path already used via `chat_template_kwargs`), so Qwen 3's hidden thinking pass can no longer consume the entire token budget and leave an empty bubble. Live streaming is rewired to the display stream (it was silently buffered until the end), and the blank-failure notice is never stored in the answer cache.
- **Advanced retrieval settings are real** — Minimum relevance, Memories per query, Half-life and Context token budget now load from the stored settings (no more empty inputs), save on change, and are clamped to server-safe ranges so an empty field can never write an unparsable value.
- **Logo mark** — the Orbital Singularity option is removed; the Neural Tesseract mark is the only one, and any stored preference for the old mark is cleared.
- **Safari optimised** — cached model now warms on page load even on iOS (was deferred), prepare() triggers earlier while typing, WASM threads 3 on iPhone (was 4), batch 1024 on Apple mobile / 512 elsewhere (was 512/256), parallelDownloads 4, compact CPU persona, OPFS cache recovery, viewport with interactive-widget=resizes-content, 16px inputs to prevent zoom.
- **Bug fixes** — api() timeout now respects custom signals, blank-answer recovery, citation validation, answer cache guards, storage quota handling, memory sync, and more.
- **Corpus** — 1,526 cards, including ten Sopranos cards (sop-overview, sop-gandolfini, sop-finale, sop-cast, sop-melfi, sop-theme, sop-locations, sop-many-saints, sop-pine-barrens, sop-legacy) [...SOPRANOS].

## 5.1 — 2026-09-29

- Blank-answer detection and retry so empty bubbles never show.
- Live streaming with safe display and thinking gate for <think> blocks.
- Per-browser answer cache (40 entries, 7-day TTL, 12k chars).
- Composer warms up while you type; settings apply as you change them.
- Ten Sopranos cards, total 1,526 cards.
- iPhone tuning: Q4_0 first, q8 KV cache, 2048 context, viewport fixes.

## 5.0 — 2026-09-29

- Archiver 5.0 — an Archiver build of the open Qwen3-0.6B model (q4f16/q4f32 WebGPU, Q4_0/Q4_K_M/Q8_0 WASM), 1,526 cards, sharp persona, no third-party cloud AI.
- Safari optimisations: compact CPU persona, /no_think, batch 256, parallelDownloads 3.
- Neural Tesseract Prism emblem, character counter, load model button.

## 4.3 — 2026-09-28

- Resilient search: DuckDuckGo HTML, Wikipedia OpenSearch, second-chance round, browser-UA retry for Bing.
- Open-minded persona, OLED true-black theme, faster scoring, 1,515 cards.

## 4.2 — 2026-09-27

- Real WebGPU probe: fallback adapter, buffer limits, deviceMemory, 64 MiB canary.
- WASM validate, diagnostics panel, server reset notice, COOP/COEP, rate limits, memory dedup.

## 4.1 — 2026-09-27

- Bing keyless, concurrent providers, 75s wake timeout, relaxed thresholds, unverified label, no forced Thinking preamble.

## 4.0 — 2026-09-27

- Free-tier budget: waking hint, bounded fetches (2 MiB), 304 ETag, no WebSockets, architecture decisions.

## 3.5 — 2026-09-27

- Backend persisted 7 days, warm from cache, 1400+ cards, Safari polish, manifest.

## 3.4 — 2026-09-27

- Pre-warm on page open, own model branding Archiver 3.4.

## 3.3 — 2026-09-26

- Grounded read built from sources, plan on every prompt, commitment checks.

## 3.2 — 2026-09-26

- Safari WASM fallback (wllama 3.6.1), iOS keyboard rewrite, thinking panel on every prompt.

## 3.1 — 2026-09-26

- Built-in AI WebLLM 0.2.80, Qwen2.5 0.5B auto-init, Render free, local comprehension.

## 2.x — 2026-09-24

- 60 → 1000 topics, private chats, instant tools, Render deploy.

## 1.x–2.0 — 2026-09-23

- Chat that saves memory — first code, SQLite, local-first storage.
