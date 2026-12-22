import { SITE, APPS } from '../lib/site.mjs';
import { icon, btn, link, sectionHead, appIcon, appStatus, facts, faq, faqLd, featureGrid, breadcrumbs, playButton, ctaBand, shot, gallery, plans, qrHint, proTag, mark } from '../lib/ui.mjs';

const app = APPS.fewocockpit;
const crumbs = [['Start', '/'], ['Produkte', '/apps/'], [app.name, app.path]];

// Belegt durch den veröffentlichten Google-Play-Eintrag 1.0.1 (de-DE, 22. Dezember 2026), die Store-Screenshots
// und die Datenschutzerklärung FeWoCockpit (Stand 22. Dezember 2026)
const features = [
  ['calendar', 'Belegungsplan', 'Unterkünfte als Zeilen, Tage als Spalten: Ein Blick genügt, um zu sehen, ob die Woche ab dem 17. Juli noch frei ist. Freie Nächte zeigen Ihren Preis – praktisch am Telefon.'],
  ['flow', 'Wechseltage', 'Wer reist heute ab, wer kommt an, wann wird gereinigt? Abreise und Anreise treffen sich in einer Tageszelle, die Wochenleiste zeigt alle An- und Abreisen.'],
  ['user', 'Buchungen &amp; Gäste', 'Gast, Zeitraum, Erwachsene und Kinder eintragen, als Anfrage oder fest gebucht, mit Herkunft wie direkt, Telefon, Airbnb oder Booking.com. Die Buchungsbestätigung senden Sie per WhatsApp, E-Mail oder SMS.'],
  ['euro', 'Preise &amp; Zahlungen', 'Der Preis ergibt sich aus Übernachtung, Endreinigung, Kurtaxe und Nachlass. Anzahlung und Restzahlung erfassen Sie direkt; offene Beträge sehen Sie auf einen Blick, am Anreisetag mit Hinweis.'],
  ['layers', `Portal-Kalender${proTag()}`, 'Belegte und gesperrte Zeiten aus Airbnb, Booking.com, FeWo-direkt/Vrbo und anderen Portalen per iCal-Link übernehmen – nur lesend, beim Öffnen der App und auf Knopfdruck.'],
  ['chart', `Einnahmen &amp; Reinigung${proTag()}`, 'Einnahmen je Monat und Unterkunft, Auslastung und eine Quartalsauswertung für Kurtaxe oder Übernachtungssteuer. Dazu die Reinigungsplanung: wer reinigt, mit Erledigt-Haken.'],
];

const faqs = [
  ['Was ist kostenlos, was enthält Pro?', `Kostenlos verwalten Sie eine Unterkunft mit vollständigem Belegungskalender, Wechseltagen, Buchungen, Gästen, Zahlungen, Buchungsbestätigung und Sicherung. Pro schaltet mehrere Unterkünfte, Portal-Kalender, Einnahmen, Quartalsauswertung, Reinigungsplanung, Exporte und Saisonpreise frei – einmalig ${app.pricing.proPrice}, kein Abo.`],
  ['Ist Pro ein Abo?', `Nein. Pro ist ein einmaliger Kauf über Google Play. In Deutschland kostet Pro ${app.pricing.proPrice}; in anderen Ländern zeigt Google Play vor dem Kauf den Preis in Ihrer Währung.`],
  ['Brauche ich ein Konto oder Internet?', 'Ein Benutzerkonto ist nicht nötig. Internet brauchen Sie nur für den Kauf von Pro und für den Abruf der Portal-Kalender; alles andere funktioniert offline.'],
  ['Ist FeWoCockpit ein Channel-Manager?', 'Nein. FeWoCockpit übernimmt belegte Zeiträume und Sperren aus den iCal-Kalendern der Portale, schreibt aber nichts zurück und synchronisiert nicht in Echtzeit. Portale aktualisieren ihre Kalender mit Verzögerung; Doppelbuchungen lassen sich damit verringern, aber nicht ausschließen. Gastnamen und Preise liefern die Portale im Kalender meist nicht.'],
  ['Wie komme ich mit meinen Daten auf ein neues Gerät?', 'Über die Sicherung in der App: Sie speichern die Sicherungsdatei an einem Ort Ihrer Wahl und stellen sie auf dem neuen Gerät wieder her. Die automatische Android-Sicherung ist für FeWoCockpit ausgeschaltet. Pro stellen Sie über „Kauf wiederherstellen“ mit Ihrem Google-Konto wieder her.'],
  ['Kann ich mit FeWoCockpit die neue Übernachtungssteuer abrechnen?', 'Ab Version 1.0.1 berechnet FeWoCockpit feste Beträge pro Person und Nacht. Sie tragen den Satz Ihrer Gemeinde mit dem Datum ein, ab dem er gilt. Bei Aufenthalten über den Jahreswechsel rechnet jede Nacht mit dem Satz ihres Datums. Bereits gespeicherte Buchungen ändern sich erst, wenn Sie den neuen Satz dafür ausdrücklich übernehmen. Mit Pro erhalten Sie zusätzlich eine Quartalsauswertung, auch als CSV. Die Steueranmeldung bei der Gemeinde übernehmen Sie weiterhin selbst. Prozentuale Abgaben berechnet die App nicht. Fristen, Rechenbeispiele und eine Druckvorlage finden Sie im <a class="inline-link" href="/ratgeber/uebernachtungssteuer-ferienwohnung/">Ratgeber zur Übernachtungssteuer</a>.'],
  ['Ersetzt FeWoCockpit Buchhaltung, Rechnung oder Meldeschein?', 'Nein. FeWoCockpit ist Ihr Belegungsplan mit Buchungen und Zahlungen. Rechnungen, Buchhaltung und Meldescheine erledigen Sie weiterhin wie gewohnt.'],
  ['In welchen Sprachen gibt es die App?', 'Auf Deutsch, Englisch, Spanisch, Französisch, Italienisch, Polnisch, Portugiesisch, Türkisch und Arabisch – mit eigener Währung sowie passenden Zahlen- und Datumsformaten.'],
  ['Gibt es FeWoCockpit für das iPhone?', 'Nein. FeWoCockpit gibt es nur für Android, bei Google Play.'],
  ['Wo finde ich die Datenschutzerklärung?', `Die vollständige <a class="inline-link" href="${app.privacy}">Datenschutzerklärung für FeWoCockpit</a> ist jederzeit online abrufbar.`],
];

export default {
  path: app.path,
  title: 'FeWoCockpit – Belegungsplan für Ferienwohnungen',
  // Suchbegriffe vorn im Seitentitel (Store-Keywords: belegungsplan, ferienwohnung, vermieter)
  fullTitle: 'Belegungsplan-App für Ferienwohnungen – FeWoCockpit',
  description:
    'Belegungsplan, Buchungen, Gäste und Zahlungen für private Vermieter von Ferienwohnungen: FeWoCockpit für Android – lokal, ohne Konto, Pro als Einmalkauf ohne Abo.',
  theme: 'fewocockpit',
  priority: 0.9,
  breadcrumbs: crumbs,
  ogImage: { src: '/assets/img/apps/fw-feature.jpg', w: 1024, h: 500, alt: 'FeWoCockpit – Vorstellungsgrafik' },
  jsonld: [
    {
      '@type': 'MobileApplication',
      name: app.name,
      operatingSystem: 'Android',
      applicationCategory: 'BusinessApplication',
      description: app.summary,
      url: `${SITE.url}${app.path}`,
      downloadUrl: app.play,
      installUrl: app.play,
      inLanguage: ['de', 'en', 'es', 'fr', 'it', 'pl', 'pt-BR', 'tr', 'ar'],
      image: `${SITE.url}${app.icon}`,
      screenshot: app.screenshots.map((_, i) => `${SITE.url}/assets/img/apps/fw-shot-${i + 1}-941.webp`),
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
      publisher: { '@id': `${SITE.url}/#organization` },
    },
    faqLd(faqs),
  ],
  body: `
<section class="phero prodhero" aria-labelledby="page-title">
  <div class="aura" aria-hidden="true"></div>
  <div class="wrap phero__inner">
    ${breadcrumbs(crumbs)}
    <aside class="notice" aria-label="Neue Vorschriften 2027 für Ferienwohnungen">
      ${icon('alert')}
      <div>
        <p class="notice__title">Neue Vorschriften 2027 für Ferienwohnungen</p>
        <p>Bielefeld, Hürth und Lahr führen eine Übernachtungssteuer ein, einige Städte verlangen eine Registrierungsnummer im Inserat. Ab Version 1.0.1 rechnet ${app.name} mit Sätzen, die ab einem bestimmten Datum gelten.</p>
      </div>
      ${btn('/ratgeber/uebernachtungssteuer-ferienwohnung/', 'Zum Ratgeber', { variant: 'secondary', size: 'sm' })}
    </aside>
    <div class="prodhero__grid">
      <div>
        <div class="prodhero__id">${appIcon(app, 72)}<div><span class="prodhero__cat">${app.category}</span>${appStatus(app)}</div></div>
        <h1 id="page-title" class="phero__title">Der Belegungsplan für Ihre Ferienwohnung.</h1>
        <p class="lead"><strong>${app.name}</strong> zeigt Buchungen, Gäste, Zahlungen und alle Wechseltage auf einen Blick – für private Vermieter mit einer oder wenigen Ferienwohnungen, Ferienhäusern oder Gästezimmern. Kostenlos für eine Unterkunft, Pro als Einmalkauf ohne Abo.</p>
        <p class="note" style="margin-top:22px">${icon('shield')}<span><strong>Ihre Daten bleiben bei Ihnen:</strong> Buchungs- und Gästedaten liegen nur auf Ihrem Gerät – kein Konto, keine Werbung, kein Tracking, keine Cloud.</span></p>
        <div class="actions">${playButton(app, { size: 'lg', campaign: 'produktseite' })}${btn(app.support, 'Hilfe & Support', { variant: 'secondary', size: 'lg' })}</div>
        ${qrHint(app)}
        <p class="maker">${mark(26)}<span>Eine App von <a href="/studio/">MP Digital Labs</a> aus Bielefeld</span></p>
      </div>
      <figure class="pshots">
        <div class="pshots__stage">
          <div class="rings" aria-hidden="true"></div>
          <div class="pshots__phone pshots__phone--a">${shot(app, 2, { sizes: '(max-width: 960px) 44vw, 250px', lazy: false })}</div>
          <div class="pshots__phone pshots__phone--b">${shot(app, 0, { sizes: '(max-width: 960px) 44vw, 250px', lazy: false })}</div>
        </div>
        <figcaption>${icon('play', 'ico--fill')}Original-Screenshots aus Google Play</figcaption>
      </figure>
    </div>
    <div class="factstrip" aria-label="Produktinformationen">${facts(app.facts)}</div>
  </div>
</section>

<section class="section" aria-labelledby="funktionen">
  <div class="wrap">
    ${sectionHead({
      index: '01',
      label: 'Funktionen',
      id: 'funktionen',
      title: 'Gemacht für Direktbuchungen.',
      lead: 'Für Vermieter, die viele Buchungen direkt bekommen – per Telefon, per E-Mail oder von Stammgästen – und den Überblick nicht in Tabellen und Papierkalendern suchen wollen.',
    })}
    ${featureGrid(features)}
  </div>
</section>

<section class="section night" aria-labelledby="einblicke">
  <div class="aura" aria-hidden="true"></div>
  <div class="wrap">
    ${sectionHead({
      index: '02',
      label: 'Einblicke',
      id: 'einblicke',
      title: 'So sieht die App aus.',
      lead: 'Die offiziellen Screenshots aus dem Google-Play-Eintrag, mit erfundenen Beispieldaten. Zum Vergrößern einfach antippen – mit den Pfeiltasten blättern Sie durch alle Bilder.',
    })}
  </div>
  <div class="wrap wrap--bleed">${gallery(app)}</div>
</section>

<section class="section section--alt" aria-labelledby="portale">
  <div class="wrap split">
    <div class="reveal">
      ${sectionHead({ index: '03', label: 'Buchungsportale', id: 'portale', title: 'Portal-Termine im eigenen Kalender.', cls: 'shead--stack' })}
      <div class="body-copy">
        <p>Mit Pro übernimmt ${app.name} belegte Zeiträume und Sperren aus den iCal-Kalendern von <strong>Airbnb, Booking.com, FeWo-direkt/Vrbo</strong> und anderen Portalen – beim Öffnen der App und auf Knopfdruck. Die App ruft die Kalender direkt beim Portal ab.</p>
        <p>Doppelbuchungen im eigenen Kalender verhindert die App. Überschneidungen mit importierten Portal-Terminen werden angezeigt.</p>
      </div>
    </div>
    <div class="reveal" style="--d:1">
      <p class="note">${icon('shield')}<span><strong>Kein Channel-Manager:</strong> ${app.name} liest die Portal-Kalender nur und synchronisiert nicht in Echtzeit. Portale aktualisieren ihre Kalender mit Verzögerung; Doppelbuchungen lassen sich damit verringern, aber nicht ausschließen. Gastnamen und Preise liefern die Portale im Kalender meist nicht.</span></p>
    </div>
  </div>
</section>

<section class="section" aria-labelledby="preise">
  <div class="wrap">
    ${sectionHead({
      index: '04',
      label: 'Kostenlos & Pro',
      id: 'preise',
      title: 'Eine Unterkunft kostenlos. Mehr mit Pro.',
      lead: 'Für eine Unterkunft ist FeWoCockpit kostenlos. Pro schaltet mehrere Unterkünfte und die aufgeführten Zusatzfunktionen frei – einmal bezahlen, kein Abo.',
    })}
    ${plans(app)}
  </div>
</section>

<section class="section section--alt" aria-labelledby="daten">
  <div class="wrap split">
    <div class="reveal">
      ${sectionHead({ index: '05', label: 'Datenschutz', id: 'daten', title: 'Buchungs- und Gästedaten bleiben bei Ihnen.', cls: 'shead--stack' })}
      <div class="body-copy">
        <p>${app.name} speichert alle Buchungs- und Gästedaten <strong>lokal auf Ihrem Gerät</strong>. Es gibt kein Konto, keine Werbung, kein Tracking und keinen eigenen Server von MP Digital Labs. Sicherungen speichern Sie selbst, wo Sie möchten.</p>
        <p>Internet braucht die App nur für den Kauf von Pro über Google Play und für den Abruf der Portal-Kalender. Die Google-Play-Bibliothek kann dabei technische Diagnosedaten an Google übertragen, keine Buchungs- oder Gästedaten.</p>
      </div>
      <div class="actions" style="margin-top:28px">${link(app.privacy, 'Datenschutzerklärung FeWoCockpit')}</div>
    </div>
    <div class="reveal" style="--d:1">
      <h2 class="h3" style="margin-bottom:12px">Häufige Fragen</h2>
      ${faq(faqs)}
    </div>
  </div>
</section>

${ctaBand({
  title: 'Den Belegungsplan immer dabei.',
  text: 'FeWoCockpit ist kostenlos bei Google Play erhältlich – für eine Unterkunft, Pro bei Bedarf einmalig ohne Abo. Fragen beantworten wir gern im Support-Bereich.',
  actions: `${playButton(app, { size: 'lg', campaign: 'produktseite' })}${btn(app.support, 'Zum Support', { variant: 'secondary', size: 'lg' })}`,
})}
`,
};
