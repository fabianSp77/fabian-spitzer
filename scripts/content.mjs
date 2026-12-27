// All visible copy of the site, German and English.
// Edit here, then run `node scripts/build.mjs`. Do not edit the generated HTML by hand.
// Rules: no headcount figures, AskProAI is finished (01/2025 to 11/2026).

export const LINKS = {
  booking: 'https://calendly.com/fabhandy/30min',
  linkedin: 'https://www.linkedin.com/in/fabian-spitzer/',
  email: 'fabian@fabian-spitzer.de',
  phone: '+49 160 4366218',
  phoneHref: 'tel:+491604366218',
  cvDe: '/Fabian_Spitzer_Lebenslauf_DE_A.pdf',
  cvEn: '/Fabian_Spitzer_CV_EN_A.pdf',
};

// Square portrait in the repo root. Empty string shows the initials instead.
export const PHOTO = '/foto.jpg';

const de = {
  lang: 'de',
  path: '/',
  onePagerPath: '/was-unternehmen-bekommen.html',
  cv: LINKS.cvDe,
  ogImage: '/og-image.png',
  title: 'Fabian Spitzer | COO und Head of Operations in Berlin',
  description: 'Ihre Firma wächst schneller als ihre Abläufe? Ich baue das System dahinter. CHECK24 Konsumentenkredite: über 4 Mrd. € im Jahr. DFKP: 223 Mio. € (2023).',
  skip: 'Zum Inhalt springen',
  nav: { results: 'Ergebnisse', shift: 'Was Sie bekommen', about: 'So arbeite ich', contact: 'Kontakt', label: 'Hauptmenü', menu: 'Menü' },
  switchLabel: 'English',
  switchShort: 'EN',
  switchHref: '/en/',
  headerCta: 'Gespräch vereinbaren',
  headerCtaShort: 'Kontakt',
  book: '30 Minuten kennenlernen',
  cvButton: 'Lebenslauf als PDF',
  hero: {
    who: ['Fabian Spitzer', 'COO und Head of Operations, Berlin', 'Festanstellung oder Interim'],
    h1: 'Ihre Firma wächst schneller als ihre Abläufe? <span>Ich baue das System dahinter.</span>',
    lead: 'Mit klaren Abläufen, Kennzahlen und Führungskräften, die selbst Verantwortung tragen. Und ich teste das System so lange, bis es auch ohne mich läuft.',
    note: 'COO und Geschäftsführer mit 18 Jahren Führungserfahrung in Digitalunternehmen und FinTechs.',
    glance: [
      ['über 4 Mrd. €', 'Kreditvolumen pro Jahr, bei CHECK24 von null aufgebaut'],
      ['223 Mio. €', 'Finanzierungsvolumen bei DFKP 2023, 2021 waren es gut 90 Mio. €'],
      ['1,3 Mio. €', 'EBITDA bei Interlead, in sechs Monaten erreicht'],
    ],
  },
  profile: {
    role: 'COO und Head of Operations',
    photoAlt: 'Porträt von Fabian Spitzer',
    facts: [
      ['Rolle', 'COO, Head of Operations oder Head of AI Operations'],
      ['Form', 'Festanstellung oder Interim für 3 bis 12 Monate'],
      ['Bereiche', 'Operations, Vertrieb, Partner, Kundenservice, HR und Academy'],
      ['Ort', 'Berlin, Umzug nach Absprache'],
      ['Start', 'Nach Absprache'],
      ['Sprachen', 'Deutsch (Muttersprache), Englisch'],
    ],
  },
  results: {
    h2: 'Was ich geleistet habe',
    items: [
      {
        figure: '4 Mrd. €', before: 'über', caption: 'Kreditvolumen pro Jahr',
        where: 'CHECK24, Managing Director Consumer Loans', context: 'Vergleichsportal', when: '2007 bis 2018',
        text: 'Den Bereich Konsumentenkredite von null aufgebaut und zur Marktführerschaft geführt. Begonnen habe ich mit dem Vorstand, einem Produktmanager und einem Kollegen aus der IT.',
        built: ['Bankpartner angebunden', 'Vertriebsorganisation mit Teamleitungen und Bereichsleitungen', 'Backoffice, Operations Management und eigene Academy', 'Eigene CRM-Systeme mit der IT mitentwickelt', 'Jede Woche an die Eigentümer berichtet'],
      },
      {
        figure: '223 Mio. €', before: 'von gut 90 auf', caption: 'vermitteltes Finanzierungsvolumen, 2021 auf 2023',
        where: 'DFKP, Geschäftsführer und COO', context: 'Firmenkreditvermittlung für den Mittelstand', when: '2022 bis 2024',
        text: 'Operations, Recruiting und Vertriebsabläufe neu geordnet und die Conversion von Anfrage zu Abschluss um 34 % erhöht. Das Partnernetz von rund 70 auf über 150 Banken und Finanzierer mit ausgebaut.',
      },
      {
        figure: '1,3 Mio. €', caption: 'EBITDA bei 27 Mio. € Umsatz, erreicht in sechs Monaten',
        where: 'Interlead, Interim COO', context: 'Leadgenerierung für Unternehmen mit B2C-Kunden', when: '2024',
        text: 'Operative Steuerung neu aufgesetzt, Führungsstruktur aufgebaut, neue Produktlinien gestartet.',
      },
    ],
    moreTitle: 'Außerdem',
    more: [
      ['2025 bis 2026', 'AskProAI, Gründer', 'Als Einzelgründer mit KI ein Unternehmen aufgebaut: Telefonassistenz und Terminbuchung für kleine und mittlere Unternehmen, mit eigener Kundenverwaltung. Im November 2026 beendet und die Technologie verkauft.'],
      ['2019 bis 2021', 'FinCompare, Head of Sales, Partner Management und Operations', 'Finanzierungsplattform für kleine und mittlere Unternehmen. Direktvertrieb und Partnervertrieb von null aufgebaut. HubSpot, Partnerbewertung und gebührenbasierte Erlöse eingeführt.'],
      ['2018 bis 2020', 'Schulport.de, Mitgründer und CEO', 'Ein Angebot für Schulen und Eltern von der Idee bis zur Marktvalidierung geführt.'],
    ],
  },
  shift: {
    h2: 'Was Sie bekommen',
    intro: 'So sieht es oft aus, wenn Wachstum die Abläufe überholt. Und das mache ich daraus.',
    before: 'Heute oft so',
    after: 'So läuft es mit mir',
    rows: [
      ['Fällt ein Partner, ein Produkt oder ein System aus, warten alle auf die Geschäftsführung.',
        'Das Team weiß, was bei Ausfällen zu tun ist.',
        'Klare Zuständigkeiten und ein Plan für den Ausfall. Ihr Team handelt selbst.',
        'Bei CHECK24 durfte der Vertrieb nicht stehen bleiben, wenn eine Bank ein wichtiges Produkt abschaltete. Deshalb war vorher festgelegt, was das Team dann tut.'],
      ['Zahlen kommen spät, und jeder liest sie anders.',
        'Jedes Team steuert nach seinen Kennzahlen.',
        'Ein Wochenstatus, der zeigt, wo Abschlüsse und Marge verloren gehen und wer sich darum kümmert.',
        'Bei DFKP die Conversion über kennzahlengesteuerte Vertriebsabläufe um 34 % erhöht.'],
      ['Alles läuft über zwei oder drei Personen.',
        'Führungskräfte aus den eigenen Reihen entscheiden selbst.',
        'Teamleitungen und Bereichsleitungen mit echter Verantwortung, dazu eine Einarbeitung, die neue Leute schnell produktiv macht.',
        'Bei CHECK24 hat sich das Team in den ersten Jahren immer wieder verdoppelt. Neue Leute wurden in der eigenen Academy eingearbeitet.'],
      ['Der Umsatz hängt von einzelnen Personen und vom Zufall ab.',
        'Direktvertrieb und Partnergeschäft werden planbar.',
        'Kanäle aufbauen, Partner nach Wirkung priorisieren und ein CRM einrichten, das durch den Ablauf führt.',
        'Bei FinCompare habe ich Direktvertrieb und Partnervertrieb von null aufgebaut, bei CHECK24 die Bankpartner angebunden.'],
      ['KI-Lizenzen sind gekauft, aber niemand kann den Nutzen zeigen.',
        'KI arbeitet dort, wo sie sich rechnet.',
        'Den Nutzen vorher durchrechnen, KI gemeinsam mit den Teams einführen, Datenschutz und EU AI Act von Anfang an mitdenken. Wo es sinnvoll ist, setze ich die Lösung selbst auf.',
        'Bei AskProAI habe ich Sprachagenten in den Kundenbetrieb gebracht. Sie haben Anrufe angenommen und Termine gebucht.'],
    ],
  },
  plan: {
    h2: 'Die ersten 90 Tage',
    intro: 'So plane ich den Start. Die Schwerpunkte legen wir gemeinsam fest.',
    steps: [
      ['Tag 1 bis 30', 'Verstehen', 'Gespräche in den Teams führen, Abläufe und Zahlen ansehen. Am Ende stehen die größten Engpässe fest, nach Wirkung sortiert und mit Verantwortlichen.'],
      ['Tag 31 bis 60', 'Umbauen', 'Die zwei bis drei wichtigsten Engpässe angehen, Kennzahlen je Team und einen festen Wochenrhythmus einführen.'],
      ['Tag 61 bis 90', 'Verankern', 'Die Teamleitungen steuern ihre Zahlen selbst, für die wichtigsten Abläufe gibt es einen getesteten Notfallplan, der Plan für die nächsten Quartale steht.'],
    ],
  },
  about: {
    h2: 'So arbeite ich',
    statement: 'Ruhig und verlässlich. Klar und strukturiert. Fair, aber konsequent. Und jemand, der Leute fördert.',
    source: 'So beschreiben mich Vorgesetzte, Kollegen und Teams.',
    text: 'Ich nehme Menschen mit, auch bei schwierigen Entscheidungen. So will ich auch KI einführen: als Entlastung, die Raum für wichtigere Aufgaben schafft.',
    eduTitle: 'Qualifikationen',
    edu: ['Betriebswirtschaft, Zertifikatslehrgang der DEKRA Akademie', 'Projektmanagement: IPMA Level D, Scrum, Kanban (DEKRA Akademie)'],
  },
  faq: {
    h2: 'Kurz beantwortet',
    items: [
      ['Warum nach der eigenen Firma wieder in die Festanstellung?', 'Ich habe AskProAI bewusst abgeschlossen und die Technologie verkauft. Ich arbeite lieber im Team als allein, und nach meiner Erfahrung wirkt KI in größeren Organisationen deutlich stärker.'],
      ['Welche Unternehmen passen?', 'Scale-ups und Mittelstand mit Vertrieb oder Service im Kern, auch Beteiligungen von PE und VC. Ebenso größere Organisationen, die wachsen oder KI einführen.'],
      ['Ist zuerst auch ein Interimsmandat möglich?', 'Ja, für 3 bis 12 Monate.'],
      ['Von wo aus arbeiten Sie?', 'Von Berlin aus für Unternehmen in Deutschland, Österreich und der Schweiz. Ein Umzug ist nach Absprache möglich.'],
    ],
  },
  contact: {
    h2: 'Ihre Firma wächst schneller als ihre Abläufe? Sprechen wir.',
    text: '30 Minuten per Video. Sie erzählen, wo es hakt. Ich sage Ihnen, wo ich ansetzen würde und ob es passt.',
    or: 'Oder direkt:',
    linkedin: 'LinkedIn',
    cvOther: ['CV in English', LINKS.cvEn, 'en'],
    form: {
      title: 'Nachricht senden', name: 'Name', email: 'E-Mail', company: 'Unternehmen und Rolle (optional)', message: 'Worum geht es?',
      send: 'Nachricht senden', sending: 'Wird gesendet …',
      okTitle: 'Nachricht angekommen.', okText: 'Ich melde mich innerhalb von 24 Stunden.',
      privacy: 'Ihre Angaben nutze ich nur, um zu antworten.', privacyLink: 'Datenschutz',
      subject: 'Website: neue Anfrage',
    },
  },
  footer: { onePager: 'Kurzprofil auf einer Seite', imprint: 'Impressum', privacy: 'Datenschutz', consent: 'Statistik-Einstellungen' },
  onePager: {
    title: 'Kurzprofil | Fabian Spitzer',
    print: 'Als PDF speichern',
    resultsTitle: 'Ergebnisse',
    getTitle: 'Was Sie bekommen',
    factsTitle: 'Eckdaten',
  },
};

const en = {
  lang: 'en',
  path: '/en/',
  onePagerPath: '/what-companies-get.html',
  cv: LINKS.cvEn,
  ogImage: '/og-image-en.png',
  title: 'Fabian Spitzer | COO and Head of Operations in Berlin',
  description: 'Growing faster than your processes? I build the system behind it. CHECK24 consumer loans: over €4bn a year. DFKP: €223m in 2023.',
  skip: 'Skip to content',
  nav: { results: 'Results', shift: 'What you get', about: 'How I work', contact: 'Contact', label: 'Main menu', menu: 'Menu' },
  switchLabel: 'Deutsch',
  switchShort: 'DE',
  switchHref: '/',
  headerCta: 'Book a call',
  headerCtaShort: 'Contact',
  book: 'Book a 30-minute intro call',
  cvButton: 'CV (PDF)',
  hero: {
    who: ['Fabian Spitzer', 'COO and Head of Operations, Berlin', 'Permanent or interim'],
    h1: 'Growing faster than your processes? <span>I build the system behind it.</span>',
    lead: 'With clear processes, KPIs and leaders who take ownership. And I test the system until it runs without me.',
    note: 'COO and Managing Director with 18 years of leadership experience in digital companies and fintechs.',
    glance: [
      ['over €4bn', 'annual loan volume, built from scratch at CHECK24'],
      ['€223m', 'financing volume at DFKP in 2023, up from just over €90m in 2021'],
      ['€1.3m', 'EBITDA at Interlead, reached within six months'],
    ],
  },
  profile: {
    role: 'COO and Head of Operations',
    photoAlt: 'Portrait of Fabian Spitzer',
    facts: [
      ['Role', 'COO, Head of Operations or Head of AI Operations'],
      ['Format', 'Permanent or interim for 3 to 12 months'],
      ['Scope', 'Operations, sales, partners, customer service, HR and academy'],
      ['Based', 'Berlin, relocation by arrangement'],
      ['Start', 'By arrangement'],
      ['Languages', 'German (native), English'],
    ],
  },
  results: {
    h2: 'What I have delivered',
    items: [
      {
        figure: '€4bn', before: 'over', caption: 'annual loan volume',
        where: 'CHECK24, Managing Director Consumer Loans', context: 'Comparison portal', when: '2007 to 2018',
        text: 'Built the consumer loans business from scratch and led it to market leadership. I started out with the board, a product manager and a colleague from IT.',
        built: ['Brought the partner banks on board', 'Sales organisation with team leads and department heads', 'Back office, operations management and our own academy', 'Helped build our in-house CRM systems with IT', 'Reported to the owners every week'],
      },
      {
        figure: '€223m', before: 'from just over €90m to', caption: 'financing volume brokered, 2021 to 2023',
        where: 'DFKP, Managing Director and COO', context: 'Business loan brokerage for SMEs', when: '2022 to 2024',
        text: 'Reorganised operations, recruiting and sales workflows and raised conversion from enquiry to close by 34%. Helped grow the partner network from about 70 to more than 150 banks and lenders.',
      },
      {
        figure: '€1.3m', caption: 'EBITDA on €27m revenue, reached within six months',
        where: 'Interlead, interim COO', context: 'Lead generation for companies with consumer customers', when: '2024',
        text: 'Reset how operations were managed, built the leadership structure and launched new product lines.',
      },
    ],
    moreTitle: 'Other roles',
    more: [
      ['2025 to 2026', 'AskProAI, founder', 'Built a company as a solo founder using AI: phone assistance and appointment booking for small and medium-sized businesses, with its own customer management. Closed in November 2026 and sold the technology.'],
      ['2019 to 2021', 'FinCompare, Head of Sales, Partner Management and Operations', 'Financing platform for small and medium-sized businesses. Built direct and partner sales from scratch; introduced HubSpot, partner scoring and fee-based revenue.'],
      ['2018 to 2020', 'Schulport.de, co-founder and CEO', 'Took a product for schools and parents from idea to market validation.'],
    ],
  },
  shift: {
    h2: 'What you get',
    intro: 'This is what it often looks like when growth outpaces processes, and what I turn it into.',
    before: 'Typical today',
    after: 'With me on board',
    rows: [
      ['A partner, product or system drops out and everyone waits for management.',
        'The team knows what to do when things fail.',
        'Clear ownership and a fallback plan. Your team acts on its own.',
        'At CHECK24, sales could not afford to stall when a bank switched off an important product. So what the team would do next was defined in advance.'],
      ['Numbers arrive late and everyone reads them differently.',
        'Every team works to its own KPIs.',
        'A weekly status report that shows where conversion and margin are being lost and who is on it.',
        'At DFKP, conversion up 34% through KPI-led sales processes.'],
      ['Everything runs through two or three people.',
        'Leaders from your own ranks make the decisions.',
        'Team leads and department heads with real responsibility, plus onboarding that gets new people productive quickly.',
        'At CHECK24 the team doubled again and again in the early years. New people were trained in our own academy.'],
      ['Revenue depends on individuals and luck.',
        'Direct and partner sales become predictable.',
        'Build the channels, prioritise partners by impact and set up a CRM that guides the process.',
        'At FinCompare I built direct and partner sales from scratch; at CHECK24 I brought the partner banks on board.'],
      ['AI licences are paid for, but nobody can show the benefit.',
        'AI works where it pays off.',
        'Make the business case first, roll AI out together with the teams and factor in GDPR and the EU AI Act from the start. Where it makes sense, I set it up myself.',
        'At AskProAI I put voice agents into live customer operations. They answered calls and booked appointments.'],
    ],
  },
  plan: {
    h2: 'The first 90 days',
    intro: 'This is how I plan to start. We set the priorities together.',
    steps: [
      ['Days 1 to 30', 'Understand', 'Conversations with the teams and a close look at processes and numbers. The result is a list of the biggest bottlenecks, ranked by impact, each with an owner.'],
      ['Days 31 to 60', 'Rebuild', 'Tackle the two or three most important bottlenecks, introduce KPIs per team and a fixed weekly rhythm.'],
      ['Days 61 to 90', 'Embed', 'Team leads own their numbers, critical processes have tested fallbacks and the plan for the coming quarters is in place.'],
    ],
  },
  about: {
    h2: 'How I work',
    statement: 'Calm and reliable. Clear and structured. Fair but firm. And someone who develops people.',
    source: 'That is how managers, colleagues and teams describe me.',
    text: 'I bring people with me, including through difficult decisions. That is how I want to introduce AI too: as relief that frees people up for more meaningful work.',
    eduTitle: 'Qualifications',
    edu: ['Business administration, certificate programme, DEKRA Academy', 'Project management: IPMA Level D, Scrum, Kanban (DEKRA Academy)'],
  },
  faq: {
    h2: 'Quick answers',
    items: [
      ['Why take a permanent role after running your own company?', 'I chose to close AskProAI and sold the technology. I prefer working in a team, and in my experience AI has a much stronger effect in larger organisations.'],
      ['Which companies fit?', 'Scale-ups and mid-sized companies built around sales or service, including PE and VC portfolio companies. Also larger organisations that are growing or introducing AI.'],
      ['Can we start with an interim role?', 'Yes, on an interim basis for 3 to 12 months.'],
      ['Where are you based?', 'In Berlin, working for companies in Germany, Austria and Switzerland. Relocation can be arranged.'],
    ],
  },
  contact: {
    h2: 'Is your company growing faster than its processes? Let’s talk.',
    text: '30 minutes on a video call. You tell me where things are stuck. I tell you where I would start and whether it is a fit.',
    or: 'Or get in touch directly:',
    linkedin: 'LinkedIn',
    cvOther: ['Lebenslauf auf Deutsch', LINKS.cvDe, 'de'],
    form: {
      title: 'Send a message', name: 'Name', email: 'Email', company: 'Company and role (optional)', message: 'What is it about?',
      send: 'Send message', sending: 'Sending…',
      okTitle: 'Message received.', okText: 'I will get back to you within 24 hours.',
      privacy: 'I use your details only to reply.', privacyLink: 'Privacy (in German)',
      subject: 'Website: new enquiry',
    },
  },
  footer: { onePager: 'One-page profile', imprint: 'Legal notice (German)', privacy: 'Privacy (German)', consent: 'Analytics settings' },
  onePager: {
    title: 'One-page profile | Fabian Spitzer',
    print: 'Save as PDF',
    resultsTitle: 'Results',
    getTitle: 'What you get',
    factsTitle: 'Key facts',
  },
};

// Keep numbers and their units on one line.
function typeset(value) {
  if (typeof value === 'string') {
    return value
      .replace(/(\d|sechs|six) (?=(Mrd|Mio|Monate|Jahre|Minuten|Stunden|months|years|hours|%|€))/g, '$1\u00a0')
      .replace(/(Mrd\.|Mio\.) €/g, '$1\u00a0€');
  }
  if (Array.isArray(value)) return value.map(typeset);
  return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, typeset(v)]));
}

export const CONTENT = { de: typeset(de), en: typeset(en) };
