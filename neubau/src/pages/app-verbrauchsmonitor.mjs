import { SITE, APPS } from '../lib/site.mjs';
import { faqLd } from '../lib/ui.mjs';
import { body, faqs } from '../seiten/verbrauchsmonitor.mjs';

const app = APPS.verbrauchsmonitor;
const crumbs = [['Start', '/'], ['Produkte', '/apps/'], [app.name, app.path]];

export default {
  path: app.path,
  title: 'VerbrauchsMonitor Zählerstand – Zählerstände & Verbrauch',
  // Suchbegriffe vorn im Seitentitel (Entwurf E3, MA-24)
  fullTitle: 'Zählerstände-App für Strom, Gas & Wasser – VerbrauchsMonitor',
  description:
    'Zählerstände für Strom, Gas, Wasser und Wärme erfassen, den Verbrauch im Blick behalten: VerbrauchsMonitor Zählerstand für Android, kostenlos, ohne Konto.',
  theme: 'verbrauchsmonitor',
  priority: 0.9,
  breadcrumbs: crumbs,
  ogImage: { src: '/assets/img/og/verbrauchsmonitor.jpg', w: 1200, h: 630, alt: 'VerbrauchsMonitor Zählerstand: Zählerstände erfassen, Verbrauch verstehen' },
  jsonld: [
    {
      '@type': 'MobileApplication',
      name: app.name,
      operatingSystem: 'Android',
      applicationCategory: 'UtilitiesApplication',
      description: app.summary,
      url: `${SITE.url}${app.path}`,
      downloadUrl: app.play,
      installUrl: app.play,
      inLanguage: 'de',
      image: `${SITE.url}${app.icon}`,
      screenshot: app.screenshots.map((_, i) => `${SITE.url}/assets/img/apps/vm-shot-${i + 1}-941.webp`),
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
      publisher: { '@id': `${SITE.url}/#organization` },
    },
    faqLd(faqs),
  ],
  stil: 'marke',
  bodyClass: 'pp',
  body,
};
