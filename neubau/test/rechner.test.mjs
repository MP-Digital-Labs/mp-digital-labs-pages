// Prüft die Online-Rechner (src/static/assets/js/rechner.js) gegen die verbindlichen Prüfwerte
// aus dem Originalcode der App BauRechner DE 1.0.0+53 (test/rechner-pruefwerte-1.0.0+53.jsonl,
// erzeugt vom BR-Marketing mit PruefMain.kt; SHA-256 siehe test/README.md).
// Aufruf: npm test  (läuft auch bei jedem Build)

import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { calculate, parseDe } from '../src/static/assets/js/rechner.js';

const here = path.dirname(fileURLToPath(import.meta.url));

// Feld- und Ergebnisnamen der App → Namen der Web-Rechner
const MAP = {
  treppe: {
    in: { 'Gesamthöhe cm': 'hoehe', 'Gewünschte Steigung cm': 'steigung' },
    out: { Steigungen: ['steigungen', ''], 'Exakte Steigung': ['steigung', ' cm'], 'Rechnerischer Auftritt': ['auftritt', ' cm'], 'Rechnerische Lauflänge': ['lauflaenge', ' cm'] },
  },
  beton: {
    in: { 'Länge m': 'laenge', 'Breite m': 'breite', 'Stärke cm': 'staerke', 'Reserve %': 'reserve', 'Preis €/m³': 'preisM3', 'Ergiebigkeit l/Sack': 'ergiebigkeit', 'Preis €/Sack': 'preisSack' },
    out: { Grundmenge: ['grundmenge', ' m³'], 'Mit Reserve': ['mitReserve', ' m³'], Transportbeton: ['transportbeton', ''], Sackware: ['saecke', ''], 'Kosten Sackware': ['kostenSaecke', ''] },
  },
  trockenbau: {
    in: { 'Fläche m²': 'flaeche', 'Plattenlänge m': 'plattenLaenge', 'Plattenbreite m': 'plattenBreite', Lagen: 'lagen', 'Verschnitt %': 'verschnitt', 'Preis €/Platte': 'preis' },
    out: { 'Beplankte Fläche': ['beplankt', ' m²'], 'Mit Verschnitt': ['mitVerschnitt', ' m²'], Plattenbedarf: ['platten', ''], Kosten: ['kosten', ''] },
  },
  fliesen: {
    in: { 'Fläche m²': 'flaeche', 'Fliesenlänge cm': 'laenge', 'Fliesenbreite cm': 'breite', 'Verschnitt %': 'verschnitt', 'Fliesen je Karton': 'karton', 'Preis €/m²': 'preis' },
    out: { 'Fläche inkl. Verschnitt': ['mitVerschnitt', ' m²'], Fliesenbedarf: ['fliesen', ''], Kartons: ['kartons', ''], Kosten: ['kosten', ''] },
  },
  farbe: {
    in: { 'Fläche m²': 'flaeche', Anstriche: 'anstriche', 'Ergiebigkeit m²/l': 'ergiebigkeit', 'Reserve %': 'reserve', 'Gebinde l': 'gebinde', 'Preis €/Gebinde': 'preis' },
    out: { 'Streichfläche gesamt': ['streichflaeche', ' m²'], Grundbedarf: ['grundbedarf', ' l'], 'Mit Reserve': ['mitReserve', ' l'], Gebinde: ['gebinde', ''], Kosten: ['kosten', ''] },
  },
};
// Fälle, in denen die Website bewusst eine klarere Meldung zeigt als die App (Prüfwerte-README, Regel 6)
const CLEARER = { 'zu niedrig: 0 Steigungen': 'Die Gesamthöhe ist kleiner als eine halbe Steigung. Bitte Höhe und Steigung prüfen.' };

const norm = (s) => String(s).replace(/[  ]/g, ' ');
const plain = ({ u, s }) => {
  const neg = u < 0n;
  const d = (neg ? -u : u).toString().padStart(s + 1, '0');
  return `${neg ? '-' : ''}${s ? `${d.slice(0, -s)}.${d.slice(-s)}` : d}`;
};

export async function runTests({ quiet = false } = {}) {
  const lines = (await readFile(path.join(here, 'rechner-pruefwerte-1.0.0+53.jsonl'), 'utf8')).split('\n').filter(Boolean);
  const failures = [];
  for (const line of lines) {
    const c = JSON.parse(line);
    const fail = (msg) => failures.push(`${c.rechner} · ${c.fall}: ${msg}`);
    if (c.rechner === 'eingabe') {
      const r = parseDe(c.eingabe.roh);
      const got = r.kind === 'valid' ? `gültig: ${plain(r.value)}` : r.kind === 'invalid' ? `ungültig: ${r.message}` : 'leer';
      if (got !== c.ergebnis.ergebnis) fail(`erwartet „${c.ergebnis.ergebnis}“, erhalten „${got}“`);
      continue;
    }
    const m = MAP[c.rechner];
    if (!m) { fail('unbekannter Rechner'); continue; }
    const input = Object.fromEntries(Object.entries(c.eingabe).map(([k, v]) => [m.in[k], v]));
    if (Object.keys(input).includes('undefined')) { fail('unbekanntes Eingabefeld'); continue; }
    const r = calculate(c.rechner, input);
    if (c.fehler) {
      if (c.fehler.startsWith('kein Ergebnis')) {
        if (!['invalid', 'incomplete'].includes(r.status)) fail(`erwartet kein Ergebnis, erhalten ${r.status}`);
      } else {
        const want = CLEARER[c.fall] ?? c.fehler;
        if (r.status !== 'error' || r.message !== want) fail(`erwartet Fehler „${want}“, erhalten ${r.status} ${r.message ?? ''}`);
      }
      continue;
    }
    if (r.status !== 'ok') { fail(`erwartet Ergebnis, erhalten ${r.status} ${r.message ?? JSON.stringify(r.errors)}`); continue; }
    for (const [label, want] of Object.entries(c.ergebnis)) {
      if (label === 'Hinweise') {
        const got = r.hints.join(' | ');
        if (got !== want) fail(`Hinweise: erwartet „${want}“, erhalten „${got}“`);
        continue;
      }
      const [key, unit] = m.out[label] ?? [];
      if (!key) { fail(`Ergebnisfeld ohne Zuordnung: ${label}`); continue; }
      const got = r.out[key] === undefined ? undefined : norm(r.out[key] + unit);
      if (got !== norm(want)) fail(`${label}: erwartet „${want}“, erhalten „${got}“`);
    }
    // Keine zusätzlichen App-Ergebnisse, die die App in diesem Fall nicht zeigt
    for (const [label, [key]] of Object.entries(m.out))
      if (!(label in c.ergebnis) && r.out[key] !== undefined) fail(`${label} wird angezeigt, die App zeigt es nicht`);
  }
  if (!quiet || failures.length) {
    console.log(`Rechner-Prüfwerte: ${lines.length - failures.length}/${lines.length} bestanden`);
    for (const f of failures) console.log(`  ✗ ${f}`);
  }
  return { total: lines.length, failures };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { failures } = await runTests();
  process.exit(failures.length ? 1 : 0);
}
