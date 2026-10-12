# Repository Guidelines

## Project Structure & Module Organization

This repository hosts a static CV site. Keep its flat structure:

- `index.html`: entry page with inline CSS and JavaScript; embeds the PDF using the browser’s native viewer.
- `SveinbjornGeirsson.pdf`: published CV; preserve this filename or update the iframe source when renaming it.
- `mcp1.png`, `mcp2.png`: image assets.
- `.well-known/`: site metadata, discovery documents, and security contact information.
- `CNAME`: GitHub Pages custom domain (`sveinbjorn.dev`).
- `README.md`: project documentation; its hosted PDF.js description is outdated, so consult `index.html` for current behavior.

There are no source, build-output, or test directories.

## Build, Test, and Development Commands

No dependency installation or build step is required.

- `python -m http.server 8000 --bind 127.0.0.1`: serve the repository locally; open `http://127.0.0.1:8000/`.
- `curl -I http://127.0.0.1:8000/SveinbjornGeirsson.pdf`: check that the local server returns the PDF successfully.
- `git diff --check`: check patches for whitespace errors before committing.

The README documents GitHub Pages deployment from `main`; hosting and DNS configuration live outside this repository.

## Coding Style & Naming Conventions

Follow the existing four-space indentation in HTML, CSS, and JavaScript. Use `const` for unchanged JavaScript bindings, camelCase identifiers, and semicolons. Keep asset paths relative and case-correct. Prefer native browser features and small edits to the existing page. No formatter or linter is configured.

## Testing Guidelines

No automated test framework or coverage threshold is configured. For page changes, manually verify PDF rendering, loading-message dismissal, resizing, and browser-console errors. Check narrow viewports and any changed failure behavior. HTTP success alone does not prove the PDF renders correctly.

## Commit & Pull Request Guidelines

History uses short, plain-language subjects, including “Fix PDF viewer…” and “Rename…”. Use an imperative description of the concrete change.

PRs should describe the change, link relevant issues, report checks performed, and include screenshots for visual changes. End every PR body with a **Not claimed** section covering untested behavior, verification limits, residual risks, and newly introduced state or dependencies.
