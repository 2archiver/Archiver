# Arkven

An assistant that runs in your browser. The model downloads once and then answers from your own GPU, so there is no account and no AI company sees what you ask. It was called Archiver before version 7.

**Use it:** <https://2archiver.github.io/Archiver/>

## What it does

- **Runs an open model on your GPU.** Qwen 2.5 0.5B Instruct through WebGPU (WebLLM), on desktop browsers and in Safari 26 or newer. Where a browser offers no GPU, the same model runs on the CPU through WebAssembly (wllama).
- **Writes every answer with the model.** Its source material is 2,128 cards on history, science, countries, people, nature, technology and everyday questions, which work offline, and the web. What it used is listed under the answer.
- **Picks what matters.** It reads whole articles, scores each piece of them against your question and hands the model only the few lines that answer it. Two questions in one message are looked up one after the other.
- **Remembers what you told it.** Ask when your exam is and it looks through your earlier chats in this browser. They are never part of a web search, and Settings has the switch.
- **Looks things up.** Web is on until you turn it off. The browser asks each source directly; there is no server or proxy in between.
- **Works things out exactly.** For a sum told as a story the model writes the sum and the page does it. Sums, percentages, dates, time zones and units are calculated by the page, and the model writes up the result.
- **Checks what it wrote.** An answer that changes a tool's result, or adds a number its sources do not have, is written again once. What still does not match is named under the answer.
- **Keeps your chats in your browser.** You can save one chat as Markdown or all of them as one JSON file.

The model is small. It is good for short writing, rephrasing and explaining; do not rely on it for facts.

## What Web reads

| Source | Used for | Terms |
|---|---|---|
| Wikipedia | articles, the news lists | CC BY-SA |
| Wikidata | single facts, such as who leads a country | CC0 |
| Wiktionary | definitions | CC BY-SA |
| [Mwmbl](https://mwmbl.org) | general web search | CC BY-NC-SA, 1,000 searches a month per visitor |
| Hacker News, through Algolia | technology stories and threads | public search API |
| Stack Overflow, through the Stack Exchange API | questions about code | CC BY-SA, 300 requests a day per visitor |
| [Open-Meteo](https://open-meteo.com) | weather and place names | CC BY 4.0, non-commercial |
| [Frankfurter](https://frankfurter.dev) | exchange rates from central banks | free |
| GitHub | the README of a project you link | the project's own licence |

A page on github.io can only read sites that allow it, so a link to an ordinary website cannot be opened. Paste its text instead. What comes back from the web is treated as text to quote: it never chooses a tool and never runs.

## The GPU in Safari

Safari stops a page's GPU access when about three seconds of GPU work are queued at once ([WebKit bug 333642](https://bugs.webkit.org/show_bug.cgi?id=333642)), and after that it tells the same page there is no GPU ([bug 331190](https://bugs.webkit.org/show_bug.cgi?id=331190)). Reading a long prompt in one go does this. Arkven reads prompts in short pieces and waits for the GPU between them, checks the GPU from a new worker each time, and starts the model again if the GPU stops.

The label at the top right says what the model is running on. Tap it for Diagnostics, which gives the reason whenever the GPU is not used and has a GPU test. Details are in [docs/BROWSER-SUPPORT.md](docs/BROWSER-SUPPORT.md).

## Browsers

| | GPU | CPU |
|---|---|---|
| Chrome and Edge | 113 or newer | yes |
| Safari on iPhone, iPad and Mac | 26 or newer | 16.4 or newer |
| Firefox | where WebGPU is on | yes |

## Run it yourself

As a static site, on any HTTPS host:

```bash
python3 scripts/build_pages.py --out dist
```

With the small Python server, which adds server-side search and chat sync:

```bash
python3 -m venv .venv
. .venv/bin/activate
pip install -r requirements.txt
./run.sh
```

Then open `http://localhost:8000`.

## Tests

```bash
make test
```

`tests/live/ask.mjs` asks the built page a set of questions with the real model and the real web, and prints every answer.

The check that needs a real GPU runs in GitHub Actions: the built site in WebKit on a Mac, with the real model ([.github/workflows/gpu.yml](.github/workflows/gpu.yml)).

## Licences

The vendored runtimes and the Archivo typeface keep their own licences, next to the files in `web/vendor/` and `web/fonts/`. The model is published by Qwen; Arkven did not train it.
