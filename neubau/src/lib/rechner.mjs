// Oberfläche der Online-Rechner (Eingabefelder, Ergebnisse, Hinweise).
//
// Gerechnet wird ausschließlich in src/static/assets/js/rechner.js (identisch mit der App BauRechner DE).
// Beim Build werden die Beispielwerte mit derselben Logik berechnet und statisch ins HTML geschrieben:
// Die Seite zeigt so auch ohne JavaScript ein vollständiges, richtiges Rechenbeispiel.

import { calculate, STAIR_NOTE } from '../static/assets/js/rechner.js';
import { icon, esc } from './ui.mjs';
import { APPS, PRICES_AS_OF } from './site.mjs';

// Felder: [name, Beschriftung, Einheit, Beispielwert, { int, optional, help }]
// Ergebnisse: [Schlüssel, Beschriftung, Einheit, { main, opt }]
export const TOOLS = {
  treppe: {
    title: 'Treppenrechner',
    groups: [
      {
        legend: 'Treppe',
        fields: [
          ['hoehe', 'Gesamthöhe', 'cm', '275', { help: 'Fertigfußboden unten bis Fertigfußboden oben' }],
          ['steigung', 'Gewünschte Steigung', 'cm', '17,5'],
        ],
      },
    ],
    outputs: [
      ['steigungen', 'Steigungen', '', { main: true }],
      ['steigung', 'Exakte Steigung', 'cm'],
      ['auftritt', 'Rechnerischer Auftritt', 'cm'],
      ['lauflaenge', 'Rechnerische Lauflänge', 'cm'],
    ],
    hints: true,
    note: STAIR_NOTE,
  },
  beton: {
    title: 'Betonrechner',
    groups: [
      {
        legend: 'Bauteil',
        fields: [
          ['laenge', 'Länge', 'm', '3,00'],
          ['breite', 'Breite', 'm', '2,50'],
          ['staerke', 'Stärke / Höhe', 'cm', '15'],
          ['reserve', 'Reserve', '%', '5'],
        ],
      },
      {
        legend: 'Sackware · optional',
        fields: [
          ['ergiebigkeit', 'Ergiebigkeit je Sack', 'l', '20', { optional: true, help: 'Beispielwert – laut Packung prüfen' }],
          ['preisSack', 'Preis je Sack', '€', '', { optional: true }],
        ],
      },
      {
        legend: 'Transportbeton · optional',
        fields: [['preisM3', 'Preis je m³', '€/m³', '', { optional: true }]],
      },
    ],
    outputs: [
      ['mitReserve', 'Betonmenge mit Reserve', 'm³', { main: true }],
      ['grundmenge', 'Grundmenge', 'm³'],
      ['saecke', 'Sackware', '', { opt: true }],
      ['kostenSaecke', 'Kosten Sackware', '', { opt: true }],
      ['transportbeton', 'Kosten Transportbeton', '', { opt: true }],
    ],
    note: 'Ein Bauteil je Rechnung: Bei mehreren gleichen Fundamenten jedes einzeln rechnen und die Säcke je Fundament aufrunden.',
  },
  trockenbau: {
    title: 'Trockenbau-Rechner',
    groups: [
      {
        legend: 'Fläche und Platte',
        fields: [
          ['flaeche', 'Fläche', 'm²', '21,84', { help: 'Alle zu beplankenden Seiten zusammen' }],
          ['plattenLaenge', 'Plattenlänge', 'm', '2,60'],
          ['plattenBreite', 'Plattenbreite', 'm', '1,25'],
          ['lagen', 'Lagen', '', '1', { int: true }],
          ['verschnitt', 'Verschnitt', '%', '10'],
        ],
      },
      {
        legend: 'Kosten · optional',
        fields: [['preis', 'Preis je Platte', '€', '', { optional: true }]],
      },
    ],
    outputs: [
      ['platten', 'Plattenbedarf', '', { main: true }],
      ['beplankt', 'Beplankte Fläche', 'm²'],
      ['mitVerschnitt', 'Mit Verschnitt', 'm²'],
      ['kosten', 'Kosten', '', { opt: true }],
    ],
    note: 'Die Rechnung ermittelt die Plattenmenge. Unterkonstruktion, Schrauben, Fugenversatz und Zuschnittplanung sind darin noch nicht enthalten.',
  },
  fliesen: {
    title: 'Fliesenrechner',
    groups: [
      {
        legend: 'Fläche und Fliese',
        fields: [
          ['flaeche', 'Fläche', 'm²', '5,88'],
          ['laenge', 'Fliesenlänge', 'cm', '60'],
          ['breite', 'Fliesenbreite', 'cm', '30'],
          ['verschnitt', 'Verschnitt', '%', '10'],
        ],
      },
      {
        legend: 'Karton und Preis · optional',
        fields: [
          ['karton', 'Fliesen je Karton', 'Stk.', '6', { int: true, optional: true, help: 'Beispielwert – laut Karton prüfen' }],
          ['preis', 'Preis je m²', '€/m²', '', { optional: true }],
        ],
      },
    ],
    outputs: [
      ['fliesen', 'Fliesenbedarf', '', { main: true }],
      ['mitVerschnitt', 'Fläche inkl. Verschnitt', 'm²'],
      ['kartons', 'Kartons', '', { opt: true }],
      ['kaufmenge', 'Kaufmenge', 'm²'],
      ['kosten', 'Kosten', '', { opt: true }],
    ],
    note: 'Kaufmenge: volle Kartons beziehungsweise ganze Fliesen. Die Kosten beziehen sich auf die Kaufmenge.',
  },
  farbe: {
    title: 'Farbrechner',
    groups: [
      {
        legend: 'Wand und Farbe',
        fields: [
          ['flaeche', 'Wandfläche', 'm²', '42'],
          ['anstriche', 'Anstriche', '', '2', { int: true }],
          ['ergiebigkeit', 'Ergiebigkeit', 'm²/l', '7', { help: 'Beispielwert – laut Eimer prüfen' }],
          ['reserve', 'Reserve', '%', '5'],
        ],
      },
      {
        legend: 'Gebinde · optional',
        fields: [
          ['gebinde', 'Gebindegröße', 'l', '12,5', { optional: true }],
          ['preis', 'Preis je Gebinde', '€', '', { optional: true }],
        ],
      },
    ],
    outputs: [
      ['mitReserve', 'Farbbedarf mit Reserve', 'l', { main: true }],
      ['streichflaeche', 'Streichfläche gesamt', 'm²'],
      ['grundbedarf', 'Grundbedarf', 'l'],
      ['gebinde', 'Gebinde', '', { opt: true }],
      ['kosten', 'Kosten', '', { opt: true }],
    ],
  },
};

const defaults = (t) => Object.fromEntries(t.groups.flatMap((g) => g.fields.map(([n, , , v]) => [n, v])));

// Rechnet mit den Beispielwerten (für Texte und Tabellen der Inhaltsdateien)
export function example(id, overrides = {}) {
  const r = calculate(id, { ...defaults(TOOLS[id]), ...overrides });
  if (r.status !== 'ok') throw new Error(`Rechner ${id}: Beispielwerte liefern kein Ergebnis (${r.status})`);
  return r;
}

export function toolBlock(id) {
  const t = TOOLS[id];
  if (!t) throw new Error(`Unbekannter Rechner: ${id}`);
  const r = example(id);
  const fieldHtml = ([name, label, unit, value, o = {}]) => {
    const fid = `f-${id}-${name}`;
    const describedBy = [o.help && `h-${id}-${name}`, `e-${id}-${name}`].filter(Boolean).join(' ');
    return `<div class="calc__f">
        <label for="${fid}">${label}${o.optional ? ' <span class="calc__opt">(optional)</span>' : ''}</label>
        <span class="num__val"><input id="${fid}" name="${name}" data-f type="text" inputmode="${o.int ? 'numeric' : 'decimal'}" autocomplete="off" spellcheck="false" value="${esc(value)}" aria-describedby="${describedBy}">${unit ? `<span>${unit}</span>` : ''}</span>
        ${o.help ? `<small class="calc__help" id="h-${id}-${name}">${o.help}</small>` : ''}
        <p class="calc__err" id="e-${id}-${name}" data-err="${name}" hidden></p>
      </div>`;
  };
  const kpi = ([key, label, unit, o = {}]) => {
    const v = r.out[key];
    return `<div class="demo__kpi${o.main ? ' demo__kpi--main' : ''}"${o.opt ? ` data-opt${v === undefined ? ' hidden' : ''}` : ''}${o.main ? ' aria-live="polite"' : ''}><span>${label}</span><strong><span data-out="${key}">${v ?? '–'}</span>${unit ? `<small>${unit}</small>` : ''}</strong></div>`;
  };
  return `<div class="demo calc" data-rechner="${id}">
    <div class="demo__form" role="group" aria-label="Eingaben ${t.title}">
      <p class="demo__label"><span>Eingabe</span><button type="button" class="calc__reset" data-reset>Beispielwerte</button></p>
      ${t.groups
        .map(
          (g) => `<fieldset class="calc__group"><legend>${g.legend}</legend>
      ${g.fields.map(fieldHtml).join('\n      ')}
      </fieldset>`
        )
        .join('\n      ')}
      <p class="calc__fmt">Dezimalzahlen mit Komma eingeben, zum Beispiel 2,50.</p>
    </div>
    <div class="demo__out">
      <div class="aura" aria-hidden="true"></div>
      <div class="calc__panel">
      <div class="demo__res">
        ${t.outputs.map(kpi).join('\n        ')}
      </div>
      <p class="calc__status" data-status role="status" hidden></p>
      ${t.hints ? `<ul class="calc__hints" data-hints${r.hints.length ? '' : ' hidden'}>${r.hints.map((h) => `<li>${h}</li>`).join('')}</ul>` : ''}
      ${t.note ? `<p class="demo__note">${icon('sparkle')}<span>${t.note}</span></p>` : ''}
      <noscript><p class="demo__note">${icon('sparkle')}<span>Ohne JavaScript zeigt der Rechner das Ergebnis für die Beispielwerte.</span></p></noscript>
      </div>
    </div>
  </div>`;
}

// Haftungshinweis für jede Rechnerseite (Vorgabe B0)
export const DISCLAIMER =
  'Die Rechner sind eine Planungshilfe für überschlägige Mengen. Sie ersetzen keine fachliche Prüfung, keine Statik, keine Herstellerangaben und keine Normprüfung. Alle Angaben ohne Gewähr.';

// Pro-Hinweis im App-Kasten (Vorgabe B0: nur „einmaliger Kauf, kein Abo“ mit Preis und Preisstand)
export const proNote = (appKey = 'baurechner') =>
  `Pro ist ein einmaliger Kauf, kein Abo: derzeit ${APPS[appKey].pricing.proPrice} bei Google Play (Stand ${PRICES_AS_OF}).`;
