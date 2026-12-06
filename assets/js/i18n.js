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
  'img.faq.alt': {
    de: 'Arnold Jedich bei der Arbeit im Büro',
    en: 'Arnold Jedich working in an office'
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

  /* --- Zielgruppe ------------------------------------------------------ */
  'audience.eyebrow': { de: 'Für wen ich arbeite', en: 'Who I work with' },
  'audience.title': {
    de: 'Für Bereiche, in denen Überblick Entscheidungen trägt.',
    en: 'For teams where a clear overview supports decisions.'
  },
  'audience.lead': {
    de: 'Ich arbeite mit Verantwortlichen in Luftfahrtfertigung und Zulieferung, die Projekte, Tätigkeiten und Ressourcen aus vorhandenen Daten früh sichtbar machen müssen.',
    en: 'I work with aerospace manufacturing and supplier leaders who need to make projects, activities and resources visible early from the data already available.'
  },
  'audience.1': {
    de: 'Sie verantworten Projekte, Ressourcen oder Änderungen in Fertigung, Engineering oder Einkauf.',
    en: 'You are responsible for projects, resources or changes in manufacturing, engineering or procurement.'
  },
  'audience.2': {
    de: 'Ihre Daten liegen bereits in SAP, PLM oder Skywise, ergeben aber noch kein gemeinsames Bild.',
    en: 'Your data already sit in SAP, PLM or Skywise, but do not yet create one shared view.'
  },
  'audience.3': {
    de: 'Sie brauchen eine Lösung für den Alltag, die intern weitergeführt werden kann.',
    en: 'You need a day-to-day solution your team can continue internally.'
  },

  /* --- Typische Ausgangslagen ----------------------------------------- */
  'challenges.eyebrow': { de: 'Typische Ausgangslagen', en: 'Typical starting points' },
  'challenges.title': {
    de: 'Wo heute Zeit und Sicherheit verloren gehen',
    en: 'Where time and certainty are lost today'
  },
  'challenges.lead': {
    de: 'Drei Situationen, in denen eine gemeinsame Übersicht den Unterschied macht.',
    en: 'Three situations where a shared overview makes the difference.'
  },
  'challenges.solution.label': { de: 'Was entsteht', en: 'What is put in place' },
  'challenges.1.problem': {
    de: 'Der Status wird zusammengetragen statt abgelesen.',
    en: 'Status is assembled instead of read directly.'
  },
  'challenges.1.solution': {
    de: 'Eine Übersicht aus SAP, PLM und Skywise, die der Bereich selbst aufrufen kann.',
    en: 'One overview from SAP, PLM and Skywise that the team can access themselves.'
  },
  'challenges.2.problem': {
    de: 'Tätigkeiten aus neuen Projekten tauchen zu spät auf.',
    en: 'Activities from new projects appear too late.'
  },
  'challenges.2.solution': {
    de: 'Eine Vorschau zeigt, was wann anfällt und welche Kapazität dadurch gebunden ist.',
    en: 'A forward view shows what comes up when and which capacity it will use.'
  },
  'challenges.3.problem': {
    de: 'Wissen hängt an einzelnen Köpfen.',
    en: 'Knowledge depends on individual people.'
  },
  'challenges.3.solution': {
    de: 'Datenherkunft und Ablauf sind dokumentiert, damit das Team den Überblick selbst weiterführt.',
    en: 'Data sources and the process are documented so the team can continue the overview themselves.'
  },

  /* --- Leistungen ------------------------------------------------------ */
  'services.eyebrow': { de: 'Leistungen', en: 'Services' },
  'services.title': {
    de: 'Wobei ich konkret unterstütze',
    en: 'Where I can support you directly'
  },
  'services.lead': {
    de: 'Projektleitung auf Zeit, belastbare Auswertungen und automatisierte Abläufe in Ihren bestehenden Systemen. Ergänzend bringe ich Erfahrung aus Anlauf, Änderung und Make-or-Buy ein.',
    en: 'Time-boxed project leadership, reliable analyses and automated routines inside your existing systems. I also bring experience in ramp-up, change and make-or-buy.'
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
  'services.6.title': {
    de: 'Wiederkehrende Abläufe automatisieren',
    en: 'Automating recurring work'
  },
  'services.6.body': {
    de: 'Ein Bericht, der sich jede Woche selbst zusammenstellt. Ein Abgleich, der die verschobene Lieferung meldet, statt dass jemand zwei Listen nebeneinanderlegt. Eine kleine Anwendung, die genau einen Ablauf abdeckt. Gebaut mit dem, was bei Ihnen bereits freigegeben ist, und dort angesetzt, wo die Daten ohnehin entstehen.',
    en: 'A report that assembles itself every week. A comparison that flags the delayed delivery instead of someone lining up two lists by hand. A small application covering exactly one process. Built with what is already approved at your site, starting where the data already exists.'
  },
  'services.6.tags': {
    de: 'Automatisiertes Reporting|Datenabgleich|Kleine Anwendungen',
    en: 'Automated reporting|Data reconciliation|Small applications'
  },

  'services.more.label': { de: 'Weitere Einsatzfelder', en: 'Further areas' },
  'services.more.1': {
    de: '<strong>Make-or-Buy-Entscheidungen.</strong> Ob ein Umfang selbst gefertigt oder eingekauft wird, entscheidet sich selten an der Stückkalkulation allein. Ich bringe die Fertigungssicht mit an den Tisch, bevor die Entscheidung fällt.',
    en: '<strong>Make-or-buy decisions.</strong> Whether a work package is made in house or bought is rarely decided by unit cost alone. I bring the manufacturing view to the table before the decision is made.'
  },
  'flow.eyebrow': {
    de: 'Beispiel',
    en: 'Example'
  },
  'flow.title': {
    de: 'Wie eine Automatisierung im Alltag aussieht',
    en: 'What automation looks like in daily work'
  },
  'flow.lead': {
    de: 'Im PLM wird ein Bauteil durch ein Nachfolgebauteil ersetzt, gültig ab einem bestimmten Fertigungslos. In SAP stehen noch offene Bestellungen für das alte Teil, für das neue gibt es noch keinen Bedarf. Ohne Abgleich fällt das oft erst in der Montage auf, mit Abgleich am nächsten Morgen.',
    en: 'In PLM, a part is replaced by a successor part, effective from a given production lot. SAP still holds open orders for the old part, and there is no demand yet for the new one. Without a check, this often surfaces on the assembly line. With one, it surfaces the next morning.'
  },
  'flow.col.src': {
    de: 'Woher die Daten kommen',
    en: 'Where the data comes from'
  },
  'flow.col.proc': {
    de: 'Wie sie verarbeitet werden',
    en: 'How it is processed'
  },
  'flow.col.use': {
    de: 'Wie sie genutzt werden',
    en: 'How it is used'
  },
  'flow.src.1.title': {
    de: 'Nachfolge und Einsatzpunkt',
    en: 'Succession and effectivity'
  },
  'flow.src.1.body': {
    de: 'Welches Bauteil ersetzt wird, durch welches und ab welchem Fertigungslos.',
    en: 'Which part is replaced, by which, and from which production lot.'
  },
  'flow.src.2.title': {
    de: 'Bestellungen und Bedarfe',
    en: 'Orders and demand'
  },
  'flow.src.2.body': {
    de: 'Was beim Lieferanten offen ist und für welche Teile ein Bedarf angelegt ist.',
    en: 'What is open with the supplier and which parts have demand created.'
  },
  'flow.step.1': {
    de: 'Einsammeln',
    en: 'Collect'
  },
  'flow.step.2': {
    de: 'Übersetzen',
    en: 'Translate'
  },
  'flow.step.3': {
    de: 'Verknüpfen',
    en: 'Link'
  },
  'flow.step.4': {
    de: 'Prüfen',
    en: 'Check'
  },
  'flow.th.part': {
    de: 'Bauteil',
    en: 'Part'
  },
  'flow.th.status': {
    de: 'Status',
    en: 'Status'
  },
  'flow.part.1': {
    de: 'Halter',
    en: 'Bracket'
  },
  'flow.part.2': {
    de: 'Winkel',
    en: 'Angle'
  },
  'flow.part.3': {
    de: 'Winkel, neu',
    en: 'Angle, new'
  },
  'flow.plm.1': {
    de: 'gültig',
    en: 'valid'
  },
  'flow.plm.2': {
    de: 'ersetzt ab Los 12',
    en: 'replaced from lot 12'
  },
  'flow.plm.3': {
    de: 'neu ab Los 12',
    en: 'new from lot 12'
  },
  'flow.sap.1': {
    de: '12 bestellt',
    en: '12 ordered'
  },
  'flow.sap.2': {
    de: '40 offen',
    en: '40 open'
  },
  'flow.sap.3': {
    de: 'kein Bedarf',
    en: 'no demand'
  },
  'flow.st.1': {
    de: 'passt',
    en: 'match'
  },
  'flow.st.2': {
    de: 'Warnung',
    en: 'Warning'
  },
  'flow.st.3': {
    de: 'Trigger',
    en: 'Trigger'
  },
  'flow.rule.label': {
    de: 'Regeln',
    en: 'Rules'
  },
  'flow.rule.1': {
    de: 'Altteil ersetzt und noch Bestellungen offen: Warnung an den Einkauf.',
    en: 'Old part replaced and orders still open: alert to purchasing.'
  },
  'flow.rule.2': {
    de: 'Nachfolger freigegeben, aber kein Bedarf in SAP: Folgeaufgaben anlegen.',
    en: 'Successor released but no demand in SAP: create follow-up tasks.'
  },
  'flow.log': {
    de: 'Lauf 06:00 · 3 Bauteile geprüft · 1 Warnung · 1 Trigger',
    en: 'Run 06:00 · 3 parts checked · 1 warning · 1 trigger'
  },
  'flow.use.1.title': {
    de: 'Wechsel direkt am Modell',
    en: 'Change shown on the model'
  },
  'flow.use.1.body': {
    de: 'In der MBD-Lösung sieht jeder, welches Teil ab welchem Los verbaut wird.',
    en: 'In the MBD solution, everyone sees which part is fitted from which lot.'
  },
  'flow.mbd.note': {
    de: 'ab Los 12',
    en: 'from lot 12'
  },
  'flow.use.2.tag': {
    de: 'Warnung',
    en: 'Warning'
  },
  'flow.use.2.title': {
    de: 'Hinweis an den Einkauf',
    en: 'Alert to purchasing'
  },
  'flow.use.2.body': {
    de: 'W-100: 40 Stück offen, ab Los 12 nicht mehr verbaut. Restmenge mit dem Lieferanten klären.',
    en: 'W-100: 40 pieces open, no longer fitted from lot 12. Settle the remaining quantity with the supplier.'
  },
  'flow.use.3.tag': {
    de: 'Trigger',
    en: 'Trigger'
  },
  'flow.use.3.title': {
    de: 'Folgeaufgaben angelegt',
    en: 'Follow-up tasks created'
  },
  'flow.use.3.c1': {
    de: 'Bedarf für W-200 anlegen',
    en: 'Create demand for W-200'
  },
  'flow.use.3.c2': {
    de: 'Lieferant für W-200 anfragen',
    en: 'Request quote for W-200'
  },
  'flow.use.3.c3': {
    de: 'Verantwortlich: Einkauf, Frist fünf Tage',
    en: 'Owner: purchasing, due in five days'
  },
  'flow.cap.0': {
    de: 'Jeden Morgen um sechs startet der Abgleich, bevor das Team anfängt.',
    en: 'Every morning at six the check starts, before the team begins work.'
  },
  'flow.cap.1': {
    de: 'Die Exporte aus PLM und SAP werden eingesammelt.',
    en: 'The exports from PLM and SAP are collected.'
  },
  'flow.cap.2': {
    de: 'Kürzel und Codes aus beiden Systemen werden in einheitliche, lesbare Angaben übersetzt.',
    en: 'Codes and abbreviations from both systems are translated into uniform, readable values.'
  },
  'flow.cap.3': {
    de: 'Das PLM kennt die Nachfolge: W-100 wird ab Los 12 durch W-200 ersetzt. Beide werden verknüpft.',
    en: 'PLM knows the succession: W-100 is replaced by W-200 from lot 12. Both are linked.'
  },
  'flow.cap.4': {
    de: 'Die Regeln prüfen: Ist für das alte Teil noch etwas offen? Ist für das neue schon ein Bedarf da?',
    en: 'The rules check: is anything still open for the old part? Is there demand for the new one yet?'
  },
  'flow.cap.5': {
    de: 'Am Modell in der MBD-Lösung ist der Wechsel sofort sichtbar.',
    en: 'The change is immediately visible on the model in the MBD solution.'
  },
  'flow.cap.6': {
    de: 'Der Einkauf bekommt eine Warnung zur offenen Restmenge des alten Teils.',
    en: 'Purchasing receives an alert about the open quantity of the old part.'
  },
  'flow.cap.7': {
    de: 'Der Trigger legt die Folgeaufgaben für das Nachfolgebauteil an. Niemand musste zwei Listen vergleichen.',
    en: 'The trigger creates the follow-up tasks for the successor part. Nobody had to compare two lists.'
  },
  'flow.play': {
    de: 'Abspielen',
    en: 'Play'
  },
  'flow.pause': {
    de: 'Anhalten',
    en: 'Pause'
  },
  'flow.note': {
    de: 'Vereinfachtes Beispiel mit erfundenen Daten. Gebaut wird mit Werkzeugen, die bei Ihnen bereits freigegeben sind.',
    en: 'Simplified example with invented data. Built with tools already approved at your site.'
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
  'profile.p4': {
    de: 'Dazu kommt eine Rolle, die in solchen Projekten oft fehlt: jemand, der zwischen Fachbereich und IT übersetzt. Wer eine Auswertung bestellt, muss benennen können, welche Felder fachlich zusammengehören. Wer sie baut, muss wissen, wofür sie im Alltag gebraucht wird. Ich kenne beide Seiten gut genug, um dieses Gespräch zu führen.',
    en: 'There is also a role that is often missing in such projects: someone who translates between the business side and IT. Whoever orders an analysis has to be able to name which fields belong together. Whoever builds it needs to know what it is used for day to day. I know both sides well enough to lead that conversation.'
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
    de: 'Skywise|SAP|PLM und Arbeitsplanung|Google Apps Script|Fertigungssteuerung|Disposition Montage|REFA-Grundausbildung',
    en: 'Skywise|SAP|PLM and routing|Google Apps Script|Production control|Assembly scheduling|REFA foundation training'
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

  /* --- Haeufige Fragen -------------------------------------------------- */
  'faq.eyebrow': { de: 'Häufige Fragen', en: 'Frequently asked' },
  'faq.title': {
    de: 'Was vor dem ersten Gespräch meist gefragt wird',
    en: 'What usually comes up before a first conversation'
  },
  'faq.lead': {
    de: 'Damit die Punkte, die ohnehin kommen, schon geklärt sind.',
    en: 'So the points that will come up anyway are already settled.'
  },

  'faq.1.q': { de: 'Wie läuft ein Projekt ab?', en: 'How does an engagement run?' },
  'faq.1.a': {
    de: 'In drei Abschnitten. Zuerst laufe ich zwei bis drei Tage im Prozess mit, sichte Unterlagen und spreche mit den Beteiligten. Dann arbeite ich im Team mit, nicht daneben, mit festem Ansprechpartner und regelmäßigem Stand. Am Ende übergebe ich schriftlich und weise zwei Personen ein, damit der Ablauf ohne mich weiterläuft.',
    en: 'In three stages. First I spend two or three days inside the process, review documents and talk to the people involved. Then I work within the team rather than alongside it, with one point of contact and regular status. At the end I hand over in writing and brief two people, so the process continues without me.'
  },

  'faq.2.q': { de: 'Arbeiten Sie vor Ort oder remote?', en: 'Do you work on site or remotely?' },
  'faq.2.a': {
    de: 'Überwiegend remote. Die Aufnahme zu Beginn und einzelne Abnahmen mache ich vor Ort, alles Weitere läuft über Systemzugang und Videotermine. Innerhalb Europas bin ich reisebereit, stelle aber keine Reisetage in Rechnung, die dem Projekt nichts bringen.',
    en: 'Mostly remotely. The initial review and individual sign-offs happen on site, everything else runs via system access and video calls. I am willing to travel across Europe, but I do not bill travel days that add nothing to the project.'
  },

  'faq.3.q': { de: 'Brauchen Sie Zugang zu unseren Systemen?', en: 'Do you need access to our systems?' },
  'faq.3.a': {
    de: 'Ja, lesenden Zugriff auf die Quellen, aus denen die Übersicht entsteht, in der Regel Skywise, SAP und das PLM. Schreibende Rechte brauche ich nicht. Umfang und Dauer des Zugangs halten wir vorher schriftlich fest, und eine Geheimhaltungsvereinbarung unterschreibe ich auf Wunsch vor dem ersten Gespräch.',
    en: 'Yes, read access to the sources the overview is built from, usually Skywise, SAP and the PLM system. I do not need write permissions. Scope and duration of the access are agreed in writing beforehand, and I will sign a non-disclosure agreement before the first conversation if you prefer.'
  },

  'faq.4.q': { de: 'Führen Sie ein weiteres Werkzeug ein?', en: 'Are you introducing another tool?' },
  'faq.4.a': {
    de: 'Nein. Ich verkaufe keine Software, keine Lizenzen und keine Plattform. Ich arbeite mit dem, was bei Ihnen bereits läuft und bezahlt ist. Auch Automatisierungen entstehen in Ihrer Umgebung, mit Werkzeugen, die bei Ihnen bereits freigegeben sind. Sie gehören Ihnen und laufen ohne Lizenz von mir weiter. Wenn nach meinem Einsatz mehr Pflegeaufwand entsteht als vorher, habe ich meine Arbeit nicht gemacht.',
    en: 'No. I sell no software, no licences and no platform. I work with what is already running and already paid for. Automation is built inside your own environment too, with tools already approved at your site. It belongs to you and keeps running without any licence from me. If my work leaves you with more maintenance effort than before, I have not done my job.'
  },

  'faq.5.q': { de: 'Sind wir danach von Ihnen abhängig?', en: 'Will we depend on you afterwards?' },
  'faq.5.a': {
    de: 'Das Gegenteil ist das Ziel. Was ich aufbaue, gehört Ihnen: dokumentierte Datenherkunft, eingewiesene Kollegen, keine Konstruktion, die nur ich bedienen kann. Wenn Sie mich danach nicht wieder brauchen, war das Projekt erfolgreich.',
    en: 'The opposite is the point. What I build belongs to you: documented data sources, colleagues who have been briefed, nothing that only I can operate. If you do not need me again afterwards, the project worked.'
  },

  'faq.6.q': { de: 'Sie sind eine Person. Was, wenn Sie ausfallen?', en: 'You are one person. What if you are unavailable?' },
  'faq.6.a': {
    de: 'Der Umfang ist bewusst so geschnitten, dass ein Ausfall Ihren Betrieb nicht aufhält: klar abgegrenzte Mandate, feste Endtermine, keine Aufgaben auf dem kritischen Pfad. Die Dokumentation entsteht laufend und nicht erst am Schluss, der Stand ist also jederzeit übergabefähig.',
    en: 'The scope is deliberately cut so that my absence does not hold up your operation: clearly bounded mandates, fixed end dates, no tasks on the critical path. Documentation is written as the work goes along, not at the end, so the current state can be handed over at any time.'
  },

  'faq.7.q': { de: 'Für welche Betriebsgrößen lohnt sich das?', en: 'What size of organisation is this for?' },
  'faq.7.a': {
    de: 'Entscheidend ist nicht die Mitarbeiterzahl, sondern ob Ihre Daten bereits in SAP, PLM oder Skywise liegen und mehrere Personen regelmäßig denselben Stand brauchen. Das trifft auf einen Bereich beim Hersteller genauso zu wie auf einen Zulieferer mit achtzig Beschäftigten.',
    en: 'What matters is not headcount but whether your data already sits in SAP, PLM or Skywise and several people regularly need the same picture. That applies to a department at a manufacturer just as much as to a supplier with eighty employees.'
  },

  'faq.8.q': { de: 'In welcher Vertragsform arbeiten Sie?', en: 'What contractual form do you work under?' },
  'faq.8.a': {
    de: 'Als Werkvertrag mit klar abgegrenztem Leistungsumfang und vereinbartem Ergebnis. Arbeitnehmerüberlassung und Personalvermittlung biete ich nicht an. Ich übernehme auch keine Mandate, die im Wettbewerb zu einem laufenden Projekt stehen. Was ich bei einem Kunden sehe, bleibt dort.',
    en: 'A contract for work with a clearly bounded scope and an agreed result. I do not offer temporary staffing or recruitment services. I also decline mandates that compete with an ongoing engagement. What I see at one client stays there.'
  },

  'faq.9.q': { de: 'Warum sind Sie nicht mehr bei Airbus?', en: 'Why are you no longer at Airbus?' },
  'faq.9.a': {
    de: 'Nach 31 Jahren wollte ich dieselben Themen projektbezogen bearbeiten statt in einer festen Rolle. Anlauf, Änderungen und Auswertungen sind Aufgaben, die punktuell Erfahrung brauchen und nicht dauerhaft eine Stelle. Meine Verpflichtungen aus dieser Zeit gelten unverändert weiter, und ich arbeite nicht gegen ehemalige Kollegen.',
    en: 'After 31 years I wanted to work on the same subjects project by project rather than in a permanent role. Ramp-up, changes and analyses need experience at specific moments, not a permanent position. My obligations from that time remain fully in force, and I do not work against former colleagues.'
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
