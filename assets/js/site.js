/* ==========================================================================
   AJ Aerospace Consulting - Seitenlogik
   Sprachumschaltung, Navigation, Einblenden beim Scrollen, Kontaktformular.
   Reines Vanilla-JavaScript, keine Bibliotheken.
   ========================================================================== */
(function () {
  'use strict';

  document.documentElement.classList.remove('no-js');

  var DICT = window.SITE_I18N || {};
  var SUPPORTED = ['de', 'en'];
  var STORAGE_KEY = 'aj-lang';

  /* --- Sprache bestimmen: URL vor Speicher vor Browser vor Deutsch ------ */
  function detectLang() {
    var fromUrl = new URLSearchParams(window.location.search).get('lang');
    if (SUPPORTED.indexOf(fromUrl) > -1) return fromUrl;

    var stored;
    try { stored = localStorage.getItem(STORAGE_KEY); } catch (e) { stored = null; }
    if (SUPPORTED.indexOf(stored) > -1) return stored;

    var nav = (navigator.language || 'de').slice(0, 2).toLowerCase();
    return nav === 'en' ? 'en' : 'de';
  }

  function t(key, lang) {
    var entry = DICT[key];
    if (!entry) return '';
    return entry[lang] != null ? entry[lang] : (entry.de || '');
  }

  /* --- Uebersetzungen auf das Dokument anwenden ------------------------- */
  function applyLang(lang) {
    document.documentElement.setAttribute('lang', lang);

    // Reiner Text
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var val = t(el.getAttribute('data-i18n'), lang);
      if (val) el.textContent = val;
    });

    // Text mit erlaubtem Markup (nur eigene Strings aus i18n.js)
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      var val = t(el.getAttribute('data-i18n-html'), lang);
      if (val) el.innerHTML = val;
    });

    // Attribute, Schreibweise: data-i18n-attr="placeholder:key, aria-label:key"
    document.querySelectorAll('[data-i18n-attr]').forEach(function (el) {
      el.getAttribute('data-i18n-attr').split(',').forEach(function (pair) {
        var parts = pair.split(':');
        if (parts.length !== 2) return;
        var val = t(parts[1].trim(), lang);
        if (val) el.setAttribute(parts[0].trim(), val);
      });
    });

    // Listen: ein Eintrag je Pipe-Zeichen in i18n.js
    document.querySelectorAll('[data-i18n-list]').forEach(function (el) {
      var val = t(el.getAttribute('data-i18n-list'), lang);
      if (!val) return;
      el.textContent = '';
      val.split('|').forEach(function (item) {
        var li = document.createElement('li');
        li.textContent = item.trim();
        el.appendChild(li);
      });
    });

    // Seitentitel und Meta-Beschreibung
    var title = t('meta.title', lang);
    if (title && !document.body.hasAttribute('data-fixed-title')) document.title = title;
    var desc = document.querySelector('meta[name="description"]');
    var descVal = t('meta.description', lang);
    if (desc && descVal && !document.body.hasAttribute('data-fixed-title')) {
      desc.setAttribute('content', descVal);
    }

    // Zustand der Umschalter
    document.querySelectorAll('.lang-switch button').forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.dataset.lang === lang));
    });

    document.documentElement.dataset.lang = lang;
  }

  function setLang(lang) {
    if (SUPPORTED.indexOf(lang) === -1) return;
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* Privatmodus */ }
    applyLang(lang);
  }

  var currentLang = detectLang();
  applyLang(currentLang);

  document.querySelectorAll('.lang-switch button').forEach(function (btn) {
    btn.addEventListener('click', function () {
      currentLang = btn.dataset.lang;
      setLang(currentLang);
      // Die Menuebeschriftung haengt am Zustand und wird nicht ueber
      // data-i18n gesetzt, deshalb hier von Hand nachziehen.
      var nl = document.getElementById('nav-links');
      var nt = document.querySelector('.nav-toggle');
      if (nl && nt) {
        nt.setAttribute('aria-label',
          t(nl.dataset.open === 'true' ? 'nav.menu.close' : 'nav.menu.open', currentLang));
      }
    });
  });

  /* --- Helle und dunkle Darstellung ------------------------------------
     Die Seite startet hell. Wer umschaltet, bekommt seine Wahl beim
     naechsten Besuch wieder. Die Systemeinstellung wird bewusst nicht
     ausgewertet, damit Geschaeftskunden immer denselben Auftritt sehen. */
  var THEME_KEY = 'aj-theme';

  function applyTheme(modus) {
    var dunkel = modus === 'dark';
    if (dunkel) document.documentElement.setAttribute('data-theme', 'dark');
    else document.documentElement.removeAttribute('data-theme');

    var btn = document.getElementById('theme-toggle');
    if (btn) btn.setAttribute('aria-pressed', String(dunkel));

    // Die Browserleiste auf Mobilgeraeten faerbt sich nach diesem Wert.
    // Bliebe er fest, passte er in einer der beiden Darstellungen nicht.
    var farbe = document.querySelector('meta[name="theme-color"]');
    if (farbe) farbe.setAttribute('content', dunkel ? '#101c2e' : '#f7f9fb');
  }

  var gespeichertesTheme;
  try { gespeichertesTheme = localStorage.getItem(THEME_KEY); } catch (e) { gespeichertesTheme = null; }
  applyTheme(gespeichertesTheme === 'dark' ? 'dark' : 'light');

  var themeBtn = document.getElementById('theme-toggle');
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var neu = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(neu);
      try { localStorage.setItem(THEME_KEY, neu); } catch (e) { /* Privatmodus */ }
    });
  }

  /* --- Navigation auf schmalen Bildschirmen ----------------------------- */
  var navToggle = document.querySelector('.nav-toggle');
  var navLinks = document.getElementById('nav-links');

  function setzeMenue(offen) {
    if (!navToggle || !navLinks) return;
    navLinks.dataset.open = String(offen);
    navToggle.setAttribute('aria-expanded', String(offen));
    // Die Beschriftung muss den naechsten Schritt nennen, nicht den Zustand.
    navToggle.setAttribute('aria-label', t(offen ? 'nav.menu.close' : 'nav.menu.open', currentLang));
  }

  if (navToggle && navLinks) {
    setzeMenue(false);
    navToggle.addEventListener('click', function () {
      setzeMenue(navLinks.dataset.open !== 'true');
    });
    navLinks.addEventListener('click', function (e) {
      if (e.target.tagName === 'A' && window.matchMedia('(max-width: 720px)').matches) {
        setzeMenue(false);
      }
    });
  }

  /* --- Einblenden beim Scrollen ----------------------------------------
     Einzige Bewegung auf der Seite. Zweck: die Abschnitte in Lesereihenfolge
     einfuehren statt alles gleichzeitig zu zeigen. Bei reduzierter
     Bewegungspraeferenz komplett aus.                                      */
  var reveals = document.querySelectorAll('.reveal');
  var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function revealAll() {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  }

  // Der Ausgangszustand ist unsichtbar, deshalb darf die Sichtbarkeit niemals
  // allein am Observer haengen. Wird die Seite in einem Hintergrundtab
  // geladen, etwa per Strg-Klick, rendert der Browser keine Frames: der
  // Observer feuert nicht, visibilitychange feuert nicht, und Timer werden
  // stark gedrosselt. Ohne diese Abfrage bliebe die Seite dann leer.
  if (!('IntersectionObserver' in window) || prefersReduced || document.hidden) {
    revealAll();
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(function (el) { io.observe(el); });

    // Zweites Netz, falls der Observer aus einem anderen Grund stumm bleibt.
    window.setTimeout(function () {
      if (document.querySelectorAll('.reveal:not(.is-in)').length === reveals.length) revealAll();
    }, 1500);
  }

  /* --- Kontaktformular --------------------------------------------------
     Ohne konfigurierten Endpunkt faellt das Formular auf einen vorbereiteten
     E-Mail-Entwurf zurueck, damit nie eine Anfrage verlorengeht.           */
  var form = document.getElementById('contact-form');
  if (!form) return;

  var status = document.getElementById('form-status');
  var submit = form.querySelector('button[type="submit"]');

  function markField(input, invalid, errKey) {
    var field = input.closest('.field') || input.closest('.form-consent');
    if (!field) return;
    field.dataset.invalid = String(invalid);
    input.setAttribute('aria-invalid', String(invalid));
    var err = field.querySelector('.field-error');
    if (err && invalid && errKey) err.textContent = t(errKey, currentLang);
  }

  function showStatus(msgKey, tone) {
    if (!status) return;
    status.textContent = t(msgKey, currentLang);
    status.dataset.tone = tone;
    status.hidden = false;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    var name = form.elements['name'];
    var email = form.elements['email'];
    var message = form.elements['message'];
    var consent = form.elements['consent'];

    var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim());
    var checks = [
      [name, name.value.trim().length > 1, 'form.err.name'],
      [email, emailOk, 'form.err.email'],
      [message, message.value.trim().length > 9, 'form.err.msg'],
      [consent, consent.checked, 'form.err.consent']
    ];

    var firstBad = null;
    checks.forEach(function (c) {
      markField(c[0], !c[1], c[2]);
      if (!c[1] && !firstBad) firstBad = c[0];
    });
    if (firstBad) { firstBad.focus(); return; }

    var endpoint = form.getAttribute('action') || '';

    // Kein echter Endpunkt hinterlegt: auf E-Mail ausweichen.
    if (!endpoint || endpoint.indexOf('IHRE-FORMULAR-ID') > -1) {
      var addr = t('contact.email', currentLang);
      var subject = 'Anfrage über aj-aerospace.de';
      var body =
        t('form.name.label', currentLang) + ': ' + name.value + '\n' +
        t('form.company.label', currentLang) + ': ' + (form.elements['company'].value || '-') + '\n' +
        t('form.email.label', currentLang) + ': ' + email.value + '\n\n' +
        message.value;
      window.location.href = 'mailto:' + addr +
        '?subject=' + encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(body);
      return;
    }

    submit.setAttribute('aria-busy', 'true');
    submit.textContent = t('form.sending', currentLang);

    fetch(endpoint, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: new FormData(form)
    })
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        form.reset();
        showStatus('form.ok', 'ok');
      })
      .catch(function () {
        showStatus('form.fail', 'error');
      })
      .finally(function () {
        submit.removeAttribute('aria-busy');
        submit.textContent = t('form.submit', currentLang);
      });
  });
})();
