# Ratgeber- und Einstiegsseiten

Wiederverwendbares System für Suchmaschinen-Einstiegsseiten. Jede App kann Ratgeber erhalten
(BauRechner DE, VerbrauchsMonitor Zählerstand und künftige Produkte aus `src/lib/site.mjs`).

## Neuen Ratgeber anlegen

1. Datei `src/ratgeber/<slug>.mjs` anlegen (Dateiname = `slug`, nur `a–z`, `0–9`, `-`).
   Vorlage: eine der vorhandenen Dateien.
2. `node scripts/build.mjs` ausführen. Der Build prüft die Regeln unten und bricht bei Verstößen ab.
3. Fertig: Seite `/ratgeber/<slug>/`, Eintrag in der Übersicht `/ratgeber/`, im Abschnitt „Ratgeber“
   der Produktseite der App, in der Sitemap (mit `lastmod`) und in den strukturierten Daten.

## Felder

| Feld | Pflicht | Inhalt |
|---|---|---|
| `slug` | ja | URL-Teil, gleich dem Dateinamen |
| `app` | ja | Schlüssel aus `APPS` (z. B. `baurechner`, `verbrauchsmonitor`, `fewocockpit`, `kabinenkasse`) |
| `title` | ja | Seitentitel, höchstens 60 Zeichen, ohne Zusatz „– MP Digital Labs“ |
| `description` | ja | Meta-Beschreibung, 70–160 Zeichen |
| `h1`, `lead` | ja | Überschrift und Einleitung |
| `teaser` | ja | Kurztext für Karten |
| `published`, `updated` | ja | `JJJJ-MM-TT`; `updated` bei jeder inhaltlichen Änderung anpassen |
| `sections` | ja | `[{ id, title, html }]`; im `html` nur H3 und tiefer; die ids `app`, `fragen`, `weiterlesen` sind reserviert |
| `appBox` | nein | App-Kasten: `title`, `tocTitle`, `kicker`, `text`, `free`, `pro`, `note`, `cta` (Satz direkt vor dem Store-Button) |
| `faq` | nein | `[[Frage, Antwort]]`; erzeugt den sichtbaren Fragenblock und `FAQPage` |
| `sources` | nein | `[[Bezeichnung, URL]]`, für Fachangaben mit Quelle |
| `sourcesAccessed` | nein | Abrufdatum der Quellen `JJJJ-MM-TT`, wird sichtbar angezeigt |
| `heroActions` | nein | Schaltflächen im Seitenkopf (HTML aus `btn`) |
| `stage` | nein | Große Grafik in voller Breite zwischen Kopf und Text; enthält ein `<h2 id="vergleich">`. Die Themenzeile über der Überschrift entfällt dann |
| `ogImage` | nein | Eigenes Vorschaubild `{src, w, h, alt}` statt der Vorstellungsgrafik der App (`scripts/render-assets.mjs`) |
| `download` | nein | Druckvorlage für die Übersicht `/ratgeber/#vorlagen`: `file`, `image` (Vorschau `assets/img/vorlagen/<image>-720.webp`), `size`, `title`, `text`, `format` |
| `related` | nein | slugs verwandter Ratgeber oder Rechner |
| `campaign` | nein | eigener Kampagnen-Anlass statt `ratgeber`, z. B. `rechner_gas` bei einem Ratgeber mit Rechner |
| `campaignPeriod` | nein | abweichender Zeitraum der Kampagnenkennung `JJJJMM` (Vorgabe: `CAMPAIGN_PERIOD` bzw. `utmPeriod` der App) |
| `appName` | nein | abweichender App-Name nur auf dieser Seite (Vorgabe: Name der App in `site.mjs`) |
| `order`, `cardTitle`, `topic`, `icon` | nein | Reihenfolge (kleiner zuerst), Kartentitel, Themenzeile, Symbol aus `ui.mjs` |

## Inhaltliche Regeln

- App-Aussagen nur, wenn sie belegt sind (Store-Text der aktuellen Version, App, Produktseite).
  Keine Preise im Ratgeber; Google Play zeigt den aktuellen Preis.
- Fachangaben mit Zahlen nur mit Quelle (`sources`).
- Keine Aussagen zum Datenschutz, die über die Datenschutzerklärung der App hinausgehen.
- Der Google-Play-Link im App-Kasten trägt automatisch die Kampagnenkennung
  `<produkt>_ratgeber_<jjjjmm>` oder, mit Feld `campaign`, `<produkt>_<campaign>_<jjjjmm>` (siehe `playUrl` in `src/lib/site.mjs`). Kein Tracking auf der Website.
- Ein Rechner ist möglich (Beispiel: `gas-kubikmeter-in-kwh.mjs` mit `data-demo="gas"` in `static/assets/js/site.js`):
  er rechnet nur im Browser und überträgt nichts.

## Druckvorlagen (PDF)

Vorlagen zu Ratgebern liegen unter `src/static/assets/downloads/`. Sie werden mit
`node scripts/render-vorlagen.mjs` aus HTML erzeugt (lokales Chrome oder Edge) und versioniert abgelegt.
Im Ratgeber werden sie mit `btn('/assets/downloads/…')` verlinkt; der Build prüft, ob die Datei vorhanden ist.

## Online-Rechner (`src/rechner/`)

Rechnerseiten unter `/rechner/<slug>/` nutzen dasselbe System (`src/lib/ratgeber.mjs`); Anleitung in
`src/rechner/README.md`.
