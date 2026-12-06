// Ratgeber- und Einstiegsseiten für Suchmaschinen.
//
// Ein Ratgeber ist eine Inhaltsdatei in src/ratgeber/<slug>.mjs (Vorlage und Regeln: src/ratgeber/README.md).
// Diese Bibliothek lädt alle Ratgeber, prüft sie beim Build und erzeugt daraus:
//   - je Ratgeber eine Seite unter /ratgeber/<slug>/ (Inhaltsverzeichnis, Fließtext, optional Rechner,
//     App-Kasten mit Google-Play-Link samt Kampagnenkennung, Fragenblock, verwandte Ratgeber)
//   - die Übersicht /ratgeber/
//   - strukturierte Daten: Article, FAQPage (nur der sichtbare Fragenblock), BreadcrumbList
// Jede App (BauRechner DE, VerbrauchsMonitor DE, künftige Produkte) kann Ratgeber erhalten.

import { readdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { SITE, APPS } from './site.mjs';
import { icon, esc, appIcon, breadcrumbs, playButton, faq, faqLd, guideCard, checklist, link } from './ui.mjs';

const dir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'ratgeber');

const MONTHS = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
const dateDe = (iso) => {
  const [y, m, d] = iso.split('-').map(Number);
  return `${d}. ${MONTHS[m - 1]} ${y}`;
};
const plain = (html) => html.replace(/<[^>]+>/g, ' ').replace(/&[a-z]+;/g, ' ').replace(/\s+/g, ' ').trim();

// Regeln, die jeder Ratgeber erfüllen muss. Verstöße brechen den Build ab.
function validate(g, file) {
  const errors = [];
  const need = ['slug', 'app', 'title', 'description', 'h1', 'lead', 'teaser', 'published', 'updated', 'sections'];
  for (const k of need) if (!g[k] || (Array.isArray(g[k]) && !g[k].length)) errors.push(`Feld fehlt: ${k}`);
  if (g.slug && !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(g.slug)) errors.push('slug nur aus a–z, 0–9 und Bindestrichen');
  if (g.slug && path.basename(file, '.mjs') !== g.slug) errors.push('Dateiname und slug müssen gleich sein');
  if (g.app && !APPS[g.app]) errors.push(`unbekannte App: ${g.app}`);
  if (g.title && g.title.length > 60) errors.push(`title zu lang (${g.title.length} > 60 Zeichen)`);
  if (g.description && (g.description.length < 70 || g.description.length > 160))
    errors.push(`description sollte 70–160 Zeichen haben (${g.description.length})`);
  for (const d of ['published', 'updated']) if (g[d] && !/^\d{4}-\d{2}-\d{2}$/.test(g[d])) errors.push(`${d} im Format JJJJ-MM-TT`);
  if (g.published && g.updated && g.updated < g.published) errors.push('updated liegt vor published');
  const ids = new Set();
  for (const s of g.sections || []) {
    if (!s.id || !s.title || !s.html) errors.push('Abschnitt braucht id, title und html');
    if (ids.has(s.id)) errors.push(`Abschnitts-id doppelt: ${s.id}`);
    ids.add(s.id);
    if (/<h[12][\s>]/.test(s.html || '')) errors.push(`Abschnitt ${s.id}: keine eigenen H1/H2 im html (H3 erlaubt)`);
  }
  for (const reserved of ['app', 'fragen', 'weiterlesen']) if (ids.has(reserved)) errors.push(`Abschnitts-id ${reserved} ist reserviert`);
  for (const [q, a] of g.faq || []) if (!q || !a) errors.push('Frage oder Antwort leer');
  if (errors.length) throw new Error(`Ratgeber ${path.basename(file)}:\n  - ${errors.join('\n  - ')}`);
}

const files = (await readdir(dir)).filter((f) => f.endsWith('.mjs') && !f.startsWith('_')).sort();
export const GUIDES = [];
for (const f of files) {
  const g = (await import(pathToFileURL(path.join(dir, f)).href)).default;
  validate(g, f);
  GUIDES.push({ ...g, path: `/ratgeber/${g.slug}/` });
}
// Reihenfolge: optionales Feld order (kleiner zuerst), sonst nach slug
GUIDES.sort((a, b) => (a.order ?? 99) - (b.order ?? 99) || a.slug.localeCompare(b.slug));
for (const g of GUIDES)
  for (const r of g.related || []) if (!GUIDES.some((x) => x.slug === r)) throw new Error(`Ratgeber ${g.slug}: verwandter Ratgeber fehlt: ${r}`);

export const guidesFor = (appKey) => GUIDES.filter((g) => g.app === appKey);

// App-Kasten im Ratgeber: belegte Kurzbeschreibung, Google-Play-Link mit Kampagnenkennung „ratgeber“
function appBox(g, app) {
  const b = g.appBox || {};
  return `<div class="card gbox">
  <p class="gbox__head">${appIcon(app, 48)}<span><strong>${app.name}</strong><small>${b.kicker || app.tagline}</small></span></p>
  ${b.text ? `<p>${b.text}</p>` : ''}
  ${b.free ? `<p class="gbox__label">Kostenlos</p>${checklist(b.free)}` : ''}
  ${b.pro ? `<p class="gbox__label">Pro – einmaliger Kauf, kein Abo</p>${checklist(b.pro)}` : ''}
  ${b.note ? `<p class="gbox__note">${b.note}</p>` : ''}
  <div class="gbox__actions">${playButton(app, { campaign: 'ratgeber' })}${link(app.path, `Mehr über ${app.name}`)}</div>
</div>`;
}

function guidePage(g) {
  const app = APPS[g.app];
  const crumbs = [['Start', '/'], ['Ratgeber', '/ratgeber/'], [g.cardTitle || g.h1, g.path]];
  const words = plain([g.lead, ...g.sections.map((s) => s.html), ...(g.faq || []).flat()].join(' ')).split(' ').length;
  const minutes = Math.max(1, Math.round(words / 200));
  const related = (g.related || []).map((s) => GUIDES.find((x) => x.slug === s));
  const toc = [
    ...g.sections.map((s) => [s.id, s.title]),
    ['app', g.appBox?.tocTitle || `Mit ${app.name} festhalten`],
    ...(g.faq?.length ? [['fragen', 'Häufige Fragen']] : []),
  ];
  const sources = g.sources?.length
    ? `<p class="gsrc"><strong>Quellen:</strong> ${g.sources
        .map(([label, href]) => `<a href="${href}" rel="noopener noreferrer">${label}</a>`)
        .join(' · ')}</p>`
    : '';

  const jsonld = [
    {
      '@type': 'Article',
      headline: g.h1,
      description: g.description,
      datePublished: g.published,
      dateModified: g.updated,
      inLanguage: 'de-DE',
      mainEntityOfPage: `${SITE.url}${g.path}`,
      image: `${SITE.url}/assets/img/apps/${app.img}-feature.jpg`,
      author: { '@id': `${SITE.url}/#organization` },
      publisher: { '@id': `${SITE.url}/#organization` },
      about: g.about || undefined,
      mentions: { '@type': 'MobileApplication', name: app.name, url: `${SITE.url}${app.path}`, operatingSystem: 'Android' },
    },
  ];
  if (g.faq?.length) jsonld.push(faqLd(g.faq));

  return {
    path: g.path,
    title: g.title,
    fullTitle: g.title,
    description: g.description,
    theme: g.app,
    priority: 0.8,
    lastmod: g.updated,
    ogType: 'article',
    breadcrumbs: crumbs,
    ogImage: { src: `/assets/img/apps/${app.img}-feature.jpg`, w: 1024, h: 500, alt: `${app.name} – Vorstellungsgrafik` },
    jsonld,
    body: `
<section class="phero phero--compact" aria-labelledby="page-title">
  <div class="wrap phero__inner">
    ${breadcrumbs(crumbs)}
    <p class="eyebrow">Ratgeber · ${g.topic || app.category}</p>
    <h1 id="page-title" class="phero__title" style="max-width:20em">${g.h1}</h1>
    <p class="lead" style="max-width:40em">${g.lead}</p>
    <p class="gmeta">${icon('calendar')}<span>Stand: <time datetime="${g.updated}">${dateDe(g.updated)}</time> · Lesezeit etwa ${minutes} Min.</span></p>
  </div>
</section>
<section class="section section--alt" style="padding-top:clamp(2.5rem,4vw,4rem)">
  <div class="wrap legal">
    <aside class="legal__aside">
      <p class="legal__stand">Inhalt</p>
      <nav aria-label="Inhalt dieses Ratgebers">
        ${toc.map(([id, t]) => `<a href="#${id}">${t}</a>`).join('')}
      </nav>
    </aside>
    <article class="prose">
      ${g.sections.map((s) => `<h2 id="${s.id}">${s.title}</h2>\n${s.html}`).join('\n')}
      <h2 id="app">${g.appBox?.title || `Zählerstände mit ${app.name} festhalten`}</h2>
      ${appBox(g, app)}
      ${g.faq?.length ? `<h2 id="fragen">Häufige Fragen</h2>${faq(g.faq)}` : ''}
      ${sources}
    </article>
  </div>
</section>
${
  related.length
    ? `<section class="section" aria-labelledby="weiterlesen">
  <div class="wrap">
    <h2 id="weiterlesen" class="shead__title" style="margin-bottom:28px">Weiterlesen</h2>
    <div class="fgrid gguides">${related.map((r) => guideCard(r)).join('')}</div>
  </div>
</section>`
    : ''
}`,
  };
}

function indexPage() {
  const crumbs = [['Start', '/'], ['Ratgeber', '/ratgeber/']];
  const groups = Object.values(APPS)
    .map((app) => [app, guidesFor(app.key)])
    .filter(([, list]) => list.length);
  const latest = GUIDES.map((g) => g.updated).sort().pop();
  return {
    path: '/ratgeber/',
    title: 'Ratgeber: Zählerstände und Verbrauch',
    description:
      'Praktische Ratgeber von MP Digital Labs: Zählerstände richtig ablesen, Gasverbrauch umrechnen und mehr – verständlich erklärt, mit Beispielen.',
    priority: 0.8,
    lastmod: latest,
    breadcrumbs: crumbs,
    jsonld: [
      {
        '@type': 'CollectionPage',
        name: 'Ratgeber',
        url: `${SITE.url}/ratgeber/`,
        inLanguage: 'de-DE',
        hasPart: GUIDES.map((g) => ({ '@type': 'Article', headline: g.h1, url: `${SITE.url}${g.path}` })),
      },
    ],
    body: `
<section class="phero phero--compact" aria-labelledby="page-title">
  <div class="wrap phero__inner">
    ${breadcrumbs(crumbs)}
    <p class="eyebrow">Ratgeber</p>
    <h1 id="page-title" class="phero__title">Wissen für den Alltag – kurz und verständlich.</h1>
    <p class="lead" style="max-width:40em">Praktische Anleitungen rund um die Aufgaben, für die wir unsere Apps entwickeln: mit Checklisten, Rechenbeispielen und klaren Antworten.</p>
  </div>
</section>
${groups
  .map(
    ([app, list], i) => `<section class="section${i % 2 ? '' : ' section--alt'} theme-${app.key}" aria-labelledby="gruppe-${app.key}">
  <div class="wrap">
    <header class="shead">
      <div class="shead__main"><p class="eyebrow">${esc(app.category)}</p><h2 id="gruppe-${app.key}" class="shead__title">${app.name}</h2></div>
      <p class="shead__lead">${app.summary} ${link(app.path, 'Zur App')}</p>
    </header>
    <div class="fgrid gguides">${list.map((g) => guideCard(g)).join('')}</div>
  </div>
</section>`
  )
  .join('\n')}
`,
  };
}

export const guidePages = () => [indexPage(), ...GUIDES.map(guidePage)];
