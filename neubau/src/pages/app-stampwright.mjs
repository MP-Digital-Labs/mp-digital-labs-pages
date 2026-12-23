import { SITE, APPS } from '../lib/site.mjs';
import { guidesFor } from '../lib/ratgeber.mjs';
import { icon, btn, link, appIcon, appStatus, facts, faq, faqLd, breadcrumbs, mailCard, mark } from '../lib/ui.mjs';
import { redactedSheet, exhibitFigure, directorySheet } from '../lib/dokumentgrafik.mjs';

const app = APPS.stampwright;
const crumbs = [['Start', '/'], ['Produkte', '/apps/'], [app.name, app.path]];
const guide = guidesFor(app.key).find((g) => g.slug === 'pdf-schwaerzen');

// Vorankündigung. Funktionsangaben nach Programmhilfe und Oberfläche des Entwicklungsstands vom
// 22. Dezember 2026. Stampwright ist in der Qualitätssicherung: kein Termin, kein Preis, keine Zusage
// vollständiger Schwärzung, keine Aussage zu DSGVO-Konformität oder Rechtssicherheit.
const uses = [
  ['Kanzleien', 'Anlagen zur Klage stempeln, Seiten durchnummerieren, Daten Dritter vor der Übersendung schwärzen.'],
  ['Unternehmen', 'Verträge, Personalunterlagen oder Prüfberichte weitergeben, ohne Vertrauliches mitzuschicken.'],
  ['Verwaltungen', 'Unterlagen für Auskunft und Akteneinsicht vorbereiten und nachvollziehbar kennzeichnen.'],
  ['Selbstständige', 'Rechnungen, Kontoauszüge oder Bescheide als Nachweis einreichen, ohne mehr als nötig preiszugeben.'],
];

const limits = [
  ['Die Sichtprüfung bleibt', 'Suche und Texterkennung können Stellen übersehen. Jede Ausgabe gehört vor der Weitergabe durchgesehen, Scans und Bilder ganz besonders.'],
  ['Suchbegriffe ohne Akzentzeichen davor', 'Beginnt ein Suchbegriff selbst mit einem einzelnen Akzentzeichen, etwa „´Ünal´“, kann die Suche ihn in einzelnen Schriften wie Cambria übersehen. Geben Sie den Begriff ohne dieses Zeichen ein, also „Ünal“.'],
  ['Geschützte Dateien', 'PDF-Dateien mit Kennwortschutz werden übersprungen und in der Liste entsprechend gemeldet.'],
  ['Digitale Signaturen', 'Eine Kopie mit Schwärzung oder Stempel ist eine neue Datei. Die Signatur des Originals gilt für sie nicht mehr.'],
  ['Rechtliche Bewertung', 'Was geschwärzt werden muss, entscheiden Sie. Das Programm kann diese Frage nicht beantworten.'],
];

const faqs = [
  ['Wann erscheint Stampwright?', 'Ein Termin steht noch nicht fest. Das Programm wird derzeit geprüft und überarbeitet. Es erscheint erst, wenn diese Arbeit abgeschlossen ist.'],
  ['Was wird Stampwright kosten?', 'Der Preis steht noch nicht fest. Wir nennen ihn mit der Veröffentlichung.'],
  ['Auf welchen Rechnern läuft es?', 'Vorgesehen sind Windows 10 und Windows 11 in der 64-Bit-Fassung. Die Oberfläche gibt es auf Deutsch und Englisch.'],
  ['Werden meine Dokumente in eine Cloud geladen?', 'Nein. Stampwright verarbeitet Dokumente auf dem eigenen Rechner, auch die Texterkennung. Eine Internetverbindung ist für Kauf und Lizenzprüfung vorgesehen. Dabei werden Lizenz- und Gerätedaten übertragen, keine Dokumentinhalte.'],
  ['Garantiert Stampwright eine vollständige Schwärzung?', 'Nein. Kein Programm erkennt zuverlässig jede vertrauliche Angabe. Stampwright soll das Entfernen und Finden erleichtern und auf Seiten hinweisen, die Sie selbst durchsehen müssen. Die Kontrolle vor der Weitergabe bleibt bei Ihnen.'],
  ['Kann ich vorab testen?', 'Zurzeit gibt es keine öffentliche Testfassung. Beschreiben Sie uns gern Ihren Anwendungsfall, dann melden wir uns, sobald sich das ändert.'],
];

const mailBody = `Guten Tag,

wir interessieren uns für Stampwright.

Organisation und Branche:
Wofür würden Sie das Programm einsetzen (Schwärzen, Anlagen stempeln, Bates-Nummern):
Ungefähre Zahl der Arbeitsplätze:
Womit arbeiten Sie heute:

Bitte geben Sie uns Bescheid, sobald Stampwright erhältlich ist.

Mit freundlichen Grüßen`;

const pic = (name, w, h, small, alt) =>
  `<img src="/assets/img/apps/${name}-${w}.webp" srcset="/assets/img/apps/${name}-${small}.webp ${small}w, /assets/img/apps/${name}-${w}.webp ${w}w" sizes="(max-width: 900px) 92vw, 600px" width="${w}" height="${h}" alt="${alt}" loading="lazy" decoding="async">`;

export default {
  path: app.path,
  title: 'Stampwright: PDF schwärzen und stempeln',
  fullTitle: 'Stampwright: PDF schwärzen, stempeln, nummerieren',
  description:
    'Windows-Software von MP Digital Labs für Kanzleien, Unternehmen und Verwaltungen: PDF schwärzen, Anlagen stempeln, Bates-Nummern. In Qualitätssicherung.',
  theme: 'stampwright',
  priority: 0.8,
  lastmod: '2026-12-22',
  breadcrumbs: crumbs,
  ogImage: { src: '/assets/img/og-stampwright.png', w: 1200, h: 630, alt: 'Stampwright – PDF schwärzen, stempeln, nummerieren. In Vorbereitung' },
  jsonld: [
    {
      '@type': 'SoftwareApplication',
      name: app.name,
      operatingSystem: app.os,
      applicationCategory: 'BusinessApplication',
      description: app.summary,
      creativeWorkStatus: 'In Qualitätssicherung, noch nicht erhältlich',
      url: `${SITE.url}${app.path}`,
      inLanguage: ['de', 'en'],
      image: `${SITE.url}${app.icon}`,
      publisher: { '@id': `${SITE.url}/#organization` },
      audience: { '@type': 'BusinessAudience', name: 'Kanzleien, Unternehmen, Verwaltungen und Selbstständige' },
    },
    faqLd(faqs),
  ],
  body: `
<section class="phero prodhero swhero" aria-labelledby="page-title">
  <div class="wrap phero__inner">
    ${breadcrumbs(crumbs)}
    <div class="swhero__grid">
      <div>
        <div class="prodhero__id">${appIcon(app, 72)}<div><strong class="swhero__name">${app.name}</strong>${appStatus(app)}</div></div>
        <h1 id="page-title" class="phero__title">PDF schwärzen, Anlagen stempeln, Seiten nummerieren.</h1>
        <p class="lead">Stampwright bereitet Unterlagen für die Weitergabe vor, auf Ihrem eigenen Windows-Rechner und ohne Cloud. Für Kanzleien, Unternehmen, Verwaltungen und Selbstständige.</p>
        <p class="avail"><span><strong>Noch nicht erhältlich.</strong> Das Programm ist in der Qualitätssicherung. Diese Seite beschreibt den Entwicklungsstand vom Dezember 2026, Änderungen sind möglich.</span></p>
        <div class="actions">${btn('#kontakt', 'Interesse mitteilen', { size: 'lg' })}${btn(guide.path, 'Ratgeber: PDF schwärzen', { variant: 'secondary', size: 'lg' })}</div>
        <p class="maker">${mark(26)}<span>Entwickelt von <a href="/studio/">MP Digital Labs</a> aus Bielefeld</span></p>
      </div>
      <div class="desk" role="img" aria-label="Beispielblatt mit geschwärzten Angaben, Anlagenstempel und Bates-Nummer">
        <div class="desk__back" aria-hidden="true"></div>
        <div class="desk__front" aria-hidden="true"><span class="desk__st">Anlage K 1</span>${redactedSheet()}<span class="desk__no">ABC000001</span></div>
      </div>
    </div>
    <div class="factstrip" aria-label="Produktinformationen">${facts(app.facts)}</div>
  </div>
</section>

<section class="section swfree-section" aria-labelledby="ratgeber">
  <div class="wrap">
    <div class="swfree night">
      <div class="swfree__copy">
        <h2 id="ratgeber" class="shead__title">Kostenlos: Ratgeber und Checkliste zum Schwärzen.</h2>
        <p>Der Ratgeber zeigt an einem Beispiel zum Ausprobieren, warum ein schwarzer Balken nicht genügt. Die Checkliste führt in zwölf Punkten bis zur Weitergabe, mit Feldern für Bearbeitung und Kontrolle.</p>
        <div class="actions">${btn(guide.path, 'Ratgeber lesen')}${btn('/assets/downloads/checkliste-pdf-schwaerzen.pdf', 'Checkliste als PDF', { variant: 'secondary', iconName: 'doc' })}</div>
      </div>
      <a class="swfree__sheet" href="/assets/downloads/checkliste-pdf-schwaerzen.pdf" aria-label="Checkliste „Geschwärzte Dokumente weitergeben“ als PDF öffnen">${pic('sw-checkliste', 900, 760, 480, '')}</a>
    </div>
  </div>
</section>

<section class="section" aria-labelledby="arbeitsgaenge">
  <div class="wrap">
    <header class="shead"><div class="shead__main"><h2 id="arbeitsgaenge" class="shead__title">Drei Arbeitsgänge, die zusammengehören.</h2></div><p class="shead__lead">Bisher brauchen viele dafür mehrere Programme und eine Liste von Hand. Stampwright soll den Weg vom Original zur weitergabefertigen Mappe in einem Durchgang abbilden. Ihre Originale werden dabei nur gelesen, gearbeitet wird immer in Kopien.</p></header>
    <div class="swrow">
      <div class="swrow__copy">
        <h3>Schwärzen</h3>
        <p>Flächen ziehen Sie direkt auf der Seite auf. Nach Begriffen, IBAN und E-Mail-Adressen kann das Programm in allen geladenen Dateien suchen. Betroffene Seiten sollen in der Kopie als Bild neu aufgebaut werden, damit der Text nicht unter dem Balken liegen bleibt.</p>
        <p>Auch Metadaten, Anhänge und Skripte sollen nicht in die Kopie gelangen. Ein Protokoll hält fest, auf welcher Seite geschwärzt wurde, ohne den geschwärzten Text zu nennen.</p>
        <p class="swrow__state">${icon('search')}<span>Diesen Teil prüfen wir zurzeit besonders gründlich.</span></p>
      </div>
      <figure class="uishot">${pic('sw-dokumente', 846, 488, 480, 'Dokumentliste in Stampwright: zwei Dateien mit Bates-Bereichen, beim Scan der Hinweis Manuelle Sichtprüfung erforderlich: Seiten 1 bis 4')}<figcaption>Ausschnitt aus dem Entwicklungsstand vom 22. Dezember 2026. Beim gescannten Mietvertrag verlangt das Programm eine Sichtprüfung. Die Dokumente sind erfunden.</figcaption></figure>
    </div>
    <div class="swrow swrow--flip">
      <div class="swrow__copy">
        <h3>Stempeln und nummerieren</h3>
        <p>Der Anlagenstempel zählt von selbst weiter: Anlage K 1, K 2, K 3, ebenso für die Gegenseite oder mit eigener Bezeichnung. Bates-Nummern laufen mit frei gewähltem Präfix und fester Stellenzahl über alle Dateien.</p>
        <p>Position und Schriftgröße bestimmen Sie. Beim nächsten Auftrag können Sie dort weiterzählen, wo der letzte aufgehört hat.</p>
      </div>
      ${exhibitFigure({ caption: 'Drei Dateien, zehn Seiten, eine durchgehende Zählung. Nachgestelltes Beispiel.' })}
    </div>
    <div class="swrow">
      <div class="swrow__copy">
        <h3>Zusammenstellen</h3>
        <p>Auf Wunsch entsteht aus allen Dateien ein Gesamt-PDF mit Lesezeichen, dazu ein Anlagenverzeichnis als PDF und eine Liste als CSV-Datei mit Bates-Bereich, Seitenzahl und Prüfsumme.</p>
        <p>Seiten lassen sich vorher auswählen, umordnen oder auf mehrere Dateien aufteilen.</p>
      </div>
      <div class="swrow__sheet">${directorySheet()}</div>
    </div>
  </div>
</section>

<section class="section night swlimits" aria-labelledby="grenzen">
  <div class="wrap">
    <div class="swlimits__top">
      <div><h2 id="grenzen" class="shead__title">Was Ihnen kein Programm abnimmt.</h2>
      <p>Bei vertraulichen Unterlagen hilft es, die Grenzen eines Werkzeugs zu kennen. Stampwright nennt sie im Ergebnis des Durchlaufs. Bei Scans und Bildern heißt es dort: „Eine vollständige Schwärzung ist deshalb nicht zugesichert.“</p></div>
      <figure class="uishot uishot--note">${pic('sw-sichtpruefung', 1160, 532, 640, 'Hinweis in Stampwright: Manuelle Sichtprüfung erforderlich. Eine vollständige Schwärzung ist auf Seiten mit Scans oder Bildern nicht zugesichert.')}<figcaption>Meldung nach einem Durchlauf mit gescannten Seiten, Entwicklungsstand vom 22. Dezember 2026</figcaption></figure>
    </div>
    <dl class="swlimits__list">${limits.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl>
  </div>
</section>

<section class="section" aria-labelledby="einsatz">
  <div class="wrap lay-aside">
    <header class="shead shead--stack lay-aside__head"><div class="shead__main"><h2 id="einsatz" class="shead__title">Für alle, die Unterlagen aus der Hand geben.</h2></div><p class="shead__lead">Stampwright ist als Programm für den einzelnen Arbeitsplatz angelegt. Einen eigenen Server braucht es dafür nicht.</p></header>
    <dl class="uses">${uses.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl>
  </div>
</section>

<section class="section section--alt" aria-labelledby="kontakt">
  <div class="wrap contact-grid swcontact">
    <div>
      <h2 id="kontakt" class="shead__title">Sagen Sie uns, was Sie brauchen.</h2>
      <div class="body-copy">
        <p>Wir sprechen vor der Veröffentlichung gern mit Menschen, die täglich mit solchen Unterlagen arbeiten. Eine kurze Beschreibung genügt: Welche Dokumente geben Sie weiter, wie viele sind es, und wo hakt es heute?</p>
        <p>Wir antworten persönlich. Auf Wunsch geben wir Ihnen Bescheid, sobald Stampwright erhältlich ist. Eine Bestellung ist damit nicht verbunden.</p>
        <p><strong>Bitte senden Sie uns keine vertraulichen Dokumente.</strong> Eine Beschreibung reicht aus.</p>
      </div>
    </div>
    <div class="swcontact__faq"><h3>Häufige Fragen</h3>${faq(faqs)}</div>
    ${mailCard({
      email: SITE.email,
      id: 'stampwright',
      title: 'Anfrage zu Stampwright',
      text: 'Die Schaltfläche öffnet Ihr E-Mail-Programm mit einer kurzen Vorlage. Es gibt kein Formular und keinen Verteiler.',
      subject: 'Stampwright: Anfrage',
      body: mailBody,
    })}
  </div>
</section>
`,
};
