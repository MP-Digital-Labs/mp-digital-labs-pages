import { SITE, APPS, unavailableText, playUrl } from '../lib/site.mjs';
import { icon, esc, btn, sectionHead, breadcrumbs, appIcon, faq, mailto, mailCard } from '../lib/ui.mjs';

const crumbs = [['Start', '/'], ['Support', '/support/']];
const br = APPS.baurechner;
const vm = APPS.verbrauchsmonitor;
const ff = APPS.fuelandfortune;
const fw = APPS.fewocockpit;
const kk = APPS.kabinenkasse;

const cards = [
  {
    app: br,
    text: 'Fragen zu Projekten, Aufmaß, Berechnungen, Pro-Funktionen, Backup oder Export.',
    faqs: [
      ['Brauche ich ein Benutzerkonto?', 'Nein. Für die Nutzung der Kernfunktionen ist kein Benutzerkonto bei MP Digital Labs erforderlich.'],
      ['Funktioniert die App ohne Internet?', 'Projektarbeit, Berechnungen und lokale Datenspeicherung funktionieren offline. Für Google-Play-Käufe und deren Prüfung kann eine Verbindung erforderlich sein.'],
      ['Wie viele Projekte kann ich kostenlos anlegen?', 'Kostenlos führen Sie ein aktives Projekt mit beliebig vielen Aufmaßen. Löschen Sie es, können Sie wieder ein neues anlegen. Mehrere Projekte gleichzeitig sind mit BauRechner Pro möglich; vorhandene Projekte bleiben immer bearbeitbar.'],
    ],
  },
  {
    app: vm,
    text: 'Fragen zu Zählern, Messwerten, Kosten, Erinnerungen, Pro-Funktionen oder Datensicherung.',
    faqs: [
      ['Welche Zähler kann ich verwalten?', 'Strom, Gas, Wasser sowie Wärme beziehungsweise Heizung. In der kostenlosen Basis sind bis zu zwei Zähler möglich.'],
      ['Sind die Kostenwerte eine exakte Abrechnung?', 'Nein. Die Kostenanalyse (Pro) berechnet nachvollziehbare Schätzungen auf Basis Ihrer Eingaben und ersetzt keine Abrechnung des Versorgers.'],
      ['Wie sichere ich meine Daten?', 'Über die lokale Backup-Funktion. Speicherort und Datei wählen Sie selbst über den Dateidialog des Systems.'],
    ],
  },
  {
    app: fw,
    text: 'Fragen zu Belegungsplan, Buchungen, Zahlungen, Portal-Kalendern, Pro oder Sicherung.',
    faqs: [
      ['Warum kann ich keine weitere Buchung anlegen?', 'In der kostenlosen Version sind bis zu fünf laufende Buchungen möglich. Laufend sind Anfragen und feste Buchungen, deren Abreise noch bevorsteht. Eine neue Buchung legen Sie an, sobald ein Aufenthalt vorbei ist, eine Buchung storniert wird oder Sie Pro freischalten. Alle vorhandenen Daten bleiben nutzbar.'],
      ['Warum fehlen Portal-Buchungen im Belegungsplan?', 'Portale wie Airbnb oder Booking.com aktualisieren ihre iCal-Kalender mit Verzögerung. FeWoCockpit ruft sie beim Öffnen der App und auf Knopfdruck ab; den Stand des letzten Abrufs zeigt der Belegungsplan an. Die Portal-Kalender sind Teil von Pro.'],
      ['Wie stelle ich Pro nach einer Neuinstallation wieder her?', 'Über „Kauf wiederherstellen“ auf der Pro-Seite der App, mit dem Google-Konto, mit dem Sie Pro gekauft haben.'],
      ['Wie sichere ich meine Daten?', 'Über die Sicherung in der App. Den Speicherort wählen Sie selbst über die Dateiauswahl des Systems; die automatische Android-Sicherung ist für FeWoCockpit ausgeschaltet.'],
    ],
  },
  {
    app: kk,
    text: 'Fragen zu Strafenkatalog, Zahlungen, Erinnerungen, GiroCode, Pro oder Sicherung.',
    faqs: [
      ['Muss das Team die App installieren?', 'Nein. Nur der Kassenwart braucht Kabinenkasse. Erinnerungen verschicken Sie selbst, zum Beispiel per WhatsApp.'],
      ['Wie stelle ich Pro nach einer Neuinstallation wieder her?', 'Über „Wiederherstellen“ in der App, mit dem Google-Konto, mit dem Sie Pro gekauft haben.'],
      ['Wie gebe ich die Kasse weiter?', 'Über die Sicherung in der App. Sie speichern die Datei an einem Ort Ihrer Wahl; der neue Kassenwart stellt sie auf seinem Gerät wieder her. Pro bleibt an das Google-Konto des Käufers gebunden.'],
    ],
  },
  {
    app: ff,
    text: 'Fragen zu Spielstand, Belohnungsvideos, Käufen oder Datenschutzeinstellungen.',
    faqs: [
      ['Muss ich Werbung ansehen?', 'Nein. Es gibt keine Banner und keine Werbeunterbrechungen. Ein Belohnungsvideo startet nur, wenn Sie es selbst auswählen; ohne Werbung bleibt das Spiel vollständig spielbar.'],
      ['Wo ändere ich meine Einwilligung zur Werbung?', 'Jederzeit im Spiel unter Profil → Einstellungen (Zahnrad) → Datenschutzeinstellungen.'],
      ['Werden meine Käufe wiederhergestellt?', 'Dauerhafte Käufe wie Premium-Tankwart und Offline-Erweiterung stellt das Spiel nach einer Neuinstallation automatisch über Ihr Google-Konto wieder her. Diamanten und Spielfortschritt sind Teil des Spielstands auf Ihrem Gerät.'],
    ],
  },
];

// Vorlage für Support-E-Mails: die drei Angaben aus „Vor dem Schreiben“
const supportMail = (appName = '') => ({
  subject: appName ? `Support: ${appName}` : 'Support-Anfrage – MP Digital Labs',
  // Zeilenumbrüche als CRLF (RFC 6068), damit alle Mailprogramme sie übernehmen
  body: ['App: ' + appName, 'App-Version: ', 'Android-Version und Gerät: ', '', 'Was ist passiert?', ''].join('\r\n'),
});

const tips = [
  ['phone', 'Welche App?', 'BauRechner DE, VerbrauchsMonitor DE, FeWoCockpit, Kabinenkasse oder Fuel & Fortune – und wenn möglich die installierte Version.'],
  ['flow', 'Was ist passiert?', 'Kurze Reihenfolge der Schritte: Was haben Sie gemacht, was erwartet und was ist stattdessen passiert?'],
  ['search', 'Welches Gerät?', 'Android-Version und Gerätemodell helfen bei Darstellungs- oder Systemproblemen.'],
];

export default {
  path: '/support/',
  title: 'Support',
  description: 'Hilfe, häufige Fragen und direkter Kontakt für BauRechner DE, VerbrauchsMonitor DE, FeWoCockpit, Kabinenkasse und Fuel & Fortune.',
  priority: 0.7,
  breadcrumbs: crumbs,
  jsonld: [
    {
      '@type': 'FAQPage',
      mainEntity: cards.flatMap((c) =>
        c.faqs.map(([q, a]) => ({ '@type': 'Question', name: `${c.app.name}: ${q}`, acceptedAnswer: { '@type': 'Answer', text: a } }))
      ),
    },
  ],
  body: `
<section class="phero phero--overlap" aria-labelledby="page-title">
  <div class="aura" aria-hidden="true"></div>
  <div class="wrap phero__inner">
    ${breadcrumbs(crumbs)}
    <p class="eyebrow"><span>Hilfe &amp; Kontakt</span></p>
    <h1 id="page-title" class="phero__title">Wobei können wir helfen?</h1>
    <p class="lead">Wählen Sie die passende App. Dort finden Sie die wichtigsten Antworten, Datenschutzinformationen und eine direkte Kontaktmöglichkeit.</p>
  </div>
</section>

<section class="section section--overlap" aria-label="Hilfe nach App">
  <div class="wrap support-cards">
    ${cards
      .map(
        ({ app, text, faqs }) => `<article class="scard scard--${app.key}" id="${app.key}">
      <div class="scard__head">${appIcon(app, 52)}<div><p class="acard__cat" style="margin:0">${app.category}</p><h2 class="scard__title">${app.name}</h2></div></div>
      <p>${text}${app.available ? '' : ` ${unavailableText(app)} Für Fragen zur bereits installierten App sind wir weiterhin erreichbar.`}</p>
      ${faq(faqs)}
      <div class="scard__links">
        ${btn(app.path, 'Produktseite', { variant: 'secondary', size: 'sm' })}
        ${btn(app.privacy, 'Datenschutz', { variant: 'secondary', size: 'sm', iconName: 'shield' })}
        ${app.available ? btn(playUrl(app, 'website'), 'Google Play', { variant: 'secondary', size: 'sm' }) : ''}
        <a class="btn btn--primary btn--sm" href="${mailto(SITE.email, supportMail(app.name))}"><span>Frage per E-Mail</span>${icon('mail')}</a>
      </div>
    </article>`
      )
      .join('')}
  </div>
</section>

<section class="section section--alt" aria-labelledby="tipps">
  <div class="wrap">
    ${sectionHead({
      index: '01',
      label: 'Vor dem Schreiben',
      id: 'tipps',
      title: 'Drei Angaben helfen meistens sofort.',
      lead: 'Damit nicht erst mehrere Rückfragen nötig sind, sind diese Informationen bei technischen Problemen besonders nützlich.',
    })}
    <div class="principles principles--3">
      ${tips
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

<section class="section" aria-labelledby="anfrage">
  <div class="wrap contact-grid">
    <div class="reveal">
      ${sectionHead({ index: '02', label: 'Direkter Kontakt', id: 'anfrage', title: 'Problem nicht gefunden?', cls: 'shead--stack' })}
      <p class="lead" style="font-size:1.0625rem">Schreiben Sie kurz, um welche App es geht und was genau passiert. Wir antworten per E-Mail.</p>
      <div class="contact-list" style="margin-top:32px">
        ${[br, vm, fw, kk, ff]
          .map((a) => `<a class="contact-item" href="${mailto(SITE.email, supportMail(a.name))}">${appIcon(a, 44)}<div><span>E-Mail mit Vorlage</span><strong>Support ${a.name}</strong></div></a>`)
          .join('')}
      </div>
    </div>
    <div class="reveal" style="--d:1">
      ${mailCard({
        email: SITE.email,
        id: 'support',
        title: 'Support per E-Mail',
        text: 'Der Button öffnet eine E-Mail mit einer kurzen Vorlage für App, Version und Gerät – so sind die wichtigsten Angaben gleich dabei.',
        ...supportMail(),
      })}
    </div>
  </div>
</section>
`,
};
