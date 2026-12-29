import { SITE, APPS } from '../lib/site.mjs';
import { faqLd } from '../lib/ui.mjs';
import { body, faqs } from '../seiten/kabinenkasse.mjs';

const app = APPS.kabinenkasse;
const crumbs = [['Start', '/'], ['Produkte', '/apps/'], [app.name, app.path]];

export default {
  path: app.path,
  title: 'Kabinenkasse – Mannschaftskasse-App',
  // Suchbegriff „Mannschaftskasse“ im Seitentitel (Store-Titel: Kabinenkasse: Mannschaftskasse)
  fullTitle: 'Kabinenkasse: Mannschaftskasse-App ohne Konto und Abo',
  description:
    'Strafen eintragen, Zahlungen abhaken, Kassenstand sehen. Nur der Kassenwart braucht die App. Kostenlos für eine Mannschaft, für Android.',
  theme: 'kabinenkasse',
  priority: 0.9,
  breadcrumbs: crumbs,
  ogImage: { src: '/assets/img/og/kabinenkasse.jpg', w: 1200, h: 630, alt: 'Kabinenkasse: Die Mannschaftskasse, die nur einer installieren muss' },
  jsonld: [
    {
      '@type': 'MobileApplication',
      name: app.name,
      operatingSystem: 'Android',
      applicationCategory: 'SportsApplication',
      description: app.summary,
      url: `${SITE.url}${app.path}`,
      downloadUrl: app.play,
      installUrl: app.play,
      inLanguage: ['de', 'en', 'es', 'fr', 'it', 'pl', 'pt-BR', 'tr', 'ar'],
      image: `${SITE.url}${app.icon}`,
      screenshot: app.screenshots.map((_, i) => `${SITE.url}/assets/img/apps/kk-shot-${i + 1}-941.webp`),
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
      publisher: { '@id': `${SITE.url}/#organization` },
    },
    faqLd(faqs),
  ],
  stil: 'marke',
  bodyClass: 'pp',
  body,
};
