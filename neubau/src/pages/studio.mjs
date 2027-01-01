import { SITE, AUDIENCES, PRODUCTS, productKind } from '../lib/site.mjs';
import { icon, esc, btn, link, breadcrumbs, ctaBand, appIcon } from '../lib/ui.mjs';
import { logo } from '../lib/logo.mjs';

// Unternehmensvorstellung. Die Adresse /studio/ bleibt aus Gründen der Auffindbarkeit bestehen.
// Nur belegte Angaben: Impressum, Produktseiten, Datenschutzerklärungen. Keine Kundenstimmen, Zahlen oder
// Lebenslaufangaben ohne Freigabe der GF.
const crumbs = [['Start', '/'], ['Über uns', '/studio/']];

const count = (n, one, many) => `${['kein', 'ein', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn'][n] || n} ${n === 1 ? one : many}`;
const by = (kind) => PRODUCTS.filter((a) => a.kind === kind);

// Persönliche Worte des Inhabers (Entwurf vom 22.12.2026, nur mit bestätigtem Wortlaut veröffentlichen).
// Ein Porträtfoto kann später in der linken Spalte ergänzt werden.
const greeting = [
  'MP Digital Labs ist mein Unternehmen. Hier entstehen Programme für Aufgaben, die sonst auf Zetteln oder in Tabellen landen: ein Aufmaß, ein Zählerstand, eine Buchung, ein offener Betrag in der Mannschaftskasse.',
  'Mir ist wichtig, dass Sie vor dem Download wissen, was ein Programm kann, was es kostet und wo seine Grenzen liegen. Fehlt Ihnen etwas oder funktioniert etwas nicht wie erwartet, schreiben Sie mir.',
];

// Grundsätze, belegt durch Produktseiten und Datenschutzerklärungen
const commitments = [
  ['Preise stehen vor dem Download fest', 'Bei unseren vier Apps sehen Sie auf der Website, was kostenlos ist und was Pro einmalig kostet. Ein Abo gibt es nicht.', '/apps/', 'Produkte und Preise'],
  ['Ihre Daten bleiben bei Ihnen', 'Die vier Apps speichern Projekte, Zählerstände, Buchungen und Kassendaten auf Ihrem Gerät, ohne Benutzerkonto. Was beim Kauf oder Abruf übertragen wird, steht in der Datenschutzerklärung des Produkts.', '/rechtliches/', 'Datenschutz je Produkt'],
  ['Grenzen stehen auf der Produktseite', 'VerbrauchsMonitor kennzeichnet Schätzungen als Schätzungen. FeWoCockpit ist kein Channel-Manager. Bei Stampwright bleibt die eigene Sichtprüfung nötig. Das sagen wir vor dem Kauf, nicht danach.', '', ''],
  ['Sie erreichen uns direkt', `Ihre Nachricht geht ohne Formulardienst an uns und wird persönlich beantwortet. Telefonisch erreichen Sie uns unter <a class="inline-link nowrap" href="${SITE.phone.href}">${SITE.phone.label}</a>.`, '/kontakt/', 'Kontakt'],
];

const method = [
  ['Beobachten', 'Jedes Produkt beginnt bei einer konkreten Aufgabe aus dem Alltag, nicht bei einer Technologie.'],
  ['Reduzieren', 'Wir grenzen den Funktionsumfang bewusst ab, damit die Bedienung ohne Einarbeitung verständlich bleibt.'],
  ['Pflegen', 'Nach der Veröffentlichung geht die Arbeit weiter: Rückmeldungen auswerten, verbessern, stabil halten.'],
];

const company = [
  ['Inhaber', SITE.owner],
  ['Rechtsform', 'Einzelunternehmen'],
  ['Sitz', `${SITE.address.city}, ${SITE.address.country}`],
  ['Angebot', 'Ausschließlich eigene Softwareprodukte'],
  ['Vertrieb', 'Google Play'],
  ['Telefon', `<a href="${SITE.phone.href}">${SITE.phone.label}</a>`],
  ['E-Mail', `<a href="mailto:${SITE.email}">${SITE.email}</a>`],
];

export default {
  path: '/studio/',
  title: 'Über uns',
  description:
    'MP Digital Labs ist das inhabergeführte Softwareunternehmen von Manuel Petersson in Bielefeld: eigene Produkte, klare Preise, persönliche Antworten.',
  priority: 0.7,
  breadcrumbs: crumbs,
  jsonld: [{ '@type': 'AboutPage', name: 'Über uns – MP Digital Labs', url: `${SITE.url}/studio/`, inLanguage: 'de-DE', mainEntity: { '@id': `${SITE.url}/#organization` } }],
  body: `
<section class="phero" aria-labelledby="page-title">
  <div class="wrap phero__inner">
    ${breadcrumbs(crumbs)}
    <div class="phero__split">
      <div>
        <h1 id="page-title" class="phero__title">Eigene Software aus Bielefeld, persönlich verantwortet.</h1>
        <p class="lead">MP Digital Labs ist das inhabergeführte Softwareunternehmen von ${SITE.owner}. Wir entwickeln und vertreiben ausschließlich eigene Produkte: ${count(by(undefined).length, 'Android-App', 'Android-Apps')}, ${count(by('game').length, 'Aufbauspiel', 'Spiele')} und ${count(by('software').length, 'Windows-Programm', 'Windows-Programme')} in der Qualitätssicherung.</p>
      </div>
      <div class="brandstage">${logo('zeichen', 'hell')}</div>
    </div>
  </div>
</section>

<section class="section section--alt" aria-labelledby="inhaber">
  <div class="wrap lay-aside">
    <h2 id="inhaber" class="shead__title">Guten Tag, ich bin ${SITE.owner}.</h2>
    <div class="greeting">
      ${greeting.map((p) => `<p>${p}</p>`).join('')}
      <p class="greeting__sign"><strong>${SITE.owner}</strong>Inhaber von MP Digital Labs</p>
    </div>
  </div>
</section>

<section class="section" aria-labelledby="zusagen">
  <div class="wrap lay-aside">
    <div class="lay-aside__head"><h2 id="zusagen" class="shead__title">Worauf Sie sich verlassen können.</h2><p class="shead__lead" style="margin-top:18px">Vier Grundsätze, nach denen wir arbeiten.</p></div>
    <ul class="vlist vlist--plain">
      ${commitments.map(([t, d, href, label]) => `<li><h3>${t}</h3><p>${d}</p>${href ? link(href, label) : ''}</li>`).join('')}
    </ul>
  </div>
</section>

<section class="section section--alt" aria-labelledby="produkte">
  <div class="wrap">
    <h2 id="produkte" class="shead__title">Woran wir arbeiten.</h2>
    <div class="appline">
      ${AUDIENCES.flatMap((aud) => aud.products.map((a) => `<article class="appline__item">
        ${appIcon(a, 60)}
        <div><h3><a href="${a.path}">${esc(a.name)}</a></h3><p>${productKind(a)} für ${aud.label}${a.status === 'qa' ? ', in Qualitätssicherung' : ''}</p></div>
        ${icon('arrow')}
      </article>`)).join('')}
    </div>
  </div>
</section>

<section class="section" aria-labelledby="arbeitsweise">
  <div class="wrap">
    <div class="for-head"><h2 id="arbeitsweise" class="shead__title">So entsteht ein Produkt.</h2>${link('/arbeitsweise/', 'Arbeitsweise mit Beispielen')}</div>
    <ol class="trio">${method.map(([t, d]) => `<li><h3>${t}</h3><p>${d}</p></li>`).join('')}</ol>
  </div>
</section>

<section class="section section--alt" aria-labelledby="unternehmen">
  <div class="wrap lay-aside">
    <div><h2 id="unternehmen" class="shead__title">Das Unternehmen auf einen Blick.</h2><p style="margin-top:18px">${link('/impressum/', 'Vollständiges Impressum')}</p></div>
    <dl class="company">${company.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
  </div>
</section>

<section class="section" aria-labelledby="presse">
  <div class="wrap lay-aside">
    <h2 id="presse" class="shead__title">Für Redaktionen</h2>
    <div class="greeting"><p>MP Digital Labs ist ein Softwarestudio aus Bielefeld. Inhaber ${SITE.owner} entwickelt Android-Apps für Vermietung, Handwerk, Haushalt und Verein. Alle Pro-Versionen werden einmal gekauft, es gibt kein Abo und kein Benutzerkonto. Logo, App-Symbole und Bildschirmfotos senden wir auf Anfrage. Kontakt: <a class="inline-link" href="mailto:${SITE.email}">${SITE.email}</a>, <a class="inline-link nowrap" href="${SITE.phone.href}">${SITE.phone.label}</a>.</p></div>
  </div>
</section>

${ctaBand({
  title: 'Lernen wir uns kennen.',
  text: 'Ob Frage, Idee oder Hinweis zu einem Produkt: Wir freuen uns über Ihre Nachricht.',
  actions: btn('/kontakt/', 'Kontakt aufnehmen', { variant: 'primary', size: 'lg' }),
})}
`,
};
