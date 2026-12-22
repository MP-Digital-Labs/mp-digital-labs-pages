import { SITE, AUDIENCES } from '../lib/site.mjs';
import { icon, btn, link, appIcon, logo, peek, priceLine } from '../lib/ui.mjs';

// Einstieg nach Zielgruppe (AUDIENCES in site.mjs). Eine Zielgruppe mit einem Produkt führt direkt zur
// Produktseite, mit mehreren zum passenden Abschnitt der Produktübersicht.
function audienceCard({ key, label, task, products }) {
  const [app] = products;
  const single = products.length === 1;
  return `<li><a class="acta tint--${app.key}" href="${single ? app.path : `/apps/#${key}`}">
        <span class="acta__body">
          <strong class="acta__for">${label}</strong>
          <span class="acta__task">${task}</span>
          <span class="acta__app">${appIcon(app, 40, { lazy: false })}<span><b>${products.map((a) => a.short.replace('&', '&amp;')).join(', ')}</b><small>${single ? priceLine(app) : `${products.length} Produkte`}</small></span></span>
        </span>
        ${peek(app, { lazy: false })}
      </a></li>`;
}

// Aktuelle Themen: höchstens zwei Einträge. Die Grafiken sind reine Zierde.
const topics = [
  {
    path: '/ratgeber/uebernachtungssteuer-ferienwohnung/',
    title: 'Ferienwohnung vermieten: neue Vorschriften 2027',
    text: 'Übernachtungssteuer oder Registrierungsnummer? Pflichten und Fristen für private Vermieter.',
    pdf: ['/assets/downloads/belegungsplan-ferienwohnung-2027.pdf', 'Belegungsplan 2027 (PDF)'],
    art: '<span class="topic__art topic__art--leaf"><b>2027</b><i>1</i><small>Januar</small></span>',
  },
  {
    path: '/ratgeber/pdf-schwaerzen/',
    title: 'PDF richtig schwärzen',
    text: 'Warum ein schwarzer Balken nicht genügt und wie Sie vertrauliche Daten dauerhaft entfernen.',
    pdf: ['/assets/downloads/checkliste-pdf-schwaerzen.pdf', 'Kostenlose Checkliste (PDF)'],
    art: '<span class="topic__art topic__art--sheet"><i></i><i class="k"></i><i></i><i class="m"></i><i class="k"></i><i></i></span>',
  },
];
const topicBand = () => `<section class="topics" aria-labelledby="aktuell">
        <div class="topics__head"><h2 id="aktuell" class="topics__title">Aktuelle Themen</h2>${link('/ratgeber/', 'Alle Ratgeber und Vorlagen')}</div>
        ${topics
          .map((t) => `<article class="topic"><span aria-hidden="true">${t.art}</span><div>
          <h3 class="topic__title"><a href="${t.path}">${t.title}</a></h3>
          <p>${t.text}</p>
          <p class="topic__links">${link(t.path, 'Ratgeber lesen')}<a class="tlink tlink--muted" href="${t.pdf[0]}">${t.pdf[1]}</a></p>
        </div></article>`)
          .join('')}
      </section>`;

// Gilt für BauRechner DE, VerbrauchsMonitor DE, FeWoCockpit und Kabinenkasse
const promises = [
  ['tag', 'Einmal kaufen, kein Abo', 'Sie starten kostenlos. Pro ist ein einmaliger Kauf über Google Play.'],
  ['user', 'Kein Benutzerkonto', 'Projekte, Zählerstände, Buchungen und Kassendaten bleiben auf Ihrem Gerät.'],
  ['offline', 'Offline nutzbar', 'Die Kernfunktionen arbeiten ohne Internet, auf der Baustelle genauso wie im Keller am Zähler.'],
  ['message', 'Persönliche Antwort', 'Ihre Fragen gehen direkt an uns, per E-Mail oder Telefon.'],
];

export default {
  path: '/',
  title: 'MP Digital Labs – Apps und Software aus Bielefeld',
  description:
    'Apps für Handwerk, Haushalt, Ferienwohnung und Verein: kostenlos starten, Pro einmalig kaufen, kein Abo. Entwickelt von MP Digital Labs in Bielefeld.',
  priority: 1.0,
  bodyClass: 'home',
  jsonld: [
    {
      '@type': 'WebSite',
      '@id': `${SITE.url}/#website`,
      name: SITE.name,
      url: `${SITE.url}/`,
      inLanguage: 'de-DE',
      publisher: { '@id': `${SITE.url}/#organization` },
    },
  ],
  body: `
<section class="hero" aria-labelledby="hero-title">
  <div class="aura" aria-hidden="true"></div>
  <div class="wrap">
    <div class="hero__head">
      <h1 id="hero-title" class="display hero__title">Software mit klarem Zweck. <em class="shine">Für Baustelle, Haushalt, Vermietung und Verein.</em></h1>
      <div class="hero__copy">
        <p class="lead">Wählen Sie aus, was zu Ihnen passt. Unsere Apps starten Sie kostenlos, Pro kaufen Sie bei Bedarf einmalig und ohne Abo.</p>
      </div>
    </div>
    <section aria-labelledby="produkte">
      <div class="for-head"><h2 id="produkte">Das passende Produkt für</h2>${link('/apps/', 'Alle Produkte und Preise')}</div>
      <ul class="for">${AUDIENCES.map(audienceCard).join('')}</ul>
    </section>
    ${topicBand()}
  </div>
</section>

<section class="section" aria-labelledby="versprechen">
  <div class="wrap">
    <h2 id="versprechen" class="shead__title">Was unsere vier Apps gemeinsam haben.</h2>
    <ul class="promises">
      ${promises.map(([ic, t, d]) => `<li>${icon(ic)}<div><h3>${t}</h3><p>${d}</p></div></li>`).join('')}
    </ul>
  </div>
</section>

<section class="section night" aria-labelledby="kontakt">
  <div class="aura" aria-hidden="true"></div>
  <div class="wrap studio-teaser">
    <div class="studio-teaser__logo reveal"><div class="rings" aria-hidden="true"></div>${logo(320, 'logo--xl')}</div>
    <div class="reveal" style="--d:1">
      <h2 id="kontakt" class="h2">Wer hinter den Produkten steht.</h2>
      <p class="lead">MP Digital Labs ist das Softwareunternehmen von ${SITE.owner} in Bielefeld. Wir entwickeln ausschließlich eigene Produkte, nennen klare Preise und schreiben dazu, was ein Produkt nicht kann.</p>
      <div class="actions">${btn('/studio/', 'Über uns')}${btn('/kontakt/', 'Kontakt aufnehmen', { variant: 'secondary' })}</div>
    </div>
  </div>
</section>
`,
};
