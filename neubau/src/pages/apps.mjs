import { SITE, AUDIENCES, PRODUCTS, PRICES_AS_OF, productKind, unavailableText } from '../lib/site.mjs';
import { btn, link, esc, breadcrumbs, appIcon, playButton, peek, ctaBand } from '../lib/ui.mjs';

const crumbs = [['Start', '/'], ['Produkte', '/apps/']];

// Preisfeld je Produkt; Preise und Leistungsumfang aus site.mjs
function price(app) {
  if (app.status === 'qa') return `<p class="prow__price"><b>Noch nicht erhältlich</b>Das Programm ist in der Qualitätssicherung.</p>${btn(app.contact, 'Interesse mitteilen')}`;
  if (!app.available) return `<p class="prow__price">${unavailableText(app)}</p>`;
  return `<p class="prow__price">${
    app.pricing ? `<b>${app.pricing.proPrice}</b>Pro, einmaliger Kauf ohne Abo` : '<b>Kostenlos</b>mit optionalen In-App-Käufen, kein Abo'
  }</p>${playButton(app, { campaign: 'website' })}`;
}

const row = (app) => `<article class="prow tint--${app.key}">
        <a class="prow__stage" href="${app.path}" tabindex="-1" aria-hidden="true">${peek(app)}</a>
        <div class="prow__copy">
          <div class="prow__id">${appIcon(app, 52)}<div><h3><a href="${app.path}">${esc(app.name)}</a></h3><p>${productKind(app)}</p></div></div>
          <p>${app.summary}</p>
          ${app.offer ? `<dl class="prow__offer"><div><dt>Kostenlos</dt><dd>${app.offer.free}</dd></div>${app.offer.pro ? `<div><dt>Mit Pro</dt><dd>${app.offer.pro}</dd></div>` : ''}</dl>` : ''}
          ${link(app.path, app.status === 'qa' ? 'Programm kennenlernen' : 'Funktionen und Bilder ansehen')}
        </div>
        <div class="prow__buy">${price(app)}</div>
      </article>`;

export default {
  path: '/apps/',
  title: 'Produkte: Apps, Spiele und Windows-Software',
  description:
    'Apps für Handwerker, Haushalte, Ferienwohnungsvermieter und Vereine, dazu ein Aufbauspiel und PDF-Software für Unternehmen. Mit Preisen und Leistungsumfang.',
  priority: 0.9,
  breadcrumbs: crumbs,
  jsonld: [
    {
      '@type': 'ItemList',
      name: 'Produkte von MP Digital Labs',
      itemListElement: PRODUCTS.map((a, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE.url}${a.path}`, name: a.name })),
    },
  ],
  body: `
<section class="phero phero--compact" aria-labelledby="page-title">
  <div class="aura" aria-hidden="true"></div>
  <div class="wrap phero__inner">
    ${breadcrumbs(crumbs)}
    <h1 id="page-title" class="phero__title">Alle Produkte und Preise.</h1>
    <p class="lead">Die Apps laden Sie kostenlos bei Google Play. Reicht der kostenlose Umfang nicht, schalten Sie Pro einmalig frei, ohne Abo.</p>
    <nav class="jump" aria-label="Produkte nach Zielgruppe"><ul>${AUDIENCES.map((a) => `<li><a href="#${a.key}">${a.label}</a></li>`).join('')}</ul></nav>
  </div>
</section>

<section class="section section--rows" aria-label="Produkte">
  <div class="wrap">
    ${AUDIENCES.map(
      (a) => `<section class="pgroup" id="${a.key}" aria-labelledby="fuer-${a.key}">
      <h2 class="pgroup__title" id="fuer-${a.key}">Für ${a.label}</h2>
      ${a.products.map(row).join('')}
    </section>`
    ).join('')}
    <p class="table-note">Preise laut Google Play in Deutschland, Stand ${PRICES_AS_OF}. Die Abrechnung erfolgt über Google Play.</p>
  </div>
</section>

${ctaBand({
  title: 'Nicht sicher, was passt?',
  text: 'Schreiben Sie uns kurz, was Sie erledigen möchten. Wir sagen Ihnen offen, ob eines unserer Produkte dafür geeignet ist.',
  actions: `${btn('/kontakt/', 'Kontakt aufnehmen', { variant: 'primary', size: 'lg' })}${btn('/support/', 'Hilfe zu einer App', { variant: 'secondary', size: 'lg' })}`,
})}
`,
};
