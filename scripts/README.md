# scripts/

Static-site-side build helpers. Nothing here runs on production — these are
local Node scripts you run manually after content changes.

## `build-brief-pdf.mjs`

Regenerates the two downloadable Brief PDFs the site offers as a download:

| Output | Composition |
|---|---|
| `/Fabian_Spitzer_Brief.pdf` | `/was-unternehmen-bekommen.html` (rendered, light-mode print) — 1 page |
| `/Fabian_Spitzer_Brief_EN.pdf` | `/what-companies-get.html` (rendered, light-mode print) — 1 page |

The CVs (`/Fabian_Spitzer_CV_EN_A.pdf`, `/Fabian_Spitzer_Lebenslauf_DE_A.pdf`) are a **separate download** — never merged into
the brief. Both documents stay independent.

### Run

```bash
cd scripts
npm install              # one-time
npm run build-pdf
```

Requires Chromium at `/usr/bin/chromium` (override with `CHROMIUM_PATH=...`).

### When to re-run

- After editing the German or English brief HTML
- After changing the print-mode CSS in either brief page

## `og-image.html`

Source of `/og-image.png` (1200x630). Serve the repo root locally (e.g. `python3 -m http.server`), open `/scripts/og-image.html` and screenshot at 1200x630.
