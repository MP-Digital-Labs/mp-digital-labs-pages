import { SITE, APPS } from '../lib/site.mjs';
import { faqLd } from '../lib/ui.mjs';
import { body, faqs } from '../seiten/fuelandfortune.mjs';

const app = APPS.fuelandfortune;
const paused = !app.available;
const storeUrl = `https://play.google.com/store/apps/details?id=${app.packageId}`;
const crumbs = [['Start', '/'], ['Produkte', '/apps/'], [app.name, app.path]];

export default {
  path: app.path,
  title: 'Fuel & Fortune: Idle Tycoon – Tankstellen-Aufbauspiel',
  fullTitle: 'Fuel & Fortune: Idle Tycoon – Tankstellen-Aufbauspiel',
  description: paused
    ? `${app.pause.title} Eine neue Spielgeneration des Tankstellen-Aufbauspiels für Android befindet sich in Entwicklung. ${app.pause.state}`
    : 'Fuel & Fortune: Idle Tycoon ist ein entspanntes Tankstellen-Aufbauspiel für Android – kostenlos, ohne Zwangswerbung, optionale In-App-Käufe ohne Abo.',
  theme: 'fuelandfortune',
  priority: 0.9,
  breadcrumbs: crumbs,
  ogImage: { src: '/assets/img/og/fuel-and-fortune.jpg', w: 1200, h: 630, alt: 'Fuel & Fortune wird größer! Neue Version in Entwicklung' },
  jsonld: [
    {
      '@type': 'MobileApplication',
      name: app.name,
      operatingSystem: 'Android',
      applicationCategory: 'GameApplication',
      applicationSubCategory: 'Simulation',
      description: app.summary,
      url: `${SITE.url}${app.path}`,
      ...(paused ? {} : { downloadUrl: storeUrl, installUrl: storeUrl }),
      inLanguage: ['de', 'en', 'es', 'pt-BR', 'fr', 'it', 'pl', 'tr', 'ar'],
      image: `${SITE.url}${app.icon}`,
      screenshot: app.screenshots.map((_, i) => `${SITE.url}/assets/img/apps/ff-shot-${i + 1}-941.webp`),
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR', ...(paused ? { availability: 'https://schema.org/OutOfStock' } : {}) },
      publisher: { '@id': `${SITE.url}/#organization` },
    },
    faqLd(faqs),
  ],
  stil: 'marke',
  bodyClass: 'pp',
  body,
};
