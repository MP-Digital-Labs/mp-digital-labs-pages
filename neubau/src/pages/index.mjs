import { SITE, APPS, PRICES_AS_OF, unavailableText, playUrl } from '../lib/site.mjs';
import { icon, esc, btn, link, sectionHead, appIcon, ctaBand, eyebrow, logo } from '../lib/ui.mjs';

const { baurechner: br, verbrauchsmonitor: vm, fuelandfortune: ff, fewocockpit: fw, kabinenkasse: kk, stampwright: sw } = APPS;

// Alle Produkte nach Art. Die Ausschnitte stammen aus den Original-Screenshots:
// [Bild ohne Größenangabe, kleine Breite, große Breite, Seitenverhältnis, Breite im Feld in %, Versatz x/y in % des Bildes]
const groups = [
  {
    title: 'Android-Apps',
    span: 4,
    items: [
      { app: br, name: 'BauRechner', text: 'Aufmaß, Material und Kosten auf der Baustelle', peek: ['br-shot-1', 480, 941, '480 / 853', 150, 16.6, 28] },
      { app: vm, name: 'Verbrauchs&shy;Monitor', text: 'Zählerstände und Verbrauch im Blick', peek: ['vm-shot-1', 480, 941, '480 / 853', 143, 14.6, 44.5] },
      { app: fw, name: 'FeWoCockpit', text: 'Belegungsplan für private Vermieter', peek: ['fw-shot-3', 480, 941, '480 / 1040', 128, 0, 6] },
      { app: kk, name: 'Kabinenkasse', text: 'Mannschaftskasse für den Kassenwart', peek: ['kk-shot-1', 480, 941, '480 / 853', 106, 0, 6] },
    ],
  },
  { title: 'Spiele', span: 1, items: [{ app: ff, name: 'Fuel &amp; Fortune', text: 'Aufbauspiel rund um die eigene Tankstelle', peek: ['ff-shot-2', 480, 941, '480 / 853', 143, 15, 50] }] },
  { title: 'Windows-Software', span: 1, items: [{ app: sw, name: 'Stampwright', text: 'PDF schwärzen und stempeln', peek: ['sw-dokumente', 480, 846, '846 / 488', 210, 0, 0] }] },
];

const peek = ([name, small, large, ratio, width, x, y]) =>
  `<span class="pcard__peek" aria-hidden="true"><img src="/assets/img/apps/${name}-${small}.webp" srcset="/assets/img/apps/${name}-${small}.webp ${small}w, /assets/img/apps/${name}-${large}.webp ${large}w" sizes="300px" alt="" decoding="async" style="aspect-ratio:${ratio};width:${width}%;transform:translate(-${x}%,-${y}%)"></span>`;

// Produktregal im Hauptbereich: jedes Produkt mit Original-Symbol, Aufgabe und Ausschnitt
const shelf = () => `<div class="shelf">
      ${groups
        .map((g, i) => `<section class="shelf__group shelf__group--${g.span}" aria-labelledby="regal-${i}">
        <h2 class="shelf__title" id="regal-${i}">${g.title}</h2>
        <ul>${g.items
          .map(({ app, name, text, peek: img }) => `<li><a class="pcard tint--${app.key}" href="${app.path}">
          <span class="pcard__body">${appIcon(app, 48, { lazy: false })}<strong>${name}</strong><span>${text}</span></span>
          ${peek(img)}${app.status === 'qa' ? '<span class="pcard__state">In Qualitätssicherung</span>' : ''}
        </a></li>`)
          .join('')}</ul>
      </section>`)
        .join('')}
    </div>`;

// Aktuelle Themen: kompakt am Hauptbereich, höchstens zwei Einträge. Die Grafiken sind reine Zierde.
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
        <h2 id="aktuell" class="topics__title">Aktuelle Themen</h2>
        ${topics
          .map((t) => `<article class="topic"><span aria-hidden="true">${t.art}</span><div>
          <h3 class="topic__title"><a href="${t.path}">${t.title}</a></h3>
          <p>${t.text}</p>
          <p class="topic__links">${link(t.path, 'Ratgeber lesen')}<a class="tlink tlink--muted" href="${t.pdf[0]}">${t.pdf[1]}</a></p>
        </div></article>`)
          .join('')}
      </section>`;

// Preise und Bezug: eine Zeile je Produkt, Preise und Leistungsumfang aus site.mjs
const offers = [
  { app: br, kind: 'Android-App', text: 'Kostenlos: ein aktives Projekt und alle 15 Rechner.' },
  { app: vm, kind: 'Android-App', text: 'Kostenlos: bis zu 2 Zähler für Strom, Gas, Wasser und Wärme.' },
  { app: fw, kind: 'Android-App', text: 'Kostenlos: eine Unterkunft mit vollständigem Belegungskalender.' },
  { app: kk, kind: 'Android-App', text: 'Kostenlos: eine Mannschaft mit beliebig vielen Spielern.' },
  { app: ff, kind: 'Android-Spiel', text: 'Ohne Werbung vollständig spielbar, Belohnungsvideos nur auf Wunsch.' },
  { app: sw, kind: 'Windows-Software', text: 'In Qualitätssicherung, noch nicht erhältlich.' },
];
function offer({ app, kind, text }) {
  const price = app.available
    ? app.pricing ? `<strong>${app.pricing.proPrice}</strong><span>Pro, einmaliger Kauf</span>` : '<strong>Kostenlos</strong><span>optionale In-App-Käufe</span>'
    : app.status === 'qa' ? '' : '<span>vorübergehend nicht erhältlich</span>';
  const get = app.available
    ? link(playUrl(app, 'website'), 'Google Play')
    : app.contact ? link(app.contact, 'Interesse mitteilen') : '';
  return `<li class="offer">
        ${appIcon(app, 48)}
        <div class="offer__name"><h3><a href="${app.path}">${esc(app.short)}</a></h3><p>${kind}</p></div>
        <p class="offer__text">${text}</p>
        <p class="offer__price">${price}</p>
        <p class="offer__get">${get}</p>
      </li>`;
}
const neu = [fw, kk].filter((a) => a.available);

const principles = [
  ['offline', 'Offline nutzbar', 'Die Kernfunktionen arbeiten ohne dauerhafte Internetverbindung – auf der Baustelle genauso wie im Keller am Zähler.'],
  ['user', 'Kein Konto', 'Keine Registrierung, kein Login. Projekt-, Verbrauchs-, Buchungs- und Kassendaten bleiben lokal auf dem Gerät.'],
  [
    'tag',
    'Einmalkauf statt Abo',
    br.available && vm.available
      ? 'Starten Sie kostenlos. Erweiterte Funktionen gibt es mit Pro – als einmaliger Kauf über Google Play.'
      : 'Kostenloser Einstieg, erweiterte Funktionen mit Pro – als einmaliger Kauf über Google Play, ohne Abo.',
  ],
  ['target', 'Klarer Zweck', 'Funktionen entstehen aus konkreten Abläufen – nicht aus einer möglichst langen Feature-Liste.'],
];

const method = [
  ['01', 'Beobachten', 'Jedes Produkt beginnt bei einer konkreten Aufgabe aus dem Alltag – nicht bei einer Technologie.'],
  ['02', 'Reduzieren', 'Wir grenzen den Funktionsumfang bewusst ab, damit die Bedienung ohne Einarbeitung verständlich bleibt.'],
  ['03', 'Pflegen', 'Nach der Veröffentlichung geht die Arbeit weiter: Rückmeldungen auswerten, verbessern, stabil halten.'],
];

export default {
  path: '/',
  title: 'MP Digital Labs – Softwarestudio aus Bielefeld',
  description: SITE.description,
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
      <h1 id="hero-title" class="display hero__title">Software mit klarem Zweck. <em class="shine">Gebaut für den Alltag.</em></h1>
      <div class="hero__copy">
        <p class="lead">Wir sind ein unabhängiges Softwarestudio aus Bielefeld und entwickeln eigene Produkte, die konkrete Aufgaben zuverlässig lösen.</p>
        <div class="actions">${btn('/apps/', 'Alle Produkte ansehen')}${link('/studio/', 'Über das Studio')}</div>
      </div>
    </div>
    ${shelf()}
    ${topicBand()}
  </div>
</section>

<section class="section" aria-labelledby="produkte">
  <div class="wrap">
    <div class="offers-head">
      <h2 id="produkte" class="shead__title">Preise und Verfügbarkeit</h2>
      ${link('/apps/', 'Funktionsumfang vergleichen')}
    </div>
    <ul class="offers">
      ${offers.map(offer).join('')}
    </ul>
    <p class="offers-note">${[br, vm].filter((a) => !a.available).map(unavailableText).join(' ')} Pro ist ein einmaliger Kauf, kein Abo. Preise laut Google Play, Stand ${PRICES_AS_OF}${neu.length ? ` (${neu.map((a) => a.name).join(' und ')}: ${neu[0].pricing.asOf})` : ''}.</p>
  </div>
</section>

<section class="section section--alt" aria-labelledby="prinzipien">
  <div class="wrap lay-aside">
    ${sectionHead({
      label: 'Aktuelle Apps',
      id: 'prinzipien',
      title: 'Was unsere aktuellen Apps auszeichnet.',
      lead: 'Technologie ist dann gut, wenn sie sich selbstverständlich anfühlt. Für BauRechner DE, VerbrauchsMonitor DE, FeWoCockpit und Kabinenkasse bedeutet das konkret:',
      cls: 'shead--stack lay-aside__head',
    })}
    <div class="principles principles--2">
      ${principles
        .map(
          ([ic, t, d], i) => `<div class="principle reveal" style="--d:${i % 2}">
        <span class="principle__ico">${icon(ic)}</span>
        <h3 class="principle__title">${t}</h3>
        <p>${d}</p>
      </div>`
        )
        .join('')}
    </div>
  </div>
</section>

<section class="section" aria-labelledby="arbeitsweise">
  <div class="wrap">
    ${sectionHead({
      label: 'Arbeitsweise',
      id: 'arbeitsweise',
      title: 'Wie bei uns Software entsteht.',
      lead: 'Wir entwickeln ausschließlich eigene Produkte. Das erlaubt uns, sorgfältig zu priorisieren – und jedes Produkt so lange zu verfeinern, bis es im Alltag wirklich trägt.',
    })}
    <div class="svc">
      ${method
        .map(
          ([n, t, d]) => `<a class="svc__row reveal" href="/arbeitsweise/">
        <span class="svc__n">${n}</span>
        <h3 class="svc__title">${t}</h3>
        <p>${d}</p>
        ${icon('arrow')}
      </a>`
        )
        .join('')}
    </div>
  </div>
</section>

<section class="section night" aria-labelledby="studio">
  <div class="aura" aria-hidden="true"></div>
  <div class="wrap studio-teaser">
    <div class="studio-teaser__logo reveal"><div class="rings" aria-hidden="true"></div>${logo(320, 'logo--xl')}</div>
    <div class="reveal" style="--d:1">
      ${eyebrow('', 'Studio')}
      <h2 id="studio" class="h2" style="margin-bottom:22px">Ein unabhängiges Softwarestudio aus Bielefeld.</h2>
      <div class="body-copy">
        <p>MP Digital Labs ist das Softwareunternehmen von <strong>${SITE.owner}</strong>. Wir konzipieren, entwickeln und vertreiben eigene Softwareprodukte mit klar definiertem Anwendungsnutzen.</p>
      </div>
      <div class="actions" style="margin-top:30px">${btn('/studio/', 'Mehr über das Studio', { variant: 'secondary' })}</div>
    </div>
  </div>
</section>

${ctaBand({
  id: 'kontakt',
  title: 'Fragen, Feedback oder Ideen zu unseren Produkten?',
  text: 'Wir freuen uns über Rückmeldungen aus der Praxis. Für Hilfe zu einer App finden Sie im Support-Bereich direkte Antworten.',
  actions: `${btn('/kontakt/', 'Kontakt aufnehmen', { variant: 'primary', size: 'lg' })}${btn('/support/', 'Zum Support', { variant: 'secondary', size: 'lg' })}`,
})}
`,
};
