import { APPS, PRICES_AS_OF, unavailableText } from '../lib/site.mjs';
import { icon, btn, link, sectionHead, breadcrumbs, appCard, appIcon, appStatus, allApps, allGames, ctaBand } from '../lib/ui.mjs';

const crumbs = [['Start', '/'], ['Produkte', '/apps/']];
const br = APPS.baurechner;
const vm = APPS.verbrauchsmonitor;
const ff = APPS.fuelandfortune;
const fw = APPS.fewocockpit;
const kk = APPS.kabinenkasse;
const sw = APPS.stampwright;
const ok = (t) => `${icon('check')}${t}`;

const principles = [
  ['target', 'Praxisnah', 'Funktionen entstehen aus konkreten Abläufen und nicht aus einer möglichst langen Feature-Liste.'],
  ['shield', 'Datensparsam', 'Wo es sinnvoll ist, bleiben Daten lokal auf dem Gerät und ein Konto ist nicht nötig.'],
  ['wrench', 'Wartbar', 'Produkte werden bewusst schlank gehalten, damit Stabilität und Weiterentwicklung nicht unter unnötiger Komplexität leiden.'],
];

export default {
  path: '/apps/',
  title: 'Produkte: Apps, Spiele und Windows-Software',
  description:
    br.available && vm.available
      ? 'Apps für Bau, Haushalt, Vermietung und Verein, dazu Fuel & Fortune – kostenlos bei Google Play. Stampwright für Windows ist in Qualitätssicherung.'
      : 'Alle Apps von MP Digital Labs im Überblick: BauRechner DE, VerbrauchsMonitor DE, FeWoCockpit, Kabinenkasse und Fuel & Fortune – mit kostenlosem Einstieg.',
  priority: 0.9,
  breadcrumbs: crumbs,
  jsonld: [
    {
      '@type': 'ItemList',
      name: 'Produkte von MP Digital Labs',
      itemListElement: [br, vm, fw, kk, ff, sw].map((a, i) => ({ '@type': 'ListItem', position: i + 1, url: `https://mp-digital-labs.de${a.path}`, name: a.name })),
    },
  ],
  body: `
<section class="phero phero--overlap" aria-labelledby="page-title">
  <div class="aura" aria-hidden="true"></div>
  <div class="wrap phero__inner">
    ${breadcrumbs(crumbs)}
    <p class="eyebrow"><span>Produktportfolio</span></p>
    <h1 id="page-title" class="phero__title">Klare Werkzeuge für konkrete Aufgaben.</h1>
    <p class="lead">Ohne unnötige Komplexität und mit einem Fokus auf verlässliche, verständliche Nutzung. ${
      [br, vm, fw, kk].every((a) => a.available)
        ? 'Alle vier Apps sind kostenlos bei Google Play erhältlich.'
        : [br, vm, fw, kk].map((a) => (a.available ? `${a.name} ist kostenlos bei Google Play erhältlich.` : unavailableText(a))).join(' ')
    } Dazu kommen das Aufbauspiel ${ff.short} und die Windows-Software ${sw.name}, derzeit in Qualitätssicherung.</p>
  </div>
</section>

<section class="section section--overlap" aria-label="Android-Apps">
  <div class="wrap">
    <div class="agrid agrid--2">${allApps().map((a) => appCard(a, { headingLevel: 2 })).join('')}</div>
  </div>
</section>

<section class="section" aria-labelledby="spiele">
  <div class="wrap">
    ${sectionHead({
      index: '01',
      label: 'Spiele',
      id: 'spiele',
      title: 'Ein Aufbauspiel zum Abschalten.',
      lead: 'Fuel &amp; Fortune: Idle Tycoon ist kostenlos bei Google Play erhältlich – ohne Zwangswerbung, mit freiwilligen Belohnungsvideos und optionalen In-App-Käufen ohne Abo.',
    })}
    <div class="agrid agrid--2">${allGames().map((a) => appCard(a, { headingLevel: 3 })).join('')}</div>
  </div>
</section>

<section class="section section--alt" aria-labelledby="vergleich">
  <div class="wrap">
    ${sectionHead({
      index: '01',
      label: 'Auf einen Blick',
      id: 'vergleich',
      title: 'Gleiche Haltung, unterschiedliche Aufgaben.',
      lead: 'Alle vier Apps folgen denselben Grundsätzen: lokale Daten, kein Konto, kostenloser Einstieg und ein einmaliger Kauf für Pro – ohne Abo.',
    })}
    <div class="table-wrap reveal">
      <table class="table table--wide">
        <caption class="sr-only">Vergleich der veröffentlichten Apps</caption>
        <thead>
          <tr><td></td><th scope="col">${br.name}<small>${br.category}</small></th><th scope="col">${vm.name}<small>${vm.category}</small></th><th scope="col">${fw.name}<small>${fw.category}</small></th><th scope="col">${kk.name}<small>${kk.category}</small></th></tr>
        </thead>
        <tbody>
          <tr><th scope="row">Wofür</th><td>Aufmaß, Berechnungen, Material, Kalkulation und Projektdokumentation</td><td>Zählerstände und Verbrauchsentwicklung für Strom, Gas, Wasser und Wärme</td><td>Belegungsplan, Buchungen, Gäste und Zahlungen für Ferienwohnungen</td><td>Strafen, Zahlungen und Kassenbuch für Mannschaft, Kegelclub und Stammtisch</td></tr>
          <tr><th scope="row">Plattform</th><td>Android · Google Play</td><td>Android · Google Play</td><td>Android · Google Play</td><td>Android · Google Play</td></tr>
          <tr><th scope="row">Datenspeicherung</th><td>${ok('lokal auf dem Gerät')}</td><td>${ok('lokal auf dem Gerät')}</td><td>${ok('lokal auf dem Gerät')}</td><td>${ok('lokal auf dem Gerät')}</td></tr>
          <tr><th scope="row">Benutzerkonto</th><td>${ok('nicht erforderlich')}</td><td>${ok('nicht erforderlich')}</td><td>${ok('nicht erforderlich')}</td><td>${ok('nicht erforderlich')}</td></tr>
          <tr><th scope="row">Kostenlos</th><td>ein aktives Projekt mit beliebig vielen Aufmaßen, alle 15 Rechner, Materialplanung, Kalkulation, Backup</td><td>bis zu 2 Zähler, Zählerstände, Erinnerungen, Backup</td><td>eine Unterkunft mit Belegungsplan, Wechseltagen, Buchungen, Zahlungen, Sicherung</td><td>eine Mannschaft mit beliebig vielen Spielern, Strafenkatalog, Zahlungen, Kassenbuch, Sicherung</td></tr>
          <tr><th scope="row">Pro</th><td>einmalig ${br.pricing.proPrice} · mehrere Projekte, PDF, CSV, Varianten, Budget</td><td>einmalig ${vm.pricing.proPrice} · unbegrenzt Zähler, Auswertungen, Tarife &amp; Kosten</td><td>einmalig ${fw.pricing.proPrice} · mehrere Unterkünfte, Portal-Kalender, Einnahmen, Exporte</td><td>einmalig ${kk.pricing.proPrice} · Erinnerungen, GiroCode, PDF-Bericht, mehrere Mannschaften</td></tr>
          <tr><th scope="row">Abo</th><td>${ok('kein Abo')}</td><td>${ok('kein Abo')}</td><td>${ok('kein Abo')}</td><td>${ok('kein Abo')}</td></tr>
          <tr><th scope="row">Mehr</th><td><a class="tlink" href="${br.path}">Zur Produktseite${icon('arrow')}</a></td><td><a class="tlink" href="${vm.path}">Zur Produktseite${icon('arrow')}</a></td><td><a class="tlink" href="${fw.path}">Zur Produktseite${icon('arrow')}</a></td><td><a class="tlink" href="${kk.path}">Zur Produktseite${icon('arrow')}</a></td></tr>
        </tbody>
      </table>
    </div>
    <p class="table-note">Preise laut Google Play in Deutschland, Stand ${PRICES_AS_OF} (${fw.name} und ${kk.name}: ${fw.pricing.asOf}). Die Abrechnung erfolgt über Google Play.${[br, vm, fw, kk]
      .filter((a) => !a.available)
      .map((a) => ` ${unavailableText(a)}`)
      .join('')}</p>
  </div>
</section>

<section class="section" aria-labelledby="vorschau">
  <div class="wrap">
    <div class="upcoming theme-stampwright">
      <div class="upcoming__id">${appIcon(sw, 72)}${appStatus(sw)}</div>
      <div><h2 id="vorschau" class="shead__title">${sw.name}: PDF-Software für Unternehmen</h2>
      <p>Ein Windows-Programm zum Schwärzen von PDF-Dokumenten, Stempeln von Anlagen und Nummerieren von Seiten, alles auf dem eigenen Rechner. Es ist in der Qualitätssicherung und noch nicht erhältlich.</p>
      <div class="actions">${btn(sw.path, 'Stampwright kennenlernen')}${link('/ratgeber/pdf-schwaerzen/', 'Ratgeber: PDF richtig schwärzen')}</div></div>
    </div>
  </div>
</section>

<section class="section section--line" aria-labelledby="prinzip">
  <div class="wrap">
    ${sectionHead({
      index: '02',
      label: 'Produktprinzip',
      id: 'prinzip',
      title: 'Nicht möglichst viel. Sondern genau das, was gebraucht wird.',
      lead: 'Jede App bekommt einen klaren Zweck, einen abgegrenzten Funktionsumfang und eine Bedienung, die ohne lange Einarbeitung verständlich bleibt.',
    })}
    <div class="principles principles--3">
      ${principles
        .map(
          ([ic, t, d], i) => `<div class="principle reveal" style="--d:${i}">
        <span class="principle__ico">${icon(ic)}</span>
        <h3 class="principle__title">${t}</h3>
        <p>${d}</p>
      </div>`
        )
        .join('')}
    </div>
  </div>
</section>

${ctaBand({
  title: 'Fragen zu einem unserer Produkte?',
  text: 'Im Support-Bereich finden Sie Antworten, Datenschutzinformationen und eine direkte Kontaktmöglichkeit.',
  actions: `${btn('/support/', 'Zum Support', { variant: 'primary', size: 'lg' })}${btn('/kontakt/', 'Kontakt', { variant: 'secondary', size: 'lg' })}`,
})}
`,
};
