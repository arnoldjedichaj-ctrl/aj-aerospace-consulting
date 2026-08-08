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
    de: 'Arnold Jedich · Beratung für Beschaffung und Fertigung',
    en: 'Arnold Jedich · Consulting for procurement and manufacturing'
  },
  'hero.title': {
    de: 'Ich kenne das Bauteil, nicht nur die Stückliste.',
    en: 'I know the part, not just the parts list.'
  },
  'hero.lead': {
    de: 'Ich unterstütze Hersteller und Zulieferer bei Anläufen, Änderungen und Make-or-Buy. 31 Jahre Airbus, ein Ansprechpartner.',
    en: 'I support manufacturers and suppliers with ramp-ups, changes and make-or-buy. 31 years at Airbus, one point of contact.'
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
    de: 'Jahre Luftfahrt, durchgehend im selben Konzern. Angefangen an der Werkbank.',
    en: 'Years in aerospace, all in the same group. Starting at the workbench.'
  },
  'facts.2.value': { de: '5',   en: '5' },
  'facts.2.label': {
    de: 'Programme begleitet: A320-Familie, A330 und A340, A380, A350, A400M.',
    en: 'Programmes supported: A320 family, A330 and A340, A380, A350, A400M.'
  },
  'facts.3.value': { de: '4',   en: '4' },
  'facts.3.label': {
    de: 'Standorte im Einsatz erlebt: Hamburg, Toulouse, Saint-Nazaire, Bordeaux.',
    en: 'Sites worked at on assignment: Hamburg, Toulouse, Saint-Nazaire, Bordeaux.'
  },

  /* --- Leistungen ------------------------------------------------------ */
  'services.eyebrow': { de: 'Leistungen', en: 'Services' },
  'services.title': {
    de: 'Wobei ich unterstütze',
    en: 'Where I can help'
  },
  'services.lead': {
    de: 'Zwei Arten von Einsatz: zeitlich begrenzt in einem laufenden Projekt, oder beim Aufbau von Auswertungen und Systemlösungen. In beiden Fällen bleibt es bei einem Ansprechpartner.',
    en: 'Two kinds of engagement: time-boxed support inside a running project, or building up analyses and system solutions. Either way you deal with one person.'
  },

  'services.1.title': {
    de: 'Projektunterstützung auf Zeit',
    en: 'Time-boxed project support'
  },
  'services.1.body': {
    de: 'Ein Programm braucht für ein paar Monate jemanden, der die Beschaffungsseite beherrscht, ohne Einarbeitungszeit. Ich steige in laufende Projekte ein, übernehme einen klar abgegrenzten Teil und gebe ihn dokumentiert zurück.',
    en: 'A programme needs someone who knows the procurement side for a few months, with no ramp-up time. I join running projects, take on a clearly defined part and hand it back documented.'
  },
  'services.1.tags': {
    de: 'Projektmanagement|Vakanzüberbrückung|Klarer Endtermin',
    en: 'Project management|Vacancy cover|Defined end date'
  },

  'services.2.title': {
    de: 'Anlauf neuer Bauteile',
    en: 'New part introduction'
  },
  'services.2.body': {
    de: 'Termine, Reifegrad, Werkzeuge und Freigaben laufen selten von allein zusammen. Ich führe Konstruktion, Fertigung, Qualität und Einkauf an einem Plan entlang und sage früh, welcher Termin nicht halten wird.',
    en: 'Schedules, maturity, tooling and approvals rarely converge on their own. I steer engineering, production, quality and procurement along one plan, and flag early which date will not hold.'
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
    de: 'Konfigurationsstand, Einsatzpunkt, Termin und Preis müssen zusammenbleiben, bis die Änderung beim Lieferanten angekommen ist. Ich bewerte Change Requests seit Jahren aus beiden Richtungen, technisch und kommerziell.',
    en: 'Configuration status, effectivity, schedule and price have to stay together until the change reaches the supplier. I have assessed change requests for years from both sides, technical and commercial.'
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
    de: 'Werkzeuge und Auswertungen',
    en: 'Tools and analyses'
  },
  'services.5.body': {
    de: 'Skywise, SAP S/4HANA und PLM liefern Daten. Nutzen entsteht erst, wenn jemand die richtige Frage stellt und die Auswertung so baut, dass sie im Tagesgeschäft tatsächlich benutzt wird. Genau dabei helfe ich, aus der Prozesssicht heraus.',
    en: 'Skywise, SAP S/4HANA and PLM deliver data. Value only appears once someone asks the right question and builds the analysis so it actually gets used day to day. That is where I help, from the process side.'
  },
  'services.5.tags': {
    de: 'Skywise|SAP S/4HANA|PLM|Kennzahlen',
    en: 'Skywise|SAP S/4HANA|PLM|Metrics'
  },

  /* --- Vorgehen -------------------------------------------------------- */
  'approach.title': {
    de: 'So läuft die Zusammenarbeit ab',
    en: 'How we work together'
  },
  'approach.lead': {
    de: 'Drei Abschnitte, mit einem klaren Ende. Ich bleibe so lange, wie es die Sache erfordert, und nicht länger.',
    en: 'Three stages with a defined end. I stay as long as the task requires and no longer.'
  },
  'approach.1.title': { de: 'Aufnehmen',  en: 'Understand' },
  'approach.1.body': {
    de: 'Zwei bis drei Tage im laufenden Prozess mitlaufen, Unterlagen sichten, mit den Beteiligten sprechen. Am Ende steht eine schriftliche Einschätzung mit Aufwand und Nutzen, bevor ein Vertrag über die Analyse hinausgeht.',
    en: 'Two or three days inside the live process, reviewing documents, talking to the people involved. The result is a written assessment with effort and benefit before any contract goes beyond the analysis.'
  },
  'approach.2.title': { de: 'Umsetzen',   en: 'Deliver' },
  'approach.2.body': {
    de: 'Ich arbeite im Team mit, nicht daneben. Sie haben einen festen Ansprechpartner und bekommen regelmäßig einen kurzen Statusbericht. Wer das Projekt mit Ihnen bespricht, führt es auch selbst aus.',
    en: 'I work inside the team, not alongside it. You have one fixed contact and receive a short status report at regular intervals. The person who discusses the project with you is the person who carries it out.'
  },
  'approach.3.title': { de: 'Übergeben',  en: 'Hand over' },
  'approach.3.body': {
    de: 'Am Ende muss der Prozess ohne mich laufen. Dafür halte ich die Abläufe schriftlich fest, lege mit Ihnen fest, wer künftig wofür zuständig ist, und gehe die offenen Punkte vor meinem letzten Tag mit Ihren Leuten durch.',
    en: 'In the end the process has to run without me. So I put the procedures in writing, agree with you who owns what from then on, and go through the open points with your people before my last day.'
  },

  /* --- Profil ---------------------------------------------------------- */
  'profile.title': { de: 'Zur Person', en: 'About' },
  'profile.p1': {
    de: 'Mein Name ist Arnold Jedich. Ich habe 1994 als Auszubildender zum Fluggerätebauer angefangen und in der Luftfahrt seitdem nichts übersprungen. Sieben Jahre stand ich an der Werkbank: Fußbodenquerträger für die A320-Familie und die A340, später Schalenbau und Längsstoß in Sektion 19.',
    en: 'My name is Arnold Jedich. I started in 1994 as an apprentice aircraft fitter and have skipped nothing in aerospace since. I spent seven years at the workbench: floor cross beams for the A320 family and the A340, later shell assembly and longitudinal joints in section 19.'
  },
  'profile.p2': {
    de: 'Danach ging es in die Arbeitsvorbereitung, in die Steuerung und ins Manufacturing Engineering. Seit 2018 bin ich im Einkauf und verantworte dort Projektmanagement, den Anlauf neuer Bauteile, das Änderungsmanagement und Make-or-Buy-Entscheidungen. Dazwischen lagen Einsätze in Hamburg, Toulouse, Saint-Nazaire und Bordeaux, unter anderem als Standortverantwortlicher und in der Vertretung der Standortleitung.',
    en: 'From there into production planning, into scheduling and into manufacturing engineering. Since 2018 I have been in procurement, responsible for project management, new part introduction, change management and make-or-buy decisions. In between came assignments in Hamburg, Toulouse, Saint-Nazaire and Bordeaux, among them site responsibility and deputising for site management.'
  },
  'profile.p3': {
    de: 'Diese Reihenfolge ist der Punkt. Wer eine Änderung bewertet, ohne das Bauteil je in der Hand gehabt zu haben, übersieht regelmäßig, was sie in der Halle auslöst. Ich habe beide Seiten gemacht, in dieser Reihenfolge, und genau das biete ich an.',
    en: 'The order is the point. Anyone assessing a change without ever having held the part tends to miss what it triggers on the shop floor. I have done both sides, in that order, and that is exactly what I offer.'
  },
  'profile.quote': {
    de: '„Eine Änderung ist erst dann durch, wenn der Lieferant sie bauen kann, der Termin steht und der Preis vereinbart ist. Alles davor ist Absicht."',
    en: '"A change is only complete when the supplier can build it, the date holds and the price is agreed. Everything before that is intention."'
  },

  'profile.tl.1.when':  { de: '1994 bis 1998', en: '1994 to 1998' },
  'profile.tl.1.title': { de: 'Ausbildung zum Fluggerätebauer', en: 'Apprenticeship as aircraft fitter' },
  'profile.tl.1.body': {
    de: 'Daimler-Benz Aerospace. Der Beruf, aus dem alles Weitere folgt.',
    en: 'Daimler-Benz Aerospace. The trade everything else follows from.'
  },

  'profile.tl.2.when':  { de: '1998 bis 2005', en: '1998 to 2005' },
  'profile.tl.2.title': { de: 'Fertigung', en: 'Production' },
  'profile.tl.2.body': {
    de: 'Fußbodenquerträger A319, A320, A321, A340. Schalenbau Sektion 19, Längsstoß A330 und A340. Erste Auslandseinsätze in Bordeaux, Hamburg, Toulouse und Saint-Nazaire.',
    en: 'Floor cross beams for A319, A320, A321, A340. Shell assembly section 19, longitudinal joints A330 and A340. First assignments abroad in Bordeaux, Hamburg, Toulouse and Saint-Nazaire.'
  },

  'profile.tl.3.when':  { de: '2005 bis 2013', en: '2005 to 2013' },
  'profile.tl.3.title': { de: 'Arbeitsvorbereitung und Steuerung', en: 'Production planning and scheduling' },
  'profile.tl.3.body': {
    de: 'Arbeitsvorbereitung Fußbodenquerträger A380, später A350. Acht Monate Standortverantwortlicher in Saint-Nazaire, sieben Monate Vertretung der Standortleitung in Toulouse und Hamburg.',
    en: 'Production planning for A380 floor cross beams, later A350. Eight months site lead in Saint-Nazaire, seven months deputising for site management in Toulouse and Hamburg.'
  },

  'profile.tl.4.when':  { de: '2013 bis 2018', en: '2013 to 2018' },
  'profile.tl.4.title': { de: 'Manufacturing Engineering, A350', en: 'Manufacturing engineering, A350' },
  'profile.tl.4.body': {
    de: 'Projekt A350 Floorgrid. Konstruktionsberatung, Steuerung der Maschinenkonfigurationen, Bewertung von Change Requests und Change Proposals.',
    en: 'A350 floorgrid project. Design consulting, machine configuration control, assessment of change requests and change proposals.'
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
    de: 'Dieselben Themen, projektbezogen. Für Hersteller, Zulieferer und Programme, die diese Erfahrung punktuell brauchen.',
    en: 'The same topics, project by project. For manufacturers, suppliers and programmes that need this experience selectively.'
  },

  /* --- Systeme und Werkzeuge ------------------------------------------- */
  'tools.title': { de: 'Systeme, mit denen ich gearbeitet habe', en: 'Systems I have worked with' },
  'tools.lead': {
    de: 'Kein Zertifikatsstapel, sondern Anwendung im Tagesgeschäft der Serienfertigung.',
    en: 'Not a stack of certificates, but daily use in series production.'
  },
  'tools.1.title': { de: 'Planung und Fertigung', en: 'Planning and production' },
  'tools.1.items': {
    de: 'SAP|PLM und Arbeitsplanung|Fertigungssteuerung|Disposition Montage|REFA-Grundausbildung',
    en: 'SAP|PLM and routing|Production control|Assembly scheduling|REFA foundation training'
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
  'terms.title': { de: 'Rahmen der Zusammenarbeit', en: 'Terms of engagement' },
  'terms.lead': {
    de: 'Damit die ersten beiden Fragen schon beantwortet sind, bevor Sie zum Hörer greifen. Ich überbrücke auch Vakanzen und lasse das Wissen danach da, schriftlich festgehalten und mit Ihrem Team durchgesprochen. Ich weiß, wie viel Erfahrung ein Haus verliert, wenn jemand geht, der dreißig Jahre dabei war.',
    en: 'So the first two questions are answered before you pick up the phone. I also cover vacancies and leave the knowledge behind, written down and talked through with your team. I know how much experience an organisation loses when someone with thirty years leaves.'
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
    de: 'Sprechen wir über Ihr Programm',
    en: 'Let us talk about your programme'
  },
  'contact.lead': {
    de: 'Ein erstes Gespräch ist unverbindlich und kostet Sie nichts. Schildern Sie kurz, wo es klemmt, und ich sage Ihnen ehrlich, ob ich der Richtige bin.',
    en: 'A first conversation is free and without obligation. Describe briefly where things are stuck and I will tell you honestly whether I am the right person.'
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
    de: 'Programm, Bauteilfamilie, Zeitraum. Zwei Sätze reichen für den Anfang.',
    en: 'Programme, part family, timeframe. Two sentences are enough to start.'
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
    de: 'AJ Aerospace Consulting | Projektunterstützung für Einkauf und Fertigung in der Luftfahrt',
    en: 'AJ Aerospace Consulting | Project support for procurement and manufacturing in aerospace'
  },
  'meta.description': {
    de: 'Zeitlich begrenzte Projektunterstützung für Anlauf neuer Bauteile, Änderungsmanagement und Make-or-Buy in der Luftfahrtindustrie. Dazu Auswertungen mit Skywise, SAP S/4HANA und PLM. 31 Jahre Airbus, ein Ansprechpartner.',
    en: 'Time-boxed project support for new part introduction, change management and make-or-buy in aerospace. Plus analyses with Skywise, SAP S/4HANA and PLM. 31 years at Airbus, one point of contact.'
  }
};
