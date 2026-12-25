# AGENTS.md

## Shape & verification
- Static GitHub Pages site for Spanish-language UPSIN Biotecnología notes: `index.html`, `0_html/`, `0_js/`, `0_css/`; LaTeX sources plus committed PDFs under `asignaturas/<cuatrimestre>-<nombre>/{Resumen,Diapositivas}/`, `biblioteca_interna/`, and `manuales/<nombre>.pdf`.
- No package manifest, build script, tests, lint, or CI. Verification means rebuilding the LaTeX PDF and loading the site in a browser. `design/` and `website_resources/*_template.html` are stale prototypes, not live site code.

## Git & deploy (important)
- Work from `dev`. `main` is an orphan branch force-pushed from `dev` as the deployment branch; do not normal-commit or merge into `main`.
- `git deploy "Mensaje de commit"` (local alias, documented in `deploy_usage.txt`) commits `dev`'s full working tree to a `temp-main` orphan, deletes local `main`, renames it to `main`, runs `git push -f origin main`, and returns to `dev`. It does **not** push `dev`, and force-pushes `main`; commit on `dev` first.
- No `.gitignore`: LaTeX intermediates (`.aux`, `.log`, `.fls`, `.fdb_latexmk`, …) and PDFs are tracked. `latexmk -c` will dirty the tree; regenerated artifacts in diffs are normal.

## LaTeX
- Build from the document directory with `latexmk -lualatex 0_Main.tex` — tracked `.fdb_latexmk` files show lualatex + BibTeX; plain `latexmk` defaults to pdflatex and fails.
- Classes/packages live outside the repo in `~/texmf/tex/latex/Classes` and `.../Packages` (`AsignaturaResumen.cls`, `AsignaturaDiapositivas.cls`, `simplelatex.sty`, …). Without them builds fail. Older docs using `\documentclass{../summarie}` / `{../slide}` have no class files in this repo.
- Typical `0_Main.tex` sets `\def\ISMAIN{1}` and `\SetTitulo{...}`, inputs `../../0-tex_resources/glosario_general.tex`, then `\chapter{...} \input{01}`, etc. Shared assets: `asignaturas/0-tex_resources/`; bibliography: `Main.bib` per document. Some chapter files open with `\ifx\ISMAIN\undefined` so they can compile standalone; keep that guard where present.
- PDFs are the published deliverable: after editing `.tex`, rebuild and commit `0_Main.pdf` or the site serves stale content. Only 17 PDFs exist for 60 `0_Main.tex` sources, so missing PDFs are common.

## Website
- Every HTML page, including `index.html`, hard-codes `/Bt_Archive/...` for CSS/JS. To test locally, serve the repo under `/Bt_Archive/`; otherwise pages load without styles/scripts. `BASE` in `components-loader.js` and `BASE_PATH` in `asignatura-loader.js` / `0_html/asignaturas.html` are `/Bt_Archive` only when `location.pathname` starts with `/Bt_Archive`, else `''`.
- Pages are data-driven: `0_js/asignaturas.json` is the live catalog (8 entries; `0_js/asignaturas_dev.json` is unreferenced). `0_html/asignaturas.html` lists/filters it; `0_html/asignature_page.html?id=<id>` (filename misspelled) renders details via `0_js/asignatura-loader.js`. Canonical `id` equals the `asignaturas/<cuatrimestre>-<nombre>` directory name including spaces/accents (e.g. `5-Tópicos de biotecnología`); `buscarAsignatura()` also matches accent-insensitive hyphenated slugs.
- Path conventions differ by loader. `asignatura-loader.js` runs `asignaturas.json` paths through `resolverRuta()` (repo-root-relative, strips a leading `Bt_Archive/`, leaves `http(s)` alone); `0_html/asignaturas.html` uses `rutaResumen` raw. Nothing validates JSON paths: check `rutaResumen`, `rutaDiapositivas`, `rutaManual`, `portada` exist on disk (5 of 8 entries point to missing `Diapositivas/0_Main.pdf`).
- Resources pages: `0_html/internos.html` ← `0_js/internos-loader.js` ← `0_js/internos/{manuales,proyectos}.json`; `0_html/externos.html` ← `0_js/externos-loader.js` ← `0_js/externos/*.json`. Both loaders fetch `../0_js/...` relative to `0_html/`, and `internos/*.json` item URLs are likewise relative to `0_html/` (e.g. `../biblioteca_interna/...`), not repo-root.
- Subject manuals live in `manuales/<nombre>.pdf` and are referenced only by `rutaManual` in `asignaturas.json`; `0_js/internos/manuales.json` lists internal `biblioteca_interna/` manuals instead.
- Header/footer are `<main-header>` / `<main-footer>` custom elements from `components-loader.js`; theme is `localStorage.bt_theme`, applied as `data-theme="dark"` before paint.
