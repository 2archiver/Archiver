# Arkven

An assistant that runs in your browser. The model downloads once and then answers from your own GPU, so there is no account and no AI company sees what you ask. It was called Archiver before version 7.

**Use it:** <https://2archiver.github.io/Archiver/>

## What it does

- **Runs an open model on your GPU.** Qwen 2.5 0.5B Instruct through WebGPU (WebLLM), on desktop browsers and in Safari 26 or newer. Where a browser offers no GPU, the same model runs on the CPU through WebAssembly (wllama).
- **Knows 1,561 cards without the model.** History, science, health, technology and everyday questions are answered at once and work offline.
- **Looks things up when you turn on Web.** Sources are listed under the answer.
- **Keeps your chats in your browser.** You can save one chat as Markdown or all of them as one JSON file.

The model is small. It is good for short writing, rephrasing and explaining; do not rely on it for facts.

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

The check that needs a real GPU runs in GitHub Actions: the built site in WebKit on a Mac, with the real model ([.github/workflows/gpu.yml](.github/workflows/gpu.yml)).

## Licences

The vendored runtimes and the Archivo typeface keep their own licences, next to the files in `web/vendor/` and `web/fonts/`. The model is published by Qwen; Arkven did not train it.
