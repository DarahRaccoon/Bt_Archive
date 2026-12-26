# AGENTS.md

## Shape & verification
- Static GitHub Pages site for Spanish-language UPSIN Biotecnología notes: `index.html`, `0_html/`, `0_js/`, `0_css/`; LaTeX sources plus committed PDFs under `asignaturas/<cuatrimestre>-<nombre>/{Resumen,Diapositivas}/`, `biblioteca_interna/`, and `manuales/<nombre>.pdf`.
- No package manifest, build script, tests, lint, or CI. Verification means rebuilding the affected LaTeX PDF and loading the site in a browser. `website_resources/*_template.html` are stale prototypes, not live site code.

## Git & deploy (important)
- Work from `dev`. `main` is an orphan branch force-pushed from `dev` as the deployment branch; do not normal-commit or merge into `main`.
- `git deploy "Mensaje de commit"` (alias in `.git/config`, documented in `deploy_usage.txt`) runs `git checkout dev && git checkout --orphan temp-main && git add -A && ... && git push -f origin main && git checkout dev`. It sweeps **all** uncommitted/untracked files into the deploy commit, does **not** push `dev`, and force-pushes `main`; commit on `dev` first and check `git status`.
- No `.gitignore`: LaTeX intermediates (`.aux`, `.log`, `.fls`, `.fdb_latexmk`, …) and PDFs are tracked. `latexmk -c` will dirty the tree; regenerated artifacts in diffs are normal.

## LaTeX
- Build from the document directory with `latexmk -lualatex 0_Main.tex` — tracked `.fdb_latexmk` files show lualatex + BibTeX; plain `latexmk` defaults to pdflatex and fails.
- Classes/packages live outside the repo in `~/texmf/tex/latex/Classes` and `.../Packages` (`AsignaturaResumen.cls`, `AsignaturaDiapositivas.cls`, `simplelatex.sty`, …). Without them builds fail. Older docs using `\documentclass{../summarie}` / `{../slide}` have no class files in this repo.
- Typical `0_Main.tex` sets `\def\ISMAIN{1}` and `\SetTitulo{...}`, inputs `../../0-tex_resources/glosario_general.tex`, then `\chapter{...} \input{01}`, etc. Shared assets: `asignaturas/0-tex_resources/`; bibliography: `Main.bib` per document (some use `../../0-tex_resources/Bibliografia.bib`). Some chapter files open with `\ifx\ISMAIN\undefined` so they can compile standalone; keep that guard where present.
- PDFs are the published deliverable: after editing `.tex`, rebuild and commit `0_Main.pdf` or the site serves stale content. Only 16 of the 60 subject `0_Main.tex` sources have a built `0_Main.pdf` (13 Resumen, 3 Diapositivas); 5 of the 8 catalog entries point to missing `Diapositivas/0_Main.pdf`.

## Website
- Every HTML page, including `index.html`, hard-codes `/Bt_Archive/...` for CSS/JS. To test locally, serve the repo under `/Bt_Archive/`; otherwise pages load without styles/scripts. `BASE` in `components-loader.js` and `BASE_PATH` in `asignatura-loader.js` / `0_html/asignaturas.html` are `/Bt_Archive` only when `location.pathname` starts with `/Bt_Archive`, else `''`.
- Pages are data-driven: `0_js/asignaturas.json` is the live catalog (8 entries; `0_js/asignaturas_dev.json` is unreferenced). `0_html/asignaturas.html` lists/filters it and links to `0_html/asignature_page.html?id=<id>` (filename misspelled), rendered via `0_js/asignatura-loader.js`. Canonical `id` equals the `asignaturas/<cuatrimestre>-<nombre>` directory name including spaces/accents/underscores (e.g. `5-Tópicos de biotecnología`, `1-Química_inorgánica`); `buscarAsignatura()` also matches accent-insensitive hyphenated slugs.
- `asignatura-loader.js` is the only consumer of `rutaResumen`, `rutaDiapositivas`, `rutaManual`, `portada`, `videos`, `recursosExtra`; it runs the four path fields through `resolverRuta()` (repo-root-relative, strips a leading `Bt_Archive/`, leaves `http(s)` alone). Nothing validates JSON paths: check those four files exist on disk (5 of 8 `rutaDiapositivas` are missing).
- Resources pages: `0_html/internos.html` ← `0_js/internos-loader.js` ← `0_js/internos/{manuales,proyectos}.json`; `0_html/externos.html` ← `0_js/externos-loader.js` ← `0_js/externos/*.json`. Both loaders fetch `../0_js/...` relative to `0_html/`, `?categoria=<key>` selects the initial category (keys in the loader's `CATEGORIAS` map, e.g. `bases-datos` → `bases_datos.json`), and `internos/*.json` item URLs are likewise relative to `0_html/` (e.g. `../biblioteca_interna/...`), not repo-root.
- Subject manuals live in `manuales/<nombre>.pdf` and are referenced only by `rutaManual` in `asignaturas.json`; `0_js/internos/manuales.json` lists internal `biblioteca_interna/` manuals instead.
- Header/footer are `<main-header>` / `<main-footer>` custom elements from `components-loader.js`; theme is `localStorage.bt_theme` (fallback `prefers-color-scheme: dark`), applied as `data-theme="dark"` before paint.
