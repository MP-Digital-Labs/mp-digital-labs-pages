// Seitengerüst: <head>, Header mit Navigation, Footer und strukturierte Daten.

import { SITE, APPS } from './site.mjs';
import { esc } from './ui.mjs';
import { logo } from './logo.mjs';

const abs = (p) => SITE.url + p;

export const orgLd = {
  '@type': 'Organization',
  '@id': `${SITE.url}/#organization`,
  name: SITE.name,
  url: `${SITE.url}/`,
  logo: `${SITE.url}/assets/img/logo-512.png`,
  description: SITE.description,
  email: SITE.email,
  telephone: SITE.phone.label,
  sameAs: SITE.social.map(([, url]) => url),
  founder: { '@type': 'Person', name: SITE.owner },
  address: {
    '@type': 'PostalAddress',
    streetAddress: SITE.address.street,
    postalCode: SITE.address.zip,
    addressLocality: SITE.address.city,
    addressCountry: SITE.address.countryCode,
  },
};

// Bereiche der Website: Businesssoftware, Alltagsanwendungen, Spiele
export const BEREICHE = [
  { id: 'business', label: 'Business', cls: 'b', apps: [APPS.fewocockpit, APPS.baurechner, APPS.stampwright] },
  { id: 'alltag', label: 'Alltag', cls: 'a', apps: [APPS.verbrauchsmonitor, APPS.kabinenkasse] },
  { id: 'spiele', label: 'Spiele', cls: 's', apps: [APPS.fuelandfortune] },
];
const KURZ = {
  fewocockpit: 'Ferienwohnungen vermieten',
  baurechner: 'Aufmaß, Material, Kalkulation',
  stampwright: 'PDF schwärzen, in Qualitätssicherung',
  verbrauchsmonitor: 'Strom, Gas, Wasser, Wärme',
  kabinenkasse: 'Mannschaftskasse führen',
  fuelandfortune: 'Neue Version in Entwicklung',
};
const LINKS = [
  ['Business', '/apps/#business'],
  ['Alltag', '/apps/#alltag'],
  ['Spiele', '/apps/#spiele'],
  ['Preise', '/apps/#preise'],
  ['Ratgeber', '/ratgeber/'],
  ['Support', '/support/'],
  ['Über uns', '/studio/'],
];
const bereichVon = (path) => {
  const b = BEREICHE.find((x) => x.apps.some((a) => a.path === path));
  if (b) return b.label;
  if (path.startsWith('/ratgeber/') || path.startsWith('/rechner/')) return 'Ratgeber';
  if (path === '/support/') return 'Support';
  if (path === '/studio/' || path === '/arbeitsweise/') return 'Über uns';
  return '';
};

const strich = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="${d}"/></svg>`;

function header(path) {
  const cur = bereichVon(path);
  const seite = (h) => (h === path ? ' aria-current="page"' : '');
  return `<a class="skip" href="#main">Zum Inhalt springen</a>
<header class="hd">
  <div class="hd__w">
    <a class="hd__b" href="/" aria-label="MP Digital Labs, zur Startseite">${logo('text', 'hell')}</a>
    <nav class="hd__n" aria-label="Hauptmenü">${LINKS.map(([l, h]) => `<a href="${h}"${h === path ? ' aria-current="page"' : l === cur ? ' aria-current="true"' : ''}>${l}</a>`).join('')}</nav>
    <a class="hd__k" href="/kontakt/"${seite('/kontakt/')}>Kontakt</a>
    <button class="hd__m" type="button" aria-expanded="false" aria-controls="menue"><span class="auf">${strich('M3 7h18M3 13h18M3 19h18')}Menü</span><span class="zu">${strich('M5 5l14 14M19 5L5 19')}Schließen</span></button>
  </div>
  <nav class="mn" id="menue" aria-label="Menü" hidden>
    <div class="mn__gs">${BEREICHE.map((b) => `<div class="mn__g mn__g--${b.cls}"><h2>${b.label}</h2><ul class="mn__p">${b.apps
      .map((a) => `<li><a href="${a.path}"${seite(a.path)}><img src="${a.icon}" width="44" height="44" alt="" loading="lazy"><span>${esc(a.short === 'Fuel & Fortune' ? a.short : a.name)}<small>${KURZ[a.key]}</small></span></a></li>`)
      .join('')}</ul></div>`).join('')}</div>
    <ul class="mn__l">${[['Alle Produkte und Preise', '/apps/'], ['Ratgeber und Vorlagen', '/ratgeber/'], ['Online-Rechner', '/rechner/'], ['Support', '/support/'], ['Über uns', '/studio/']]
      .map(([l, h]) => `<li><a href="${h}"${seite(h)}>${l}</a></li>`).join('')}</ul>
    <div class="mn__k"><a href="/kontakt/">Kontakt aufnehmen</a><a href="${SITE.phone.href}">${SITE.phone.label}</a></div>
  </nav>
</header>`;
}

function footer() {
  const col = (title, links, extra = '') => `<div><h2>${title}</h2><ul>${links.map(([l, h]) => `<li><a href="${h}">${l}</a></li>`).join('')}</ul>${extra}</div>`;
  const social = `<p class="ft__s">${SITE.social.map(([l, h]) => `<a href="${h}" rel="me noopener">${l}</a>`).join(' ')}</p>`;
  const apps = (...k) => k.map((x) => [esc(APPS[x].key === 'fuelandfortune' ? APPS[x].short : APPS[x].name), APPS[x].path]);
  return `<footer class="ft"><div class="ft__w">
  <div class="ft__g">
    <div><a class="ft__m" href="/" aria-label="MP Digital Labs, zur Startseite">${logo('text', 'dunkel')}</a></div>
    ${col('Business', apps('fewocockpit', 'baurechner', 'stampwright'))}
    ${col('Alltag und Spiele', apps('verbrauchsmonitor', 'kabinenkasse', 'fuelandfortune'))}
    ${col('Wissen und Hilfe', [['Ratgeber', '/ratgeber/'], ['PDF-Vorlagen', '/ratgeber/#vorlagen'], ['Online-Rechner', '/rechner/'], ['Support', '/support/']])}
    ${col('Unternehmen', [['Über uns', '/studio/'], ['Arbeitsweise', '/arbeitsweise/'], ['Kontakt', '/kontakt/']], social)}
    ${col('Rechtliches', [['Impressum', '/impressum/'], ['Datenschutz', '/datenschutz.html'], ['Datenschutz der Produkte', '/rechtliches/#produkte'], ['Alle Rechtstexte', '/rechtliches/']])}
  </div>
  <div class="ft__b"><span>© ${SITE.year} ${SITE.name}, ${SITE.owner}, ${SITE.address.city}</span><span>Keine Cookies. Kein Tracking.</span></div>
</div></footer>`;
}


// Zwei Seitenarten: 'marke' (Startseite, Produkte) und 'inhalt' (Ratgeber, Rechner, Support, Unternehmen, Rechtstexte)
const STILE = {
  marke: { css: ['rahmen', 'marke'], js: ['rahmen', 'marke'] },
  inhalt: { css: ['rahmen', 'inhalt'], js: ['rahmen', 'site'] },
};

export function layout({
  path,
  title,
  fullTitle: fullTitleOverride = '',
  description,
  body,
  theme = '',
  noindex = false,
  jsonld = [],
  breadcrumbs = null,
  ogType = 'website',
  assetVersion = '',
  bodyClass = '',
  ogImage = null,
  scripts = [],
  stil = 'inhalt',
  css = [],
  js = [],
}) {
  // fullTitle: vollständiger Seitentitel ohne Zusatz „– MP Digital Labs“ (für Suchbegriffe im Titel)
  const fullTitle = fullTitleOverride || (path === '/' ? title : `${title} – ${SITE.name}`);
  const canonical = abs(path);
  const graph = [orgLd, ...jsonld];
  if (breadcrumbs) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbs.map(([name, href], i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name,
        item: abs(href),
      })),
    });
  }
  const ld = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
  const v = assetVersion ? `?v=${assetVersion}` : '';

  return `<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<script>document.documentElement.classList.add('js')</script>
<title>${esc(fullTitle)}</title>
<meta name="description" content="${esc(description)}">
${noindex ? '<meta name="robots" content="noindex, follow">' : '<meta name="robots" content="index, follow">'}
<link rel="canonical" href="${canonical}">
<meta name="color-scheme" content="light">
<meta name="theme-color" content="#ffffff">
<meta property="og:type" content="${ogType}">
<meta property="og:locale" content="${SITE.locale}">
<meta property="og:site_name" content="${SITE.name}">
<meta property="og:title" content="${esc(fullTitle)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${SITE.url}${ogImage?.src ?? '/assets/img/og/start.jpg'}">
<meta property="og:image:width" content="${ogImage?.w ?? 1200}">
<meta property="og:image:height" content="${ogImage?.h ?? 630}">
<meta property="og:image:alt" content="${esc(ogImage?.alt ?? 'MP Digital Labs – Software und Spiele aus eigener Entwicklung')}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.ico?v=2027" sizes="16x16 32x32 48x48">
<link rel="icon" href="/assets/img/icon-192.png?v=2027" type="image/png" sizes="192x192">
<link rel="apple-touch-icon" href="/assets/img/apple-touch-icon.png?v=2027">
<link rel="manifest" href="/site.webmanifest">
<link rel="preload" href="/assets/fonts/SchibstedGrotesk-Variable-latin.woff2" as="font" type="font/woff2" crossorigin>
${[...STILE[stil].css, ...css].map((n) => `<link rel="stylesheet" href="/assets/css/${n}.css${v}">`).join('\n')}
${[...STILE[stil].js, ...js].map((n) => `<script src="/assets/js/${n}.js${v}" defer></script>`).join('\n')}
${scripts.map((src) => `<script type="module" src="${src}${v}"></script>
`).join('')}<script type="application/ld+json">${ld}</script>
</head>
<body class="${[theme && `theme-${theme}`, bodyClass].filter(Boolean).join(' ')}">
${header(path)}
<main id="main" tabindex="-1">
${body}
</main>
${footer()}
</body>
</html>
`;
}
