# scripts/

Local build helpers. Nothing here runs in production.

## `build.mjs` (pages)

All visible text lives in `content.mjs` (German and English). After editing:

```bash
node scripts/build.mjs
```

No dependencies. It writes `index.html` (German), `en/index.html`, both one-page
profiles, the redirects for the former subpages, `404.html` and `sitemap.xml`.
Commit the generated files: GitHub Pages serves the repository as it is.

- `impressum.html` and `datenschutz.html`: edit the text inside `<main>` in the
  file itself. The build only renews head, header and footer around it.
- Photo: `/foto.jpg` is a square portrait with all metadata removed. To replace
  it, keep the name (600 px or larger is better than the current 400 px),
  rebuild and renew the preview images below.

## `og-image.html` (link preview images)

Serve the repo root (`python3 -m http.server`), open `/scripts/og-image.html`
(English: `?lang=en`) at 1200x630 and save screenshots as `/og-image.png` and
`/og-image-en.png`.

## `build-brief-pdf.mjs` (optional PDF of the one-page profiles)

Renders `/was-unternehmen-bekommen.html` and `/what-companies-get.html` to
`Fabian_Spitzer_Brief.pdf` / `Fabian_Spitzer_Brief_EN.pdf`. These PDFs are not
committed and not linked on the site.

```bash
cd scripts
npm install              # one-time
npm run build-pdf
```

Requires Chromium at `/usr/bin/chromium` (override with `CHROMIUM_PATH=...`).
