// Dokument-Grafiken für den Ratgeber „PDF richtig schwärzen“ und die Stampwright-Seite.
// Alles ist HTML und SVG im Designsystem (Styles: „Dokument-Grafiken“ in site.css), ohne Bilddateien.
//
// Sämtliche Personen, Firmen und Daten sind erfunden. Die IBAN trägt die Prüfziffern 00 und ist damit
// nie gültig, die E-Mail-Adresse nutzt die für Beispiele reservierte Domain example.com.

import { icon } from './ui.mjs';

// [Bezeichnung, Klartext, Balkenbreite im geschwärzten Blatt]
const DATA = [
  ['Name', 'Nora Beispiel', '6.26em'],
  ['Geboren am', '14.03.1988', '4.97em'],
  ['Anschrift', 'Ahornweg 12, 12345 Musterstadt', '15.56em'],
  ['Konto', 'DE00 1234 5678 9012 3456 78', '14.57em'],
  ['E-Mail', 'nora.beispiel@example.com', '13.34em'],
];
const SALARY = ['4.250 Euro', '5.17em'];

let bar = 0;
// überdeckt: Der Text steht wirklich im Dokument, der Balken ist nur darübergelegt (::after).
const covered = (text) => `<span class="rx rx--cover" style="--i:${bar++ % 6}">${text}</span>`;
// entfernt: Im Dokument steht an dieser Stelle nichts mehr.
const removed = (w) => `<span class="rx rx--gone" style="--w:${w};--i:${bar++ % 6}" role="img" aria-label="geschwärzt">&#8203;</span>`;

function letter(kind) {
  const v = kind === 'cover' ? ([, text]) => covered(text) : ([, , w]) => removed(w);
  const s = kind === 'cover' ? covered(SALARY[0]) : removed(SALARY[1]);
  return `<div class="sheet">
      <p class="sheet__from"><b>Muster Handels GmbH</b><span>Personalabteilung · Musterallee 1 · 12345 Musterstadt</span></p>
      <p class="sheet__title">Änderung zum Arbeitsvertrag</p>
      <dl class="sheet__rows">${DATA.map((d) => `<div><dt>${d[0]}</dt><dd>${v(d)}</dd></div>`).join('')}</dl>
      <p class="sheet__text">Zum 1. Januar 2027 steigt das monatliche Bruttogehalt auf ${s}. Alle übrigen Vereinbarungen gelten unverändert weiter.</p>
    </div>`;
}

// Vergleich „nur überdeckt“ / „tatsächlich entfernt“. Der linke Text lässt sich wirklich markieren und kopieren;
// der Schalter hebt die Balken an (reines CSS, funktioniert ohne JavaScript).
export function compareFigure({ id = 'balken', head = '' } = {}) {
  bar = 0;
  const out = (rows) => `<div class="clip"><p class="clip__t">${icon('copy')}Markiert, kopiert, eingefügt:</p><dl>${rows}</dl></div>`;
  return `<figure class="cmp">
  <input class="cmp__check sr-only" type="checkbox" id="${id}">
  <div class="cmp__top">${head}<label class="btn btn--primary btn--lg cmp__btn" for="${id}"><span class="cmp__on">Balken anheben</span><span class="cmp__off">Balken zurücklegen</span></label></div>
  <div class="cmp__grid">
    <div class="cmp__col">
      <p class="verdict verdict--bad">${icon('cross')}<span><strong>Nur überdeckt</strong>Der Balken liegt über dem Text. Der Text ist noch da.</span></p>
      ${letter('cover')}
      ${out([...DATA.map(([l, t]) => `<div><dt>${l}</dt><dd><mark>${t}</mark></dd></div>`)].join(''))}
    </div>
    <div class="cmp__col">
      <p class="verdict verdict--good">${icon('check')}<span><strong>Tatsächlich entfernt</strong>An den schwarzen Stellen steht nichts mehr.</span></p>
      ${letter('gone')}
      ${out(DATA.map(([l]) => `<div><dt>${l}</dt><dd><span class="clip__none">kein Text</span></dd></div>`).join(''))}
    </div>
  </div>
  <figcaption>Nachgestelltes Beispiel. Personen, Firma und Daten sind erfunden.</figcaption>
</figure>`;
}

// Einzelnes geschwärztes Blatt (Produktseite)
export const redactedSheet = () => {
  bar = 0;
  return letter('gone');
};

/* ---------- Ebenen einer PDF-Datei ---------- */
const LAYERS = [
  ['Sichtbare Seite', 'Was Bildschirm und Ausdruck zeigen. Derselbe Name steht oft noch einmal in Kopfzeile, Fußnote, Inhaltsverzeichnis oder Anlage.'],
  ['Textebene', 'Der Text, auf den Suchen und Kopieren zugreifen. Bei Scans legt ihn die Texterkennung unsichtbar über das Bild.'],
  ['Kommentare und Formularfelder', 'Notizen, Anmerkungen und ausgefüllte Felder liegen getrennt vom eigentlichen Seiteninhalt.'],
  ['Dokumenteigenschaften', 'Titel, Betreff, Autor, Schlagwörter, verwendetes Programm und Datum, zusammen die Metadaten.'],
  ['Anhänge und frühere Stände', 'Ein PDF kann ganze Dateien enthalten. Hängt ein Programm beim Speichern nur Änderungen an, bleibt der frühere Inhalt erhalten.'],
];

export function layersFigure() {
  const W = 190, H = 230, GAP = 96;
  const line = (x, y, w, cls = 'l') => `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="9" rx="2"/>`;
  const art = [
    // 1 sichtbare Seite mit Balken
    [line(22, 26, 84), line(22, 62, 40), line(70, 60, 92, 'k'), line(22, 86, 40), line(70, 84, 66, 'k'), line(22, 122, 146), line(22, 144, 132), line(22, 166, 58), line(88, 164, 60, 'k'), line(22, 188, 110)].join(''),
    // 2 Textebene: unter den Balken steht der Text
    [line(22, 26, 84, 't'), line(22, 62, 40, 't'), line(70, 60, 92, 'm'), line(22, 86, 40, 't'), line(70, 84, 66, 'm'), line(22, 122, 146, 't'), line(22, 144, 132, 't'), line(22, 166, 58, 't'), line(88, 164, 60, 'm'), line(22, 188, 110, 't')].join(''),
    // 3 Kommentar und Formularfeld
    `<path class="m" d="M104 40h60v40h-34l-14 14V80h-12z"/><rect class="f" x="24" y="132" width="142" height="28" rx="3"/>${line(34, 142, 84, 'm')}<rect class="f" x="24" y="172" width="142" height="28" rx="3"/>`,
    // 4 Eigenschaften
    [40, 72, 104, 136, 168].map((y, i) => line(24, y, 44, 't') + line(82, y, [84, 60, 84, 46, 70][i], i === 1 || i === 2 ? 'm' : 't')).join(''),
    // 5 Anhang, früherer Stand
    `<rect class="f" x="30" y="44" width="74" height="96" rx="4"/>${line(42, 62, 50, 'm')}${line(42, 82, 38, 't')}${line(42, 102, 46, 't')}<rect class="f" x="88" y="92" width="74" height="96" rx="4"/>${line(100, 110, 50, 't')}${line(100, 130, 40, 'm')}${line(100, 150, 46, 't')}`,
  ];
  const plane = (i) => {
    const y = 8 + i * GAP;
    return `<g class="lay" transform="translate(196 ${y}) matrix(.84 .31 -.84 .31 0 0)"><rect class="p" width="${W}" height="${H}" rx="7"/>${art[i]}</g><g transform="translate(362 ${y + 61})"><path class="h" d="M-14 0h-8"/><circle class="n" r="13"/><text class="nt" y="4.5" text-anchor="middle">${i + 1}</text></g>`;
  };
  return `<figure class="layers">
  <svg viewBox="0 0 380 526" aria-hidden="true" focusable="false">${[4, 3, 2, 1, 0].map(plane).join('')}</svg>
  <ol class="layers__list">${LAYERS.map(([t, d], i) => `<li><span class="layers__n">${i + 1}</span><div><strong>${t}</strong><span>${d}</span></div></li>`).join('')}</ol>
  <figcaption>Gelb markiert: Stellen, an denen vertrauliche Angaben zurückbleiben können, obwohl die sichtbare Seite geschwärzt ist.</figcaption>
</figure>`;
}

/* ---------- Scan und Texterkennung ---------- */
export function scanFigure() {
  return `<figure class="ocr">
  <div class="ocr__grid">
    <div>
      <p class="ocr__t">Das sehen Sie</p>
      <div class="scan">
        <div class="scan__page">
          <span class="scan__in" aria-hidden="true">Eingegangen<b>16. Nov. 2026</b></span>
          <p>Vollmacht</p>
          <p>Hiermit bevollmächtige ich, <i class="hit">Nora Beispiel</i>, die Muster Handels GmbH, Unterlagen in meinem Namen entgegenzunehmen.</p>
          <p>Vollmachtgeberin: <i class="miss">Nora Beispiel</i></p>
          <svg class="scan__sig" viewBox="0 0 170 46" role="img" aria-label="Unterschrift"><path d="M6 36C10 18 14 8 17 9s3 14 6 24c5-15 10-25 13-24 3 1-4 22-2 25 3 2 6-11 10-11 4 1-3 10 1 10 5 0 7-10 12-10-3 4-4 9 0 9 6 0 7-9 13-9 2 0-3 8 1 9 9 1 14-32 24-31 9 2-12 15-8 16 8 0 11 6 5 10-7 4-14 2-10-3 9-7 24-9 28-5 3 3-9 4-7 8 4 4 12-9 17-8 2 1-4 7 0 8 7 1 14-13 22-12"/></svg>
        </div>
      </div>
    </div>
    <div>
      <p class="ocr__t">Das liest die Texterkennung</p>
      <div class="read">
        <p>Vollmacht</p>
        <p>Hiermit bevollmächtige ich, <mark>Nora Beispiel</mark>, die Muster Handels GmbH, Unterlagen in meinem Namen entgegenzunehmen.</p>
        <p>Vollmachtgeberin: <del>N0ra Beispie1</del></p>
        <p class="read__no">[Unterschrift: nicht erkannt]</p>
      </div>
      <p class="find">${icon('search')}<span>Suche nach „Nora Beispiel“</span><b>1 Treffer</b></p>
    </div>
  </div>
  <figcaption>Drei Stellen nennen die Person, die Suche findet eine. Zwei Lesefehler (Null statt o, Eins statt l) und eine Unterschrift genügen. Nachgestelltes Beispiel mit erfundenen Daten.</figcaption>
</figure>`;
}

/* ---------- Anlagenstempel und Bates-Nummern ---------- */
const EXHIBITS = [
  ['Anlage K 1', 'Kaufvertrag', 6, 'ABC000001', 'ABC000006'],
  ['Anlage K 2', 'Rechnung', 1, 'ABC000007', ''],
  ['Anlage K 3', 'E-Mail-Verlauf', 3, 'ABC000008', 'ABC000010'],
];

export function exhibitFigure({ caption = 'Der Anlagenstempel oben rechts benennt das Dokument, die Bates-Nummer unten rechts jede einzelne Seite. Sie läuft über alle Dateien weiter.' } = {}) {
  return `<figure class="exh">
  <div class="exh__row">${EXHIBITS.map(
    ([a, t, n, from, to]) => `<div class="exh__item">
      <div class="mini${n > 1 ? ' mini--stack' : ''}" aria-hidden="true"><span class="mini__st">${a}</span><b>${t}</b><i></i><i></i><i></i><i></i><i></i><span class="mini__no">${from}</span></div>
      <p class="exh__meta"><strong>${a}</strong><span>${t}, ${n} ${n === 1 ? 'Seite' : 'Seiten'}</span><code>${from}${to ? ` bis ${to}` : ''}</code></p>
    </div>`
  ).join('')}</div>
  <figcaption>${caption}</figcaption>
</figure>`;
}

export const directorySheet = () => `<div class="sheet sheet--dir">
  <p class="sheet__title">Anlagenverzeichnis</p>
  <table><thead><tr><th scope="col">Anlage</th><th scope="col">Dokument</th><th scope="col">Seiten</th></tr></thead>
  <tbody>${EXHIBITS.map(([a, t, , from, to]) => `<tr><th scope="row">${a.replace('Anlage ', '')}</th><td>${t}</td><td>${from}${to ? `<br>bis ${to}` : ''}</td></tr>`).join('')}</tbody></table>
</div>`;

/* ---------- Checkliste ---------- */
// Auch Grundlage der Druckfassung (scripts/render-vorlagen.mjs)
export const CHECKLIST = [
  ['Vorbereiten', [
    'Arbeitskopie angelegt, Original getrennt aufbewahrt',
    'Festgelegt, welche Angaben geschwärzt werden und wer das entscheidet',
    'Alle Fundorte gesammelt: Anlagen, Fußnoten, Kopfzeilen, weitere Fassungen',
  ]],
  ['Schwärzen', [
    'Programm mit ausdrücklicher Schwärzungsfunktion verwendet, keine gezeichneten Balken',
    'Bei Scans Bild und Textebene bearbeitet',
    'Kommentare, Formularfelder, Anhänge und Metadaten bereinigt',
  ]],
  ['Prüfen', [
    'In einem zweiten Programm geöffnet und jede Seite vergrößert angesehen',
    'Suchen sowie Markieren und Kopieren bringen keine geschwärzten Angaben hervor',
    'Dokumenteigenschaften, Lesezeichen und Anhänge kontrolliert',
  ]],
  ['Weitergeben', [
    'Neutraler Dateiname ohne Namen oder Aktenzeichen',
    'Keine ungeschwärzte Fassung im selben Ordner, Download oder E-Mail-Verlauf',
    'Empfänger und Anhang vor dem Versand noch einmal kontrolliert',
  ]],
];

export const checklistBoard = () => `<div class="board">${CHECKLIST.map(
  ([t, items]) => `<fieldset><legend>${t}</legend>${items.map((i) => `<label><input type="checkbox"><span>${i}</span></label>`).join('')}</fieldset>`
).join('')}</div>`;
