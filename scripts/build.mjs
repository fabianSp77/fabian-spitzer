#!/usr/bin/env node
// Generates the static pages from content.mjs. No dependencies.
// Run: node scripts/build.mjs
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { CONTENT, LINKS, PHOTO } from './content.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://fabian-spitzer.de';
const { de, en } = CONTENT;

const out = (file, html) => {
  const target = join(ROOT, file);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, html);
  console.log('wrote', file);
};

const FAVICON = "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><circle cx='16' cy='16' r='16' fill='%23123f34'/><text x='16' y='22' text-anchor='middle' font-family='Georgia,serif' font-size='17' fill='%23f4b63f'>FS</text></svg>";

const person = (c) => JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': `${SITE}/#person`,
  name: 'Fabian Spitzer',
  jobTitle: c.profile.role,
  description: c.description,
  url: SITE + c.path,
  email: LINKS.email,
  telephone: LINKS.phone,
  address: { '@type': 'PostalAddress', addressLocality: 'Berlin', addressCountry: 'DE' },
  sameAs: [LINKS.linkedin, 'https://github.com/fabianSp77'],
  knowsLanguage: ['de', 'en'],
  knowsAbout: ['Operations Management', 'Organisation Building', 'KPI Management', 'Change Management', 'Partner Management', 'AI Operations', 'Interim Management'],
});

function head(c, { title, description, path, alternates, jsonld = '', robots = '' }) {
  const alt = alternates
    ? `\n  <link rel="alternate" hreflang="de" href="${SITE}${alternates.de}">\n  <link rel="alternate" hreflang="en" href="${SITE}${alternates.en}">\n  <link rel="alternate" hreflang="x-default" href="${SITE}${alternates.de}">`
    : '';
  return `<!DOCTYPE html>
<html lang="${c.lang}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title}</title>
  <meta name="description" content="${description}">${robots}
  <link rel="canonical" href="${SITE}${path}">${alt}
  <meta property="og:type" content="website">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:url" content="${SITE}${path}">
  <meta property="og:locale" content="${c.lang === 'de' ? 'de_DE' : 'en_GB'}">
  <meta property="og:image" content="${SITE}${c.ogImage}">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="${FAVICON}">
  <link rel="preload" href="/fonts/outfit.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="/fonts/dm-serif-display.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/fonts.css">
  <link rel="stylesheet" href="/site.css">
  <script src="/site.js" defer></script>${jsonld ? `\n  <script type="application/ld+json">${jsonld}</script>` : ''}
</head>`;
}

function header(c, { home = false, switchHref = c.switchHref } = {}) {
  const base = home ? '' : c.path;
  return `<a class="skip" href="#main">${c.skip}</a>
<header class="site-header">
  <div class="wrap">
    <a class="brand" href="${c.path}">Fabian Spitzer</a>
    <nav aria-label="${c.nav.label}">
      <a href="${base}#results">${c.nav.results}</a>
      <a href="${base}#get">${c.nav.shift}</a>
      <a href="${base}#about">${c.nav.about}</a>
      <a href="${base}#contact">${c.nav.contact}</a>
    </nav>
    <a class="lang" href="${switchHref}" hreflang="${c.lang === 'de' ? 'en' : 'de'}" data-track="language_switch">${c.switchLabel}</a>
    <a class="btn btn-primary btn-small cta-long" href="${base}#contact" data-track="cta_click">${c.headerCta}</a>
    <a class="btn btn-primary btn-small cta-short" href="${base}#contact" data-track="cta_click">${c.headerCtaShort}</a>
  </div>
</header>`;
}

function footer(c) {
  return `<footer class="site-footer">
  <div class="wrap">
    <p>© 2026 Fabian Spitzer, Berlin</p>
    <ul>
      <li><a href="${LINKS.linkedin}" rel="noopener" target="_blank">LinkedIn</a></li>
      <li><a href="${c.onePagerPath}">${c.footer.onePager}</a></li>
      <li><a href="/impressum.html">${c.footer.imprint}</a></li>
      <li><a href="/datenschutz.html">${c.footer.privacy}</a></li>
    </ul>
  </div>
</footer>`;
}

const facts = (c) => `<dl class="facts">
${c.profile.facts.map(([k, v]) => `        <div><dt>${k}</dt><dd>${v}</dd></div>`).join('\n')}
      </dl>`;

const portrait = (c) => PHOTO
  ? `<img class="portrait" src="${PHOTO}" alt="${c.profile.photoAlt}" width="176" height="176">`
  : `<div class="portrait portrait-initials" aria-hidden="true">FS</div>`;

function home(c) {
  const r = c.results;
  const [lead, ...others] = r.items;
  const result = (item, cls) => `<article class="result ${cls}">
        <p class="figure">${item.before ? `<span class="figure-before">${item.before}</span> ` : ''}${item.figure}</p>
        <p class="figure-caption">${item.caption}</p>
        <div class="result-body">
          <h3>${item.where}</h3>
          <p class="when">${item.when}</p>
          <p>${item.text}</p>${item.built ? `\n          <ul class="built">\n${item.built.map((x) => `            <li>${x}</li>`).join('\n')}\n          </ul>` : ''}
        </div>
      </article>`;
  const f = c.contact.form;
  return `${head(c, { title: c.title, description: c.description, path: c.path, alternates: { de: de.path, en: en.path }, jsonld: person(c) })}
<body>
${header(c, { home: true })}
<main id="main">

  <section class="hero">
    <div class="wrap hero-grid">
      <div>
        <h1>${c.hero.h1}</h1>
        <p class="lead">${c.hero.lead}</p>
        <div class="actions">
          <a class="btn btn-primary" href="${LINKS.booking}" target="_blank" rel="noopener noreferrer">${c.book}</a>
          <a class="btn btn-ghost" href="${c.cv}" download>${c.cvButton}</a>
        </div>
        <p class="hero-note">${c.hero.note}</p>
        <ul class="glance">
${c.hero.glance.map(([figure, text]) => `          <li><strong>${figure}</strong> <span>${text}</span></li>`).join('\n')}
        </ul>
      </div>
      <aside class="profile" aria-label="Fabian Spitzer">
        <div class="profile-head">
          ${portrait(c)}
          <p class="profile-name">Fabian Spitzer</p>
          <p class="profile-role">${c.profile.role}</p>
        </div>
        ${facts(c)}
      </aside>
    </div>
  </section>

  <section class="section" id="results">
    <div class="wrap">
      <h2>${r.h2}</h2>
      <p class="intro">${r.intro}</p>
      <div class="results">
      ${result(lead, 'result-lead')}
      ${others.map((i) => result(i, '')).join('\n      ')}
      </div>
      <h3 class="more-title">${r.moreTitle}</h3>
      <ul class="more">
${r.more.map(([when, where, text]) => `        <li><span class="when">${when}</span><strong>${where}</strong><span>${text}</span></li>`).join('\n')}
      </ul>
    </div>
  </section>

  <section class="section tint" id="get">
    <div class="wrap">
      <h2>${c.shift.h2}</h2>
      <p class="intro">${c.shift.intro}</p>
      <div class="shift-head" aria-hidden="true"><span>${c.shift.before}</span><span>${c.shift.after}</span></div>
      <ul class="shift">
${c.shift.rows.map(([before, title, text, proof]) => `        <li>
          <p class="shift-before" data-label="${c.shift.before}">${before}</p>
          <div class="shift-after">
            <h3>${title}</h3>
            <p>${text}</p>
            <p class="proof">${proof}</p>
          </div>
        </li>`).join('\n')}
      </ul>
    </div>
  </section>

  <section class="section" id="start">
    <div class="wrap">
      <h2>${c.plan.h2}</h2>
      <ol class="plan">
${c.plan.steps.map(([when, title, text]) => `        <li><p class="when">${when}</p><h3>${title}</h3><p>${text}</p></li>`).join('\n')}
      </ol>
    </div>
  </section>

  <section class="section tint" id="about">
    <div class="wrap about">
      <div>
        <h2>${c.about.h2}</h2>
        <blockquote><p>${c.about.statement}</p></blockquote>
        <p class="source">${c.about.source}</p>
        <p>${c.about.text}</p>
        <h3>${c.about.eduTitle}</h3>
        <ul class="edu">
${c.about.edu.map((e) => `          <li>${e}</li>`).join('\n')}
        </ul>
      </div>
      <div class="faq">
        <h2>${c.faq.h2}</h2>
${c.faq.items.map(([q, a]) => `        <details>
          <summary>${q}</summary>
          <p>${a}</p>
        </details>`).join('\n')}
      </div>
    </div>
  </section>

  <section class="contact" id="contact">
    <div class="wrap contact-grid">
      <div>
        <h2>${c.contact.h2}</h2>
        <p>${c.contact.text}</p>
        <a class="btn btn-primary" href="${LINKS.booking}" target="_blank" rel="noopener noreferrer">${c.book}</a>
        <p class="contact-or">${c.contact.or}</p>
        <ul class="contact-list">
          <li><a href="mailto:${LINKS.email}">${LINKS.email}</a></li>
          <li><a href="${LINKS.phoneHref}">${LINKS.phone}</a></li>
          <li><a href="${LINKS.linkedin}" target="_blank" rel="noopener">${c.contact.linkedin}</a></li>
          <li><a href="${c.cv}" download>${c.cvButton}</a></li>
          <li><a href="${c.contact.cvOther[1]}" download>${c.contact.cvOther[0]}</a></li>
        </ul>
      </div>
      <div class="form-card">
        <form id="contactForm" action="https://formsubmit.co/${LINKS.email}" method="POST" data-sending="${f.sending}">
          <h3>${f.title}</h3>
          <input type="hidden" name="_captcha" value="false">
          <input type="hidden" name="_template" value="table">
          <input type="hidden" name="_subject" value="${f.subject}">
          <input type="text" name="_honey" class="honey" tabindex="-1" autocomplete="off" aria-hidden="true">
          <label for="f-name">${f.name}</label>
          <input type="text" name="name" id="f-name" autocomplete="name" required>
          <label for="f-email">${f.email}</label>
          <input type="email" name="email" id="f-email" autocomplete="email" required>
          <label for="f-company">${f.company}</label>
          <input type="text" name="company" id="f-company" autocomplete="organization">
          <label for="f-message">${f.message}</label>
          <textarea name="message" id="f-message" rows="4" required></textarea>
          <button type="submit" class="btn btn-deep">${f.send}</button>
          <p class="form-privacy">${f.privacy} <a href="/datenschutz.html">${f.privacyLink}</a></p>
        </form>
        <div id="formSuccess" class="form-success" role="status" hidden>
          <h3>${f.okTitle}</h3>
          <p>${f.okText}</p>
        </div>
      </div>
    </div>
  </section>

</main>
${footer(c)}
</body>
</html>
`;
}

function onePager(c) {
  const o = c.onePager;
  const other = c === de ? en : de;
  return `${head(c, { title: o.title, description: c.description, path: c.onePagerPath, alternates: { de: de.onePagerPath, en: en.onePagerPath } })}
<body class="one-pager">
${header(c, { switchHref: other.onePagerPath })}
<main id="main">
  <div class="sheet">
    <header class="sheet-head">
      <div>
        <p class="sheet-name">Fabian Spitzer</p>
        <p>${c.profile.role}, Berlin</p>
      </div>
      <ul>
        <li><a href="mailto:${LINKS.email}">${LINKS.email}</a></li>
        <li><a href="${LINKS.phoneHref}">${LINKS.phone}</a></li>
        <li><a href="${LINKS.linkedin}">linkedin.com/in/fabian-spitzer</a></li>
        <li><a href="${SITE}${c.path}">fabian-spitzer.de</a></li>
      </ul>
    </header>
    <h1>${c.hero.h1}</h1>
    <p class="lead">${c.hero.lead}</p>
    <h2>${o.resultsTitle}</h2>
    <div class="sheet-results">
${c.results.items.map((i) => `      <div>
        <p class="figure">${i.before ? `<span class="figure-before">${i.before}</span> ` : ''}${i.figure}</p>
        <p class="figure-caption">${i.caption}</p>
        <p class="sheet-where">${i.where}, ${i.when}</p>
      </div>`).join('\n')}
    </div>
    <h2>${o.getTitle}</h2>
    <ul class="sheet-get">
${c.shift.rows.map(([, title, text]) => `      <li><strong>${title}</strong> ${text}</li>`).join('\n')}
    </ul>
    <h2>${o.factsTitle}</h2>
    ${facts(c)}
  </div>
  <p class="sheet-actions">
    <button type="button" class="btn btn-ghost" data-print>${o.print}</button>
    <a class="btn btn-primary" href="${c.cv}" download>${c.cvButton}</a>
  </p>
</main>
${footer(c)}
</body>
</html>
`;
}

// Former subpages now live on the homepage; keep their URLs working.
function redirect(anchor) {
  return `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Fabian Spitzer</title>
  <meta name="robots" content="noindex, follow">
  <link rel="canonical" href="${SITE}/">
  <script>location.replace(((navigator.language || 'de').toLowerCase().indexOf('de') === 0 ? '/' : '/en/') + '${anchor}');</script>
  <noscript><meta http-equiv="refresh" content="0; url=/${anchor}"></noscript>
</head>
<body><p><a href="/${anchor}">Weiter zu fabian-spitzer.de</a></p></body>
</html>
`;
}

function notFound() {
  return `${head(de, { title: 'Seite nicht gefunden | Fabian Spitzer', description: de.description, path: '/404.html', robots: '\n  <meta name="robots" content="noindex">' })}
<body>
${header(de)}
<main id="main">
  <section class="section">
    <div class="wrap">
      <h1>Diese Seite gibt es nicht.</h1>
      <p class="intro">Vielleicht wurde sie verschoben. Alles Wichtige steht auf der Startseite.</p>
      <p class="actions"><a class="btn btn-primary" href="/">Zur Startseite</a> <a class="btn btn-ghost" href="/en/">English homepage</a></p>
    </div>
  </section>
</main>
${footer(de)}
</body>
</html>
`;
}

// The legal texts live in the HTML files themselves (edit them there).
// Only head, header and footer are regenerated around their <main>.
function legal(file, title, description) {
  const main = readFileSync(join(ROOT, file), 'utf8').match(/<main[\s\S]*<\/main>/);
  if (!main) throw new Error(`${file}: <main> not found`);
  return `${head(de, { title, description, path: `/${file}`, robots: '\n  <meta name="robots" content="noindex, follow">' })}
<body>
${header(de)}
${main[0]}
${footer(de)}
</body>
</html>
`;
}

function sitemap() {
  const pair = (a, b) => [a, b].map((path) => `  <url>
    <loc>${SITE}${path}</loc>
    <xhtml:link rel="alternate" hreflang="de" href="${SITE}${a}"/>
    <xhtml:link rel="alternate" hreflang="en" href="${SITE}${b}"/>
  </url>`).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${pair(de.path, en.path)}
${pair(de.onePagerPath, en.onePagerPath)}
</urlset>
`;
}

out('index.html', home(de));
out('en/index.html', home(en));
out('was-unternehmen-bekommen.html', onePager(de));
out('what-companies-get.html', onePager(en));
out('track-record.html', redirect('#results'));
out('approach.html', redirect('#about'));
out('why-now.html', redirect(''));
out('404.html', notFound());
out('impressum.html', legal('impressum.html', 'Impressum | Fabian Spitzer', 'Impressum von fabian-spitzer.de.'));
out('datenschutz.html', legal('datenschutz.html', 'Datenschutzerklärung | Fabian Spitzer', 'Datenschutzerklärung gemäß DSGVO für fabian-spitzer.de.'));
out('sitemap.xml', sitemap());
