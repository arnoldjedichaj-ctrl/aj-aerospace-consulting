# AJ Aerospace Consulting

Website von Arnold Jedich. Reines HTML, CSS und JavaScript, kein Build-Schritt,
keine externen Dienste beim Laden der Seite. Sie können jede Datei mit einem
Texteditor öffnen und ändern.

---

## Was noch zu tun ist, in dieser Reihenfolge

Alle Stellen, die Sie noch anpassen müssen, sind im Code mit `TODO` markiert.
Suchen Sie in Ihrem Editor nach `TODO`, dann finden Sie jede einzelne.

| # | Aufgabe | Datei |
|---|---------|-------|
| 1 | E-Mail-Adresse und LinkedIn-Adresse eintragen | `assets/js/i18n.js` und `index.html` |
| 2 | Ladungsfähige Anschrift ins Impressum | `impressum.html`, `datenschutz.html` |
| 3 | Umsatzsteuer-Variante auswählen, die andere löschen | `impressum.html` |
| 4 | Porträtfoto einsetzen, danach die drei weiteren Bilder | `assets/img/`, siehe `LIESMICH.txt` dort |
| 5 | Kontaktformular scharf schalten | siehe unten |
| 6 | Domain kaufen und verbinden | siehe unten |
| 7 | `IHRE-DOMAIN.de` überall ersetzen | `index.html`, `robots.txt`, `sitemap.xml` |

Die Telefonnummer aus Ihrem Lebenslauf ist bereits eingetragen
(`+49 179 7007772`, in `i18n.js` und im `tel:`-Link in `index.html`).
Wenn Sie eine getrennte Geschäftsnummer möchten, ändern Sie sie dort.

---

## Texte ändern

**Alle** sichtbaren Texte stehen in einer einzigen Datei:

```
assets/js/i18n.js
```

Dort steht Deutsch und Englisch direkt nebeneinander:

```js
'hero.cta.primary': { de: 'Kontakt', en: 'Contact' },
```

Ändern Sie den Text zwischen den Anführungszeichen, speichern, fertig.
Fassen Sie die Zeichen `'`, `:` und `,` drumherum nicht an.

Wenn Ihr Text selbst ein Apostroph enthält, schreiben Sie `\'` statt `'`.

---

## Lokal ansehen

Doppelklick auf `index.html` genügt für einen ersten Eindruck. Für einen
realistischen Test starten Sie einen kleinen lokalen Server. Wenn Python
installiert ist:

```bash
python -m http.server 8080
```

Dann im Browser `http://localhost:8080` aufrufen.

---

## Bei GitHub veröffentlichen

Einmalig:

1. Konto auf [github.com](https://github.com) anlegen, falls noch keins vorhanden.
2. Neues Repository anlegen, Name zum Beispiel `aj-aerospace-consulting`,
   Sichtbarkeit **Public**. GitHub Pages ist für private Repositories
   kostenpflichtig, für öffentliche kostenlos.
3. Diesen Ordner hochladen. Entweder per Drag and Drop im Browser über
   *Add file, Upload files*, oder per Kommandozeile:

```bash
git init
git add .
git commit -m "Website"
git branch -M main
git remote add origin https://github.com/IHR-BENUTZERNAME/aj-aerospace-consulting.git
git push -u origin main
```

4. Im Repository auf **Settings**, links **Pages**, unter *Source* den Branch
   `main` und den Ordner `/ (root)` wählen, dann **Save**.
5. Nach ein bis zwei Minuten ist die Seite erreichbar unter
   `https://IHR-BENUTZERNAME.github.io/aj-aerospace-consulting/`

Ab jetzt gilt: Datei ändern, hochladen beziehungsweise `git push`, und die
Seite aktualisiert sich innerhalb einer Minute von selbst.

---

## Eigene Domain verbinden

Die GitHub-Adresse funktioniert, wirkt auf einer Visitenkarte aber nicht
professionell. Eine eigene Domain kostet etwa 10 bis 20 Euro im Jahr.

**Namensvorschläge, Verfügbarkeit noch zu prüfen:**
`aj-aerospace.de`, `jedich-consulting.de`, `aj-aerospace-consulting.de`

**Empfehlung:** `.de` als Hauptdomain. Deutsche Geschäftskunden erwarten das.
Anbieter zum Beispiel INWX, Netcup oder Hetzner.

Nach dem Kauf:

1. Beim Domain-Anbieter diese DNS-Einträge setzen:

   | Typ | Name | Wert |
   |-----|------|------|
   | A | @ | 185.199.108.153 |
   | A | @ | 185.199.109.153 |
   | A | @ | 185.199.110.153 |
   | A | @ | 185.199.111.153 |
   | CNAME | www | IHR-BENUTZERNAME.github.io |

2. Im Repository unter **Settings, Pages, Custom domain** die Domain eintragen
   und speichern. GitHub legt dabei automatisch eine Datei `CNAME` an.
3. Sobald das Zertifikat ausgestellt ist, den Haken bei **Enforce HTTPS**
   setzen. Das kann bis zu 24 Stunden dauern.
4. In `index.html`, `robots.txt` und `sitemap.xml` `IHRE-DOMAIN.de` durch Ihre
   echte Domain ersetzen.

---

## Kontaktformular scharf schalten

**Aktueller Stand:** Das Formular prüft die Eingaben und öffnet dann Ihr
E-Mail-Programm mit einem fertig ausgefüllten Entwurf. Das funktioniert sofort,
ist aber unbequem für Besucher ohne eingerichtetes E-Mail-Programm.

**Echter Formularversand,** dauert etwa fünf Minuten:

1. Kostenloses Konto bei [formspree.io](https://formspree.io) anlegen,
   50 Einsendungen pro Monat sind kostenlos.
2. Neues Formular anlegen, Sie erhalten eine Adresse der Form
   `https://formspree.io/f/abcdwxyz`.
3. In `index.html` die Zeile mit `action="https://formspree.io/f/IHRE-FORMULAR-ID"`
   suchen und `IHRE-FORMULAR-ID` durch Ihre echte Kennung ersetzen.
4. **Wichtig:** In `datenschutz.html` den Abschnitt 5 anpassen. Dort stehen
   bewusst noch beide Varianten. Löschen Sie *Variante A* und behalten Sie
   *Variante B*.
5. Bei Formspree im Konto den Auftragsverarbeitungsvertrag abschließen.

Falls Sie US-Anbieter vermeiden wollen: [formcarry.com](https://formcarry.com)
oder ein eigenes kleines PHP-Skript bei einem deutschen Hoster. Dann muss
Abschnitt 5 der Datenschutzerklärung entsprechend anders formuliert werden.

---

## Aufbau der Dateien

```
index.html            Startseite
impressum.html        Pflichtangaben nach § 5 DDG
datenschutz.html      Pflichtangaben nach Art. 13 DSGVO
404.html              Fehlerseite
robots.txt            Hinweise für Suchmaschinen
sitemap.xml           Seitenverzeichnis für Suchmaschinen
.nojekyll             sagt GitHub Pages, dass nicht vorverarbeitet werden soll

assets/
  css/site.css        gesamtes Design, Farben ganz oben als Variablen
  js/i18n.js          ALLE Texte, deutsch und englisch
  js/site.js          Sprachumschaltung, Menü, Formular
  fonts/              Schriftart Geist, lokal, SIL Open Font License 1.1
  icons/              Symbole aus Phosphor Icons, MIT-Lizenz
  img/                Ihre Bilder, siehe LIESMICH.txt
```

### Farben ändern

Ganz oben in `assets/css/site.css` stehen die Farbwerte, getrennt nach heller
und dunkler Darstellung. Die Seite folgt automatisch der Systemeinstellung des
Besuchers. Der Akzentton steht in `--accent`, es gibt bewusst nur einen.

---

## Technische Eigenschaften

- Keine Cookies, kein Tracking, kein Einwilligungsbanner nötig.
- Schriften und Symbole werden lokal ausgeliefert, keine Verbindung zu Google.
- Helle und dunkle Darstellung, folgt der Systemeinstellung.
- Tastaturbedienbar, Kontraste nach WCAG 2.1 Stufe AA geprüft.
- Respektiert die Systemeinstellung für reduzierte Bewegung.
- Funktioniert ohne JavaScript in eingeschränkter Form: die deutschen Texte
  stehen fest im HTML, nur Sprachumschaltung und Formular brauchen JavaScript.

---

## Lizenzen der verwendeten Bestandteile

| Bestandteil | Lizenz |
|-------------|--------|
| Schrift Geist | SIL Open Font License 1.1 |
| Phosphor Icons | MIT |

Beide erlauben die kommerzielle Nutzung. Die Nennung im Impressum ist bereits
enthalten.
