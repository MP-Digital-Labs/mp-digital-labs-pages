import { SITE, PRODUCTS } from '../lib/site.mjs';
import { body } from '../seiten/apps.mjs';

const crumbs = [['Start', '/'], ['Produkte', '/apps/']];

export default {
  path: '/apps/',
  title: 'Produkte: Apps, Spiele und Windows-Software',
  description:
    'Apps für Handwerker, Haushalte, Ferienwohnungsvermieter und Vereine, dazu ein Aufbauspiel und PDF-Software für Unternehmen. Mit Preisen und Leistungsumfang.',
  priority: 0.9,
  breadcrumbs: crumbs,
  jsonld: [
    {
      '@type': 'ItemList',
      name: 'Produkte von MP Digital Labs',
      itemListElement: PRODUCTS.map((a, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE.url}${a.path}`, name: a.name })),
    },
  ],
  stil: 'marke',
  body,
};
