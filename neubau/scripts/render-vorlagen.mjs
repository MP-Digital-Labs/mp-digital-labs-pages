// Erzeugt die Druckvorlagen der Ratgeber als PDF mit einem lokal installierten Chrome/Edge.
// Ergebnisse liegen versioniert unter src/static/assets/downloads/.
//
// Aufruf: node scripts/render-vorlagen.mjs   (nur bei inhaltlichen Änderungen)
// Einzelne Vorlage: VORLAGEN_ONLY=checkliste node scripts/render-vorlagen.mjs

import { execFileSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, existsSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { QR } from './qr-codes.mjs';
import { CHECKLIST } from '../src/lib/dokumentgrafik.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(root, 'src', 'static', 'assets', 'downloads');
const fonts = pathToFileURL(path.join(root, 'src', 'static', 'assets', 'fonts')).href;
mkdirSync(out, { recursive: true });

const browser = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].find((p) => p && existsSync(p));
if (!browser) throw new Error('Kein Chrome/Edge gefunden. CHROME_PATH setzen.');

const qr = (url) => {
  const m = QR[url];
  if (!m) throw new Error(`QR-Muster fehlt: ${url}`);
  const n = m.length;
  const d = m.flatMap((row, y) => [...row].map((c, x) => (c === '1' ? `M${x} ${y}h1v1h-1z` : ''))).join('');
  return `<svg class="qr" viewBox="-2 -2 ${n + 4} ${n + 4}" shape-rendering="crispEdges"><path d="${d}" fill="#111"/></svg>`;
};
const range = (n) => Array.from({ length: n }, (_, i) => i);

const base = (title, css) => `<!doctype html><html lang="de"><meta charset="utf-8"><title>${title}</title><style>
@font-face{font-family:Sora;src:url('${fonts}/Sora-Variable-latin.woff2') format('woff2');font-weight:100 800}
@font-face{font-family:Inter;src:url('${fonts}/Inter-Variable-latin.woff2') format('woff2');font-weight:100 900}
*{margin:0;padding:0;box-sizing:border-box}
body{font-family:Inter,sans-serif;color:#16202e;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.page{position:relative;display:flex;flex-direction:column;overflow:hidden;break-after:page}
.page:last-child{break-after:auto}
h1{font-family:Sora;font-weight:500;letter-spacing:-.02em}
table{width:100%;border-collapse:collapse}
.foot{display:flex;align-items:center;gap:3mm;margin-top:auto;font-size:7.5pt;color:#51607a}
.foot .qr{width:11mm;height:11mm;flex:none}
.foot b{color:#16202e;font-weight:600}
${css}</style><body>`;

/* ---------- Belegungsplan 2027 ---------- */
const YEAR = 2027;
const MONTHS = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
const DAYS = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
const utc = (m, d) => new Date(Date.UTC(YEAR, m, d));
const key = (d) => d.toISOString().slice(5, 10);

// Osterdatum (Gregorianischer Kalender, Verfahren nach Meeus/Jones/Butcher)
function easter(y) {
  const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = b >> 2, e = b % 4, f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30, i = c >> 2, k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
  const n = h + l - 7 * m + 114;
  return new Date(Date.UTC(y, Math.floor(n / 31) - 1, (n % 31) + 1));
}
const E = easter(YEAR);
const rel = (n) => new Date(E.getTime() + n * 864e5);
// Bundesweite gesetzliche Feiertage; Ostersonntag ist nur in Brandenburg gesetzlich und deshalb nicht genannt
const HOLIDAYS = {
  [key(utc(0, 1))]: 'Neujahr',
  [key(rel(-2))]: 'Karfreitag',
  [key(rel(1))]: 'Ostermontag',
  [key(utc(4, 1))]: 'Tag der Arbeit',
  [key(rel(39))]: 'Himmelfahrt',
  [key(rel(50))]: 'Pfingstmontag',
  [key(utc(9, 3))]: 'Dt. Einheit',
  [key(utc(11, 25))]: '1. Weihnachtstag',
  [key(utc(11, 26))]: '2. Weihnachtstag',
};
if (Object.keys(HOLIDAYS).length !== 9) throw new Error('Feiertage fallen zusammen – Darstellung prüfen');
// ISO-Kalenderwoche
function week(d) {
  const t = new Date(d);
  t.setUTCDate(t.getUTCDate() + 4 - (t.getUTCDay() || 7));
  return Math.ceil(((t - Date.UTC(t.getUTCFullYear(), 0, 1)) / 864e5 + 1) / 7);
}
const month = (m) => {
  const len = new Date(Date.UTC(YEAR, m + 1, 0)).getUTCDate();
  return `<section class="m"><h2>${MONTHS[m]}</h2>${range(31)
    .map((i) => {
      if (i >= len) return '<div class="d d--x"></div>';
      const d = utc(m, i + 1), w = d.getUTCDay(), h = HOLIDAYS[key(d)];
      return `<div class="d${w === 0 || h ? ' d--s' : w === 6 ? ' d--w' : ''}"><b>${i + 1}</b><i>${DAYS[w]}</i><span>${h || ''}</span>${w === 1 ? `<em>${week(d)}</em>` : ''}</div>`;
    })
    .join('')}</section>`;
};
const fwUrl = 'https://mp-digital-labs.de/apps/fewocockpit/';
const fwFoot = (hint) => `<div class="foot">${qr(fwUrl)}<div><b>Vorlage von FeWoCockpit · mp-digital-labs.de</b><br>${hint}</div></div>`;
const planHead = (t, feld = 'Unterkunft') => `<header class="ph"><h1>Belegungsplan ${YEAR}</h1><p>${t}</p><div class="u">${feld}</div></header>`;
const plan =
  base(`Belegungsplan ${YEAR} für Ferienwohnungen`, `
@page{size:A4 landscape;margin:0}
.page{width:297mm;height:210mm;padding:8mm 9mm 6mm}
.ph{display:flex;align-items:baseline;gap:5mm;margin-bottom:3mm}
.ph h1{font-size:17pt;color:#1f3563}.ph p{font-size:9pt;color:#51607a}
.ph .u{margin-left:auto;width:88mm;border-bottom:.3mm solid #7d8aa3;font-size:8pt;color:#51607a;padding-bottom:.6mm}
.g{display:grid;grid-template-columns:repeat(6,1fr);gap:2.4mm}
.m h2{font-family:Sora;font-size:9.5pt;font-weight:500;color:#fff;background:#1f3563;padding:1mm 2mm;border-radius:1mm 1mm 0 0}
.d{position:relative;display:flex;align-items:center;height:5.3mm;border:.15mm solid #c3ccdc;border-top:0;font-size:7pt}
.d b{width:5mm;text-align:right;font-weight:600}.d i{width:5.4mm;padding-left:1mm;font-style:normal;color:#51607a}
.d span{font-size:6pt;color:#6b5312;white-space:nowrap}
.d em{position:absolute;right:.8mm;top:.5mm;font-style:normal;font-size:5pt;color:#7d8aa3}
.d--w{background:#eef2f9}.d--s{background:#dde5f3}.d--x{border-color:transparent}
.l{table-layout:fixed;font-size:8pt}
.l th{background:#1f3563;color:#fff;font-weight:500;text-align:left;padding:1.6mm 1.6mm;font-size:7.8pt}
.l td{height:7.3mm;border:.15mm solid #c3ccdc}.l tr:nth-child(even) td{background:#f4f7fb}
.sum{display:grid;grid-template-columns:1fr 1fr 1fr 1fr;gap:3mm;margin-top:3.2mm;font-size:8pt}
.sum div{border:.15mm solid #c3ccdc;border-radius:1mm;padding:1.6mm 2.2mm;line-height:1.75}
.sum b{color:#1f3563;font-weight:600}
.sum span{display:flex;justify-content:space-between;gap:2mm}.sum span::after{content:'';flex:1;border-bottom:.2mm solid #7d8aa3;margin-bottom:1mm}
`) +
  [0, 6]
    .map(
      (s) => `<div class="page">${planHead(`${MONTHS[s]} bis ${MONTHS[s + 5]}`)}<div class="g">${range(6).map((i) => month(s + i)).join('')}</div>
${fwFoot('Kleine Zahl am Montag: Kalenderwoche. Eingetragen sind die bundesweiten Feiertage, regionale Feiertage bitte ergänzen.')}</div>`
    )
    .join('') +
  `<div class="page">${planHead('Buchungsliste', 'Zeitraum')}
<table class="l"><colgroup><col style="width:34mm"><col style="width:62mm"><col style="width:24mm"><col style="width:24mm"><col style="width:17mm"><col style="width:23mm"><col style="width:17mm"><col style="width:24mm"><col></colgroup>
<thead><tr>${['Unterkunft', 'Gast', 'Anreise', 'Abreise', 'Nächte', 'Erwachsene', 'Kinder', 'Steuer (€)', 'Bezahlt am'].map((h) => `<th>${h}</th>`).join('')}</tr></thead>
<tbody>${range(18).map(() => `<tr>${range(9).map(() => '<td></td>').join('')}</tr>`).join('')}</tbody></table>
<div class="sum">${['1. Quartal', '2. Quartal', '3. Quartal', '4. Quartal'].map((q) => `<div><b>${q}</b><span>Übernachtungen</span><span>Steuer (€)</span></div>`).join('')}</div>
${fwFoot('Übernachtungen = Personen × Nächte. Steuersatz, Befreiungen und Fristen legt Ihre Stadt fest. Für weitere Buchungen die Seite mehrfach drucken.')}</div>`;

/* ---------- Strafenkatalog ---------- */
// Beträge = Startvorlagen der App Kabinenkasse 1.0.0 (deutsch)
const KATALOGE = [
  ['Fußball', 'Mannschaft', [
    ['Zu spät zum Training', '2 €'], ['Zu spät zum Spiel', '5 €'], ['Training unentschuldigt verpasst', '10 €'], ['Ausrüstung vergessen', '3 €'],
    ['Gelbe Karte wegen Meckerns', '5 €'], ['Gelb-Rote oder Rote Karte', '15 €'], ['Handy in der Kabine', '2 €'], ['Erstes Saisontor', '1 Kiste'], ['Monatsbeitrag', '5 €'],
  ]],
  ['Handball und Hallensport', 'Mannschaft', [
    ['Zu spät zum Training', '2 €'], ['Zu spät zum Spiel', '5 €'], ['Training unentschuldigt verpasst', '10 €'], ['Unnötige Zeitstrafe', '3 €'],
    ['Rote Karte', '15 €'], ['Hallenschuhe vergessen', '3 €'], ['Harz in der Halle', '5 €'], ['Monatsbeitrag', '5 €'],
  ]],
  ['Kegelclub', 'Club', [
    ['Pudel', '0,20 €'], ['Kranz verpasst', '0,50 €'], ['Klingel oder Glocke', '0,50 €'], ['Zu spät', '2 €'],
    ['Entschuldigt gefehlt', '3 €'], ['Unentschuldigt gefehlt', '5 €'], ['Monatsbeitrag', '10 €'],
  ]],
];
const REGELN = [
  'Das Team beschließt den Katalog, nicht der Kassenwart allein.',
  'Jede Strafe wird am selben Tag eingetragen.',
  'Den Kassenstand darf jeder jederzeit sehen.',
  'Es gibt einen festen Zahltag, zum Beispiel den Monatsersten.',
  'Vor der Saison steht fest, wofür das Geld ausgegeben wird.',
];
const ROWS = 14;
const kkUrl = 'https://mp-digital-labs.de/apps/kabinenkasse/';
const katalog =
  base('Strafenkatalog für die Mannschaftskasse', `
@page{size:A4 portrait;margin:0}
.page{width:210mm;height:297mm;padding:15mm 17mm 9mm}
h1{font-size:27pt;color:#1f39ef;line-height:1.1}
.sub{margin-top:1.5mm;font-size:12pt;color:#51607a}
.f{display:grid;grid-template-columns:1fr 46mm;gap:8mm;margin:7mm 0 5mm;font-size:9pt;color:#51607a}
.f div{border-bottom:.3mm solid #7d8aa3;padding-bottom:5.5mm}
.k th{background:#1f39ef;color:#fff;text-align:left;font-size:9.5pt;font-weight:500;padding:2.2mm 3mm}
.k td{height:9.6mm;border-bottom:.2mm solid #c3ccdc;padding:0 3mm;font-size:11pt}
.k th:nth-child(2),.k td:nth-child(2){width:30mm;text-align:right;color:#51607a}.k th:nth-child(2){color:#fff}
.k td:nth-child(3),.k th:nth-child(3){width:38mm;border-left:.2mm solid #c3ccdc}
.k tr:nth-child(even) td{background:#f4f6ff}
h2{margin:7mm 0 2.5mm;font-family:Sora;font-size:12.5pt;font-weight:500}
ol{padding-left:6mm;font-size:10pt;line-height:1.62}ol li::marker{color:#1f39ef;font-weight:600}
.s{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8mm;margin-top:13mm;font-size:8pt;color:#51607a}.s div{border-top:.3mm solid #7d8aa3;padding-top:1.2mm}
`) +
  KATALOGE.map(
    ([t, wer, z]) => `<div class="page"><h1>Strafenkatalog</h1><p class="sub">${t}</p>
<div class="f"><div>${wer}</div><div>Saison</div></div>
<table class="k"><thead><tr><th>Strafe</th><th>Beispiel</th><th>Unser Betrag</th></tr></thead><tbody>
${range(ROWS).map((i) => (z[i] ? `<tr><td>${z[i][0]}</td><td>${z[i][1]}</td><td></td></tr>` : '<tr><td></td><td></td><td></td></tr>')).join('')}</tbody></table>
<h2>Fünf Regeln, die Streit vermeiden</h2><ol>${REGELN.map((r) => `<li>${r}</li>`).join('')}</ol>
<div class="s"><div>Beschlossen am</div><div>Kassenwart</div><div>Für das Team</div></div>
<div class="foot">${qr(kkUrl)}<div><b>Vorlage von Kabinenkasse · mp-digital-labs.de</b><br>Alle Beträge sind Beispiele. Legt sie im Team gemeinsam fest.</div></div></div>`
  ).join('');

/* ---------- Checkliste PDF schwärzen ---------- */
const checkliste =
  base('Checkliste: geschwärzte Dokumente weitergeben', `
@page{size:A4 portrait;margin:0}
.page{width:210mm;height:297mm;padding:15mm 18mm 10mm}
h1{font-size:23pt;color:#16305e;line-height:1.15}
.sub{margin-top:2mm;font-size:10.5pt;line-height:1.45;color:#51607a;max-width:150mm}
.f{display:grid;grid-template-columns:1fr 1fr;gap:4mm 10mm;margin:7mm 0 6mm;font-size:8.5pt;color:#51607a}
.f div{border-bottom:.3mm solid #7d8aa3;padding-bottom:5.5mm}
.c th{font-size:8pt;font-weight:500;color:#51607a;padding-bottom:1.2mm;width:22mm}
.c th:first-child{width:auto;text-align:left}
.c .h td{padding:4mm 0 1.6mm;font-family:Sora;font-size:12pt;font-weight:500;color:#16305e;border-bottom:.5mm solid #16305e}
.c .i td{height:9.4mm;border-bottom:.2mm solid #c3ccdc;font-size:10pt;line-height:1.35;padding:1.2mm 4mm 1.2mm 0}
.c .i td+td{text-align:center;padding:0}
.x{display:inline-block;width:4.6mm;height:4.6mm;border:.35mm solid #16305e;border-radius:.6mm;vertical-align:middle}
.s{display:grid;grid-template-columns:1fr 1fr;gap:10mm;margin-top:15mm;font-size:8.5pt;color:#51607a}.s div{border-top:.3mm solid #7d8aa3;padding-top:1.4mm}
.foot{line-height:1.5}
`) +
  `<div class="page"><h1>Geschwärzte Dokumente weitergeben</h1>
<p class="sub">Zwölf Punkte für jede Datei, die Ihr Haus verlässt. Bearbeitung und Kontrolle übernehmen am besten zwei verschiedene Personen.</p>
<div class="f"><div>Dokument oder Vorgang</div><div>Empfänger</div></div>
<table class="c"><thead><tr><th></th><th>Bearbeitung</th><th>Kontrolle</th></tr></thead><tbody>
${CHECKLIST.map(([t, items]) => `<tr class="h"><td colspan="3">${t}</td></tr>${items.map((i) => `<tr class="i"><td>${i}</td><td><span class="x"></span></td><td><span class="x"></span></td></tr>`).join('')}`).join('')}</tbody></table>
<div class="s"><div>Bearbeitet: Datum, Name</div><div>Kontrolliert: Datum, Name</div></div>
<div class="foot"><div><b>mp-digital-labs.de/ratgeber/pdf-schwaerzen</b><br>Technische Arbeitshilfe von MP Digital Labs, Stand Dezember 2026. Sie ersetzt keine rechtliche Beurteilung im Einzelfall.</div></div></div>`;

/* ---------- Ablesebogen und Zählerübergabe ---------- */
const vmUrl = 'https://mp-digital-labs.de/apps/verbrauchsmonitor-de/';
const vmFoot = (hint) => `<div class="foot">${qr(vmUrl)}<div><b>Vorlage von VerbrauchsMonitor Zählerstand · mp-digital-labs.de</b><br>${hint}</div></div>`;
const felder = (...l) => `<div class="f">${l.map((x) => `<div>${x}</div>`).join('')}</div>`;
const BOX = '<span class="x"></span>';
const zeile = (z) => `<tr>${z.map((c) => `<td>${c}</td>`).join('')}</tr>`;
const ablesebogen =
  base(`Ablesebogen ${YEAR} und Zählerübergabe`, `
@page{size:A4 portrait;margin:0}
.page{width:210mm;height:297mm;padding:14mm 16mm 9mm}
h1{font-size:25pt;color:#1f39ef;line-height:1.1}
.sub{margin-top:1.5mm;font-size:10.5pt;line-height:1.4;color:#51607a}
.f{display:grid;grid-template-columns:2fr 1fr;gap:4mm 8mm;margin:5mm 0 4mm;font-size:8.5pt;color:#51607a}
.f div{border-bottom:.3mm solid #7d8aa3;padding-bottom:5.5mm}
.t{table-layout:fixed}
.t th{background:#1f39ef;color:#fff;text-align:left;vertical-align:bottom;font-size:8.5pt;font-weight:500;line-height:1.25;padding:2mm}
.t td{height:10.2mm;border-bottom:.2mm solid #c3ccdc;border-left:.2mm solid #c3ccdc;padding:0 2mm;font-size:9.5pt;line-height:1.2}
.t td:first-child{border-left:0}
.t tr:nth-child(even) td{background:#f4f6ff}
.t--a th:first-child{width:34mm}.t--a tr:first-child td:first-child{font-weight:600}
.t--b th:first-child{width:43mm}.t--b td{height:11mm}.t--b td:last-child{text-align:center}
.x{display:inline-block;width:2.4mm;height:2.4mm;border:.2mm solid currentColor;vertical-align:-.2mm}.f .x{margin:0 1.1mm 0 .9mm}.f .x:not(:first-child){margin-left:2.75mm}
h2{margin:5mm 0 2.2mm;font-family:Sora;font-size:12pt;font-weight:500}
.r{font-size:9.5pt;line-height:1.35;color:#51607a}
ul{padding-left:5mm;font-size:9pt;line-height:1.5}li::marker{color:#1f39ef}
.s{display:grid;grid-template-columns:1fr 1fr;gap:8mm;margin-top:13mm;font-size:8pt;color:#51607a}.s div{border-top:.3mm solid #7d8aa3;padding-top:1.2mm}
.foot{line-height:1.5}
`) +
  `<div class="page"><h1>Ablesebogen ${YEAR}</h1>
<p class="sub">Einmal im Monat ablesen, möglichst am selben Tag. Ohne Nachkommastellen, sofern Ihr Versorger nichts anderes verlangt.</p>
${felder('Wohnung oder Haus', 'Ablesetag im Monat')}
<table class="t t--a"><thead><tr>${['Ablesung', 'Datum', 'Strom<br>kWh (HT oder 1.8.0)', 'Strom NT oder Einspeisung (2.8.0)', 'Gas<br>m³', 'Wasser<br>m³', 'Weiterer Zähler'].map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>
${['Zählernummer', 'Stand Jahresbeginn', ...MONTHS.map((m) => `Ende ${m}`)].map((z) => zeile([z, ...range(6).map(() => '')])).join('')}</tbody></table>
<h2>Verbrauch ausrechnen</h2><p class="r">Neuer Stand minus alter Stand = Verbrauch. Gas in Kilowattstunden: m³ × Zustandszahl × Brennwert. Beide Werte stehen auf der Gasrechnung.</p>
${vmFoot('Die Android-App erinnert ans Ablesen und zeigt den Verbrauch zwischen zwei Ablesungen. Zwei Zähler sind kostenlos.')}</div>
<div class="page"><h1>Zählerübergabe</h1>
<p class="sub">Für Einzug, Auszug und Leerstand. Zählernummer immer am Gerät ablesen, nicht vom Vormieter übernehmen.</p>
${felder('Adresse, Etage, Wohnung', 'Datum und Uhrzeit', 'Übergeben von', ['Auszug', 'Einzug', 'Leerstand'].map((x) => BOX + x).join(''), 'Übernommen von', 'Schlüssel übergeben am')}
<table class="t t--b"><thead><tr>${['Zähler', 'Zählernummer', 'Stand', 'Einheit', 'Ort des Zählers', 'Foto gemacht'].map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>
${[['Strom (HT oder 1.8.0)', 'kWh'], ['Strom NT', 'kWh'], ['Einspeisung (2.8.0)', 'kWh'], ['Gas', 'm³'], ['Kaltwasser', 'm³'], ['Warmwasser', 'm³'], ['Wärme', ''], ['', ''], ['', '']].map(([z, e]) => zeile([z, '', '', e, '', BOX])).join('')}</tbody></table>
<h2>Danach erledigen</h2><ul><li>Stände an Netz- oder Messstellenbetreiber und an den alten und neuen Lieferanten melden.</li>
<li>Stromvertrag vor dem Einzug abschließen: Rückwirkend geht das beim Strom nicht mehr.</li>
<li>Vermieter: Bei Mieterwechsel im Abrechnungszeitraum ist für Heizung und Warmwasser in der Regel eine Zwischenablesung nötig (§ 9b HeizkostenV).</li></ul>
<div class="s"><div>Unterschrift übergebende Person</div><div>Unterschrift übernehmende Person</div></div>
${vmFoot('Stand Dezember 2026. Arbeitshilfe, keine Rechtsberatung.')}</div>`;

/* ---------- Ausgabe ---------- */
const jobs = [
  [`ablesebogen-zaehleruebergabe-${YEAR}.pdf`, ablesebogen],
  ['checkliste-pdf-schwaerzen.pdf', checkliste],
  [`belegungsplan-ferienwohnung-${YEAR}.pdf`, plan],
  ['strafenkatalog-mannschaftskasse.pdf', katalog],
].filter(([name]) => !process.env.VORLAGEN_ONLY || name.includes(process.env.VORLAGEN_ONLY));
const tmp = mkdtempSync(path.join(tmpdir(), 'mpdl-vorlagen-'));
try {
  for (const [name, html] of jobs) {
    const page = path.join(tmp, 'page.html');
    writeFileSync(page, html);
    execFileSync(
      browser,
      ['--headless=new', '--disable-gpu', '--no-first-run', '--no-default-browser-check', `--user-data-dir=${path.join(tmp, 'profile')}`,
        '--virtual-time-budget=2000', '--no-pdf-header-footer', `--print-to-pdf=${path.join(out, name)}`, pathToFileURL(page).href],
      { stdio: 'ignore', timeout: 60000 }
    );
    // Browserkennung in den Dokumenteigenschaften durch gleich langen Text ersetzen (Dateiaufbau bleibt gültig)
    const pdf = readFileSync(path.join(out, name), 'latin1');
    writeFileSync(path.join(out, name), pdf.replace(/\/Creator \((Mozilla.*)\)(?=\s)/, (m, s) => `/Creator (${'MP Digital Labs'.padEnd(s.length)})`), 'latin1');
    if (process.env.VORLAGEN_HTML) writeFileSync(path.join(process.env.VORLAGEN_HTML, name.replace('.pdf', '.html')), html);
    console.log('✓', name);
  }
} finally {
  rmSync(tmp, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 });
}
