import { SITE, APPS } from '../lib/site.mjs';
import { icon, esc, btn, link, sectionHead, appIcon, appStatus, facts, faq, faqLd, checklist, featureGrid, steps, breadcrumbs, playButton, ctaBand, shot, gallery, mark, qrHint, qrBand, planBuy } from '../lib/ui.mjs';

const app = APPS.fuelandfortune;
// Pause bis zum Relaunch: Alle Abweichungen hängen an app.available (site.mjs)
const paused = !app.available;
const crumbs = [['Start', '/'], ['Produkte', '/apps/'], [app.name, app.path]];
// Store-Adresse ohne Kampagnenparameter (nur für strukturierte Daten)
const storeUrl = `https://play.google.com/store/apps/details?id=${app.packageId}`;

// Belegt durch den freigegebenen Store-Text (0.0.16+34, de) und die Bildtexte der Store-Screenshots
const features = [
  ['wrench', 'Tankstelle ausbauen', 'Zapfsäulen bauen, Shop und Kiosk eröffnen, Tankwarte einstellen: Jede Verbesserung zahlt sich spürbar aus – echte Wirtschaftssimulation statt Zufall.'],
  ['pin', 'Drei Standorte', 'Von der Landstraße über den Stadtrand mit eigener Waschanlage bis zum belebten Autobahn-Rastplatz mit Lkw-Säulen und Raststätten-Bistro.'],
  ['offline', 'Einnahmen in der Pause', 'Ihre Tankstelle verdient weiter, während Sie Pause machen – bis zu 2 Stunden, mit der optionalen Offline-Erweiterung bis zu 10 Stunden.'],
  ['layers', 'Reisebusse & Aufträge', 'Reisebus-Wellen füllen Ihren Shop, Geschäftsaufträge bringen den großen Gewinn.'],
  ['calendar', 'Missionen & Erfolge', 'Tägliche Missionen mit Tagesgeschenk, dazu Erfolge und edle Designs, die Ihre Tankstelle unverwechselbar machen.'],
  ['message', 'Neun Sprachen', 'Vollständig auf Deutsch spielbar – außerdem auf Englisch, Spanisch, Portugiesisch (Brasilien), Französisch, Italienisch, Polnisch, Türkisch und Arabisch, jederzeit umstellbar.'],
];

// Drei Standorte des Spiels (Balancing.Worlds, veröffentlichte Version 1.0.1; spätere Versionen werden erst nach ihrer Veröffentlichung genannt); Inhalte laut Store-Text und Store-Screenshots
const locations = [
  ['Landstraße', 'Alles beginnt mit einer einzigen Zapfsäule. Mit Kasse, Kiosk, Shop und Tankwarten wird aus dem kleinen Betrieb ein florierendes Geschäft.'],
  ['Stadtrand', 'Der zweite Standort bringt eine eigene Waschanlage für zusätzlichen Umsatz.'],
  ['Autobahn-Rastplatz', 'Lkw-Säulen und Raststätten-Bistro: Der dritte Standort liegt direkt an der Autobahn.'],
];

const faqs = [
  ['Enthält das Spiel Werbung?', 'Ja, aber nur freiwillige Belohnungsvideos. Es gibt keine Banner und keine Werbeunterbrechungen; ein Video startet nur, wenn Sie es selbst auswählen, zum Beispiel für doppelte Einnahmen. Ohne Werbung bleibt das Spiel vollständig spielbar.'],
  ['Was kostet Fuel & Fortune?', `${paused ? `${app.pause.state} Der Download war kostenlos.` : 'Der Download ist kostenlos.'} Optional gibt es In-App-Käufe über Google Play: Diamantenpakete, ein Sonderangebot und dauerhafte Vorteile. Ein Abonnement gibt es nicht.`],
  ['Brauche ich ein Konto oder Internet?', 'Ein Benutzerkonto ist nicht nötig. Sie können auch offline spielen; für Belohnungsvideos und Käufe ist eine Internetverbindung erforderlich.'],
  ['Wo ändere ich meine Einwilligung zur Werbung?', 'Jederzeit im Spiel unter Profil → Einstellungen (Zahnrad) → Datenschutzeinstellungen. Ohne Einwilligung bleibt das Spiel vollständig spielbar; Belohnungsvideos stehen dann in der EU, im EWR, im Vereinigten Königreich und in der Schweiz nicht zur Verfügung.'],
  ['Was passiert mit meinen Käufen bei einer Neuinstallation?', 'Dauerhafte Käufe wie Premium-Tankwart und Offline-Erweiterung stellt das Spiel automatisch über Ihr Google-Konto wieder her. Diamanten und Spielfortschritt sind Teil des Spielstands auf Ihrem Gerät; ob er auf ein neues Gerät übertragen wird, hängt von der Android-Sicherung ab (siehe Datenschutzerklärung, Abschnitt 3).'],
  ['Für wen ist das Spiel gedacht?', 'Fuel & Fortune richtet sich an Personen ab 13 Jahren.'],
  ['Wo finde ich die Datenschutzerklärung?', `Die vollständige <a class="inline-link" href="${app.privacy}">Datenschutzerklärung für Fuel &amp; Fortune</a> ist jederzeit online abrufbar.`],
];

// Kostenlos & optionale Käufe – Inhalte aus APPS.fuelandfortune.inApp (kein Pro-Modell, daher nicht plans())
function offer() {
  return `<div class="compare">
      <article class="plan reveal">
        <p class="plan__label">Kostenlos</p>
        <h3 class="plan__title">Spielen ohne Kosten</h3>
        <p class="plan__price"><b>Kostenlos</b>${paused ? 'ohne Konto – vorübergehend nicht verfügbar' : 'Download bei Google Play – ohne Konto'}</p>
        ${checklist(app.inApp.free)}
        ${planBuy(app, 'Für Personen ab 13 Jahren.')}
      </article>
      <article class="plan plan--pro night reveal" style="--d:1">
        <p class="plan__label">Optional · kein Abo</p>
        <h3 class="plan__title">In-App-Käufe</h3>
        <p class="plan__price"><b>Optional</b>je Kauf über Google Play${paused ? ' – vorübergehend nicht verfügbar' : ''}</p>
        ${checklist(app.inApp.paid)}
        <p class="plan__note">Die Abrechnung erfolgt über Google Play; dort sehen Sie vor jedem Kauf den aktuellen Preis.</p>
        ${planBuy(app, 'Käufe sind freiwillig und starten nur im Spiel.')}
      </article>
    </div>
    ${qrBand(app)}`;
}

export default {
  path: app.path,
  title: 'Fuel & Fortune: Idle Tycoon – Tankstellen-Aufbauspiel',
  fullTitle: 'Fuel & Fortune: Idle Tycoon – Tankstellen-Aufbauspiel',
  description: paused
    ? `${app.pause.title} Eine neue Spielgeneration des Tankstellen-Aufbauspiels für Android befindet sich in Entwicklung. ${app.pause.state}`
    : 'Fuel & Fortune: Idle Tycoon ist ein entspanntes Tankstellen-Aufbauspiel für Android – kostenlos, ohne Zwangswerbung, optionale In-App-Käufe ohne Abo.',
  theme: 'fuelandfortune',
  priority: 0.9,
  breadcrumbs: crumbs,
  ogImage: { src: '/assets/img/apps/ff-feature.jpg', w: 1024, h: 500, alt: 'Fuel & Fortune: Idle Tycoon – Vorstellungsgrafik' },
  jsonld: [
    {
      '@type': 'MobileApplication',
      name: app.name,
      operatingSystem: 'Android',
      applicationCategory: 'GameApplication',
      applicationSubCategory: 'Simulation',
      description: app.summary,
      url: `${SITE.url}${app.path}`,
      ...(paused ? {} : { downloadUrl: storeUrl, installUrl: storeUrl }),
      inLanguage: ['de', 'en', 'es', 'pt-BR', 'fr', 'it', 'pl', 'tr', 'ar'],
      image: `${SITE.url}${app.icon}`,
      screenshot: app.screenshots.map((_, i) => `${SITE.url}/assets/img/apps/ff-shot-${i + 1}-941.webp`),
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR', ...(paused ? { availability: 'https://schema.org/OutOfStock' } : {}) },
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
        <h1 id="page-title" class="phero__title">Von der ersten Zapfsäule zum Tankstellen-Imperium.</h1>
        ${paused ? `<p class="note" style="margin:28px 0 26px">${icon('wrench')}<span><strong style="font-size:1.2em;color:var(--ink)">${esc(app.pause.title)}</strong><br>${app.pause.text}<br><strong>${app.pause.state}</strong></span></p>` : ''}
        <p class="lead"><strong>${app.name}</strong> ist ein entspanntes Idle Game, Aufbauspiel und Tankstellen-Simulator: Zapfsäulen bauen, Shop und Kiosk eröffnen, Tankwarte einstellen und von der Landstraße bis zum Autobahn-Rastplatz wachsen.</p>
        <p class="note" style="margin-top:22px">${icon('shield')}<span><strong>Keine Zwangswerbung:</strong> Kein Video startet von allein. Belohnungsvideos sehen Sie nur, wenn Sie selbst eines starten.</span></p>
        <div class="actions">${paused ? '' : playButton(app, { size: 'lg', campaign: 'produktseite' })}${btn(app.support, 'Hilfe & Support', { variant: 'secondary', size: 'lg' })}</div>
        ${qrHint(app)}
        <p class="maker">${mark(26)}<span>Ein Spiel von <a href="/studio/">MP Digital Labs</a> aus Bielefeld</span></p>
      </div>
      <figure class="pshots">
        <div class="pshots__stage">
          <div class="rings" aria-hidden="true"></div>
          <div class="pshots__phone pshots__phone--a">${shot(app, 0, { sizes: '(max-width: 960px) 44vw, 250px', lazy: false })}</div>
          <div class="pshots__phone pshots__phone--b">${shot(app, 3, { sizes: '(max-width: 960px) 44vw, 250px', lazy: false })}</div>
        </div>
        <figcaption>${icon('play', 'ico--fill')}${paused ? 'Original-Screenshots der bisherigen Version' : 'Original-Screenshots aus Google Play'}</figcaption>
      </figure>
    </div>
    <div class="factstrip" aria-label="Produktinformationen">${facts(paused ? app.facts.map(([k, v]) => [k, { Plattform: 'Android', Download: 'vorübergehend nicht verfügbar' }[k] || v]) : app.facts)}</div>
  </div>
</section>

<section class="section" aria-labelledby="funktionen">
  <div class="wrap">
    ${sectionHead({
      index: '01',
      label: 'Was Sie erwartet',
      id: 'funktionen',
      title: 'Ein entspanntes Aufbauspiel mit echter Wirtschaft.',
      lead: 'Idle Game, Aufbauspiel und Tankstellen-Simulator in einem – für fünf Minuten zwischendurch oder den ganzen Abend.',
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
      title: 'So sieht das Spiel aus.',
      lead: `${paused ? 'Screenshots der bisherigen Version.' : 'Die offiziellen Screenshots aus dem Google-Play-Eintrag.'} Zum Vergrößern einfach antippen – mit den Pfeiltasten blättern Sie durch alle Bilder.`,
    })}
  </div>
  <div class="wrap wrap--bleed">${gallery(app)}</div>
</section>

<section class="section section--alt" aria-labelledby="standorte">
  <div class="wrap">
    ${sectionHead({
      index: '03',
      label: 'Standorte',
      id: 'standorte',
      title: 'Drei Standorte, ein wachsendes Geschäft.',
      lead: 'Jeder neue Standort ist ein großer Schritt auf dem Weg zum Tankstellen-Tycoon.',
    })}
    ${steps(locations)}
  </div>
</section>

<section class="section" aria-labelledby="preise">
  <div class="wrap">
    ${sectionHead({
      index: '04',
      label: 'Kostenlos & Käufe',
      id: 'preise',
      title: paused ? 'Kostenlose Version und Käufe im Überblick.' : 'Kostenlos spielen. Fair von Anfang an.',
      lead: `${paused ? `${app.pause.state} Zur Orientierung: ` : ''}Fuel &amp; Fortune ist kostenlos und ohne Werbung vollständig spielbar. Freiwillige Belohnungsvideos und optionale In-App-Käufe sind ein Extra – ein Abonnement gibt es nicht.`,
    })}
    ${offer()}
  </div>
</section>

<section class="section section--alt" aria-labelledby="daten">
  <div class="wrap split">
    <div class="reveal">
      ${sectionHead({ index: '05', label: 'Datenschutz', id: 'daten', title: 'Ihr Spielstand bleibt auf Ihrem Gerät.', cls: 'shead--stack' })}
      <div class="body-copy">
        <p>Fuel &amp; Fortune benötigt <strong>kein Benutzerkonto</strong>. Spielstand und Einstellungen werden auf Ihrem Gerät gespeichert. MP Digital Labs betreibt für das Spiel <strong>keinen eigenen Server</strong> und setzt keine eigenen Analyse- oder Trackingdienste ein.</p>
        <p>Für die freiwilligen Belohnungsvideos und optionale Käufe nutzt das Spiel Google-Dienste: Google Mobile Ads und Google Play. Damit ein Video ohne Wartezeit bereitsteht, lädt das Spiel es im Hintergrund vor.</p>
        <p class="note">${icon('shield')}<span>In der EU, im EWR, im Vereinigten Königreich und in der Schweiz fragt das Spiel nach Ihrer Einwilligung, bevor Werbung geladen wird; ohne Einwilligung stellt es keine Werbeanfrage. Angefordert wird für alle Spielerinnen und Spieler ausschließlich nicht personalisierte Werbung.</span></p>
      </div>
      <div class="actions" style="margin-top:28px">${link(app.privacy, 'Datenschutzerklärung Fuel &amp; Fortune')}</div>
    </div>
    <div class="reveal" style="--d:1">
      <h2 class="h3" style="margin-bottom:12px">Häufige Fragen</h2>
      ${faq(faqs)}
    </div>
  </div>
</section>

${paused
  ? ctaBand({
      title: 'Fragen zu Fuel &amp; Fortune?',
      text: `${app.pause.state} Fragen zum bereits installierten Spiel beantworten wir weiterhin gern im Support-Bereich.`,
      actions: `${btn(app.support, 'Zum Support', { variant: 'primary', size: 'lg' })}${btn('/kontakt/', 'Kontakt aufnehmen', { variant: 'secondary', size: 'lg' })}`,
    })
  : ctaBand({
      title: 'Bereit für die erste Zapfsäule?',
      text: 'Fuel &amp; Fortune: Idle Tycoon ist kostenlos bei Google Play erhältlich – ohne Zwangswerbung, mit optionalen In-App-Käufen ohne Abo. Fragen beantworten wir gern im Support-Bereich.',
      actions: `${playButton(app, { size: 'lg', campaign: 'produktseite' })}${btn(app.support, 'Zum Support', { variant: 'secondary', size: 'lg' })}`,
    })}
`,
};
