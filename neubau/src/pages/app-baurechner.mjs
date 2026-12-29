import { SITE, APPS } from '../lib/site.mjs';
import { faqLd } from '../lib/ui.mjs';
import { body, faqs } from '../seiten/baurechner.mjs';

const app = APPS.baurechner;
const crumbs = [['Start', '/'], ['Produkte', '/apps/'], [app.name, app.path]];

export default {
  path: app.path,
  title: 'BauRechner DE – App für Aufmaß & Kalkulation',
  description:
    'BauRechner DE bündelt Aufmaß, 15 Rechner, Materialplanung, Kosten und Projektdokumentation in einer Android-App für Bau und Handwerk – offline und ohne Konto.',
  theme: 'baurechner',
  priority: 0.9,
  breadcrumbs: crumbs,
  ogImage: { src: '/assets/img/og/baurechner.jpg', w: 1200, h: 630, alt: 'BauRechner DE: Vom Aufmaß bis zur Kalkulation' },
  jsonld: [
    {
      '@type': 'MobileApplication',
      name: app.name,
      operatingSystem: 'Android',
      applicationCategory: 'BusinessApplication',
      description: app.summary,
      url: `${SITE.url}${app.path}`,
      // Solange die App nicht bei Google Play erhältlich ist: kein Download-Link, Angebot nicht verfügbar
      ...(app.available ? { downloadUrl: app.play, installUrl: app.play } : {}),
      inLanguage: 'de',
      image: `${SITE.url}${app.icon}`,
      screenshot: app.screenshots.map((_, i) => `${SITE.url}/assets/img/apps/br-shot-${i + 1}-941.webp`),
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR', ...(app.available ? {} : { availability: 'https://schema.org/OutOfStock' }) },
      publisher: { '@id': `${SITE.url}/#organization` },
    },
    faqLd(faqs),
  ],
  stil: 'marke',
  bodyClass: 'pp',
  body,
};
