/* ==========================================================================
   AJ Aerospace Consulting - saemtliche Website-Texte
   --------------------------------------------------------------------------
   Hier stehen ALLE sichtbaren Texte der Seite, deutsch und englisch
   nebeneinander. Wenn Sie etwas am Inhalt aendern wollen, aendern Sie es
   hier - nicht in den HTML-Dateien.

   Aufbau:  key: { de: 'Deutscher Text', en: 'English text' }
   Der key taucht im HTML als  data-i18n="key"  wieder auf.

   Platzhalter, die Sie noch ersetzen muessen, sind mit TODO markiert.
   ========================================================================== */

window.SITE_I18N = {

  /* --- Navigation ------------------------------------------------------ */
  'nav.services':  { de: 'Leistungen',  en: 'Services' },
  'nav.approach':  { de: 'Vorgehen',    en: 'Approach' },
  'nav.profile':   { de: 'Profil',      en: 'Profile' },
  /* Gleiches Ziel, gleiche Beschriftung wie der Knopf im Hero. */
  'nav.contact':   { de: 'Projekt besprechen', en: 'Discuss a project' },
  'nav.menu.open':  { de: 'Menü öffnen',   en: 'Open menu' },
  'nav.menu.close': { de: 'Menü schließen', en: 'Close menu' },
  'nav.theme':     { de: 'Helle oder dunkle Darstellung wechseln', en: 'Switch between light and dark' },
  'nav.skip':      { de: 'Zum Inhalt springen', en: 'Skip to content' },

  /* Beschriftungen, die nur Screenreader vorlesen */
  'aria.mainnav':  { de: 'Hauptnavigation', en: 'Main navigation' },
  'aria.facts':    { de: 'Eckdaten',        en: 'Key facts' },
  'aria.legal':    { de: 'Rechtliches',     en: 'Legal' },
  'aria.lang':     { de: 'Sprache wählen',  en: 'Choose language' },

  /* --- Hero ------------------------------------------------------------ */
  'hero.eyebrow': {
    de: 'Erfahrung, die trägt',
    en: 'Experience that delivers'
  },
  'hero.title': {
    de: 'Belastbare Übersicht aus bestehenden Systemen.',
    en: 'A reliable overview from existing systems.'
  },
  'hero.lead': {
    de: 'Für Bereiche der Luftfahrtfertigung und Zulieferer. Projekte, Tätigkeiten und Ressourcen werden früh sichtbar. Die Lösung läuft intern weiter.',
    en: 'For aerospace manufacturing teams and suppliers. Projects, activities and resources become visible early. The result stays in use internally.'
  },
  'hero.cta.primary':   { de: 'Projekt besprechen', en: 'Discuss a project' },
  'hero.cta.secondary': { de: 'Leistungen',         en: 'Services' },

  /* --- Bildplatzhalter -------------------------------------------------- */
  'img.portrait.alt':   { de: 'Porträt von Arnold Jedich', en: 'Portrait of Arnold Jedich' },
  'img.portrait.hint':  { de: 'Porträtfoto', en: 'Portrait photo' },
  'img.portrait.spec':  { de: 'Hochformat 4:5, ab 800 × 1000 px', en: 'Portrait 4:5, from 800 × 1000 px' },

  'img.band.alt': {
    de: 'Flugzeug in einer Werfthalle, Frontansicht',
    en: 'Aircraft in a maintenance hangar, front view'
  },
  'img.work.alt': {
    de: 'Gefräste Aluminiumteile auf einer technischen Zeichnung mit Bemaßung',
    en: 'Machined aluminium parts resting on a dimensioned technical drawing'
  },
  'img.engine.alt': {
    de: 'Triebwerksgondel mit gezackter Austrittskante, Nahaufnahme',
    en: 'Engine nacelle with serrated trailing edge, close-up'
  },
  'img.contact.alt': {
    de: 'Fräsbearbeitung eines Aluminiumteils mit Kühlmittel',
    en: 'Milling an aluminium part with coolant'
  },

  /* --- Kennzahlen ------------------------------------------------------ */
  'facts.1.value': { de: '31',  en: '31' },
  'facts.1.label': {
    de: 'Jahre Luftfahrtpraxis. Vom Bauteil an der Werkbank bis zur Steuerung komplexer Projekte.',
    en: 'Years of aerospace experience. From the workbench to managing complex projects.'
  },
  'facts.2.value': { de: '6 Wochen',   en: '6 weeks' },
  'facts.2.label': {
    de: 'Bis zur belastbaren Übersicht, bei klar abgegrenztem Scope und verfügbarem Systemzugang.',
    en: 'To a reliable overview, with a defined scope and access to the relevant systems.'
  },
  'facts.3.value': { de: '1',   en: '1' },
  'facts.3.label': {
    de: 'Ansprechpartner. Von der ersten Einordnung bis zur geordneten Übergabe.',
    en: 'Point of contact. From the initial assessment through to an orderly handover.'
  },

  /* --- Leistungen ------------------------------------------------------ */
  'services.eyebrow': { de: 'Leistungen', en: 'Services' },
  'services.title': {
    de: 'Wobei ich konkret unterstütze',
    en: 'Where I can support you directly'
  },
  'services.lead': {
    de: 'Projektleitung auf Zeit und belastbare Auswertungen aus Ihren bestehenden Systemen. Ergänzend bringe ich Erfahrung aus Anlauf, Änderung und Make-or-Buy ein.',
    en: 'Time-boxed project leadership and reliable analyses from your existing systems. I also bring experience in ramp-up, change and make-or-buy.'
  },

  'services.1.title': {
    de: 'Projektleitung auf Zeit',
    en: 'Time-boxed project leadership'
  },
  'services.1.body': {
    de: 'Wenn ein Projekt festhängt oder eine Rolle zeitweise besetzt werden muss, übernehme ich einen klar definierten Auftrag. Mit festem Ziel, belastbarem Status und geordneter Übergabe.',
    en: 'When a project is stuck or a role needs temporary cover, I take on a clearly defined assignment. With a fixed goal, a reliable status and an orderly handover.'
  },
  'services.1.tags': {
    de: 'Klare Laufzeit|Festes Ergebnis|Dokumentierte Übergabe',
    en: 'Defined term|Fixed outcome|Documented handover'
  },

  'services.2.title': {
    de: 'Anlauf neuer Bauteile',
    en: 'New part introduction'
  },
  'services.2.body': {
    de: 'Termine, Reifegrad, Werkzeuge und Freigaben laufen selten von allein zusammen. Ich richte Konstruktion, Fertigung, Qualität und Einkauf an einem gemeinsamen Plan aus und benenne Risiken früh.',
    en: 'Schedules, maturity, tooling and approvals rarely converge on their own. I align engineering, production, quality and procurement to one plan and identify risks early.'
  },
  'services.2.tags': {
    de: 'NPI|Reifegrad|Werkzeuge|Serienfreigabe',
    en: 'NPI|Maturity|Tooling|Series release'
  },

  'services.3.title': {
    de: 'Änderungsmanagement',
    en: 'Change management'
  },
  'services.3.body': {
    de: 'Konfigurationsstand, Einsatzpunkt, Termin und Preis müssen zusammenbleiben, bis die Änderung umgesetzt werden kann. Ich bewerte Change Requests technisch und kommerziell, mit Blick auf die Folgen in der Fertigung.',
    en: 'Configuration status, effectivity, schedule and price must stay connected until the change can be implemented. I assess change requests technically and commercially, with the manufacturing impact in view.'
  },
  'services.3.tags': {
    de: 'CR und CP|Konfigurationsstand|Einsatzpunkt|Cut-in',
    en: 'CR and CP|Configuration status|Effectivity|Cut-in'
  },

  'services.4.title': {
    de: 'Make-or-Buy-Entscheidungen',
    en: 'Make-or-buy decisions'
  },
  'services.4.body': {
    de: 'Ob ein Umfang selbst gefertigt oder eingekauft wird, entscheidet sich selten an der Stückkalkulation allein. Ich bringe die Fertigungssicht mit an den Tisch, bevor die Entscheidung fällt.',
    en: 'Whether a work package is made in house or bought is rarely decided by unit cost alone. I bring the manufacturing view to the table before the decision is made.'
  },
  'services.4.tags': {
    de: 'Bewertung|Fertigungssicht|Lieferantenauswahl',
    en: 'Assessment|Manufacturing view|Supplier selection'
  },

  'services.5.title': {
    de: 'Belastbare Übersicht aus bestehenden Systemen',
    en: 'A reliable overview from existing systems'
  },
  'services.5.body': {
    de: 'SAP- und PLM-Daten in Skywise sind bereits da. Ich mache neue Projekte, ihre Tätigkeiten und gebundenen Ressourcen früh sichtbar und übergebe die Auswertung so, dass sie im Alltag weiterläuft.',
    en: 'SAP and PLM data in Skywise already exist. I make new projects, their activities and committed resources visible early, then hand over the analysis so it continues to work day to day.'
  },
  'services.5.tags': {
    de: 'SAP|PLM|Skywise|Projekt- und Ressourcenübersicht',
    en: 'SAP|PLM|Skywise|Project and resource overview'
  },
  'services.primary.label': {
    de: 'Ihr konkreter Nutzen',
    en: 'Your concrete outcome'
  },
  'services.primary.1.value': { de: '6 Wochen', en: '6 weeks' },
  'services.primary.1.label': {
    de: 'bis zur belastbaren Übersicht',
    en: 'to a reliable overview'
  },
  'services.primary.2.value': { de: 'Bestehende Daten', en: 'Existing data' },
  'services.primary.2.label': {
    de: 'statt eines neuen Parallelprozesses',
    en: 'instead of a parallel process'
  },
  'services.primary.3.value': { de: 'Interne Übergabe', en: 'Internal handover' },
  'services.primary.3.label': {
    de: 'damit die Lösung weiterläuft',
    en: 'so the solution keeps working'
  },
  'services.primary.note': {
    de: 'In sechs Wochen entsteht eine Übersicht, die Ihr Team intern weiterführt.',
    en: 'In six weeks, a reliable overview is in place for your team to continue internally.'
  },
  'services.expertise.label': { de: 'Weitere Einsatzfelder', en: 'Further areas of expertise' },

  /* --- Vorgehen -------------------------------------------------------- */
  'approach.title': {
    de: 'So entsteht eine Lösung, die weiterläuft',
    en: 'How a solution is built to keep working'
  },
  'approach.lead': {
    de: 'Ein klares Ergebnis, eine begrenzte Laufzeit und eine Übergabe, mit der Ihr Team sofort weiterarbeiten kann.',
    en: 'A clear outcome, a defined term and a handover your team can work with immediately.'
  },
  'approach.1.title': { de: 'Klären',  en: 'Clarify' },
  'approach.1.body': {
    de: 'Wir klären Ziel, Nutzung, Systemzugang und Verantwortliche. Danach wissen Sie, was entsteht, wie lange es dauert und welche Mitwirkung dafür nötig ist.',
    en: 'We clarify the goal, use case, system access and responsibilities. You then know what will be delivered, how long it will take and what input is needed.'
  },
  'approach.2.title': { de: 'Aufbauen',   en: 'Build' },
  'approach.2.body': {
    de: 'Ich arbeite im Team mit, nicht daneben. Daten, Abläufe und Verantwortlichkeiten werden so verbunden, dass Entscheidungen auf einer belastbaren Übersicht beruhen.',
    en: 'I work inside the team, not alongside it. Data, processes and responsibilities are connected so decisions rest on a reliable overview.'
  },
  'approach.3.title': { de: 'Übergeben',  en: 'Hand over' },
  'approach.3.body': {
    de: 'Die Auswertung, der Ablauf und die Zuständigkeiten sind dokumentiert. Vor dem Abschluss gehen wir offene Punkte durch und stellen sicher, dass Ihr Team ohne mich weiterarbeiten kann.',
    en: 'The analysis, process and responsibilities are documented. Before closing, we resolve open points and ensure your team can continue without me.'
  },

  /* --- Profil ---------------------------------------------------------- */
  'profile.eyebrow': { de: 'Zur Zusammenarbeit', en: 'Working together' },
  'profile.title': { de: 'Wie ich arbeite', en: 'How I work' },
  'profile.p1': {
    de: 'Wenn ein Projekt unklar wird, fehlt selten Einsatz. Meist fehlen eine gemeinsame Sicht auf Daten, Aufgaben und Entscheidungen. Genau dort setze ich an.',
    en: 'When a project becomes unclear, it is rarely due to a lack of effort. More often, there is no shared view of data, tasks and decisions. That is where I come in.'
  },
  'profile.p2': {
    de: 'Ich arbeite ruhig, direkt und diskret. Ich höre zu, gehe in die Details und spreche Probleme früh an. Was ich festhalte, muss für die Menschen im Projekt nutzbar sein, nicht nur in einer Präsentation gut aussehen.',
    en: 'I work calmly, directly and discreetly. I listen, go into the detail and raise problems early. What I document must be useful to the people in the project, not just look good in a presentation.'
  },
  'profile.p3': {
    de: 'Meine Erfahrung verbindet Werkstatt, Engineering und Einkauf. Deshalb bewerte ich nicht nur, was auf dem Plan steht, sondern auch, ob es sich fertigen, terminieren und verantworten lässt.',
    en: 'My experience connects the shop floor, engineering and procurement. So I do not only assess what is on the plan, but whether it can be manufactured, scheduled and responsibly delivered.'
  },
  'profile.quote': {
    de: '„Ich liefere keine Folien. Ich sorge dafür, dass die nächste Entscheidung leichter fällt und die Lösung danach ohne mich weiterläuft.“',
    en: '“I do not deliver slide decks. I make the next decision easier and leave a solution that keeps working without me.”'
  },

  'profile.timeline.label': { de: 'Berufliche Stationen', en: 'Career milestones' },

  'profile.tl.1.when':  { de: '1994 bis 1998', en: '1994 to 1998' },
  'profile.tl.1.title': { de: 'Ausbildung zum Fluggerätebauer', en: 'Apprenticeship as aircraft fitter' },
  'profile.tl.1.body': {
    de: 'Der Beruf, aus dem alles Weitere folgt.',
    en: 'The trade everything else follows from.'
  },

  'profile.tl.2.when':  { de: '1998 bis 2005', en: '1998 to 2005' },
  'profile.tl.2.title': { de: 'Fertigung', en: 'Production' },
  'profile.tl.2.body': {
    de: 'Strukturbauteile, Schalenbau und Baugruppenmontage. Erste standortübergreifende Einsätze in der europäischen Luftfahrtfertigung.',
    en: 'Structural parts, shell assembly and component installation. First cross-site assignments in European aerospace manufacturing.'
  },

  'profile.tl.3.when':  { de: '2005 bis 2013', en: '2005 to 2013' },
  'profile.tl.3.title': { de: 'Arbeitsvorbereitung und Steuerung', en: 'Production planning and scheduling' },
  'profile.tl.3.body': {
    de: 'Arbeitsvorbereitung für Strukturbauteile, später Produktionssteuerung. Einsätze als Standortverantwortlicher und in der Vertretung der Standortleitung.',
    en: 'Production planning for structural parts, later production control. Assignments as site lead and as deputy site manager.'
  },

  'profile.tl.4.when':  { de: '2013 bis 2018', en: '2013 to 2018' },
  'profile.tl.4.title': { de: 'Manufacturing Engineering', en: 'Manufacturing engineering' },
  'profile.tl.4.body': {
    de: 'Konstruktionsberatung, Steuerung von Maschinenkonfigurationen sowie Bewertung von Change Requests und Change Proposals.',
    en: 'Design consulting, machine configuration control and assessment of change requests and change proposals.'
  },

  'profile.tl.5.when':  { de: 'seit 2018', en: 'since 2018' },
  'profile.tl.5.title': { de: 'Einkauf', en: 'Procurement' },
  'profile.tl.5.body': {
    de: 'Projektmanagement, Anlauf neuer Bauteile, Änderungsmanagement und Make-or-Buy-Entscheidungen. Dieselbe Arbeit wie vorher, jetzt von der kommerziellen Seite aus.',
    en: 'Project management, new part introduction, change management and make-or-buy decisions. The same work as before, now from the commercial side.'
  },

  'profile.tl.6.when':  { de: 'seit 2026', en: 'since 2026' },
  'profile.tl.6.title': { de: 'Selbständige Beratung', en: 'Independent consulting' },
  'profile.tl.6.body': {
    de: 'Projektbezogene Unterstützung für Bereiche der Luftfahrtfertigung und Zulieferer, die belastbare Übersicht und eine geordnete Übergabe brauchen.',
    en: 'Project-based support for aerospace manufacturing teams and suppliers that need a reliable overview and an orderly handover.'
  },

  /* --- Systeme und Werkzeuge ------------------------------------------- */
  'tools.title': { de: 'Systeme, aus denen Übersicht entsteht', en: 'Systems that create a reliable overview' },
  'tools.lead': {
    de: 'Technik allein löst kein Problem. Entscheidend ist, dass Daten in Entscheidungen und tägliche Arbeit übergehen.',
    en: 'Technology alone solves no problem. What matters is that data becomes decisions and day-to-day work.'
  },
  'tools.1.title': { de: 'Daten, Planung und Fertigung', en: 'Data, planning and manufacturing' },
  'tools.1.items': {
    de: 'Skywise|SAP|PLM und Arbeitsplanung|Fertigungssteuerung|Disposition Montage|REFA-Grundausbildung',
    en: 'Skywise|SAP|PLM and routing|Production control|Assembly scheduling|REFA foundation training'
  },
  'tools.2.title': { de: 'Konfiguration und Qualität', en: 'Configuration and quality' },
  'tools.2.items': {
    de: 'PDM Link|Conformity Management|Nichtkonformitäten und DQN|AIPS und AIPI|QM-System, Human Factors, Luftrecht',
    en: 'PDM Link|Conformity management|Non-conformities and DQN|AIPS and AIPI|QMS, human factors, aviation law'
  },
  'tools.3.title': { de: 'Weitere Anwendungen', en: 'Further applications' },
  'tools.3.items': {
    de: 'IRS|TAKSY|ZAMIZ|PASS CCI|CAIR und CCMD',
    en: 'IRS|TAKSY|ZAMIZ|PASS CCI|CAIR and CCMD'
  },

  /* --- Zusammenarbeit -------------------------------------------------- */
  'terms.title': { de: 'Zusammenarbeit mit klaren Regeln', en: 'Clear rules for working together' },
  'terms.lead': {
    de: 'Diskret, verbindlich und mit einem Ansprechpartner. Ich übernehme klar abgrenzbare Mandate und hinterlasse Ergebnisse so, dass sie ohne mich genutzt werden können.',
    en: 'Discreet, reliable and with one point of contact. I take on clearly scoped mandates and leave results that can be used without me.'
  },
  'terms.1.title': { de: 'Einsatzformen', en: 'Engagement models' },
  'terms.1.items': {
    de: 'Projektunterstützung auf Zeit|Interim-Besetzung|Aufbau von Auswertungen|Reviews und Zweitmeinung',
    en: 'Time-boxed project support|Interim cover|Building up analyses|Reviews and second opinion'
  },
  'terms.2.title': { de: 'Arbeitsweise', en: 'Way of working' },
  'terms.2.items': {
    de: 'Ein Ansprechpartner, keine Übergaben|Vor Ort und remote|Deutsch und Englisch|Abrechnung nach Tagessatz|Reisebereitschaft in Europa',
    en: 'One point of contact, no handovers|On site and remote|German and English|Billed by day rate|Willing to travel across Europe'
  },
  'terms.3.title': { de: 'Nicht im Angebot', en: 'Not on offer' },
  'terms.3.items': {
    de: 'Personalvermittlung|Arbeitnehmerüberlassung|Softwarelizenzen und Tools|Mandate im Wettbewerb zu laufenden Projekten',
    en: 'Recruitment services|Temporary staffing|Software licences and tools|Mandates competing with ongoing engagements'
  },

  /* --- Kontakt --------------------------------------------------------- */
  'contact.eyebrow': { de: 'Kontakt', en: 'Contact' },
  'contact.title': {
    de: 'Klären wir Ihr Vorhaben',
    en: 'Let us clarify your project'
  },
  'contact.lead': {
    de: 'Schildern Sie kurz Ausgangslage, Ziel und Zeitraum. Ich sage Ihnen direkt, ob und in welchem Rahmen ich sinnvoll unterstützen kann.',
    en: 'Briefly describe the starting point, goal and timeframe. I will tell you directly whether and in what scope I can support you usefully.'
  },

  /* TODO: E-Mail-Adresse eintragen, sobald die Domain steht.
     Eine Adresse auf der eigenen Domain wirkt deutlich seriöser als gmx oder gmail. */
  'contact.email':    { de: 'kontakt@aj-aerospace.de',   en: 'kontakt@aj-aerospace.de' },
  'contact.phone':    { de: '+49 179 7007772',           en: '+49 179 7007772' },
  'contact.linkedin': { de: 'LinkedIn-Profil',           en: 'LinkedIn profile' },
  'contact.place':    { de: 'Raum Augsburg, Deutschland', en: 'Augsburg area, Germany' },

  'form.name.label':    { de: 'Name',        en: 'Name' },
  'form.company.label': { de: 'Unternehmen', en: 'Company' },
  'form.email.label':   { de: 'E-Mail',      en: 'Email' },
  'form.msg.label':     { de: 'Ihr Anliegen', en: 'Your enquiry' },
  'form.msg.hint': {
    de: 'Ausgangslage, Ziel und Zeitraum. Zwei Sätze genügen für einen ersten Abgleich.',
    en: 'Starting point, goal and timeframe. Two sentences are enough for an initial assessment.'
  },
  'form.consent': {
    de: 'Ich bin damit einverstanden, dass meine Angaben zur Bearbeitung der Anfrage gespeichert werden. Hinweise dazu in der <a href="datenschutz.html">Datenschutzerklärung</a>.',
    en: 'I agree that my details may be stored in order to process this enquiry. See the <a href="datenschutz.html">privacy policy</a> for details.'
  },
  'form.submit':   { de: 'Anfrage senden', en: 'Send enquiry' },
  'form.sending':  { de: 'Wird gesendet …', en: 'Sending …' },
  'form.ok': {
    de: 'Vielen Dank. Ihre Nachricht ist angekommen, ich melde mich innerhalb von zwei Werktagen.',
    en: 'Thank you. Your message has arrived, I will reply within two working days.'
  },
  'form.fail': {
    de: 'Das Formular konnte nicht gesendet werden. Bitte schreiben Sie mir direkt per E-Mail.',
    en: 'The form could not be submitted. Please email me directly instead.'
  },
  'form.err.name':    { de: 'Bitte tragen Sie Ihren Namen ein.', en: 'Please enter your name.' },
  'form.err.email':   { de: 'Bitte tragen Sie eine gültige E-Mail-Adresse ein.', en: 'Please enter a valid email address.' },
  'form.err.msg':     { de: 'Bitte beschreiben Sie Ihr Anliegen kurz.', en: 'Please describe your enquiry briefly.' },
  'form.err.consent': { de: 'Ohne Ihre Zustimmung kann ich die Anfrage nicht bearbeiten.', en: 'Without your consent I cannot process the enquiry.' },

  /* --- Fusszeile ------------------------------------------------------- */
  'footer.owner':    { de: 'AJ Aerospace Consulting, Arnold Jedich', en: 'AJ Aerospace Consulting, Arnold Jedich' },
  'footer.imprint':  { de: 'Impressum',   en: 'Legal notice' },
  'footer.privacy':  { de: 'Datenschutz', en: 'Privacy' },
  'footer.linkedin': { de: 'LinkedIn',    en: 'LinkedIn' },

  /* --- Meta (Titel und Beschreibung je Sprache) ------------------------ */
  'meta.title': {
    de: 'AJ Aerospace Consulting | Projekt- und Ressourcenübersicht für die Luftfahrt',
    en: 'AJ Aerospace Consulting | Project and resource overview for aerospace'
  },
  'meta.description': {
    de: 'Belastbare Übersicht über Projekte, Tätigkeiten und Ressourcen aus bestehenden Systemen. In sechs Wochen übergeben und intern weitergeführt.',
    en: 'A reliable overview of projects, activities and resources from existing systems. Handed over in six weeks and kept in use internally.'
  }
};
