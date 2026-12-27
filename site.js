/* Fabian Spitzer: consent, analytics events, contact form.
   Google Analytics is only loaded after the visitor has agreed. */
(function () {
  'use strict';

  var GA_ID = 'G-NVHW4JERTN';
  var STORAGE_KEY = 'fs_consent_v1';
  var TXT = {
    de: {
      title: 'Besucherstatistik',
      body: 'Darf ich mit Google Analytics messen, was gelesen wird? Dafür werden Cookies gesetzt.',
      accept: 'Akzeptieren',
      reject: 'Ablehnen',
      privacy: 'Datenschutz'
    },
    en: {
      title: 'Visitor statistics',
      body: 'May I use Google Analytics to measure what gets read? This sets cookies.',
      accept: 'Accept',
      reject: 'Reject',
      privacy: 'Privacy (in German)'
    }
  };

  function readConsent() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null'); } catch (e) { return null; }
  }

  function storeConsent(granted) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ analytics: granted, ts: new Date().toISOString(), version: 1 }));
    } catch (e) {}
  }

  function loadAnalytics() {
    if (window.gtag) return;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('consent', 'default', {
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
      analytics_storage: 'granted'
    });
    window.gtag('js', new Date());
    window.gtag('config', GA_ID, {
      anonymize_ip: true,
      allow_google_signals: false,
      allow_ad_personalization_signals: false
    });
    var script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(script);
  }

  function send(name, params) {
    if (window.gtag) window.gtag('event', name, params || {});
  }

  function node(tag, attrs, text) {
    var el = document.createElement(tag);
    for (var key in attrs) el.setAttribute(key, attrs[key]);
    if (text) el.textContent = text;
    return el;
  }

  function showBanner() {
    var t = TXT[document.documentElement.lang === 'en' ? 'en' : 'de'];
    var banner = node('div', { id: 'fs-consent-banner', role: 'dialog', 'aria-labelledby': 'fs-consent-title', 'aria-describedby': 'fs-consent-body' });
    var body = node('p', { id: 'fs-consent-body' }, t.body + ' ');
    body.appendChild(node('a', { href: '/datenschutz.html' }, t.privacy));
    var actions = node('div', { 'class': 'fs-consent-actions' });
    [[false, t.reject], [true, t.accept]].forEach(function (choice) {
      var button = node('button', { type: 'button', 'class': 'btn btn-small btn-ghost' }, choice[1]);
      button.addEventListener('click', function () {
        storeConsent(choice[0]);
        banner.remove();
        if (choice[0]) loadAnalytics();
      });
      actions.appendChild(button);
    });
    banner.appendChild(node('strong', { id: 'fs-consent-title' }, t.title));
    banner.appendChild(body);
    banner.appendChild(actions);
    document.body.prepend(banner); // first in tab order
  }

  function dropAnalyticsCookies() {
    var host = location.hostname.replace(/^www\./, '');
    document.cookie.split(';').forEach(function (pair) {
      var name = pair.split('=')[0].trim();
      if (name.indexOf('_ga') !== 0) return;
      ['', '; domain=' + host, '; domain=.' + host].forEach(function (domain) {
        document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + domain;
      });
    });
  }

  // Used by the "withdraw consent" button in the privacy policy.
  window.fsConsent = {
    revoke: function () {
      try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}
      dropAnalyticsCookies();
      location.reload();
    },
    state: readConsent
  };

  function trackClicks() {
    document.addEventListener('click', function (event) {
      var link = event.target.closest && event.target.closest('a');
      if (!link) return;
      var href = link.getAttribute('href') || '';
      var text = link.textContent.trim().replace(/\s+/g, ' ').slice(0, 80);
      var track = link.getAttribute('data-track');
      if (/\.pdf(\?|$)/i.test(href)) {
        send('pdf_download', { file_name: href.split('/').pop(), link_url: href, link_text: text });
      } else if (href.indexOf('mailto:') === 0) {
        send('contact_method_click', { method: 'email', link_url: href });
      } else if (href.indexOf('tel:') === 0) {
        send('contact_method_click', { method: 'phone', link_url: href });
      } else if (track === 'language_switch') {
        var from = document.documentElement.lang;
        send('language_switch', { from_lang: from, to_lang: from === 'de' ? 'en' : 'de' });
      } else if (track === 'booking_click') {
        send('booking_click', { link_url: href, link_text: text });
      } else if (track === 'cta_click') {
        send('cta_click', { cta_label: text, cta_destination: href });
      } else if (/^https?:/i.test(href) && link.host !== location.host) {
        send('outbound_click', { link_url: href, link_domain: link.host, link_text: text });
      }
    });
  }

  // Sends the form in the background. If anything is unclear, the browser
  // submits it the classic way so that no message gets lost.
  function contactForm() {
    var form = document.getElementById('contactForm');
    var success = document.getElementById('formSuccess');
    if (!form || !success || !window.fetch) return;
    var button = form.querySelector('button[type="submit"]');
    var label = button.textContent;

    var message = form.querySelector('textarea');
    message.addEventListener('input', function () { message.setCustomValidity(''); });

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      if (!message.value.trim()) {
        message.value = '';
        form.reportValidity();
        return;
      }
      button.disabled = true;
      button.textContent = form.getAttribute('data-sending');
      var endpoint = form.action.replace('formsubmit.co/', 'formsubmit.co/ajax/');
      var options = { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } };
      if (window.AbortSignal && AbortSignal.timeout) options.signal = AbortSignal.timeout(10000);
      fetch(endpoint, options)
        .then(function (response) {
          if (!response.ok) throw new Error('HTTP ' + response.status);
          return response.json();
        })
        .then(function (data) {
          if (String(data.success) !== 'true') throw new Error('rejected');
          form.hidden = true;
          success.hidden = false;
          success.focus();
          send('generate_lead', { form_location: 'homepage', form_id: 'contactForm' });
        })
        .catch(function () {
          button.disabled = false;
          button.textContent = label;
          form.submit();
        });
    });
  }

  try { localStorage.removeItem('fsLang'); } catch (e) {} // left over from the previous version

  var consent = readConsent();
  if (consent === null) showBanner();
  else if (consent.analytics === true) loadAnalytics();

  // Close the small-screen menu after a choice or with Escape.
  function menu() {
    var details = document.querySelector('details.menu');
    if (!details) return;
    details.addEventListener('click', function (event) {
      if (event.target.closest('a')) details.open = false;
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && details.open) {
        details.open = false;
        details.querySelector('summary').focus();
      }
    });
  }

  trackClicks();
  contactForm();
  menu();
  document.querySelectorAll('[data-consent-settings]').forEach(function (button) {
    button.addEventListener('click', window.fsConsent.revoke);
  });
  document.querySelectorAll('[data-print]').forEach(function (button) {
    button.addEventListener('click', function () { window.print(); });
  });
})();
