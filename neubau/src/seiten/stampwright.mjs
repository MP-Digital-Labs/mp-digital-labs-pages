// Stampwright: Vorankündigung, Programm in Qualitätssicherung
import { SITE, APPS } from '../lib/site.mjs';
import { mailCard } from '../lib/ui.mjs';
import { redactedSheet, exhibitFigure, directorySheet } from '../lib/dokumentgrafik.mjs';
import { img, btn, tl, id, kopf, fragen, vertrauen } from '../lib/marke.mjs';
const app = APPS.stampwright;
const guide = '/ratgeber/pdf-schwaerzen/';
const checkliste = '/assets/downloads/checkliste-pdf-schwaerzen.pdf';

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

export const faqs = [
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

const bild = (name, w, h, klein, alt) =>
  `<img src="/assets/img/apps/${name}-${w}.webp" srcset="/assets/img/apps/${name}-${klein}.webp ${klein}w, /assets/img/apps/${name}-${w}.webp ${w}w" sizes="(max-width: 1180px) 92vw, 720px" width="${w}" height="${h}" alt="${alt}" loading="lazy" decoding="async">`;

export const body = `<div style="--c:var(--sw)">
<div class="pb"><div class="wrap">${id(app)}<nav aria-label="Auf dieser Seite">${[['Schwärzen', 'schwaerzen'], ['Stempeln', 'stempeln'], ['Zusammenstellen', 'zusammenstellen'], ['Grenzen', 'grenzen'], ['Fragen', 'fragen']].map(([t, h]) => `<a href="#${h}">${t}</a>`).join('')}</nav>${btn('#kontakt', 'Interesse mitteilen', 'btn--sm btn--ink')}</div></div>
<section class="ph ph--sw" aria-labelledby="page-title"><div class="wrap"><div class="ph__t"><p><span class="tag">In Qualitätssicherung</span></p><h1 id="page-title">PDF schwärzen, Anlagen stempeln, Seiten nummerieren.</h1><p class="lead">Stampwright bereitet Unterlagen für die Weitergabe vor, auf Ihrem eigenen Windows-Rechner und ohne Cloud. Für Kanzleien, Unternehmen, Verwaltungen und Selbstständige.</p><div class="acts">${btn('#kontakt', 'Interesse mitteilen', 'btn--ink')}${tl(guide, 'Ratgeber: PDF schwärzen')}</div><p class="price"><b>Noch nicht erhältlich.</b> Diese Seite beschreibt den Entwicklungsstand vom Dezember 2026, Änderungen sind möglich.</p></div>
<div class="blatt" role="img" aria-label="Beispielblatt mit geschwärzten Angaben, Anlagenstempel und Bates-Nummer"><div aria-hidden="true"><span class="blatt__st">Anlage K 1</span>${redactedSheet()}<span class="blatt__no">ABC000001</span></div></div></div></section>
${vertrauen([['rechner', 'Läuft auf Ihrem Rechner', 'Auch die Texterkennung arbeitet lokal unter Windows.'], ['offline', 'Kein Upload Ihrer Dokumente', 'Internet ist für Kauf und Lizenzprüfung vorgesehen. Dokumentinhalte werden dabei nicht übertragen.'], ['kopie', 'Originale bleiben unverändert', 'Stampwright liest sie nur und arbeitet in Kopien.']])}

<section class="tip" id="ratgeber"><div class="wrap"><a class="paper" href="${checkliste}" aria-label="Checkliste „Geschwärzte Dokumente weitergeben“ als PDF öffnen">${img('pdf-checkliste', '', { sizes: '(max-width: 700px) 100vw, 560px' })}</a><div><h2>Kostenlos: Ratgeber und Checkliste zum Schwärzen.</h2><p>Der Ratgeber zeigt an einem Beispiel zum Ausprobieren, warum ein schwarzer Balken nicht genügt. Die Checkliste führt in zwölf Punkten bis zur Weitergabe, mit Feldern für Bearbeitung und Kontrolle.</p><div class="acts">${btn(guide, 'Ratgeber lesen', 'btn--ink')}${tl(checkliste, 'Checkliste als PDF')}</div></div></div></section>

<section class="sec" id="arbeitsgaenge"><div class="wrap">${kopf('Drei Arbeitsgänge, die zusammengehören.', 'Bisher brauchen viele dafür mehrere Programme und eine Liste von Hand. Stampwright soll den Weg vom Original zur weitergabefertigen Mappe in einem Durchgang abbilden. Ihre Originale werden dabei nur gelesen, gearbeitet wird immer in Kopien.')}
<article class="gang" id="schwaerzen"><div class="gang__t"><h3>Schwärzen</h3><p>Flächen ziehen Sie direkt auf der Seite auf. Nach Begriffen, IBAN und E-Mail-Adressen kann das Programm in allen geladenen Dateien suchen. Betroffene Seiten sollen in der Kopie als Bild neu aufgebaut werden, damit der Text nicht unter dem Balken liegen bleibt.</p><p>Auch Metadaten, Anhänge und Skripte sollen nicht in die Kopie gelangen. Ein Protokoll hält fest, auf welcher Seite geschwärzt wurde, ohne den geschwärzten Text zu nennen.</p><p><b>Diesen Teil prüfen wir zurzeit besonders gründlich.</b></p></div>
<figure class="gang__b gang__b--ui">${bild('sw-dokumente', 846, 488, 480, 'Dokumentliste in Stampwright: zwei Dateien mit Bates-Bereichen, beim Scan der Hinweis Manuelle Sichtprüfung erforderlich: Seiten 1 bis 4')}<figcaption>Ausschnitt aus dem Entwicklungsstand vom 22. Dezember 2026. Beim gescannten Mietvertrag verlangt das Programm eine Sichtprüfung. Die Dokumente sind erfunden.</figcaption></figure></article>
<article class="gang" id="stempeln"><div class="gang__t"><h3>Stempeln und nummerieren</h3><p>Der Anlagenstempel zählt von selbst weiter: Anlage K 1, K 2, K 3, ebenso für die Gegenseite oder mit eigener Bezeichnung. Bates-Nummern laufen mit frei gewähltem Präfix und fester Stellenzahl über alle Dateien.</p><p>Position und Schriftgröße bestimmen Sie. Beim nächsten Auftrag können Sie dort weiterzählen, wo der letzte aufgehört hat.</p><p>${tl('/ratgeber/anlagen-stempeln/', 'Ratgeber: Anlagen stempeln')}</p></div>
<div class="gang__b">${exhibitFigure({ caption: 'Drei Dateien, zehn Seiten, eine durchgehende Zählung. Nachgestelltes Beispiel.' })}</div></article>
<article class="gang" id="zusammenstellen"><div class="gang__t"><h3>Zusammenstellen</h3><p>Auf Wunsch entsteht aus allen Dateien ein Gesamt-PDF mit Lesezeichen, dazu ein Anlagenverzeichnis als PDF und eine Liste als CSV-Datei mit Bates-Bereich, Seitenzahl und Prüfsumme.</p><p>Seiten lassen sich vorher auswählen, umordnen oder auf mehrere Dateien aufteilen.</p></div><div class="gang__b gang__b--verz">${directorySheet()}</div></article>
</div></section>

<section class="sec dunkel" id="grenzen"><div class="wrap">${kopf('Was Ihnen kein Programm abnimmt.', 'Bei vertraulichen Unterlagen hilft es, die Grenzen eines Werkzeugs zu kennen. Stampwright nennt sie im Ergebnis des Durchlaufs. Bei Scans und Bildern heißt es dort: „Eine vollständige Schwärzung ist deshalb nicht zugesichert.“')}
<div class="grz"><figure>${bild('sw-sichtpruefung', 1160, 532, 640, 'Hinweis in Stampwright: Manuelle Sichtprüfung erforderlich. Eine vollständige Schwärzung ist auf Seiten mit Scans oder Bildern nicht zugesichert.')}<figcaption>Meldung nach einem Durchlauf mit gescannten Seiten, Entwicklungsstand vom 22. Dezember 2026</figcaption></figure>
<dl class="punkte">${limits.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl></div></div></section>

<section class="sec" id="einsatz"><div class="wrap">${kopf('Für alle, die Unterlagen aus der Hand geben.', 'Stampwright ist als Programm für den einzelnen Arbeitsplatz angelegt. Einen eigenen Server braucht es dafür nicht.')}<div class="vier">${uses.map(([t, d]) => `<div><h3>${t}</h3><p>${d}</p></div>`).join('')}</div></div></section>

<section class="sec swk" id="kontakt"><div class="wrap"><div><h2>Sagen Sie uns, was Sie brauchen.</h2><p>Wir sprechen vor der Veröffentlichung gern mit Menschen, die täglich mit solchen Unterlagen arbeiten. Eine kurze Beschreibung genügt: Welche Dokumente geben Sie weiter, wie viele sind es, und wo hakt es heute?</p><p>Wir antworten persönlich. Auf Wunsch geben wir Ihnen Bescheid, sobald Stampwright erhältlich ist. Eine Bestellung ist damit nicht verbunden.</p><p><b>Bitte senden Sie uns keine vertraulichen Dokumente.</b> Eine Beschreibung reicht aus.</p></div>
${mailCard({ email: SITE.email, id: 'stampwright', title: 'Anfrage zu Stampwright', text: 'Die Schaltfläche öffnet Ihr E-Mail-Programm mit einer kurzen Vorlage. Es gibt kein Formular und keinen Verteiler.', subject: 'Stampwright: Anfrage', body: mailBody })}</div></section>
${fragen(app, faqs)}</div>`;
