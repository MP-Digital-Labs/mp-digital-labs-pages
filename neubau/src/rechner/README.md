# Online-Rechner

Rechnerseiten unter `/rechner/<slug>/` mit Übersicht `/rechner/`. Sie nutzen das Ratgeber-System
(`src/lib/ratgeber.mjs`, Felder siehe `src/ratgeber/README.md`) und zeigen den Rechner direkt nach der Einleitung.

## Bestandteile

| Datei | Inhalt |
|---|---|
| `src/rechner/<slug>.mjs` | Seite: Texte, Rechner (`tools`), Kampagnen-Anlass (`campaign`), FAQ, verwandte Seiten |
| `src/lib/rechner.mjs` | Oberfläche der Rechner: Felder, Beispielwerte, Ergebnisse, Hinweise, Haftungshinweis |
| `src/static/assets/js/rechner.js` | Rechenlogik und Zahlen-Eingabe, zugleich Browser-Skript und Build-Modul |
| `test/rechner.test.mjs` | Prüfung gegen die Prüfwerte aus dem App-Code (läuft bei jedem Build, `npm test`) |

## Zusätzliche Pflichtfelder

| Feld | Inhalt |
|---|---|
| `tools` | Rechner aus `TOOLS` in `src/lib/rechner.mjs`, z. B. `['treppe']` oder `['fliesen', 'farbe']` |
| `campaign` | eigener Kampagnen-Anlass je Seite, z. B. `rechner_treppe` → `br_rechner_treppe_202612`; doppelte Kennungen brechen den Build ab |
| `appBox` | App-Kasten mit `title`, `text`; `note: proNote()` für den Pro-Hinweis mit Preis und Preisstand |

## Regeln

- **Rechnen wie die App:** Formeln, Zwischenrundungen, Rundungsarten und Zahlen-Eingabe entsprechen BauRechner DE
  1.0.0+53 (Quellstand `e3cfef2`). Gerechnet wird mit ganzzahligen Dezimalwerten (`BigInt`), nie mit Gleitkommazahlen.
  Keine Zusatzfunktionen, die anders rechnen als die App (z. B. kein Feld „Anzahl Fundamente“).
- **Prüfwerte:** Jede Änderung an `rechner.js` muss `test/rechner-pruefwerte-1.0.0+53.jsonl` vollständig bestehen.
  Ändert die App ihre Rechner, liefert das BR-Marketing bzw. die BR-Entwicklung neue Prüfwerte; Datei und Test
  werden gemeinsam aktualisiert.
- **Ohne JavaScript sinnvoll:** Beispielwerte und Ergebnisse stehen beim Build berechnet im HTML.
  Zahlen in Texten und Tabellen der Inhaltsdateien mit `example()` berechnen, nicht abtippen.
- **Haftungshinweis** auf jeder Rechnerseite und der Übersicht (automatisch).
- Herstellerwerte (Ergiebigkeit, Fliesen je Karton) als Beispielwerte kennzeichnen.
- Pro nur als „einmaliger Kauf, kein Abo“ mit Preis und Preisstand (`proNote()`, Vorgabe B0).
- Kein Tracking, keine Speicherung, keine Netzwerkzugriffe; die Kampagnenkennung steht nur im Google-Play-Link.
