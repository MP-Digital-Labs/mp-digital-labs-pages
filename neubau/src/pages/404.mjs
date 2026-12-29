import { btn, tl } from '../lib/marke.mjs';

export default {
  path: '/404.html',
  title: 'Seite nicht gefunden',
  description: 'Die angeforderte Seite wurde nicht gefunden.',
  noindex: true,
  stil: 'marke',
  body: `<section class="fehl" aria-labelledby="page-title"><div class="wrap"><h1 id="page-title">Diese Seite gibt es hier nicht.</h1><p class="lead">Der Link ist möglicherweise veraltet oder die Adresse wurde falsch eingegeben.</p><div class="acts">${btn('/', 'Zur Startseite')}${tl('/apps/', 'Alle Produkte')}${tl('/support/', 'Support')}</div></div></section>`,
};
