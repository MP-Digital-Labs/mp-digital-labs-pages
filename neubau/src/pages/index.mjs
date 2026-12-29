import { SITE } from '../lib/site.mjs';
import { body } from '../seiten/start.mjs';

export default {
  path: '/',
  title: 'MP Digital Labs – Software und Spiele aus Bielefeld',
  description:
    'Apps für Handwerk, Haushalt, Ferienwohnung und Verein: kostenlos starten, Pro einmalig kaufen, kein Abo. Entwickelt von MP Digital Labs in Bielefeld.',
  priority: 1.0,
  bodyClass: 'home',
  jsonld: [
    {
      '@type': 'WebSite',
      '@id': `${SITE.url}/#website`,
      name: SITE.name,
      url: `${SITE.url}/`,
      inLanguage: 'de-DE',
      publisher: { '@id': `${SITE.url}/#organization` },
    },
  ],
  stil: 'marke',
  body,
};
