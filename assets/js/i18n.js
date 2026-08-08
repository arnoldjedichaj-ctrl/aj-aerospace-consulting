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
  'nav.contact':   { de: 'Kontakt',     en: 'Contact' },
  'nav.menu':      { de: 'Menü öffnen', en: 'Open menu' },
  'nav.theme':     { de: 'Helle oder dunkle Darstellung wechseln', en: 'Switch between light and dark' },
  'nav.skip':      { de: 'Zum Inhalt springen', en: 'Skip to content' },

  /* --- Hero ------------------------------------------------------------ */
  'hero.title': {
    de: 'Ich kenne das Bauteil, nicht nur die Stückliste.',
    en: 'I know the part, not just the parts list.'
  },
  'hero.lead': {
    de: '31 Jahre Airbus, vom Fluggerätebauer bis in den Einkauf. Beratung für Verlagerungen, Anläufe, Änderungen und die Systeme dahinter.',
    en: '31 years at Airbus, from aircraft fitter to procurement. Consulting for transfers, ramp-ups, changes and the systems behind them.'
  },
  'hero.cta.primary':   { de: 'Kontakt',    en: 'Contact' },
  'hero.cta.secondary': { de: 'Leistungen', en: 'Services' },

  /* --- Bildplatzhalter -------------------------------------------------- */
  'img.portrait.alt':   { de: 'Porträt von Arnold Jedich', en: 'Portrait of Arnold Jedich' },
  'img.portrait.hint':  { de: 'Porträtfoto', en: 'Portrait photo' },
  'img.portrait.spec':  { de: 'Hochformat 4:5, ab 800 × 1000 px', en: 'Portrait 4:5, from 800 × 1000 px' },

  'img.band.alt':     { de: 'Fertigungsumfeld in der Luftfahrtindustrie', en: 'Aerospace manufacturing environment' },
  'img.band.hint':    { de: 'Breitbild, technisches Motiv', en: 'Wide shot, technical subject' },
  'img.band.spec':    { de: 'Querformat 21:9, ab 2000 × 860 px', en: 'Landscape 21:9, from 2000 × 860 px' },

  'img.work.alt':     { de: 'Arnold Jedich bei der Arbeit', en: 'Arnold Jedich at work' },
  'img.work.hint':    { de: 'Arbeitssituation', en: 'Working shot' },
  'img.work.spec':    { de: 'Querformat 3:2, ab 1200 × 800 px', en: 'Landscape 3:2, from 1200 × 800 px' },

  'img.contact.alt':  { de: 'Arbeitsplatz', en: 'Workplace' },
  'img.contact.hint': { de: 'Detailaufnahme', en: 'Detail shot' },
  'img.contact.spec': { de: 'Quadratisch, ab 900 × 900 px', en: 'Square, from 900 × 900 px' },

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
    de: 'Sechs Felder, in denen ich sofort arbeitsfähig bin',
    en: 'Six areas where I am productive from day one'
  },
  'services.lead': {
    de: 'Kein Standardbaukasten. Die Themen unten sind die, an denen ich in drei Jahrzehnten selbst gearbeitet habe, meist über mehrere Standorte hinweg.',
    en: 'No standard toolkit. These are the topics I have worked on myself for three decades, usually across several sites.'
  },

  'services.1.title': {
    de: 'Make or Buy und Transfer of Work',
    en: 'Make or buy and transfer of work'
  },
  'services.1.body': {
    de: 'Zwei Seiten derselben Entscheidung: erst die Frage, ob ein Umfang selbst gefertigt oder eingekauft wird, dann die Verlagerung ohne Einbruch bei Qualität und Takt. Ich bewerte Make-or-Buy heute im Einkauf und habe die Verlagerung des A350-Floorgrids vorher selbst durchgeführt, von der Prozessaufnahme bis zur Erstteilfreigabe. Der Aufwand steckt selten in der Technik, sondern im Wissen, das nicht in den Unterlagen steht.',
    en: 'Two sides of the same decision: first whether a work package is made in house or bought, then relocating it without losing quality or takt. I assess make-or-buy in procurement today, and I ran the A350 floorgrid relocation myself beforehand, from process capture to first article release. The effort rarely sits in the technology, it sits in the knowledge that is not in the documentation.'
  },
  'services.1.tags': {
    de: 'Make or Buy|Prozessaufnahme|Qualifizierung|Erstteilfreigabe',
    en: 'Make or buy|Process capture|Qualification|First article release'
  },

  'services.2.title': {
    de: 'Anlauf neuer Bauteile',
    en: 'New part introduction'
  },
  'services.2.body': {
    de: 'Von der ersten Zeichnung bis zum stabilen Serienteil beim Lieferanten. Termine, Reifegrad, Werkzeuge und Freigaben laufen selten von allein zusammen. Ich führe die Beteiligten aus Konstruktion, Fertigung, Qualität und Einkauf an einem Plan entlang und sage früh, welcher Termin nicht halten wird.',
    en: 'From the first drawing to a stable series part at the supplier. Schedules, maturity, tooling and approvals rarely converge on their own. I steer engineering, production, quality and procurement along one plan, and flag early which date will not hold.'
  },
  'services.2.tags': {
    de: 'NPI|Reifegradverfolgung|Werkzeuge und Vorrichtungen|Serienfreigabe',
    en: 'NPI|Maturity tracking|Tooling and jigs|Series release'
  },

  'services.3.title': {
    de: 'Änderungsmanagement in der Lieferkette',
    en: 'Engineering change management in the supply chain'
  },
  'services.3.body': {
    de: 'Konstruktionsänderungen sauber bis zum Lieferanten durchsteuern: Konfigurationsstand, Einsatzpunkt, Termin und Preis bleiben zusammen. Ich bewerte Change Requests und Change Proposals seit Jahren aus beiden Richtungen, technisch und kommerziell.',
    en: 'Steering design changes cleanly through to the supplier: configuration status, effectivity, schedule and price stay connected. I have assessed change requests and change proposals for years from both sides, technical and commercial.'
  },
  'services.3.tags': {
    de: 'CR und CP|Konfigurationsstand|Einsatzpunkt|Cut-in',
    en: 'CR and CP|Configuration status|Effectivity|Cut-in'
  },

  'services.4.title': {
    de: 'PLM und Konfigurationsmanagement',
    en: 'PLM and configuration management'
  },
  'services.4.body': {
    de: 'Stücklisten, Konfigurationsstände und Arbeitspläne über den Lebenszyklus konsistent halten. Ich kenne PLM aus der täglichen Anwendung in der Serienfertigung, nicht aus der Einführungspräsentation.',
    en: 'Keeping bills of material, configuration status and routings consistent across the lifecycle. I know PLM from daily use in series production, not from the rollout presentation.'
  },
  'services.4.tags': {
    de: 'Stücklisten|Arbeitsplanung|Konfiguration|Dokumentenlenkung',
    en: 'Bills of material|Routing|Configuration|Document control'
  },

  'services.5.title': {
    de: 'SAP S/4HANA in der Fertigung',
    en: 'SAP S/4HANA in manufacturing'
  },
  'services.5.body': {
    de: 'Migration und Prozessanpassung aus Sicht derer, die anschließend damit arbeiten müssen. Ich übersetze zwischen Fachbereich und Systemseite und sage früh, welcher Prozessschritt in der Halle so nicht funktionieren wird.',
    en: 'Migration and process design from the perspective of the people who have to work with it afterwards. I translate between the business side and the system side, and flag early which process step will not survive contact with the shop floor.'
  },
  'services.5.tags': {
    de: 'Migration|Stammdaten|Fertigungsaufträge|Nichtkonformitäten',
    en: 'Migration|Master data|Production orders|Non-conformities'
  },

  'services.6.title': {
    de: 'Skywise und Fertigungsdaten',
    en: 'Skywise and manufacturing data'
  },
  'services.6.body': {
    de: 'Daten aus Fertigung und Lieferkette so aufbereiten, dass Entscheidungen darauf stehen können. Der Nutzen entsteht nicht in der Plattform, sondern in der Frage, die man ihr stellt. Genau dabei helfe ich: die richtige Frage aus dem Prozess heraus zu formulieren.',
    en: 'Preparing manufacturing and supply chain data so decisions can rest on it. The value is not created by the platform but by the question you ask it. That is where I help: framing the right question from inside the process.'
  },
  'services.6.tags': {
    de: 'Datenqualität|Kennzahlen|Prozessanalyse',
    en: 'Data quality|Metrics|Process analysis'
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
    de: 'Projekt A350 Floorgrid, Transfer of Work. Konstruktionsberatung, Steuerung der Maschinenkonfigurationen, Bewertung von Change Requests und Change Proposals.',
    en: 'A350 floorgrid project, transfer of work. Design consulting, machine configuration control, assessment of change requests and change proposals.'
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
    de: 'Projektbezogene Beratung|Interim-Besetzung auf Zeit|Begleitung einzelner Verlagerungen|Reviews und Zweitmeinung',
    en: 'Project-based consulting|Interim cover|Support for individual transfers|Reviews and second opinion'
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
    de: 'AJ Aerospace Consulting | Make or Buy, NPI und Änderungsmanagement in der Luftfahrt',
    en: 'AJ Aerospace Consulting | Make or buy, NPI and change management in aerospace'
  },
  'meta.description': {
    de: 'Freiberufliche Beratung für Make or Buy, Transfer of Work, Anlauf neuer Bauteile, Änderungsmanagement, PLM und SAP S/4HANA in der Luftfahrtindustrie. 31 Jahre Airbus, ein Ansprechpartner.',
    en: 'Independent consulting for make or buy, transfer of work, new part introduction, change management, PLM and SAP S/4HANA in aerospace. 31 years at Airbus, one point of contact.'
  }
};
