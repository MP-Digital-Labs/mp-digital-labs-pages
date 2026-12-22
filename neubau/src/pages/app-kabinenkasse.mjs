import { SITE, APPS } from '../lib/site.mjs';
import { guidesFor } from '../lib/ratgeber.mjs';
import { icon, btn, link, sectionHead, appIcon, appStatus, facts, faq, faqLd, featureGrid, steps, breadcrumbs, playButton, ctaBand, shot, gallery, guideList, plans, qrHint, proTag, mark } from '../lib/ui.mjs';

const app = APPS.kabinenkasse;
const crumbs = [['Start', '/'], ['Produkte', '/apps/'], [app.name, app.path]];

// Belegt durch den veröffentlichten Google-Play-Eintrag 1.0.0 (de-DE, Stand 22. Dezember 2026), die
// Store-Screenshots und die Datenschutzerklärung Kabinenkasse (Stand 16. Dezember 2026).
// Anrede „du“ wie in der App und im Store-Eintrag.
const features = [
  ['doc', 'Strafenkatalog', 'Vorlagen für Fußball, Handball und Hallensport, Kegelclub und Stammtisch. Beträge und Strafen passt du jederzeit an oder legst eigene an.'],
  ['euro', 'Zahlungen', 'Zahlung mit einem Tipp erfassen, bar oder per Überweisung. Zahlt jemand zu viel, verrechnet die App das Guthaben automatisch.'],
  ['box', 'Kisten extra', 'Wer noch eine Kiste schuldet, steht getrennt vom Geld in der Tabelle. So stimmt der Kassenstand immer.'],
  ['folder', 'Kassenbuch', 'Einnahmen und Ausgaben an einem Ort: neue Trainingsbälle, Startgeld, Abschlussfeier. Der Kassenstand ist immer aktuell.'],
  ['message', `Erinnern ohne Tippen${proTag()}`, 'Fertige WhatsApp-Nachricht mit Betrag und Kontoverbindung, für einen Spieler oder als Sammelerinnerung für die Team-Gruppe.'],
  ['calc', `GiroCode &amp; Bericht${proTag()}`, 'Beim GiroCode füllt die Banking-App Empfänger, IBAN, Betrag und Zweck aus. Zum Saisonende gibt es den Kassenbericht als PDF und einen Export für Excel.'],
];

const ablauf = [
  ['Strafe antippen', '„Zu spät zum Training“ steht schon bereit. Der Betrag kommt aus eurem Katalog.'],
  ['Spieler auswählen', 'Einer, zwei oder gleich die halbe Mannschaft: Alle werden auf einmal gebucht.'],
  ['Zahlung eintragen', 'Bezahlt wird bar oder per Überweisung. Du trägst den Eingang ein, die Tabelle stimmt sofort wieder.'],
];

const faqs = [
  ['Muss mein Team die App installieren?', 'Nein. Nur du als Kassenwart brauchst Kabinenkasse. Dein Team muss nichts installieren und kein Konto anlegen.'],
  ['Was ist kostenlos, was enthält Pro?', `Kostenlos ist die komplette Kassenführung für eine Mannschaft mit beliebig vielen Spielern: Strafen, Zahlungen, Tabelle, Kassenbuch und Sicherung. Pro ergänzt fertige Erinnerungen, GiroCode, Kassenbericht, Excel-Export, mehrere Mannschaften und Statistik.`],
  ['Ist Pro ein Abo?', `Nein. Pro ist ein einmaliger Kauf über Google Play. In Deutschland kostet Pro ${app.pricing.proPrice}; in anderen Ländern zeigt Google Play vor dem Kauf den Preis in deiner Währung.`],
  ['Überweist die App Geld?', 'Nein. Kabinenkasse wickelt keine Zahlungen ab. Der GiroCode füllt die Überweisung in der Banking-App nur vor. Den Eingang trägst du danach selbst ein.'],
  ['Wie übergebe ich die Kasse an den nächsten Kassenwart?', 'Mit der Sicherung: Du speicherst sie als Datei und gibst sie weiter, der neue Kassenwart stellt sie auf seinem Gerät wieder her. Pro ist an das Google-Konto des Käufers gebunden und geht dabei nicht mit über.'],
  ['Funktioniert die App ohne Internet?', 'Ja. Strafen und Zahlungen trägst du auch am Sportplatz ohne Netz ein. Internet brauchst du nur für den Kauf und die Wiederherstellung von Pro.'],
  ['Ersetzt Kabinenkasse die Vereinsbuchhaltung?', 'Nein. Kabinenkasse ist eine Kassenhilfe für Teams. Buchhaltung und steuerliche Fragen des Vereins regelt ihr wie bisher.'],
  ['Gibt es Kabinenkasse für das iPhone?', 'Nein. Kabinenkasse gibt es nur für Android, bei Google Play.'],
  ['Wo finde ich die Datenschutzerklärung?', `Die vollständige <a class="inline-link" href="${app.privacy}">Datenschutzerklärung für Kabinenkasse</a> ist jederzeit online abrufbar.`],
];

export default {
  path: app.path,
  title: 'Kabinenkasse – Mannschaftskasse-App',
  // Suchbegriff „Mannschaftskasse“ im Seitentitel (Store-Titel: Kabinenkasse: Mannschaftskasse)
  fullTitle: 'Kabinenkasse: Mannschaftskasse-App ohne Konto und Abo',
  description:
    'Strafen eintragen, Zahlungen abhaken, Kassenstand sehen. Nur der Kassenwart braucht die App. Kostenlos für eine Mannschaft, für Android.',
  theme: 'kabinenkasse',
  priority: 0.9,
  breadcrumbs: crumbs,
  ogImage: { src: '/assets/img/apps/kk-feature.jpg', w: 1024, h: 500, alt: 'Kabinenkasse – Vorstellungsgrafik' },
  jsonld: [
    {
      '@type': 'MobileApplication',
      name: app.name,
      operatingSystem: 'Android',
      applicationCategory: 'SportsApplication',
      description: app.summary,
      url: `${SITE.url}${app.path}`,
      downloadUrl: app.play,
      installUrl: app.play,
      inLanguage: ['de', 'en', 'es', 'fr', 'it', 'pl', 'pt-BR', 'tr', 'ar'],
      image: `${SITE.url}${app.icon}`,
      screenshot: app.screenshots.map((_, i) => `${SITE.url}/assets/img/apps/kk-shot-${i + 1}-941.webp`),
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
    <div class="prodhero__grid">
      <div>
        <div class="prodhero__id">${appIcon(app, 72)}<div><span class="prodhero__cat">${app.category}</span>${appStatus(app)}</div></div>
        <h1 id="page-title" class="phero__title">Die Mannschaftskasse, die nur einer installieren muss.</h1>
        <p class="lead">Zu spät zum Training, Trikot vergessen, Gelb fürs Meckern: Mit <strong>${app.name}</strong> trägst du Strafen in Sekunden ein und weißt jederzeit, wer noch zahlen muss. Dein Team braucht weder App noch Konto.</p>
        <p class="note" style="margin-top:22px">${icon('shield')}<span><strong>Deine Daten bleiben bei dir:</strong> Mannschafts- und Kassendaten liegen nur auf deinem Handy. Kein Konto, keine Werbung, kein Server.</span></p>
        <div class="actions">${playButton(app, { size: 'lg', campaign: 'produktseite' })}${btn(app.support, 'Hilfe & Support', { variant: 'secondary', size: 'lg' })}</div>
        ${qrHint(app)}
        <p class="maker">${mark(26)}<span>Eine App von <a href="/studio/">MP Digital Labs</a> aus Bielefeld</span></p>
      </div>
      <figure class="pshots">
        <div class="pshots__stage">
          <div class="rings" aria-hidden="true"></div>
          <div class="pshots__phone pshots__phone--a">${shot(app, 0, { sizes: '(max-width: 960px) 44vw, 270px', lazy: false })}</div>
          <div class="pshots__phone pshots__phone--b">${shot(app, 1, { sizes: '(max-width: 960px) 44vw, 270px', lazy: false })}</div>
        </div>
        <figcaption>${icon('play', 'ico--fill')}Original-Screenshots aus Google Play</figcaption>
      </figure>
    </div>
    <div class="factstrip" aria-label="Produktinformationen">${facts(app.facts)}</div>
  </div>
</section>

<section class="section" aria-labelledby="ablauf">
  <div class="wrap">
    ${sectionHead({
      index: '01',
      label: 'So geht’s',
      id: 'ablauf',
      title: 'Drei Schritte, noch bevor alle umgezogen sind.',
      lead: 'Kein Zettel in der Sporttasche, keine Liste, die nur einer versteht. Du trägst ein, was passiert ist, und den Rest rechnet die App.',
    })}
    ${steps(ablauf)}
  </div>
</section>

<section class="section section--alt" aria-labelledby="funktionen">
  <div class="wrap">
    ${sectionHead({
      index: '02',
      label: 'Funktionen',
      id: 'funktionen',
      title: 'Alles, was ein Kassenwart braucht.',
      lead: 'Für Kassenwarte, Kapitäne und Trainer im Amateursport. Und für Kegelclubs, Stammtische und Freundeskreise mit gemeinsamer Kasse.',
    })}
    ${featureGrid(features)}
  </div>
</section>

<section class="section night" aria-labelledby="einblicke">
  <div class="aura" aria-hidden="true"></div>
  <div class="wrap">
    ${sectionHead({
      index: '03',
      label: 'Einblicke',
      id: 'einblicke',
      title: 'So sieht die App aus.',
      lead: 'Die offiziellen Screenshots aus dem Google-Play-Eintrag, mit erfundenen Beispieldaten. Tippe ein Bild an, um es zu vergrößern.',
    })}
  </div>
  <div class="wrap wrap--bleed">${gallery(app)}</div>
</section>

<section class="section" aria-labelledby="preise">
  <div class="wrap">
    ${sectionHead({
      index: '04',
      label: 'Kostenlos & Pro',
      id: 'preise',
      title: 'Kasse führen kostenlos. Erinnern mit Pro.',
      lead: 'Für eine Mannschaft ist die komplette Kassenführung kostenlos. Pro nimmt dir das Erinnern und den Saisonabschluss ab. Einmal kaufen, kein Abo.',
    })}
    ${plans(app)}
  </div>
</section>

${guideList(guidesFor(app.key), {
  index: '05',
  label: 'Ratgeber',
  id: 'ratgeber',
  title: 'Noch kein Strafenkatalog?',
  lead: 'Unsere Vorlagen für Fußball, Handball und Kegelclub könnt ihr ausdrucken und im Team beschließen.',
})}

<section class="section section--alt" aria-labelledby="daten">
  <div class="wrap split">
    <div class="reveal">
      ${sectionHead({ index: '06', label: 'Datenschutz', id: 'daten', title: 'Die Namen deines Teams landen in keiner fremden Cloud.', cls: 'shead--stack' })}
      <div class="body-copy">
        <p>${app.name} speichert Mannschafts- und Kassendaten <strong>nur auf deinem Handy</strong>. Es gibt kein Benutzerkonto, keine Werbung, keine Analyse und keinen Server von MP Digital Labs. Die Daten verlassen das Gerät nur, wenn du sie selbst teilst, eine Erinnerung verschickst oder eine Sicherung anlegst.</p>
        <p>Für den Kauf von Pro nutzt die App Google Play. Die Google-Play-Bibliothek kann dabei technische Diagnosedaten an Google übertragen, keine Mannschafts- oder Kassendaten.</p>
      </div>
      <div class="actions" style="margin-top:28px">${link(app.privacy, 'Datenschutzerklärung Kabinenkasse')}</div>
    </div>
    <div class="reveal" style="--d:1">
      <h2 class="h3" style="margin-bottom:12px">Häufige Fragen</h2>
      ${faq(faqs)}
    </div>
  </div>
</section>

${ctaBand({
  title: 'Wer schuldet der Kasse noch was?',
  text: 'Kabinenkasse ist kostenlos bei Google Play erhältlich, für eine Mannschaft dauerhaft. Pro gibt es bei Bedarf einmalig und ohne Abo.',
  actions: `${playButton(app, { size: 'lg', campaign: 'produktseite' })}${btn(app.support, 'Zum Support', { variant: 'secondary', size: 'lg' })}`,
})}
`,
};
