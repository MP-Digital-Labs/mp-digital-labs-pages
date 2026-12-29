import { SITE, APPS } from '../lib/site.mjs';
import { faqLd } from '../lib/ui.mjs';
import { body, faqs } from '../seiten/fewocockpit.mjs';

const app = APPS.fewocockpit;
const crumbs = [['Start', '/'], ['Produkte', '/apps/'], [app.name, app.path]];

export default {
  path: app.path,
  title: 'FeWoCockpit – Belegungsplan für Ferienwohnungen',
  // Suchbegriffe vorn im Seitentitel (Store-Keywords: belegungsplan, ferienwohnung, vermieter)
  fullTitle: 'Belegungsplan-App für Ferienwohnungen – FeWoCockpit',
  description:
    'Belegungsplan, Gäste, Zahlungen und Rechnungen für private Vermieter: FeWoCockpit für Android-Smartphones und Tablets. Pro einmal kaufen, kein Abo.',
  theme: 'fewocockpit',
  priority: 0.9,
  breadcrumbs: crumbs,
  ogImage: { src: '/assets/img/og/fewocockpit.jpg', w: 1200, h: 630, alt: 'FeWoCockpit: Der Belegungsplan für Ihre Ferienwohnung' },
  jsonld: [
    {
      '@type': 'MobileApplication',
      name: app.name,
      operatingSystem: 'Android',
      applicationCategory: 'BusinessApplication',
      description: app.summary,
      url: `${SITE.url}${app.path}`,
      downloadUrl: app.play,
      installUrl: app.play,
      inLanguage: ['de', 'en', 'es', 'fr', 'it', 'pl', 'pt-BR', 'tr', 'ar'],
      image: `${SITE.url}${app.icon}`,
      screenshot: [...app.screenshots.map((_, i) => `${SITE.url}/assets/img/apps/fw-shot-${i + 1}-941.webp`), ...[1, 2, 3].map((i) => `${SITE.url}/assets/img/apps/fw-tab-${i}-1600.webp`)],
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
      publisher: { '@id': `${SITE.url}/#organization` },
    },
    faqLd(faqs),
  ],
  stil: 'marke',
  bodyClass: 'pp',
  body,
};
