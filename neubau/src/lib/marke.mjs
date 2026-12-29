// Bausteine der Startseite, der Produktübersicht und der Produktseiten.
import { readFileSync } from 'node:fs';
import { APPS, playUrl, PRICES_AS_OF } from './site.mjs';
import { esc } from './ui.mjs';

const MASSE = JSON.parse(readFileSync(new URL('./bilder.json', import.meta.url), 'utf8'));
const s = (d, w = 2.6) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" aria-hidden="true"><path d="${d}"/></svg>`;
export const I = {
  arrow: s('M3 12h17M13 5l7 7-7 7'),
  play: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 3.5v17L20.5 12z"/></svg>',
  down: s('M12 3v12M6 9.5l6 6 6-6M4 21h16'),
  check: s('M4 12.5l5.5 5.5L20 7', 2.8),
  minus: s('M6 12h12', 2.4),
  plus: s('M12 4v16M4 12h16', 2.4),
  cross: s('M5 5l14 14M19 5L5 19'),
  einmal: s('M3 12.2V4a1 1 0 0 1 1-1h8.2L21 11.8l-9.2 9.2zM7.6 7.6h.02', 2),
  offline: s('M3 3l18 18M8.5 16.3a5 5 0 0 1 6.2-.6M5 12.7a10 10 0 0 1 4.6-2.6M14.5 10.2a10 10 0 0 1 4.5 2.5M2 9a14.5 14.5 0 0 1 4.3-2.7M10.5 5a14.5 14.5 0 0 1 11.5 4M12 19.8h.02', 2),
  geraet: s('M6.5 2.5h11v19h-11zM10.5 18.5h3', 2),
  konto: s('M10 11.5a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2.5 20.5c0-3.8 3.3-6 7.5-6 1 0 1.9.1 2.7.4M16 15.5l5.5 5.5M21.5 15.5L16 21', 2),
  rechner: s('M3 4h18v12H3zM8 20.5h8M12 16v4.5', 2),
  kopie: s('M8 8h12v13H8zM4 16V3h12', 2),
};
export const cut = (c = '#fff') => `<svg class="cut" viewBox="0 0 88 88" preserveAspectRatio="none" aria-hidden="true"><path fill="${c}" d="M0 0H88V88z"/></svg>`;

// Bild aus assets/img/neu mit Maßen, kleiner Fassung und verzögertem Laden
export const pfad = (n) => `/assets/img/neu/${n}.webp`;
export function img(n, alt = '', { cls = '', sizes = '100vw', lazy = true } = {}) {
  const m = MASSE[n];
  if (!m) throw new Error(`Bild fehlt: ${n}`);
  const [w, h, k] = m;
  return `<img src="${pfad(n)}"${k ? ` srcset="${pfad(n + '-m')} ${k}w, ${pfad(n)} ${w}w" sizes="${sizes}"` : ''} width="${w}" height="${h}" alt="${alt}"${cls ? ` class="${cls}"` : ''}${lazy ? ' loading="lazy" decoding="async"' : ' fetchpriority="high"'}>`;
}
const TEL = '(max-width: 1180px) 240px, 350px';
const TAB = '(max-width: 700px) 760px, (max-width: 1180px) 820px, 1296px';
const geraet = (art, sizes) => (n, alt, cls = '', { zoom = true, lazy = true } = {}) =>
  zoom
    ? `<button type="button" class="${art} zoom ${cls}" data-zoom aria-label="Bild vergrößern: ${alt}">${img(n, alt, { sizes, lazy })}</button>`
    : `<div class="${art} ${cls}">${img(n, alt, { sizes, lazy })}</div>`;
export const tel = geraet('tel', TEL);
export const tab = geraet('tab', TAB);

export const symbol = (app, size = 44) => `<img src="${app.icon}" width="${size}" height="${size}" alt="" loading="lazy">`;
export const id = (app, name = app.short) => `<div class="id">${symbol(app)}${esc(name)}</div>`;

export const btn = (href, text, cls = '', ic = '') => `<a class="btn ${cls}" href="${href}">${ic ? I[ic] : ''}${text}</a>`;
export const tl = (href, text) => `<a class="tl" href="${href}">${text}${I.arrow}</a>`;
// Schaltfläche zum Google-Play-Eintrag, mit der Kampagnenkennung der bisherigen Website
export const laden = (app, { text = 'Kostenlos laden', cls = 'btn--ink', anlass = 'produktseite' } = {}) =>
  `<a class="btn ${cls}" href="${playUrl(app, anlass)}" target="_blank" rel="noopener">${I.down}${text}<span class="sr-only"> bei Google Play – ${esc(app.name)} (öffnet in neuem Tab)</span></a>`;

export const qr = (app, text) =>
  `<div class="qr"><img src="/assets/img/qr/${app.utm}.svg" width="148" height="148" alt="QR-Code: ${esc(app.name)} bei Google Play" loading="lazy" decoding="async"><span>${text}</span></div>`;

export const pbar = (app, links, cta) =>
  `<div class="pb"><div class="wrap">${id(app, app.key === 'fuelandfortune' ? app.short : app.name)}<nav aria-label="Auf dieser Seite">${links.map(([t, h]) => `<a href="#${h}">${t}</a>`).join('')}</nav>${cta}</div></div>`;

export const kopf = (h2, lead = '', hid = '') => `<div class="shead"><h2${hid ? ` id="${hid}"` : ''}>${h2}</h2>${lead ? `<p class="lead">${lead}</p>` : ''}</div>`;

// Auswahl: links das Gerät, rechts die Punkte; ein Klick wechselt das Bild
export const sel = (app, items) => `<div class="sel"><div class="sel__v">${cut()}${tel(items[0][2], `${app.name}: ${items[0][0]}`)}</div><div class="sel__l">${items
  .map(([t, d, i], n) => `<button class="sel__i" type="button" aria-expanded="${n === 0}" data-img="${pfad(i)}" data-alt="${esc(`${app.name}: ${t}`)}"><b>${t}${I.plus.replace('<svg', '<svg class="p"')}${I.minus.replace('<svg', '<svg class="m"')}</b><span>${d}</span></button>`)
  .join('')}</div></div>`;

const ja = `<span class="sr-only">enthalten</span>${I.check}`;
const nein = `<span class="no"><span class="sr-only">nicht enthalten</span>${I.minus}</span>`;
export const preise = (app, zeilen, cta) => `<div class="cmpw"><table class="cmp"><caption class="sr-only">${app.name}: kostenloser Umfang und Pro im Vergleich</caption><thead><tr><th scope="col"><span class="l">Funktion</span></th><th scope="col"><span class="l">Kostenlos</span><span class="p">0 €</span></th><th scope="col" class="hi"><span class="l">Pro, einmaliger Kauf</span><span class="p">${app.pricing.proPrice}</span></th></tr></thead><tbody>${zeilen
  .map(([a, b, c]) => `<tr><td>${a}</td><td>${b === 1 ? ja : b === 0 ? nein : b}</td><td class="hi">${c === 1 ? ja : c}</td></tr>`)
  .join('')}</tbody></table><div class="cmpf"><p class="small muted">Preis in Deutschland, Stand ${PRICES_AS_OF}. Pro kaufen ${app.key === 'kabinenkasse' ? 'kannst du' : 'Sie'} bei Bedarf in der App, die Abrechnung läuft über Google Play. Kein Abo.</p>${cta}</div></div>`;

// Vertrauensleiste direkt unter dem Seitenkopf: nur Angaben, die für das jeweilige Produkt belegt sind
export const vertrauen = (l) => `<section class="vt" aria-label="Kauf, Internet und Daten"><ul class="wrap">${l.map(([ic, t, d]) => `<li>${I[ic]}<div><h2>${t}</h2><p>${d}</p></div></li>`).join('')}</ul></section>`;

export const lim = (l) => `<ul class="lim">${l.map(([a, b]) => `<li>${I.cross}<div><h3 class="h4">${a}</h3><p>${b}</p></div></li>`).join('')}</ul>`;

export const daten = (app, h, text, zusatz) =>
  `<section class="sec dat" id="daten"><div class="wrap"><h2>${h}</h2><div><p class="lead">${text}</p>${zusatz ? `<p class="muted">${zusatz}</p>` : ''}${tl(app.privacy, `Datenschutzerklärung ${esc(app.short)}`)}</div></div></section>`;

export const fragen = (app, l, du = false) =>
  `<section class="sec" id="fragen"><div class="wrap fq"><div><h2>Fragen</h2><p class="muted">${du ? 'Deine Frage ist nicht dabei? Schreib uns.' : 'Ihre Frage ist nicht dabei? Schreiben Sie uns.'}</p>${tl(app.support ?? '#kontakt', app.support ? 'Zum Support' : 'Zur Anfrage')}</div><div>${l
    .map(([a, b], i) => `<details${i ? '' : ' open'}><summary>${a}${I.plus}</summary><p>${b}</p></details>`)
    .join('')}</div></div></section>`;

export const ende = (app, h, text, knopf) =>
  `<section class="end">${cut()}<div class="wrap"><div><h2>${h}</h2><p class="lead">${text}</p>${knopf}</div>${qr(app, 'Google Play öffnen')}</div></section>`;

export { APPS, esc };
