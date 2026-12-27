/* ══════════════════════════════════
   Fabian Spitzer · Shared JS
   ══════════════════════════════════ */

/* ── i18n ── */
const T = {
  de: {
    nav_track:"Track Record",
    nav_approach:"Arbeitsweise",
    nav_why:"Warum jetzt",
    nav_for_companies:"Für Unternehmen",
    nav_contact:"Kontakt",
    nav_cta:"Gespräch",
    nav_dl:"Lebenslauf ↓",
    hero_eyebrow:"Agentic COO &amp; Head of AI Operations · Berlin",
    hero_h1:"Ihre Firma wächst schneller als ihre Abläufe?<br><em>Ich baue das System dahinter.</em>",
    hero_sub:"Klare Abläufe, Kennzahlen und Führungskräfte, die selbst Verantwortung tragen. Und ich teste es bewusst, bis es ohne mich läuft. 18 Jahre Führung als Geschäftsführer, COO und Managing Director. Wo es sich lohnt, baue ich die KI dafür selbst.",
    m_volume:"Jahresvolumen, Bereich von null aufgebaut (CHECK24)",
    m_growth:"Finanzierungsvolumen, vorher 38 Mio. € (DFKP, 24 Monate)",
    m_ebitda:"EBITDA in sechs Monaten (Interlead)",
    m_team:"Conversion von Anfrage zu Abschluss (DFKP)",
    cta_talk:"Gespräch vereinbaren",
    strip_label:"Aufgebaut und skaliert bei",
    usp_eyebrow:"Was Sie bekommen",
    usp_headline:"Was in Ihrer Firma danach<br><em>anders ist.</em>",
    usp_bridge:"Bei CHECK24 habe ich mit dem Vorstand, einem Produktmanager und einem ITler angefangen. Elf Jahre später war der Bereich Marktführer mit über 4 Mrd. € Jahresvolumen. So arbeite ich: aufbauen, messbar machen, übergeben.",
    usp1_title:"Abläufe, die auch bei Störungen <em>tragen</em>.",
    usp1_claim:"Klare Zuständigkeiten und ein fester Plan für den Ausfall: Was passiert, wenn ein Partner abspringt, ein Produkt wegfällt oder ein System steht. Ihr Team handelt, ohne auf mich zu warten.",
    usp1_proof:"<strong>CHECK24:</strong> Schaltete eine Bank ein wichtiges Produkt ab, durfte der Vertrieb nicht stehen bleiben. Deshalb stand vorher fest, was das Team als Nächstes tut.",
    usp1_metric_label:"CHECK24 · 11 Jahre",
    usp2_title:"Zahlen, nach denen Sie <em>steuern</em> können.",
    usp2_claim:"Kennzahlen je Team, ein wöchentlicher Status und ein klares Bild, wo Conversion und Marge verloren gehen. Sie geben die Ziele vor, ich bringe Team und Prozesse dorthin.",
    usp2_proof:"<strong>DFKP (Geschäftsführer und COO):</strong> Finanzierungsvolumen in 24 Monaten von 38 auf 223 Mio. €, Conversion von Anfrage zu Abschluss plus 34 %. <strong>Interlead (Interim COO):</strong> operative Steuerung neu aufgesetzt; 27 Mio. € Umsatz und 1,3 Mio. € EBITDA in sechs Monaten.",
    usp2_metric_label:"Conversion · DFKP",
    usp3_title:"Führungskräfte aus den <em>eigenen Reihen</em>.",
    usp3_claim:"Teamleitungen und Heads of, die selbst Verantwortung tragen, dazu Academy und Einarbeitung, damit neue Leute schnell produktiv sind, auch wenn sich das Team verdoppelt.",
    usp3_proof:"<strong>CHECK24:</strong> Das Team hat sich in den ersten Jahren immer wieder verdoppelt. Die Führung kam aus den eigenen Reihen, neue Leute wurden in der eigenen Academy eingearbeitet.",
    usp3_metric_label:"bei CHECK24 und DFKP",
    usp4_title:"Vertrieb und Partnerkanäle, die <em>planbar</em> werden.",
    usp4_claim:"Direktvertrieb und Partnervertrieb, Partner nach Wirkung priorisiert, ein CRM, das den Ablauf führt. Ich baue die Teams dafür auf und führe sie.",
    usp4_proof:"<strong>FinCompare:</strong> Direktvertrieb und Partnervertrieb von null aufgebaut, HubSpot, Partner Scoring und gebührenbasierte Monetarisierung eingeführt. <strong>CHECK24:</strong> Bankpartner angebunden. <strong>DFKP:</strong> Partnernetzwerk aufgebaut.",
    usp4_metric_label:"direkt und Partner",
    usp5_title:"KI dort, wo sie sich <em>rechnet</em>.",
    usp5_claim:"Ich suche die Abläufe, in denen sich KI lohnt, rechne den Nutzen vor und führe sie mit Ihren Teams ein. Wo es sich lohnt, baue ich sie selbst. Datenschutz (DSGVO) und EU AI Act sind von Anfang an dabei.",
    usp5_proof:"<strong>AskProAI (01/2025 bis 11/2026):</strong> ein Unternehmen allein mit KI aufgebaut; Sprachagenten haben echte Kundenanrufe angenommen und Termine gebucht. Eigene Agentensysteme für Recherche und Marktbeobachtung laufen täglich.",
    usp5_metric_label:"als Maßstab",
    usp1_metric:">4 Mrd. €",
    usp2_metric:"+34 %",
    usp3_metric:"Academy",
    usp4_metric:"B2B · B2C",
    usp5_metric:"ROI",
    plan_eyebrow:"So starte ich",
    plan_headline:"Die ersten <em>90 Tage.</em>",
    plan1_key:"Tag 1 bis 30",
    plan1_title:"Verstehen",
    plan1_text:"Gespräche in den Teams, Abläufe und Zahlen ansehen. Ergebnis: die größten Engpässe bei Conversion, Marge und Durchlaufzeit, priorisiert und mit Verantwortlichen.",
    plan2_key:"Tag 31 bis 60",
    plan2_title:"Umbauen",
    plan2_text:"Die zwei bis drei wichtigsten Engpässe angehen, Kennzahlen je Team und einen festen Wochenrhythmus einführen, Zuständigkeiten klären.",
    plan3_key:"Tag 61 bis 90",
    plan3_title:"Übergeben",
    plan3_text:"Die Teamleitungen steuern ihre Zahlen selbst, die wichtigsten Abläufe sind für den Ausfall getestet, und der Plan für die nächsten Quartale steht.",
    lead_eyebrow:"Wie ich führe",
    lead_headline:"Ruhig und verlässlich. Klar und strukturiert.<br><em>Fördert Leute. Fair, aber konsequent.</em>",
    lead_text:"So beschreiben mich Vorgesetzte, Kollegen und Teams. Ich nehme Menschen mit, auch bei schwierigen Entscheidungen und bei der Einführung von KI. KI soll Menschen zu relevanteren Aufgaben bringen und sie nicht zurücklassen.",
    usp_sweet_label:"Was ich suche",
    usp_sweet_size_key:"Unternehmensgröße",
    usp_sweet_size_val:"Scale-ups und Mittelstand, gern auch größere Organisationen, die wachsen oder KI einführen",
    usp_sweet_model_key:"Geschäftsmodell",
    usp_sweet_model_val:"Vertriebs- und servicegetrieben · PE/VC Portfolios mit klarem Lieferauftrag",
    usp_sweet_format_key:"Format",
    usp_sweet_format_val:"Festanstellung als COO, Head of Operations, VP Operations oder Head of AI Operations · oder Interim Mandat über 3 bis 12 Monate",
    usp_sweet_loc_key:"Standort",
    usp_sweet_loc_val:"Berlin · DACH Raum · offen für einen Umzug bei passender Rolle",
    core_link_track:"Track Record ansehen →",
    core_link_approach:"Arbeitsweise →",
    core_link_why:"Warum jetzt →",
    wn_label:"Warum jetzt",
    whynow_hero_h1:"KI könnte vieles übernehmen.<br><em>Wenige bringen sie in den Betrieb.</em>",
    whynow_hero_sub:"Zwischen dem, was KI kann, und dem, was Unternehmen tatsächlich nutzen, liegt eine große Lücke. Sie zu schließen ist aus meiner Erfahrung eine Aufgabe für den Betrieb.",
    wn_cap:"Aufgaben, die Sprachmodelle theoretisch übernehmen könnten",
    wn_actual:"Heute tatsächlich abgedeckt",
    wn_text:"Anthropic hat das für Berufe aus Informatik und Mathematik gemessen: Sprachmodelle könnten theoretisch 94 % der Aufgaben übernehmen, in der tatsächlichen Nutzung abgedeckt sind 33 %. Die meisten Unternehmen haben eine KI Strategie. Wenige haben jemanden, der sie in den Betrieb bringt, über Teams, Prozesse und bestehende Abläufe hinweg. Meine Erfahrung: Genau dort liegt die Lücke, im Betrieb und nicht in der Technik.",
    wn_source:"Quelle: <a href=\"https://www.anthropic.com/research/labor-market-impacts\" target=\"_blank\" rel=\"noopener\">Anthropic, Labor market impacts of AI: A new measure and early evidence (März 2026)</a>",
    wn_kicker:"Wer diese Lücke jetzt schließt, verschafft sich einen Vorsprung. <em>Piloten allein bringen noch kein Ergebnis.</em>",
    wn_leg_th:"Theoretisch möglich",
    wn_leg_ob:"Tatsächlich genutzt",
    wn_chart_label:"Berufe aus Informatik und Mathematik. Quelle: Anthropic, März 2026.",
    wn_bar_ops:"Informatik &amp; Mathe",
    track_label:"Track Record",
    track_hero_h1:"Probleme, die ich gelöst habe.<br><em>Zahlen, die ich bewegt habe.</em>",
    track_hero_sub:"Elf Jahre CHECK24, Geschäftsführer und COO bei DFKP, Interim COO bei Interlead, Gründer von AskProAI. Hier sind die Ergebnisse.",
    t1_c:"„Konsumentenkredite von Grund auf aufbauen und zur Marktführerschaft bringen.“",
    t1_a:"Managing Director Consumer Loans. Start mit dem Vorstand, einem Produktmanager und einem ITler. Bankpartner angebunden, eine mehrstufige Vertriebsorganisation mit Teamleitungen, Heads of, Backoffice, Academy und Operations Management aufgebaut, die eigenen CRM Systeme mitentwickelt und wöchentlich an die Eigentümer berichtet.",
    t1_l:"Jahresvolumen",
    t2_c:"„38 Mio. € Finanzierungsvolumen. Daraus ein Geschäft machen, das skaliert.“",
    t2_a:"Als Geschäftsführer und COO Operations, Recruiting und Conversion neu geordnet. Teamstrukturen, Performance Management, Partnernetzwerk und eine interne Academy aufgebaut. Finanzierungsvolumen in 24 Monaten von 38 auf 223 Mio. €, fast das Sechsfache; Conversion von Anfrage zu Abschluss plus 34 %.",
    t2_l:"Finanzierungsvolumen (vorher 38 Mio. €)",
    t3_c:"„Leadgenerierung für Unternehmen mit B2C Kunden. Die operative Steuerung neu aufsetzen.“",
    t3_a:"Als Interim COO: operative Steuerung neu aufgesetzt, Führungsstruktur aufgebaut, datenbasierte Steuerung eingeführt, neue Produktlinien gestartet sowie Onboarding und Vertriebsprozesse skaliert. 27 Mio. € Umsatz und 1,3 Mio. € EBITDA in sechs Monaten.",
    t3_l:"EBITDA in 6 Monaten",
    track_earlier_label:"Frühere Stationen",
    t4_c:"„B2B Vertriebskanäle für die Finanzierung von KMU von null aufbauen.“",
    t4_a:"Direktvertrieb und Partnervertrieb von Grund auf aufgebaut. HubSpot, ein Scoring für Partner und gebührenbasierte Monetarisierung eingeführt. Multiplikatoren als neue Partnergruppe erschlossen. Teams in Vertrieb, Partnermanagement und Kundenservice geführt.",
    t5_c:"„EdTech von der Idee bis zur Marktvalidierung.“",
    t5_a:"Mitgegründet und geführt: Produkt, Geschäftsentwicklung und erste Pilotpartnerschaften im Markt für die Kommunikation zwischen Eltern und Schulen.",
    ai_label:"AskProAI · 01/2025 bis 11/2026",
    ai_h3:"Dann habe ich selbst ein Unternehmen mit KI aufgebaut, um zu verstehen, was es wirklich braucht.",
    ai_p:"Von Januar 2025 bis November 2026 habe ich AskProAI allein mit KI aufgebaut: Sprachagenten für echte Kunden, von der Anrufannahme bis zur Terminvereinbarung, eine eigene Kundenverwaltung mit Terminmanagement und KI in Entwicklung und Betrieb. Im November 2026 habe ich das Vorhaben abgeschlossen und die Technologie verkauft. Zwei Dinge habe ich dabei gelernt: Ich arbeite lieber im Team, und in größeren Organisationen wirkt KI deutlich stärker. Genau dort will ich sie jetzt in den Betrieb bringen.",
    how_label:"Arbeitsweise",
    approach_hero_h1:"Eine Führungskraft.<br><em>Mehrere Formen der Zusammenarbeit.</em>",
    approach_hero_sub:"Operative Führung, eigene Praxis mit KI und messbare Ergebnisse, passend zu dem, was Sie brauchen.",
    h1_t:"KI in den echten Betrieb",
    h1_d:"Vom Pilot in den Regelbetrieb: eingebettet in echte Prozesse, gemessen an KPIs, von den Teams übernommen.",
    h2_t:"Ein Ansatz statt Insellösungen",
    h2_d:"Agenten, Prozesssteuerung und Automatisierung über das ganze Unternehmen geplant, mit dem Return on Investment als Maßstab.",
    h3_t:"Organisationen, die wachsen",
    h3_d:"KPIs, Prozesse, Teamstrukturen, P&amp;L Steuerung. Mehrstufige Organisationen mit klaren Rollen und Leuten, die bleiben.",
    h4_t:"Im Team, nicht daneben",
    h4_d:"Ich arbeite in Ihrem Team, nicht daneben. Ich nehme die Menschen mit, auch bei schwierigen Entscheidungen, und sorge dafür, dass das Gebaute im Alltag hält.",
    eng_title:"Formen der Zusammenarbeit",
    e1_label:"Primär",
    e1_mode:"Festanstellung in einer Führungsrolle",
    e1_detail:"COO, Head of AI Operations, AI Transformation Lead oder VP Operations. Festes Mitglied der Führung mit voller Verantwortung.",
    e2_label:"Sekundär",
    e2_mode:"Interim Mandate",
    e2_detail:"3 bis 12 Monate. Interim COO, KI in den Betrieb bringen, Organisationen aufbauen oder Führungslücken überbrücken.",
    e3_label:"Selektiv",
    e3_mode:"Abgegrenzte KI Projekte",
    e3_detail:"KI Check, KI Roadmap mit Governance und Datenschutz oder ein Pilot bis in den Betrieb. Ergebnisse, die laufen, keine Foliensätze.",
    fit_label:"Passt es?",
    fit_h2:"Unternehmen holen mich, wenn …",
    f1_q:"„Wir haben eine KI Strategie, aber niemand bringt sie in unseren Betrieb.“",
    f1_a:"Ich übersetze KI Potenzial in Abläufe, die Ihre Teams tatsächlich übernehmen, abteilungsübergreifend und nicht im Silo.",
    f2_q:"„Wir wachsen schnell, und der Betrieb kommt nicht hinterher.“",
    f2_a:"Ich baue das operative Rückgrat: KPIs, Prozesse, Teamstrukturen. Bei CHECK24 und FinCompare von Grund auf aufgebaut, bei DFKP im laufenden Betrieb neu geordnet.",
    f3_q:"„Wir haben KI Lizenzen gekauft, aber niemand kann den Nutzen zeigen.“",
    f3_a:"Ich suche die Abläufe, in denen sich KI lohnt, führe verstreute Werkzeuge in einen Ansatz zusammen und messe den Ertrag. Governance und Datenschutz sind von Anfang an dabei.",
    f4_q:"„Produkt, Entwicklung und Operations bewegen sich, aber nicht gemeinsam.“",
    f4_a:"Ich arbeite an der Schnittstelle und bringe die Bereiche um eine gemeinsame Umsetzung zusammen, nicht nur um gemeinsame Meetings.",
    f5_q:"„Wir brauchen keinen weiteren Berater, sondern jemanden, der mitarbeitet.“",
    f5_a:"Ich werde Teil Ihres Teams. Ich arbeite mit Führung, Entwicklung und Operations zusammen und bleibe, bis die Veränderung hält.",
    cta_h2:"Sie wachsen schneller als Ihre Abläufe?<br><em>Sprechen wir.</em>",
    cta_sub:"30 Minuten per Video. Sie erzählen, wo es hakt. Ich sage Ihnen, wo ich ansetzen würde und ob es passt.",
    cta_book:"Meeting buchen →",
    ph_name:"Erika Muster",
    ph_email:"erika@firma.de",
    ph_company:"Muster GmbH, Geschäftsführung",
    ph_message:"Wir suchen …",
    form_name:"Name",
    form_company:"Unternehmen und Rolle",
    form_message:"Worum geht es?",
    form_alt:"Oder auf <a href=\"https://www.linkedin.com/in/fabian-spitzer/\" target=\"_blank\" rel=\"noopener\">LinkedIn</a> vernetzen",
    form_btn:"Nachricht senden",
    form_ok_h:"Nachricht erhalten.",
    form_ok_p:"Ich melde mich innerhalb von 24 Stunden und freue mich auf das Gespräch.",
    footer_cv:"Lebenslauf herunterladen (PDF)",
    footer_1pager:"1-Pager",
    hero_brief_label:"Was Sie bekommen ↓",
    page_cta:"Bereit für ein Gespräch? <em>Zum Kontakt.</em>",
    page_cta_btn:"Gespräch vereinbaren",
    footer_1pager_href:"/was-unternehmen-bekommen.html",
    hero_brief_href:"/was-unternehmen-bekommen.html",
    ctx_t1:"CHECK24 · 11 Jahre",
    ctx_t2:"DFKP · 2 Jahre",
    ctx_t3:"Interlead · 6 Monate",
    ctx_t4:"FinCompare · 2019 bis 2021",
    ctx_t5:"Schulport · 2018 bis 2020",
    cv_href:"/Fabian_Spitzer_Lebenslauf_DE_A.pdf",
  }
};

// German browsers get German unless the visitor has chosen a language.
let lang = localStorage.getItem('fsLang') || ((navigator.language || '').toLowerCase().startsWith('de') ? 'de' : 'en');

function setLang(l) {
  lang = l;
  localStorage.setItem('fsLang', l);
  const btn = document.getElementById('langBtn');
  if (btn) btn.textContent = l === 'en' ? 'DE' : 'EN';
  document.documentElement.lang = l;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const k = el.getAttribute('data-i18n');
    if (l === 'de' && T.de[k]) el.innerHTML = T.de[k];
    else if (l === 'en' && el._en) el.innerHTML = el._en;
  });
  renderMetrics();
  document.querySelectorAll('[data-i18n-ph]').forEach(el => {
    const k = el.getAttribute('data-i18n-ph');
    if (el._enPh === undefined) el._enPh = el.placeholder;
    el.placeholder = (l === 'de' && T.de[k]) ? T.de[k] : el._enPh;
  });
  document.querySelectorAll('[data-i18n-href]').forEach(el => {
    const k = el.getAttribute('data-i18n-href');
    if (l === 'de' && T.de[k]) el.setAttribute('href', T.de[k]);
    else if (l === 'en' && el._enHref) el.setAttribute('href', el._enHref);
  });
}
function toggleLang() { setLang(lang === 'en' ? 'de' : 'en'); }

/* ── Counter animation ── */
// Formats a hero metric for the active language (prefix, suffix, decimal mark).
function metricText(el, value) {
  const de = lang === 'de';
  const pre = (de ? el.dataset.prefixDe : el.dataset.prefix) || '';
  const suf = (de ? el.dataset.suffixDe : el.dataset.suffix) || '';
  let num = el.dataset.count.includes('.') ? value.toFixed(1) : String(Math.round(value));
  if (de) num = num.replace('.', ',');
  return pre + num + suf;
}
function renderMetrics() {
  document.querySelectorAll('[data-count][data-suffix-de]').forEach(el => {
    el.querySelector('span').textContent = metricText(el, parseFloat(el.dataset.count));
  });
}
function counter(el, target, dur) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const start = performance.now();
  (function step(now) {
    const p = Math.min((now - start) / dur, 1);
    const e = 1 - Math.pow(1 - p, 3);
    el.querySelector('span').textContent = metricText(el, target * e);
    if (p < 1) requestAnimationFrame(step);
  })(performance.now());
}

document.addEventListener('DOMContentLoaded', () => {
  // Store EN originals
  document.querySelectorAll('[data-i18n]').forEach(el => { el._en = el.innerHTML; });
  document.querySelectorAll('[data-i18n-href]').forEach(el => { el._enHref = el.getAttribute('href'); });
  if (lang === 'de') setLang('de');

  // Scroll progress
  const prog = document.querySelector('.scroll-progress');
  if (prog) {
    window.addEventListener('scroll', () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      prog.style.width = h > 0 ? (window.scrollY / h * 100) + '%' : '0';
    }, { passive: true });
  }

  // Counter animation
  const cObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const el = e.target;
        counter(el, parseFloat(el.dataset.count), 1400);
        cObs.unobserve(el);
      }
    });
  }, { threshold: .5 });
  document.querySelectorAll('[data-count]').forEach(el => cObs.observe(el));

  // Reveal on scroll
  const rObs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('v'); rObs.unobserve(e.target); } });
  }, { threshold: .06, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.r').forEach(el => rObs.observe(el));

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function(e) {
      e.preventDefault();
      const t = document.querySelector(this.getAttribute('href'));
      if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // Active nav state
  const path = location.pathname;
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href');
    if (href && !href.startsWith('#') && path.includes(href)) {
      a.classList.add('active');
    }
  });

  // ── Mobile menu ──
  const burger = document.getElementById('navBurger');
  const navEl = document.querySelector('nav');
  if (burger && navEl) {
    const menu = document.getElementById('navMenu');

    function toggleMenu(force) {
      const opening = force !== undefined ? force : !navEl.classList.contains('menu-open');
      navEl.classList.toggle('menu-open', opening);
      burger.setAttribute('aria-expanded', String(opening));
      burger.setAttribute('aria-label', opening ? 'Close menu' : 'Open menu');
      document.body.classList.toggle('menu-locked', opening);
      if (opening && menu) {
        const first = menu.querySelector('a');
        if (first) setTimeout(() => first.focus(), 100);
      }
    }

    burger.addEventListener('click', () => toggleMenu());

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && navEl.classList.contains('menu-open')) {
        toggleMenu(false);
        burger.focus();
      }
    });

    if (menu) {
      menu.addEventListener('click', e => {
        if (e.target.matches('a')) toggleMenu(false);
      });
    }

    document.addEventListener('click', e => {
      if (navEl.classList.contains('menu-open') && !navEl.contains(e.target)) {
        toggleMenu(false);
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 768 && navEl.classList.contains('menu-open')) {
        toggleMenu(false);
      }
    }, { passive: true });

    if (menu) {
      menu.addEventListener('keydown', e => {
        if (e.key !== 'Tab' || !navEl.classList.contains('menu-open')) return;
        const focusable = [burger, ...menu.querySelectorAll('a, button')];
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault(); last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault(); first.focus();
        }
      });
    }
  }

  // Contact form (AJAX submit)
  const form = document.getElementById('contactForm');
  const success = document.getElementById('formSuccess');
  if (form) {
    form.addEventListener('submit', async function(e) {
      e.preventDefault();
      const btn = form.querySelector('.form-submit');
      const orig = btn.textContent;
      btn.disabled = true;
      btn.textContent = '...';
      try {
        const res = await fetch(form.action, { method:'POST', body:new FormData(form), headers:{'Accept':'application/json'} });
        if (res.ok || res.status === 200) {
          form.style.display = 'none';
          success.classList.add('show');
        } else { throw new Error(); }
      } catch {
        btn.disabled = false;
        btn.textContent = orig;
        form.submit();
      }
    });
  }
});

/* ── Consent banner (GA4) ── */
(function() {
  var STORAGE_KEY = 'fs_consent_v1';
  var TXT = {
    de: {
      title: 'Cookies & Analyse',
      body: 'Wir nutzen Google Analytics 4 (anonymisiert), um zu verstehen, welche Inhalte gelesen werden. Daten werden erst nach deiner Einwilligung erhoben.',
      accept: 'Akzeptieren',
      reject: 'Ablehnen',
      privacy: 'Datenschutz'
    },
    en: {
      title: 'Cookies & Analytics',
      body: 'We use Google Analytics 4 (anonymised) to understand which content gets read. Data is only collected after your consent.',
      accept: 'Accept',
      reject: 'Reject',
      privacy: 'Privacy'
    }
  };

  function getLang() {
    var l = (document.documentElement.lang || 'de').toLowerCase();
    return l.indexOf('en') === 0 ? 'en' : 'de';
  }

  function getStored() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null'); }
    catch (e) { return null; }
  }

  function store(analyticsGranted) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        analytics: !!analyticsGranted,
        ts: new Date().toISOString(),
        version: 1
      }));
    } catch (e) {}
  }

  function applyConsent(granted) {
    if (typeof gtag === 'function') {
      gtag('consent', 'update', {
        'analytics_storage': granted ? 'granted' : 'denied'
      });
    }
  }

  function removeBanner() {
    var el = document.getElementById('fs-consent-banner');
    if (el && el.parentNode) el.parentNode.removeChild(el);
  }

  function el(tag, attrs, text) {
    var node = document.createElement(tag);
    if (attrs) {
      for (var k in attrs) {
        if (Object.prototype.hasOwnProperty.call(attrs, k)) node.setAttribute(k, attrs[k]);
      }
    }
    if (text != null) node.textContent = text;
    return node;
  }

  function build() {
    var t = TXT[getLang()];

    var wrap = el('div', {
      id: 'fs-consent-banner',
      role: 'dialog',
      'aria-labelledby': 'fs-consent-title',
      'aria-describedby': 'fs-consent-body'
    });

    var inner = el('div', { 'class': 'fs-consent-inner' });

    var textWrap = el('div', { 'class': 'fs-consent-text' });
    textWrap.appendChild(el('strong', { id: 'fs-consent-title' }, t.title));

    var p = el('p', { id: 'fs-consent-body' }, t.body + ' ');
    var link = el('a', { href: '/datenschutz.html' }, t.privacy);
    p.appendChild(link);
    p.appendChild(document.createTextNode('.'));
    textWrap.appendChild(p);

    var actions = el('div', { 'class': 'fs-consent-actions' });
    var rejectBtn = el('button', { type: 'button', 'class': 'fs-consent-btn fs-consent-reject' }, t.reject);
    var acceptBtn = el('button', { type: 'button', 'class': 'fs-consent-btn fs-consent-accept' }, t.accept);

    rejectBtn.addEventListener('click', function() {
      store(false); applyConsent(false); removeBanner();
    });
    acceptBtn.addEventListener('click', function() {
      store(true); applyConsent(true); removeBanner();
    });

    actions.appendChild(rejectBtn);
    actions.appendChild(acceptBtn);

    inner.appendChild(textWrap);
    inner.appendChild(actions);
    wrap.appendChild(inner);

    document.body.appendChild(wrap);
  }

  function init() {
    if (getStored() !== null) return;
    if (!document.body) {
      document.addEventListener('DOMContentLoaded', build);
    } else {
      build();
    }
  }

  window.fsConsent = {
    revoke: function() {
      try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}
      applyConsent(false);
      removeBanner();
      build();
    },
    state: function() { return getStored(); }
  };

  init();
})();

/* ── GA4 conversion events ── */
(function() {
  function send(name, params) {
    if (typeof gtag !== 'function') return;
    try { gtag('event', name, params || {}); } catch (e) {}
  }

  function clean(s) {
    return (s || '').trim().replace(/\s+/g, ' ').substring(0, 80);
  }

  document.addEventListener('click', function(e) {
    var a = e.target && e.target.closest && e.target.closest('a');
    if (!a) return;
    var href = a.getAttribute('href') || '';
    var label = clean(a.textContent);

    // PDF download
    if (/\.pdf(\?|$)/i.test(href)) {
      var fname = href.split('/').pop().split('?')[0];
      send('pdf_download', {
        file_name: fname,
        link_url: href,
        link_text: label
      });
      return;
    }

    // Contact methods
    if (href.indexOf('mailto:') === 0) {
      send('contact_method_click', { method: 'email', link_url: href });
      return;
    }
    if (href.indexOf('tel:') === 0) {
      send('contact_method_click', { method: 'phone', link_url: href });
      return;
    }

    // Outbound (different host)
    if (/^https?:\/\//i.test(href)) {
      try {
        var url = new URL(href, location.href);
        if (url.host && url.host !== location.host) {
          send('outbound_click', {
            link_url: href,
            link_domain: url.host,
            link_text: label
          });
          return;
        }
      } catch (err) {}
    }

    // Internal CTA link
    var cls = a.getAttribute('class') || '';
    var m = cls.match(/\b(btn-primary|btn-secondary|nav-cta)\b/);
    if (m) {
      send('cta_click', {
        cta_label: label,
        cta_destination: href,
        cta_class: m[1]
      });
    }
  });

  function watchForm() {
    var success = document.getElementById('formSuccess');
    if (!success) return;
    var obs = new MutationObserver(function() {
      if (success.classList.contains('show')) {
        send('generate_lead', {
          form_location: 'homepage',
          form_id: 'contactForm'
        });
        obs.disconnect();
      }
    });
    obs.observe(success, { attributes: true, attributeFilter: ['class'] });
  }

  function watchLang() {
    var btn = document.getElementById('langBtn');
    if (!btn) return;
    var oldLang = null;
    btn.addEventListener('click', function() {
      oldLang = document.documentElement.lang || '';
    }, true);
    btn.addEventListener('click', function() {
      var newLang = document.documentElement.lang || '';
      if (oldLang && newLang && oldLang !== newLang) {
        send('language_switch', { from_lang: oldLang, to_lang: newLang });
      }
    }, false);
  }

  function init() {
    watchForm();
    watchLang();
  }

  if (!document.body) document.addEventListener('DOMContentLoaded', init);
  else init();
})();

