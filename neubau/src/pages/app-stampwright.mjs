import { SITE, APPS } from '../lib/site.mjs';
import { faqLd } from '../lib/ui.mjs';
import { body, faqs } from '../seiten/stampwright.mjs';

const app = APPS.stampwright;
const crumbs = [['Start', '/'], ['Produkte', '/apps/'], [app.name, app.path]];

export default {
  path: app.path,
  title: 'Stampwright: PDF schwärzen und stempeln',
  fullTitle: 'Stampwright: PDF schwärzen, stempeln, nummerieren',
  description:
    'Windows-Software von MP Digital Labs für Kanzleien, Unternehmen und Verwaltungen: PDF schwärzen, Anlagen stempeln, Bates-Nummern. In Qualitätssicherung.',
  theme: 'stampwright',
  priority: 0.8,
  lastmod: '2026-12-22',
  breadcrumbs: crumbs,
  ogImage: { src: '/assets/img/og/stampwright.jpg', w: 1200, h: 630, alt: 'Stampwright: PDF schwärzen, Anlagen stempeln, Seiten nummerieren. In Qualitätssicherung' },
  jsonld: [
    {
      '@type': 'SoftwareApplication',
      name: app.name,
      operatingSystem: app.os,
      applicationCategory: 'BusinessApplication',
      description: app.summary,
      creativeWorkStatus: 'In Qualitätssicherung, noch nicht erhältlich',
      url: `${SITE.url}${app.path}`,
      inLanguage: ['de', 'en'],
      image: `${SITE.url}${app.icon}`,
      publisher: { '@id': `${SITE.url}/#organization` },
      audience: { '@type': 'BusinessAudience', name: 'Kanzleien, Unternehmen, Verwaltungen und Selbstständige' },
    },
    faqLd(faqs),
  ],
  stil: 'marke',
  bodyClass: 'pp',
  css: ['dokument'],
  js: ['site'],
  body,
};
