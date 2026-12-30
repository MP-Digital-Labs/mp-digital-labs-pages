// Rechtliche Seiten. Die Texte liegen unter src/legal/ (Impressum aus der bisherigen
// Website; Website-Datenschutzerklärung am 2. November 2026 nach Entfernung der
// Kontaktformulare angepasst; App-Datenschutzerklärungen je App-Version aktualisiert) und
// werden nur in das neue Layout eingebettet. URLs bleiben exakt erhalten.

import { APPS } from '../lib/site.mjs';
import { icon, breadcrumbs, appIcon, titleCls } from '../lib/ui.mjs';

const DOCS = [
  { key: 'impressum', path: '/impressum/', title: 'Impressum', h1: 'Impressum', nav: 'Impressum', noindex: false,
    description: 'Impressum von MP Digital Labs – Manuel Petersson, Bielefeld.' },
  { key: 'datenschutz', path: '/datenschutz.html', title: 'Datenschutz', h1: 'Datenschutzerklärung', nav: 'Datenschutz Website', noindex: false,
    description: 'Datenschutzhinweise für die Website von MP Digital Labs.' },
  { key: 'datenschutz-baurechner', path: '/datenschutz-baurechner.html', title: 'Datenschutzerklärung – BauRechner DE', h1: 'Datenschutzerklärung<br><span class="muted">BauRechner DE</span>', nav: 'Datenschutz BauRechner DE', noindex: true,
    description: 'Datenschutzerklärung für die Android-App BauRechner DE von MP Digital Labs.' },
  { key: 'datenschutz-verbrauchsmonitor', path: '/datenschutz-verbrauchsmonitor.html', title: 'Datenschutzerklärung – VerbrauchsMonitor Zählerstand', h1: 'Datenschutzerklärung<br><span class="muted">VerbrauchsMonitor Zählerstand</span>', nav: 'Datenschutz VerbrauchsMonitor Zählerstand', noindex: true,
    description: 'Datenschutzerklärung für die Android-App VerbrauchsMonitor Zählerstand von MP Digital Labs.' },
  { key: 'datenschutz-fuelandfortune', path: '/datenschutz-fuelandfortune.html', title: 'Datenschutzerklärung – Fuel & Fortune: Idle Tycoon', h1: 'Datenschutzerklärung<br><span class="muted">Fuel &amp; Fortune: Idle Tycoon</span>', nav: 'Datenschutz Fuel &amp; Fortune', noindex: true,
    description: 'Datenschutzerklärung für das Android-Spiel Fuel & Fortune: Idle Tycoon von MP Digital Labs.' },
  { key: 'datenschutz-fewocockpit', path: '/datenschutz-fewocockpit.html', title: 'Datenschutzerklärung – FeWoCockpit', h1: 'Datenschutzerklärung<br><span class="muted">FeWoCockpit</span>', nav: 'Datenschutz FeWoCockpit', noindex: true,
    description: 'Datenschutzerklärung für die Android-App FeWoCockpit von MP Digital Labs.' },
  { key: 'datenschutz-kabinenkasse', path: '/datenschutz-kabinenkasse.html', title: 'Datenschutzerklärung – Kabinenkasse', h1: 'Datenschutzerklärung<br><span class="muted">Kabinenkasse</span>', nav: 'Datenschutz Kabinenkasse', noindex: true,
    description: 'Datenschutzerklärung für die Android-App Kabinenkasse von MP Digital Labs.' },
  // Interne Test-App (nur interner Test-Track): nicht verlinkt (hidden), nicht in der Sitemap (noindex).
  { key: 'datenschutz-mpdl-idle-testapp', path: '/datenschutz-mpdl-idle-testapp.html', title: 'Datenschutzerklärung – MPDL Idle Testapp', h1: 'Datenschutzerklärung<br><span class="muted">MPDL Idle Testapp (intern)</span>', nav: 'Datenschutz MPDL Idle Testapp', noindex: true, hidden: true,
    description: 'Datenschutzerklärung für die interne Test-App MPDL Idle Testapp von MP Digital Labs.' },
  // Stampwright (GF-Freigabe F1, 22.12.2026): Adressen sind im Programm fest eingebaut und dürfen sich nicht ändern.
  // Bis zum Verkaufsstart nicht in der Website verlinkt (hidden) und nicht in der Sitemap (noindex).
  { key: 'datenschutz-stampwright', path: '/datenschutz-stampwright.html', title: 'Datenschutzhinweis – Stampwright', h1: 'Datenschutzhinweis – Stampwright', nav: 'Datenschutz Stampwright', noindex: true, hidden: true,
    description: 'Datenschutzhinweis für die Windows-App Stampwright und den Lizenzdienst von MP Digital Labs.' },
  { key: 'privacy-stampwright', path: '/privacy-stampwright.html', title: 'Privacy Notice – Stampwright', h1: 'Privacy Notice – Stampwright', nav: 'Privacy Notice Stampwright', noindex: true, hidden: true, lang: 'en',
    description: 'Privacy notice for the Windows app Stampwright and the MP Digital Labs license service.' },
  { key: 'lizenz-stampwright', path: '/lizenz-stampwright.html', title: 'Lizenzbedingungen für Stampwright', h1: 'Lizenzbedingungen für Stampwright', nav: 'Lizenzbedingungen Stampwright', noindex: true, hidden: true,
    description: 'Lizenzbedingungen für die Windows-App Stampwright von MP Digital Labs.' },
  { key: 'license-stampwright', path: '/license-stampwright.html', title: 'Stampwright License Terms', h1: 'Stampwright License Terms', nav: 'License Terms Stampwright', noindex: true, hidden: true, lang: 'en',
    description: 'License terms for the Windows app Stampwright by MP Digital Labs.' },
];

const HUB = '/rechtliches/';
const standOf = (raw) => (raw.match(/Stand: ([^-]+?) -->/) || [])[1]?.trim() ?? '';

// Übersicht „Rechtliches“: verweist nur auf veröffentlichte Texte. Den Stand liest sie aus den Dokumenten selbst.
// Nutzungs- und Lizenzbedingungen: Für kein Produkt liegt eine freigegebene Fassung vor (22.12.2026).
// Stampwright: Datenschutzhinweis und Lizenzbedingungen (DE/EN) erst nach rechtlicher Freigabe der GF unter
// src/legal/ ablegen, in DOCS eintragen und hier die Zeile ohne Link durch die Verweise ersetzen.
const PRODUCTS = [
  { title: 'Android-Apps', apps: [APPS.baurechner, APPS.verbrauchsmonitor, APPS.fewocockpit, APPS.kabinenkasse] },
  { title: 'Spiele', apps: [APPS.fuelandfortune] },
  { title: 'Windows-Software', apps: [APPS.stampwright] },
];
const row = ({ href, lead, title, text, stand }) => {
  const inner = `${lead}<span class="lawrow__text"><strong>${title}</strong><span>${text}</span></span>${stand ? `<span class="lawrow__stand">Stand ${stand}</span>` : ''}`;
  return `<li>${href ? `<a class="lawrow" href="${href}">${inner}${icon('arrow')}</a>` : `<div class="lawrow">${inner}</div>`}</li>`;
};
const hubCrumbs = [['Start', '/'], ['Rechtliches', HUB]];
const hub = {
  path: HUB,
  title: 'Rechtliches: Impressum und Datenschutz',
  description: 'Impressum, Datenschutzerklärung der Website und die Datenschutzerklärungen aller Produkte von MP Digital Labs auf einen Blick.',
  priority: 0.3,
  breadcrumbs: hubCrumbs,
  body: async (ctx) => {
    const stand = async (path) => standOf(await ctx.legal(DOCS.find((d) => d.path === path).key));
    const groups = await Promise.all(
      PRODUCTS.map(async ({ title, apps }) => `<div class="lawgroup">
        <h3 class="shelf__title">${title}</h3>
        <ul>${(
          await Promise.all(
            apps.map(async (app) =>
              row(
                app.privacy
                  ? { href: app.privacy, lead: appIcon(app, 44), title: app.name.replace('&', '&amp;'), text: 'Datenschutzerklärung', stand: await stand(app.privacy) }
                  : { lead: appIcon(app, 44), title: app.name, text: 'In Qualitätssicherung. Datenschutzhinweis und Lizenzbedingungen veröffentlichen wir mit der Produktfreigabe.' }
              )
            )
          )
        ).join('')}</ul>
      </div>`)
    );
    const mark = (name) => `<span class="lawrow__ico">${icon(name)}</span>`;
    return `
<section class="phero phero--compact" aria-labelledby="page-title">
  <div class="wrap phero__inner">
    ${breadcrumbs(hubCrumbs)}
    <h1 id="page-title" class="phero__title">Rechtliches</h1>
    <p class="lead phero__lead">Alle rechtlichen Angaben zur Website und zu unseren Produkten an einem Ort.</p>
  </div>
</section>
<section class="section section--alt" style="padding-top:clamp(2.5rem,4vw,4rem)">
  <div class="wrap law">
    <section aria-labelledby="unternehmen">
      <h2 id="unternehmen">Unternehmen und Website</h2>
      <ul>
        ${row({ href: '/impressum/', lead: mark('pin'), title: 'Impressum', text: 'Anbieter, Kontakt und Steuerangaben', stand: await stand('/impressum/') })}
        ${row({ href: '/datenschutz.html', lead: mark('shield'), title: 'Datenschutz der Website', text: 'Hosting, Kontakt per E‑Mail und Ihre Rechte', stand: await stand('/datenschutz.html') })}
      </ul>
    </section>
    <section aria-labelledby="produkte">
      <h2 id="produkte">Datenschutz der Produkte</h2>
      ${groups.join('')}
    </section>
  </div>
</section>
`;
  },
};

const pages = DOCS.map((doc) => {
  const crumbs = [['Start', '/'], ['Rechtliches', HUB], [doc.nav, doc.path]];
  return {
    path: doc.path,
    title: doc.title,
    description: doc.description,
    noindex: doc.noindex,
    priority: 0.3,
    breadcrumbs: crumbs,
    body: async (ctx) => {
      const raw = await ctx.legal(doc.key);
      const stand = standOf(raw);
      const lang = doc.lang ? ` lang="${doc.lang}"` : '';
      const html = raw.replace(/^<!--.*?-->\s*/s, '');
      return `
<section class="phero phero--compact" aria-labelledby="page-title">
  <div class="wrap phero__inner">
    ${breadcrumbs(crumbs)}
    <p class="eyebrow">Rechtliches</p>
    <h1 id="page-title"${lang} class="${titleCls(doc.h1)}" style="max-width:16em">${doc.h1}</h1>
  </div>
</section>
<section class="section section--alt" style="padding-top:clamp(2.5rem,4vw,4rem)">
  <div class="wrap legal">
    <aside class="legal__aside">
      ${stand ? `<p class="legal__stand"${lang}>${doc.lang === 'en' ? 'Last updated' : 'Stand'}: ${stand}</p>` : ''}
      <nav aria-label="Rechtliche Dokumente">
        <a href="${HUB}">Übersicht</a>
        ${DOCS.filter((d) => !d.hidden || d.key === doc.key).map((d) => `<a href="${d.path}"${d.key === doc.key ? ' aria-current="page"' : ''}>${d.nav}</a>`).join('')}
      </nav>
    </aside>
    <article class="prose"${lang}>
      ${html}
    </article>
  </div>
</section>
`;
    },
  };
});

export default [hub, ...pages];
