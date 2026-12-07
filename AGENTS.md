# AGENTS.md

## Repo shape
- Static GitHub Pages site for Spanish-language UPSIN Biotecnología study notes. Content is LaTeX sources plus committed PDFs under `asignaturas/` (`<cuatrimestre>-<nombre>/{Resumen,Diapositivas}/`) and `biblioteca_interna/`; the site is `index.html`, `0_html/`, `0_js/`, `0_css/`.
- No package manifest, build script, tests, lint, or CI. Verification means rebuilding the LaTeX PDF and loading the site in a browser.

## Git / working tree
- Active branch is `dev`; `main` is older (last commit 2026-11-03). Work from `dev`.
- No `.gitignore`: LaTeX intermediates (`.aux`, `.log`, `.fls`, `.fdb_latexmk`, …) and PDFs are tracked. `latexmk -c` will dirty the tree; regenerated artifacts are normal in diffs.

## LaTeX
- Build from the document directory with `latexmk -lualatex 0_Main.tex` — tracked `.fdb_latexmk` files show lualatex + BibTeX; plain `latexmk` defaults to pdflatex and won't work.
- Classes/packages live outside the repo in `~/texmf/tex/latex/Classes` and `.../Packages` (`AsignaturaResumen.cls`, `AsignaturaDiapositivas.cls`, `simplelatex.sty`, …). Without them builds fail. Older docs using `\documentclass{../summarie}` / `{../slide}` have no class files in this repo.
- `0_Main.tex` sets `\def\ISMAIN{1}` and `\SetTitulo{...}`, inputs `../../0-tex_resources/glosario_general.tex`, then `\input{01}`, etc. Chapter files open with `\ifx\ISMAIN\undefined` so they can compile standalone; keep that guard. Shared assets: `asignaturas/0-tex_resources/`; bibliography: `Main.bib` per document.
- PDFs are the published deliverable, linked directly by the site. After editing `.tex`, rebuild and commit the PDF or the site serves stale content.

## Website
- `index.html` uses relative asset paths; every `0_html/*.html` hard-codes `/Bt_Archive/...` for CSS/JS. To test locally, serve the repo under `/Bt_Archive/`; otherwise those pages load without styles/scripts. `BASE_PATH` in `components-loader.js` and `asignatura-loader.js` is derived from `window.location.pathname`.
- Pages are data-driven: `0_js/asignaturas.json` is the live catalog; `0_js/recursos/*.json` and `0_js/extras/*.json` feed the other pages via `*-loader.js`. `0_js/asignaturas_dev.json` is unreferenced; `website_resources/*_template.html` are stale static prototypes. Edit the live JSON, not the drafts/templates.
- Loader paths differ: recursos/extras fetch `../0_js/...` relative to `0_html/`, subjects use `${BASE_PATH}/0_js/...`. Match the existing pattern when adding data.
- Header/footer are `<main-header>` / `<main-footer>` custom elements from `components-loader.js`; theme is `localStorage.bt_theme`, applied as `data-theme="dark"` before paint.
- Subject detail page is `0_html/asignature_page.html?id=<id>` (filename misspelled); the id must match `asignaturas.json` and normally equals the `asignaturas/<cuatrimestre>-<nombre>` directory name. JSON paths are repo-root-relative and passed through `resolverRuta()` (http(s) URLs are left alone). Nothing validates them: check `rutaResumen`, `rutaDiapositivas`, `rutaManual`, `portada` exist on disk (some current entries point to missing `Diapositivas/0_Main.pdf`).
- Subject manuals live in `manuales/<nombre>.pdf` and are referenced only by `rutaManual` in `asignaturas.json`; `0_js/recursos/manuales.json` lists internal `biblioteca_interna/` manuals instead.

## Contributions
- README directs changes through GitHub Issues/PRs; content is CC BY-SA 4.0. License and author metadata appear in `index.html`, `0_html/licencia.html`, and the footer in `components-loader.js`; keep them consistent when editing pages.
