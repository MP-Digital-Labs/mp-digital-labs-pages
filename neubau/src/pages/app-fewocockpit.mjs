import { SITE, APPS } from '../lib/site.mjs';
import { icon, btn, link, sectionHead, appIcon, appStatus, facts, faq, faqLd, featureGrid, breadcrumbs, playButton, ctaBand, checklist, shot, gallery, plans, qrHint, proTag, mark } from '../lib/ui.mjs';

const app = APPS.fewocockpit;
const crumbs = [['Start', '/'], ['Produkte', '/apps/'], [app.name, app.path]];

// Belegt durch App-Code 1.1.0+3 (87f9576), Store-Texte 1.1.0 (live seit 28. Dezember 2026) und die
// Datenschutzerklärung FeWoCockpit (Stand 27. Dezember 2026).

// Tablet-Ansicht im Querformat (2560 × 1440), Original wie im Google-Play-Eintrag 1.1.0
const tablet = (nr, alt, { sizes, lazy = true, cls = '' } = {}) =>
  `<img class="tabshot ${cls}" src="/assets/img/apps/fw-tab-${nr}-1600.webp" srcset="/assets/img/apps/fw-tab-${nr}-800.webp 800w, /assets/img/apps/fw-tab-${nr}-1600.webp 1600w" sizes="${sizes}" width="1600" height="900" alt="${alt}"${lazy ? ' loading="lazy"' : ''} decoding="async">`;

// OFFEN vor Veröffentlichung: Beide Videos nennen am Ende die alte Grenze (fünf laufende Buchungen) und müssen ersetzt werden.
// Videos aus dem Werbemittelpaket 1.1.0 (16:9, auf 1280 × 720 verkleinert): laden erst beim Abspielen
const video = (nr, file, label, caption) => `<figure class="vclip">
      <video controls playsinline preload="none" width="1280" height="720" poster="/assets/img/apps/fw-video-${nr}-1280.webp" aria-label="${label}">
        <source src="/assets/video/${file}" type="video/mp4">
        <a href="/assets/video/${file}">${label}</a>
      </video>
      <figcaption>${caption}</figcaption>
    </figure>`;

const features = [
  ['calendar', 'Belegungsplan', 'Unterkünfte als Zeilen, Tage als Spalten: Ein Blick genügt, um zu sehen, ob die Woche ab dem 17. Juli noch frei ist. Freie Nächte zeigen Ihren Preis, das hilft am Telefon.'],
  ['flow', 'Wechseltage', 'Wer reist heute ab, wer kommt an, wann wird gereinigt? Abreise und Anreise treffen sich in einer Tageszelle, die Wochenleiste zeigt alle An- und Abreisen.'],
  ['user', 'Buchungen &amp; Gäste', 'Gast, Zeitraum, Erwachsene und Kinder eintragen, als Anfrage oder fest gebucht, mit Herkunft wie direkt, Telefon, Airbnb oder Booking.com. Die Buchungsbestätigung senden Sie per WhatsApp, E-Mail oder SMS.'],
  ['euro', 'Preise &amp; Zahlungen', 'Der Preis ergibt sich aus Übernachtung, Endreinigung, Kurtaxe und Nachlass. Anzahlung und Restzahlung erfassen Sie direkt; offene Beträge sehen Sie auf einen Blick, am Anreisetag mit Hinweis.'],
  ['layers', `Portal-Kalender${proTag()}`, 'Belegte und gesperrte Zeiten aus Airbnb, Booking.com, FeWo-direkt/Vrbo und anderen Portalen per iCal-Link übernehmen – nur lesend, beim Öffnen der App und auf Knopfdruck.'],
  ['chart', `Einnahmen &amp; Reinigung${proTag()}`, 'Einnahmen je Monat und Unterkunft, Auslastung und eine Quartalsauswertung für Kurtaxe oder Übernachtungssteuer. Dazu die Reinigungsplanung: wer reinigt, mit Erledigt-Haken.'],
];

const faqs = [
  ['Was ist kostenlos, was enthält Pro?', `Kostenlos verwalten Sie eine Unterkunft mit insgesamt zwei Buchungen. Belegungskalender, Wechseltage, Gäste, Zahlungen, Buchungsbestätigung und Sicherung sind dabei. Pro hebt die Grenze auf und schaltet mehrere Unterkünfte, Rechnungen, Portal-Kalender, Einnahmen, Quartalsauswertung, Reinigungsplanung, Exporte und Saisonpreise frei. Pro kostet einmalig ${app.pricing.proPrice}, es gibt kein Abo.`],
  ['Welche Buchungen zählen für die kostenlose Version?', 'Jede Buchung, die Sie anlegen, auch Anfragen und nachgetragene Aufenthalte. Vergangene, stornierte und gelöschte Buchungen geben keinen Platz frei. Ab der dritten Buchung brauchen Sie Pro. Vorhandene Buchungen können Sie auch ohne Pro weiter ansehen, ändern und sichern.'],
  ['Ich nutze FeWoCockpit schon länger. Gilt die Grenze auch für mich?', 'Nein, wenn auf Ihrem Gerät schon Daten aus einer Version vor 1.1.0 gespeichert sind. Dann behalten Sie in der kostenlosen Version unbegrenzt viele Buchungen für eine Unterkunft. Nach einem Gerätewechsel oder einer Neuinstallation gilt das, sobald Sie Ihre Datensicherung einspielen. Haben Sie erst mit Version 1.1.0 begonnen, bleiben Ihre vorhandenen Buchungen nutzbar, zählen aber auf die zwei kostenlosen an. Mit Pro gibt es keine Grenze.'],
  ['Ist Pro ein Abo?', `Nein. Pro ist ein Lifetime-Kauf: Sie zahlen einmal über Google Play und nutzen die Pro-Funktionen dauerhaft, ohne Verlängerung und ohne laufende Kosten. In Deutschland kostet Pro ${app.pricing.proPrice}; in anderen Ländern zeigt Google Play vor dem Kauf den Preis in Ihrer Währung. Der Kauf ist an Ihr Google-Play-Konto gebunden und gilt auf Ihren Geräten mit demselben Konto.`],
  ['Läuft FeWoCockpit auf dem Tablet?', 'Ja, auf Android-Tablets mit eigener Ansicht: Im Querformat stehen Kalender und Buchung nebeneinander. Sie ist auch in der kostenlosen Version enthalten. Smartphone und Tablet gleicht die App nicht automatisch ab, weil Ihre Daten nur auf dem Gerät liegen. Auf ein anderes Gerät übertragen Sie sie mit der Sicherung.'],
  ['Brauche ich ein Konto oder Internet?', 'Ein Benutzerkonto ist nicht nötig. Internet brauchen Sie nur für den Kauf von Pro und für den Abruf der Portal-Kalender; alles andere funktioniert offline.'],
  ['Ist FeWoCockpit ein Channel-Manager?', 'Nein. FeWoCockpit übernimmt belegte Zeiträume und Sperren aus den iCal-Kalendern der Portale, schreibt aber nichts zurück und synchronisiert nicht in Echtzeit. Portale aktualisieren ihre Kalender mit Verzögerung; Doppelbuchungen lassen sich damit verringern, aber nicht ausschließen. Gastnamen und Preise liefern die Portale im Kalender meist nicht.'],
  ['Wie komme ich mit meinen Daten auf ein neues Gerät?', 'Über die Sicherung in der App: Sie speichern die Sicherungsdatei an einem Ort Ihrer Wahl und stellen sie auf dem neuen Gerät wieder her. Die automatische Android-Sicherung ist für FeWoCockpit ausgeschaltet. Pro stellen Sie über „Kauf wiederherstellen“ mit Ihrem Google-Konto wieder her.'],
  ['Kann ich mit FeWoCockpit die neue Übernachtungssteuer abrechnen?', 'Ja, wenn Ihre Gemeinde einen festen Betrag je Person und Nacht verlangt. Sie tragen den Satz Ihrer Gemeinde mit dem Datum ein, ab dem er gilt. Bei Aufenthalten über den Jahreswechsel rechnet jede Nacht mit dem Satz ihres Datums. Bereits gespeicherte Buchungen ändern sich erst, wenn Sie den neuen Satz dafür ausdrücklich übernehmen. Mit Pro erhalten Sie zusätzlich eine Quartalsauswertung, auch als CSV. Die Steueranmeldung bei der Gemeinde übernehmen Sie weiterhin selbst. Prozentuale Abgaben berechnet die App nicht. Fristen, Rechenbeispiele und eine Druckvorlage finden Sie im <a class="inline-link" href="/ratgeber/uebernachtungssteuer-ferienwohnung/">Ratgeber zur Übernachtungssteuer</a>.'],
  ['Kann ich mit FeWoCockpit Rechnungen schreiben?', 'Ja, mit Pro und für Vermietungen in Deutschland in Euro. Aus einer festen Buchung erstellen Sie eine Rechnung als PDF, mit fortlaufender Nummer und auf Wunsch mit eigenem Logo und Briefkopf, mit Umsatzsteuer oder als Kleinunternehmer. Bei einem Fehler stellen Sie ein Storno und eine neue Rechnung aus. E-Rechnungen erstellt die App nicht. Für andere Länder gibt es eine Aufenthaltsabrechnung als PDF ohne Steuerausweis.'],
  ['Ersetzt FeWoCockpit Buchhaltung oder Meldeschein?', 'Nein. FeWoCockpit ist Ihr Belegungsplan mit Buchungen und Zahlungen. Buchhaltung, Steuererklärungen und Meldescheine erledigen Sie weiterhin wie gewohnt. Eine Steuerberatung ersetzt die App nicht.'],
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
    'Belegungsplan, Gäste, Zahlungen und Rechnungen für private Vermieter: FeWoCockpit für Android-Smartphones und Tablets. Pro einmal kaufen, kein Abo.',
  theme: 'fewocockpit',
  priority: 0.9,
  breadcrumbs: crumbs,
  ogImage: { src: '/assets/img/apps/fw-og.jpg', w: 1280, h: 720, alt: 'FeWoCockpit auf Smartphone und Tablet: Buchungen, Gäste, Rechnungen, ein Cockpit' },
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
      screenshot: [...app.screenshots.map((_, i) => `${SITE.url}/assets/img/apps/fw-shot-${i + 1}-941.webp`), ...[1, 2, 3].map((i) => `${SITE.url}/assets/img/apps/fw-tab-${i}-1600.webp`)],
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
        <p>Bielefeld, Hürth und Lahr führen eine Übernachtungssteuer ein, einige Städte verlangen eine Registrierungsnummer im Inserat. ${app.name} rechnet mit festen Beträgen je Person und Nacht, die ab einem bestimmten Datum gelten.</p>
      </div>
      ${btn('/ratgeber/uebernachtungssteuer-ferienwohnung/', 'Zum Ratgeber', { variant: 'secondary', size: 'sm' })}
    </aside>
    <div class="prodhero__grid">
      <div>
        <div class="prodhero__id">${appIcon(app, 72)}<div><span class="prodhero__cat">${app.category}</span>${appStatus(app)}</div></div>
        <h1 id="page-title" class="phero__title">Der Belegungsplan für Ihre Ferienwohnung.</h1>
        <p class="lead"><strong>${app.name}</strong> zeigt privaten Vermietern Buchungen, Gäste, Zahlungen und alle Wechseltage auf einen Blick, auf dem Smartphone und auf dem Tablet. Rechnungen erstellen Sie mit Pro direkt aus der Buchung.</p>
        <p class="offerline">Kostenlos für eine Unterkunft mit insgesamt zwei Buchungen. <strong>Pro einmalig ${app.pricing.proPrice}, kein Abo.</strong></p>
        <p class="note" style="margin-top:22px">${icon('shield')}<span><strong>Ihre Daten bleiben bei Ihnen:</strong> Buchungs- und Gästedaten liegen nur auf Ihrem Gerät – kein Konto, keine Werbung, kein Tracking, keine Cloud.</span></p>
        <div class="actions">${playButton(app, { size: 'lg', campaign: 'produktseite' })}${btn(app.support, 'Hilfe & Support', { variant: 'secondary', size: 'lg' })}</div>
        ${qrHint(app)}
        <p class="maker">${mark(26)}<span>Eine App von <a href="/studio/">MP Digital Labs</a> aus Bielefeld</span></p>
      </div>
      <figure class="pshots pshots--tab">
        <div class="pshots__stage">
          <div class="rings" aria-hidden="true"></div>
          <div class="pshots__tab">${tablet(1, `${app.name} auf dem Tablet: Belegungsplan für drei Unterkünfte, darunter die heutigen und die nächsten Wechsel`, { sizes: '(max-width: 960px) 130vw, 760px', lazy: false })}</div>
          <div class="pshots__phone">${shot(app, 2, { sizes: '(max-width: 960px) 40vw, 210px', lazy: false })}</div>
        </div>
        <figcaption>Beispieldaten · mehrere Unterkünfte und Rechnungen mit Pro</figcaption>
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

<section class="section section--alt" aria-labelledby="rechnungen">
  <div class="wrap swrow">
    <div class="swrow__copy">
      ${sectionHead({ index: '02', label: 'Rechnungen', id: 'rechnungen', title: 'Aus der Buchung wird eine Rechnung.', cls: 'shead--stack' })}
      <p>Sie öffnen die Buchung, ergänzen die Anschrift und stellen die Rechnung aus. Übernachtung, Endreinigung und Kurtaxe stehen schon darin, die Rechnungsnummer zählt die App fortlaufend weiter.</p>
      ${checklist(['Eigener Briefkopf mit Logo, Farbe und Kontaktdaten', 'Mit Umsatzsteuer oder als Kleinunternehmer', 'Storno und neue Rechnung, falls etwas nicht stimmt', 'Als PDF teilen, zum Beispiel per E-Mail'])}
      <p class="finenote">Enthalten in Pro, für Vermietungen in Deutschland in Euro. <span class="nowrap">E-Rechnungen</span> erstellt die App nicht, eine Steuerberatung ersetzt sie nicht. Für andere Länder gibt es eine Aufenthaltsabrechnung als PDF ohne Steuerausweis.</p>
    </div>
    ${video(2, 'fewocockpit-rechnung.mp4', 'Video: Von der Buchung zur Rechnung in FeWoCockpit', 'Video, 16 Sekunden: von der Buchung zur fertigen Rechnung. Mit Musik, ohne Sprache.')}
  </div>
</section>

<section class="section tabsec" aria-labelledby="tablet">
  <div class="wrap">
    ${sectionHead({
      index: '03',
      label: 'Tablet',
      id: 'tablet',
      title: 'Links der Kalender, daneben die Buchung.',
      lead: 'Auf dem Tablet zeigt FeWoCockpit zwei Bereiche nebeneinander. Sie tippen einen Aufenthalt an und sehen Preis, Zahlungen und Rechnungen, ohne den Kalender zu verlassen. Diese Ansicht gehört auch zur kostenlosen Version.',
    })}
    <figure class="tabfig">${tablet(2, `${app.name} auf dem Tablet: links der Belegungsplan mit den heutigen Wechseln, rechts die geöffnete Buchung mit Preis und Zahlungen`, { sizes: '(max-width: 760px) 170vw, 1240px' })}<figcaption>Echte Ansicht der App mit Beispieldaten. Mehrere Unterkünfte und Rechnungen gehören zu Pro.</figcaption></figure>
  </div>
</section>

<section class="section night" aria-labelledby="einblicke">
  <div class="aura" aria-hidden="true"></div>
  <div class="wrap">
    ${sectionHead({
      index: '04',
      label: 'Einblicke',
      id: 'einblicke',
      title: 'So sieht die App aus.',
      lead: 'Erst der Überblick als Video, darunter die einzelnen Ansichten. Zum Vergrößern antippen, mit den Pfeiltasten blättern Sie durch alle Bilder.',
    })}
    ${video(1, 'fewocockpit-ueberblick.mp4', 'Video: FeWoCockpit im Überblick', 'Video, 27 Sekunden: Kalender, Zahlungen, Reinigung, Rechnungen, Einnahmen und Gäste, teils mit Pro. Mit Musik, ohne Sprache.')}
  </div>
  <div class="wrap wrap--bleed">${gallery(app)}</div>
</section>

<section class="section section--alt" aria-labelledby="portale">
  <div class="wrap split">
    <div class="reveal">
      ${sectionHead({ index: '05', label: 'Buchungsportale', id: 'portale', title: 'Portal-Termine im eigenen Kalender.', cls: 'shead--stack' })}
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
      index: '06',
      label: 'Kostenlos & Pro',
      id: 'preise',
      title: 'Kostenlos starten. Pro einmal kaufen.',
      lead: `Pro ist ein Lifetime-Kauf: Sie zahlen einmal ${app.pricing.proPrice} und nutzen die aufgeführten Pro-Funktionen dauerhaft. Kein Abo, keine Verlängerung, keine laufenden Kosten.`,
    })}
    ${plans(app)}
  </div>
</section>

<section class="section section--alt" aria-labelledby="daten">
  <div class="wrap split">
    <div class="reveal">
      ${sectionHead({ index: '07', label: 'Datenschutz', id: 'daten', title: 'Buchungs- und Gästedaten bleiben bei Ihnen.', cls: 'shead--stack' })}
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
  text: `FeWoCockpit laden Sie kostenlos bei Google Play, für eine Unterkunft mit insgesamt zwei Buchungen. Pro kaufen Sie bei Bedarf einmalig für ${app.pricing.proPrice}, ohne Abo. Fragen beantworten wir gern im Support-Bereich.`,
  actions: `${playButton(app, { size: 'lg', campaign: 'produktseite' })}${btn(app.support, 'Zum Support', { variant: 'secondary', size: 'lg' })}`,
})}
`,
};
