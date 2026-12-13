# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

Static CV site for sveinbjorn.dev, served by GitHub Pages (custom domain in `CNAME`) behind Cloudflare. No build step, no package manager, no tests, no linter. Deploy = push to `main`.

## Architecture

- `index.html` is the whole app: a full-screen `<iframe>` that loads `SveinbjornGeirsson.pdf` (relative path) using the browser's native PDF viewer. Inline CSS and JS only; shows a loading message until the iframe `onload` fires.
- `SveinbjornGeirsson.pdf` is the CV itself. It is a committed binary, edited outside this repo (LaTeX/other). Replace the file in place to update the CV; the filename is hard-coded in `index.html`.
- `.well-known/` holds static identity/metadata files (`webfinger`, `host-meta.json`, `humans.txt`, `security.txt`, `opensearch.xml`, `dnt-policy.txt`). They hard-code `https://sveinbjorn.dev`.
- `mcp1.png`, `mcp2.png` are standalone images; nothing in `index.html` references them.

## Gotchas

- `.gitignore` ignores `*.pdf` globally (LaTeX leftovers) and re-includes only `SveinbjornGeirsson.pdf` via `!SveinbjornGeirsson.pdf`. Any other PDF added here will be silently untracked.
- `README.md` is stale: it still describes Mozilla-hosted PDF.js, but the latest commit (`b21481d`) switched `index.html` to the browser-native embed. Trust `index.html`.
- README also documents a second Icelandic domain (`sveinbjörn.is`) served from a separate GitHub Pages repo. This repo's `CNAME` only contains `sveinbjorn.dev`.
- `.well-known/humans.txt` "Last update" date and "Font Awesome" component are outdated; update if touching it.

## Local preview

`python -m http.server` from the repo root, then open `http://localhost:8000/`. Opening `index.html` via `file://` may not render the PDF iframe in all browsers.
