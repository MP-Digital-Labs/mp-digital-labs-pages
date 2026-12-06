# Tests

| Datei | Inhalt |
|---|---|
| `rechner.test.mjs` | Prüft die Online-Rechner (`src/static/assets/js/rechner.js`) gegen die Prüfwerte; läuft bei jedem Build und mit `npm test` |
| `rechner-pruefwerte-1.0.0+53.jsonl` | 67 verbindliche Prüffälle, erzeugt aus den Original-Klassen der App BauRechner DE 1.0.0+53 (`e3cfef2`) |

Herkunft der Prüfwerte: `C:\MPDL\Marketing\BauRechner-DE\Kampagnen\Organisch-Reichweite-2026-12\03_Produktion\Pruefwerte\`
(BR-Marketing, 06.12.2026, Prüfprogramm `PruefMain.kt`). Unveränderte Kopie,
SHA-256 `5269a61d838f279c83b82d5cdbc9f4fb273dff56ad306b9ebb88cd3dd37b3dfd`.

Bewusste Abweichung (Regel 6 der Prüfwerte): Bei „Treppe 5 cm / 17,5 cm“ zeigt die Website die klarere Meldung
„Die Gesamthöhe ist kleiner als eine halbe Steigung …“ statt der App-Meldung zum Stufenbereich.
