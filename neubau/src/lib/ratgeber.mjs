// Einstiegsseiten für Suchmaschinen: Ratgeber und Online-Rechner.
//
// Beide Rubriken nutzen dasselbe System. Eine Seite ist eine Inhaltsdatei:
//   - src/ratgeber/<slug>.mjs → /ratgeber/<slug>/   (Vorlage und Regeln: src/ratgeber/README.md)
//   - src/rechner/<slug>.mjs  → /rechner/<slug>/    (zusätzlich Feld tools; Rechner in lib/rechner.mjs)
// Diese Bibliothek lädt alle Inhaltsdateien, prüft sie beim Build und erzeugt daraus:
//   - je Inhaltsdatei eine Seite (Inhaltsverzeichnis, Fließtext, bei Rechnern das Werkzeug direkt nach
//     der Einleitung, App-Kasten mit Google-Play-Link samt Kampagnenkennung, Fragenblock, Weiterlesen)
//   - je Rubrik eine Übersicht (/ratgeber/, /rechner/)
//   - strukturierte Daten: Article bzw. WebPage, FAQPage (nur der sichtbare Fragenblock), BreadcrumbList
// Jede App (BauRechner DE, VerbrauchsMonitor Zählerstand, künftige Produkte) kann Ratgeber und Rechner erhalten.
//
// Kampagnenkennung: Feld campaign (Anlass, z. B. 'rechner_treppe' → br_rechner_treppe_202612), sonst die
// Vorgabe der Rubrik. Jeder Online-Rechner hat eine eigene Kennung, damit sein Erfolg einzeln messbar ist.

import { readdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { SITE, APPS, PRODUCTS, audienceOf } from './site.mjs';
import { icon, esc, btn, appIcon, appStatus, breadcrumbs, playButton, faq, faqLd, guideCard, checklist, link, titleCls } from './ui.mjs';
import { TOOLS, toolBlock, DISCLAIMER } from './rechner.mjs';

const srcDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

// Rubriken
const COLLECTIONS = {
  ratgeber: {
    dir: 'ratgeber',
    base: '/ratgeber/',
    label: 'Ratgeber',
    more: 'Ratgeber lesen',
    campaign: 'ratgeber',
  },
  rechner: {
    dir: 'rechner',
    base: '/rechner/',
    label: 'Rechner',
    more: 'Zum Rechner',
    campaign: null, // Pflichtfeld je Seite
  },
};

const MONTHS = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
const dateDe = (iso) => {
  const [y, m, d] = iso.split('-').map(Number);
  return `${d}. ${MONTHS[m - 1]} ${y}`;
};
const plain = (html) => html.replace(/<[^>]+>/g, ' ').replace(/&[a-z]+;/g, ' ').replace(/\s+/g, ' ').trim();

// Regeln, die jede Seite erfüllen muss. Verstöße brechen den Build ab.
function validate(g, file, coll) {
  const errors = [];
  const need = ['slug', 'app', 'title', 'description', 'h1', 'lead', 'teaser', 'published', 'updated', 'sections'];
  if (coll.dir === 'rechner') need.push('tools', 'campaign', 'appBox');
  for (const k of need) if (!g[k] || (Array.isArray(g[k]) && !g[k].length)) errors.push(`Feld fehlt: ${k}`);
  if (g.slug && !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(g.slug)) errors.push('slug nur aus a–z, 0–9 und Bindestrichen');
  if (g.slug && path.basename(file, '.mjs') !== g.slug) errors.push('Dateiname und slug müssen gleich sein');
  if (g.app && !APPS[g.app]) errors.push(`unbekannte App: ${g.app}`);
  if (g.title && g.title.length > 60) errors.push(`title zu lang (${g.title.length} > 60 Zeichen)`);
  if (g.description && (g.description.length < 70 || g.description.length > 160))
    errors.push(`description sollte 70–160 Zeichen haben (${g.description.length})`);
  for (const d of ['published', 'updated']) if (g[d] && !/^\d{4}-\d{2}-\d{2}$/.test(g[d])) errors.push(`${d} im Format JJJJ-MM-TT`);
  if (g.published && g.updated && g.updated < g.published) errors.push('updated liegt vor published');
  if (g.campaign && !/^[a-z0-9]+(_[a-z0-9]+)*$/.test(g.campaign)) errors.push('campaign nur aus a–z, 0–9 und Unterstrichen');
  if (g.campaignPeriod && !/^\d{6}$/.test(g.campaignPeriod)) errors.push('campaignPeriod im Format JJJJMM');
  for (const t of g.tools || []) if (!TOOLS[t]) errors.push(`unbekannter Rechner: ${t}`);
  const ids = new Set();
  for (const s of g.sections || []) {
    if (!s.id || !s.title || !s.html) errors.push('Abschnitt braucht id, title und html');
    if (ids.has(s.id)) errors.push(`Abschnitts-id doppelt: ${s.id}`);
    ids.add(s.id);
    if (/<h[12][\s>]/.test(s.html || '')) errors.push(`Abschnitt ${s.id}: keine eigenen H1/H2 im html (H3 erlaubt)`);
  }
  for (const reserved of ['app', 'fragen', 'weiterlesen', ...(g.tools ? ['rechner', ...g.tools.map((t) => `rechner-${t}`)] : [])])
    if (ids.has(reserved)) errors.push(`Abschnitts-id ${reserved} ist reserviert`);
  for (const [q, a] of g.faq || []) if (!q || !a) errors.push('Frage oder Antwort leer');
  if (errors.length) throw new Error(`${coll.label} ${path.basename(file)}:\n  - ${errors.join('\n  - ')}`);
}

const ALL = [];
for (const [key, coll] of Object.entries(COLLECTIONS)) {
  const dir = path.join(srcDir, coll.dir);
  const files = (await readdir(dir)).filter((f) => f.endsWith('.mjs') && !f.startsWith('_')).sort();
  for (const f of files) {
    const g = (await import(pathToFileURL(path.join(dir, f)).href)).default;
    validate(g, f, coll);
    if (ALL.some((x) => x.slug === g.slug)) throw new Error(`slug doppelt: ${g.slug}`);
    ALL.push({ ...g, kind: key, coll, path: `${coll.base}${g.slug}/`, more: coll.more, audience: key === 'ratgeber' ? `Für ${audienceOf(APPS[g.app]).label}` : '' });
  }
}
// Reihenfolge: optionales Feld order (kleiner zuerst), sonst nach slug
ALL.sort((a, b) => (a.order ?? 99) - (b.order ?? 99) || a.slug.localeCompare(b.slug));
for (const g of ALL)
  for (const r of g.related || []) if (!ALL.some((x) => x.slug === r)) throw new Error(`${g.coll.label} ${g.slug}: verwandte Seite fehlt: ${r}`);
// Jede Kampagnenkennung nur einmal je App (Erfolg einzeln messbar)
const seen = new Set();
for (const g of ALL.filter((x) => x.campaign)) {
  const k = `${g.app}:${g.campaign}`;
  if (seen.has(k)) throw new Error(`Kampagnenkennung doppelt vergeben: ${g.campaign} (${g.slug})`);
  seen.add(k);
}

export const GUIDES = ALL.filter((g) => g.kind === 'ratgeber');
export const CALCULATORS = ALL.filter((g) => g.kind === 'rechner');
export const guidesFor = (appKey) => GUIDES.filter((g) => g.app === appKey);
export const calculatorsFor = (appKey) => CALCULATORS.filter((g) => g.app === appKey);

// App-Kasten: belegte Kurzbeschreibung, Google-Play-Link mit Kampagnenkennung der Seite.
// Produkte ohne play-Link (Vorankündigung) erhalten stattdessen den Kontaktweg der Produktseite.
function appBox(g, app) {
  const b = g.appBox || {};
  return `<div class="card gbox">
  <p class="gbox__head">${appIcon(app, 48)}<span><strong>${app.name}</strong><small>${b.kicker || app.tagline}</small></span>${app.play ? '' : appStatus(app)}</p>
  ${b.text ? `<p>${b.text}</p>` : ''}
  ${b.free ? `<p class="gbox__label">Kostenlos</p>${checklist(b.free)}` : ''}
  ${b.pro ? `<p class="gbox__label">Pro – einmaliger Kauf, kein Abo</p>${checklist(b.pro)}` : ''}
  ${b.note ? `<p class="gbox__note">${b.note}</p>` : ''}
  ${b.cta ? `<p class="gbox__cta">${b.cta}</p>` : ''}
  <div class="gbox__actions">${app.play ? playButton(app, { campaign: g.campaign || g.coll.campaign, period: g.campaignPeriod }) : btn(app.contact, 'Interesse mitteilen')}${link(app.path, `Mehr über ${app.name}`)}</div>
</div>`;
}

function toolsSection(g) {
  const many = g.tools.length > 1;
  return `<section class="section section--alt calc-sec" id="rechner" aria-label="${many ? 'Rechner' : esc(TOOLS[g.tools[0]].title)}">
  <div class="wrap">
    ${g.tools
      .map(
        (t) => `<div class="calc-wrap" id="rechner-${t}">
      ${many ? `<h2 class="calc-wrap__title">${TOOLS[t].title}</h2>` : ''}
      ${toolBlock(t)}
    </div>`
      )
      .join('\n    ')}
    <p class="note calc-disclaimer">${icon('shield')}<span><strong>Haftungshinweis:</strong> ${DISCLAIMER}</span></p>
  </div>
</section>`;
}

function page(g) {
  const app = g.appName ? { ...APPS[g.app], name: g.appName } : APPS[g.app];
  const isTool = g.kind === 'rechner';
  const crumbs = [['Start', '/'], [g.coll.label, g.coll.base], [g.cardTitle || g.h1, g.path]];
  const words = plain([g.lead, ...g.sections.map((s) => s.html), ...(g.faq || []).flat()].join(' ')).split(' ').length;
  const minutes = Math.max(1, Math.round(words / 200));
  const related = (g.related || []).map((s) => ALL.find((x) => x.slug === s));
  const toc = [
    ...g.sections.map((s) => [s.id, s.title]),
    ['app', g.appBox?.tocTitle || `Mit ${app.name} festhalten`],
    ...(g.faq?.length ? [['fragen', 'Häufige Fragen']] : []),
  ];
  const sources = g.sources?.length
    ? `<p class="gsrc"><strong>Quellen${g.sourcesAccessed ? ` (abgerufen am ${dateDe(g.sourcesAccessed)})` : ''}:</strong> ${g.sources
        .map(([label, href]) => `<a href="${href}" rel="noopener noreferrer">${label}</a>`)
        .join(' · ')}</p>`
    : '';
  const mentions = { '@type': app.play ? 'MobileApplication' : 'SoftwareApplication', name: app.name, url: `${SITE.url}${app.path}`, operatingSystem: app.os || 'Android' };
  const ogImage = g.ogImage || { src: `/assets/img/og/${app.key}.jpg`, w: 1200, h: 630, alt: `${app.name} von MP Digital Labs` };

  const jsonld = [
    isTool
      ? {
          '@type': 'WebPage',
          name: g.h1,
          description: g.description,
          url: `${SITE.url}${g.path}`,
          datePublished: g.published,
          dateModified: g.updated,
          inLanguage: 'de-DE',
          publisher: { '@id': `${SITE.url}/#organization` },
          about: g.about || undefined,
          mentions,
        }
      : {
          '@type': 'Article',
          headline: g.h1,
          description: g.description,
          datePublished: g.published,
          dateModified: g.updated,
          inLanguage: 'de-DE',
          mainEntityOfPage: `${SITE.url}${g.path}`,
          image: `${SITE.url}${ogImage.src}`,
          author: { '@id': `${SITE.url}/#organization` },
          publisher: { '@id': `${SITE.url}/#organization` },
          about: g.about || undefined,
          mentions,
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
    ogType: isTool ? 'website' : 'article',
    breadcrumbs: crumbs,
    scripts: isTool ? ['/assets/js/rechner.js'] : [],
    ogImage,
    jsonld,
    body: `
<section class="phero phero--compact" aria-labelledby="page-title">
  <div class="wrap phero__inner">
    ${breadcrumbs(crumbs)}
    ${g.stage ? '' : `<p class="eyebrow">${g.coll.label} · ${g.topic || app.category}</p>`}
    <h1 id="page-title" class="${titleCls(g.h1)}" style="max-width:20em">${g.h1}</h1>
    <p class="lead" style="max-width:40em">${g.lead}</p>
    ${
      isTool
        ? `<p class="gmeta">${icon('shield')}<span>Kostenlos, ohne Anmeldung, nichts wird gespeichert · rechnet wie ${app.name}</span></p>`
        : `<p class="gmeta">${icon('calendar')}<span>Stand: <time datetime="${g.updated}">${dateDe(g.updated)}</time> · Lesezeit etwa ${minutes} Min.</span></p>`
    }
    ${g.heroActions ? `<div class="actions">${g.heroActions}</div>` : ''}
  </div>
</section>
${g.stage ? `<section class="section night stage" aria-labelledby="vergleich"><div class="wrap">${g.stage}</div></section>` : ''}
${isTool ? toolsSection(g) : ''}
<section class="section${isTool ? '' : ' section--alt'}" style="padding-top:clamp(2.5rem,4vw,4rem)">
  <div class="wrap legal">
    <aside class="legal__aside">
      <p class="legal__stand">Inhalt</p>
      <nav aria-label="Inhalt dieser Seite">
        ${toc.map(([id, t]) => `<a href="#${id}">${t}</a>`).join('')}
      </nav>
    </aside>
    <article class="prose">
      ${g.sections.map((s) => `<h2 id="${s.id}">${s.title}</h2>\n${s.html}`).join('\n')}
      <h2 id="app">${g.appBox?.title || `Zählerstände mit ${app.name} festhalten`}</h2>
      ${appBox(g, app)}
      ${g.faq?.length ? `<h2 id="fragen">Häufige Fragen</h2>${faq(g.faq)}` : ''}
      ${sources}
      ${isTool ? `<p class="gsrc">Stand: <time datetime="${g.updated}">${dateDe(g.updated)}</time></p>` : ''}
    </article>
  </div>
</section>
${
  related.length
    ? `<section class="section${isTool ? ' section--alt' : ''}" aria-labelledby="weiterlesen">
  <div class="wrap">
    <h2 id="weiterlesen" class="shead__title" style="margin-bottom:28px">${isTool ? 'Weitere Rechner' : 'Weiterlesen'}</h2>
    <div class="fgrid gguides">${related.map((r) => guideCard(r)).join('')}</div>
  </div>
</section>`
    : ''
}`,
  };
}

// Übersichtsseiten
const INDEX = {
  ratgeber: {
    title: 'Ratgeber und kostenlose PDF-Vorlagen',
    description:
      'Kostenlose PDF-Vorlagen: Belegungsplan 2027, Strafenkatalog und Checkliste zum Schwärzen. Dazu Ratgeber zu Zählerstand, Gasverbrauch und Vermietung.',
    h1: 'Ratgeber und Vorlagen zum Ausdrucken.',
    lead: 'Vorlagen, Anleitungen und Rechner für Verbrauch, Vermietung, Verein, Bau und Dokumente. Alles kostenlos und ohne Anmeldung.',
    ld: (list) => ({ '@type': 'CollectionPage', name: 'Ratgeber', hasPart: list.map((g) => ({ '@type': 'Article', headline: g.h1, url: `${SITE.url}${g.path}` })) }),
  },
  rechner: {
    title: 'Baurechner online: Beton, Treppe, Trockenbau, Material',
    fullTitle: true,
    description:
      'Kostenlose Rechner für Bau und Renovierung: Betonmenge, Treppe, Gipskartonplatten, Fliesen und Farbe. Ohne Anmeldung, mit Rechenbeispielen.',
    h1: 'Rechner für Bau und Renovierung',
    lead: 'Betonmenge, Treppe, Gipskartonplatten, Fliesen und Wandfarbe online berechnen – kostenlos, ohne Anmeldung und mit nachvollziehbaren Rechenbeispielen.',
    campaign: 'rechner_uebersicht',
    appText: {
      baurechner:
        'Alle 15 Rechner gibt es in der kostenlosen Android-App BauRechner DE – mit Aufmaß, Material, Einkaufsliste und Projektakte. Die Online-Rechner verwenden dieselben Formeln und Rundungen wie die App.',
    },
    disclaimer: true,
    ld: (list) => ({ '@type': 'CollectionPage', name: 'Rechner', hasPart: list.map((g) => ({ '@type': 'WebPage', name: g.h1, url: `${SITE.url}${g.path}` })) }),
  },
};

function indexPage(kind) {
  const coll = COLLECTIONS[kind];
  const cfg = INDEX[kind];
  const list = ALL.filter((g) => g.kind === kind);
  const crumbs = [['Start', '/'], [coll.label, coll.base]];
  const groups = Object.values(APPS)
    .map((app) => [app, list.filter((g) => g.app === app.key)])
    .filter(([, l]) => l.length);
  const latest = list.map((g) => g.updated).sort().pop();
  return {
    path: coll.base,
    title: cfg.title,
    fullTitle: cfg.fullTitle ? cfg.title : '',
    description: cfg.description,
    priority: 0.8,
    lastmod: latest,
    breadcrumbs: crumbs,
    jsonld: [{ ...cfg.ld(list), url: `${SITE.url}${coll.base}`, inLanguage: 'de-DE' }],
    body: `
<section class="phero phero--compact" aria-labelledby="page-title">
  <div class="wrap phero__inner">
    ${breadcrumbs(crumbs)}
    <p class="eyebrow">${coll.label}</p>
    <h1 id="page-title" class="phero__title">${cfg.h1}</h1>
    <p class="lead" style="max-width:40em">${cfg.lead}</p>
  </div>
</section>
${groups
  .map(
    ([app, l], i) => `<section class="section${i % 2 ? '' : ' section--alt'} theme-${app.key}" aria-labelledby="gruppe-${app.key}">
  <div class="wrap">
    <header class="shead">
      <div class="shead__main"><p class="eyebrow">${esc(app.category)}</p><h2 id="gruppe-${app.key}" class="shead__title">${app.name}</h2></div>
      <p class="shead__lead">${cfg.appText?.[app.key] || app.summary}${cfg.campaign ? '' : ` ${link(app.path, app.play ? 'Zur App' : `Zu ${app.name}`)}`}</p>
    </header>
    <div class="fgrid gguides">${l.map((g) => guideCard(g)).join('')}</div>
    ${cfg.campaign ? `<div class="actions" style="margin-top:32px">${playButton(app, { campaign: cfg.campaign })}${link(app.path, `Mehr über ${app.name}`)}</div>` : ''}
    ${cfg.disclaimer ? `<p class="note calc-disclaimer">${icon('shield')}<span><strong>Haftungshinweis:</strong> ${DISCLAIMER}</span></p>` : ''}
  </div>
</section>`
  )
  .join('\n')}
`,
  };
}

// Ratgeberübersicht: erst die Druckvorlagen (Feld download der Ratgeber), dann die Ratgeber, dann die Rechner.
// Neue Vorlagen, Ratgeber und Rechner erscheinen automatisch.
const downloadCard = (g) => `<article class="dl">
        <a class="dl__sheet${g.download.size[0] > g.download.size[1] ? ' dl__sheet--wide' : ''}" href="${g.download.file}" tabindex="-1" aria-hidden="true"><img src="/assets/img/vorlagen/${g.download.image}-720.webp" width="${g.download.size[0]}" height="${g.download.size[1]}" alt="" loading="lazy" decoding="async"></a>
        <div class="dl__copy">
          <h3>${g.download.title}</h3>
          <p>${g.download.text}</p>
          <p class="dl__meta">${g.audience} · PDF, ${g.download.format}</p>
          <div class="actions">${btn(g.download.file, 'PDF öffnen', { size: 'sm', iconName: 'doc' })}${link(g.path, 'Zum Ratgeber')}</div>
        </div>
      </article>`;

function guideIndex() {
  const coll = COLLECTIONS.ratgeber;
  const cfg = INDEX.ratgeber;
  const crumbs = [['Start', '/'], ['Ratgeber &amp; Vorlagen', coll.base]];
  // Reihenfolge der Zielgruppen wie auf der Startseite
  const list = [...GUIDES].sort((a, b) => PRODUCTS.indexOf(APPS[a.app]) - PRODUCTS.indexOf(APPS[b.app]) || (a.order ?? 99) - (b.order ?? 99));
  return {
    path: coll.base,
    title: cfg.title,
    description: cfg.description,
    priority: 0.8,
    lastmod: list.map((g) => g.updated).sort().pop(),
    breadcrumbs: [['Start', '/'], ['Ratgeber & Vorlagen', coll.base]],
    jsonld: [{ ...cfg.ld(list), url: `${SITE.url}${coll.base}`, inLanguage: 'de-DE' }],
    body: `
<section class="phero phero--compact" aria-labelledby="page-title">
  <div class="wrap phero__inner">
    ${breadcrumbs(crumbs)}
    <h1 id="page-title" class="phero__title">${cfg.h1}</h1>
    <p class="lead" style="max-width:40em">${cfg.lead}</p>
    <nav class="jump" aria-label="Inhalt dieser Seite"><ul><li><a href="#vorlagen">PDF-Vorlagen</a></li><li><a href="#ratgeber">Ratgeber</a></li><li><a href="#rechner">Online-Rechner</a></li></ul></nav>
  </div>
</section>
<section class="section section--alt" aria-labelledby="vorlagen">
  <div class="wrap">
    <h2 id="vorlagen" class="shead__title">Kostenlose PDF-Vorlagen</h2>
    <div class="dls">${list.filter((g) => g.download).map(downloadCard).join('')}</div>
  </div>
</section>
<section class="section" aria-labelledby="ratgeber">
  <div class="wrap">
    <h2 id="ratgeber" class="shead__title">Ratgeber</h2>
    <div class="fgrid gguides">${list.map((g) => guideCard(g)).join('')}</div>
  </div>
</section>
<section class="section section--alt" aria-labelledby="rechner">
  <div class="wrap calcs">
    <div><h2 id="rechner" class="shead__title">Online-Rechner für Bau und Renovierung</h2><p>Direkt im Browser rechnen, nichts wird gespeichert.</p>${link('/rechner/', 'Alle Rechner ansehen')}</div>
    <ul>${CALCULATORS.map((g) => `<li><a href="${g.path}">${icon(g.icon || 'calc')}<span><strong>${g.cardTitle || g.h1}</strong><small>${g.teaser}</small></span>${icon('arrow')}</a></li>`).join('')}</ul>
  </div>
</section>
`,
  };
}

export const guidePages = () => [guideIndex(), ...GUIDES.map(page)];
export const calculatorPages = () => [indexPage('rechner'), ...CALCULATORS.map(page)];
