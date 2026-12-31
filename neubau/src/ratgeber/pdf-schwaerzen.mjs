// Fachangaben gestützt auf Originalquellen (abgerufen am 22.12.2026, siehe sources).
// Eigener Versuch vom 22.12.2026: Text unter einem Balken bleibt nach „Als PDF drucken“ (Chrome) lesbar.
// Zu Stampwright nur Angaben zum Entwicklungsstand; keine Zusage vollständiger Schwärzung.
import { btn, icon } from '../lib/ui.mjs';
import { compareFigure, layersFigure, scanFigure, exhibitFigure, checklistBoard } from '../lib/dokumentgrafik.mjs';

const BAYLFD = 'https://www.datenschutz-bayern.de/datenschutzreform2018/aki66.pdf';
const LFD = 'https://www.lfd.niedersachsen.de/download/219752/Hinweise_zum_Schwaerzen_von_Dokumenten_Stand_Juli_2025_.pdf';

// [Methode, was in der Datei bleibt, geeignet?]
const METHODS = [
  ['Schwarzes Rechteck, Textmarker', 'Der Text liegt unverändert darunter.', false],
  ['Schrift oder Hintergrund umfärben', 'Der Text ist unsichtbar, aber vorhanden.', false],
  ['Verpixeln, weichzeichnen', 'Je nach Stärke lässt sich der Inhalt wieder errechnen.', false],
  ['Mit Balken neu als PDF drucken', 'Der Text darunter kann als Text erhalten bleiben. In unserem Versuch war er es.', false],
  ['Ausdrucken, Stellen überkleben oder ausschneiden, dann kopieren', 'Auf der Kopie fehlt der Inhalt. Aufwendig, aber ohne besondere Software möglich.', true],
  ['Schwärzungsfunktion, die Inhalte entfernt', 'Der Inhalt wird aus der Datei genommen. Das Ergebnis muss geprüft werden.', true],
];

export default {
  slug: 'pdf-schwaerzen',
  app: 'stampwright',
  order: 5,
  title: 'PDF richtig schwärzen: Daten dauerhaft entfernen',
  description:
    'Schwarze Balken genügen nicht: So entfernen Sie vertrauliche Daten aus PDF und Scan, prüfen Textebene und Metadaten. Mit Beispiel und Checkliste.',
  h1: 'PDF richtig schwärzen – vertrauliche Daten dauerhaft entfernen',
  lead: 'Ein schwarzer Balken über dem Namen genügt nicht. Oft lässt sich der Text darunter weiter markieren, kopieren und durchsuchen. Hier sehen Sie den Unterschied, die typischen Fehler bei Scans und Metadaten und wie Sie eine Datei vor der Weitergabe prüfen.',
  teaser: 'Warum ein schwarzer Balken nicht genügt, wo vertrauliche Daten übersehen werden und wie Sie das Ergebnis prüfen. Mit Checkliste zum Ausdrucken.',
  cardTitle: 'PDF richtig schwärzen',
  topic: 'Dokumente',
  icon: 'doc',
  download: {
    file: '/assets/downloads/checkliste-pdf-schwaerzen.pdf', image: 'checkliste', size: [720, 1019],
    title: 'Checkliste: geschwärzte Dokumente weitergeben',
    text: 'Zwölf Prüfpunkte vom Vorbereiten bis zum Versand, mit Feldern für Bearbeitung und Kontrolle.',
    format: '1 Seite, DIN A4',
  },
  published: '2026-12-22',
  updated: '2026-12-22',
  about: { '@type': 'Thing', name: 'Schwärzen von PDF-Dokumenten' },
  ogImage: { src: '/assets/img/og/pdf-schwaerzen.jpg', w: 1200, h: 630, alt: 'PDF richtig schwärzen: Personalbogen mit geschwärzten Angaben' },
  heroActions: `${btn('#checkliste', 'Zur Checkliste', { size: 'lg' })}${btn('/assets/downloads/checkliste-pdf-schwaerzen.pdf', 'Checkliste als PDF', { variant: 'secondary', size: 'lg', iconName: 'doc' })}`,
  stage: compareFigure({
    head: '<div class="stage__head"><h2 id="vergleich">Beide Briefe sehen gleich aus. <br>Einer verrät alles.</h2><p>Markieren Sie den Text im Blatt „Nur überdeckt“ und kopieren Sie ihn, oder heben Sie die Balken an.</p></div>',
  }),
  sections: [
    {
      id: 'unterschied',
      title: 'Überdecken oder entfernen: der Unterschied',
      html: `
<p>Eine PDF-Datei beschreibt jede Seite als Folge von Anweisungen: diesen Text schreiben, jene Linie zeichnen, dort ein Bild einsetzen. Ein nachträglich gezeichneter Balken ist nur eine weitere Anweisung. Er verdeckt den Text auf dem Bildschirm und lässt ihn in der Datei stehen.</p>
<p>Der Bayerische Landesbeauftragte für den Datenschutz spricht in diesem Fall von „kosmetischer“ Schwärzung: Der Text bleibt über Kopieren und Einfügen, die Volltextsuche oder ein anderes Anzeigeprogramm erreichbar. <a href="${BAYLFD}" rel="noopener noreferrer">Seine Hinweise</a> laufen auf einen einfachen Grundsatz hinaus: Inhalte entfernen, statt sie zu überdecken. Der schwarze Balken zeigt dann nur noch an, dass dort etwas stand.</p>
<h3>Welche Methoden sich für Textdokumente eignen</h3>
<div class="methods" role="table" aria-label="Methoden zum Schwärzen im Vergleich">
  ${METHODS.map(
    ([m, d, ok]) => `<div class="methods__row" role="row"><strong role="rowheader">${m}</strong><span role="cell">${d}</span><span role="cell" class="tag tag--${ok ? 'ok' : 'no'}">${icon(ok ? 'check' : 'cross')}${ok ? 'geeignet' : 'ungeeignet'}</span></div>`
  ).join('')}
</div>
<p>Auf Papier genügt Durchstreichen ebenso wenig. Gegen das Licht gehalten oder eingescannt bleibt der Text unter Filzstift häufig lesbar, warnt der <a href="${LFD}" rel="noopener noreferrer">Landesbeauftragte für den Datenschutz Niedersachsen</a>.</p>`,
    },
    {
      id: 'verborgenes',
      title: 'Textebene, Metadaten, Kommentare: was leicht übersehen wird',
      html: `
<p>Die sichtbare Seite ist nur ein Teil einer PDF-Datei. An vier weiteren Stellen können Namen, Kontodaten oder ältere Fassungen stehen bleiben.</p>
${layersFigure()}
<h3>PDF-Metadaten entfernen</h3>
<p>Öffnen Sie die Dokumenteigenschaften, in vielen Programmen mit <kbd>Strg</kbd> + <kbd>D</kbd>. Dort stehen Titel, Betreff, Autor und Schlagwörter, oft unbemerkt aus der ursprünglichen Word-Datei übernommen. Löschen Sie, was Rückschlüsse auf Personen oder vertrauliche Inhalte zulässt. Viele Programme bringen dafür eine Funktion zur Dokumentprüfung mit.</p>
<p>Auch der Dateiname gehört dazu. Eine sorgfältig geschwärzte Datei mit dem Namen <span class="fname">Abmahnung_Nora_Beispiel.pdf</span> hat ihren Zweck verfehlt.</p>
<h3>Wenn etwas übersehen wird</h3>
<p>Eine misslungene Schwärzung kann eine Datenpanne sein, die nach Art. 33 DSGVO gemeldet werden muss. Darauf weist der Bayerische Landesbeauftragte die Behörden des Landes ausdrücklich hin. Besonders ärgerlich sind Fälle, in denen dieselbe Angabe in einer Anlage oder einer zweiten Fassung ungeschwärzt mitgeschickt wird.</p>`,
    },
    {
      id: 'scans',
      title: 'Gescannte PDF schwärzen: Besonderheiten bei OCR',
      html: `
<p>Ein Scan ist zunächst ein Foto der Seite. Eine Textsuche findet darin nichts. Erst die Texterkennung, kurz OCR, legt die erkannten Wörter unsichtbar über das Bild. Damit gibt es jede Angabe zweimal: Wer nur das Bild übermalt, lässt den erkannten Text stehen. Wer nur den Text entfernt, lässt das Bild lesbar.</p>
${scanFigure()}
<p>Texterkennung liest nicht fehlerfrei. Verwechselte Zeichen, schiefe Seiten oder schwacher Druck reichen aus, damit ein Name durch die Suche fällt. Unterschriften, Stempel, Handschrift und Briefköpfe sind Bilder und tauchen im erkannten Text oft gar nicht auf.</p>
<p>Achten Sie deshalb auch auf gemischte Seiten, etwa einen normalen Vertrag mit eingefügtem Ausweisbild oder Bildschirmfoto. Die Suche meldet dort Treffer im Text, und das Bild daneben gerät aus dem Blick.</p>`,
    },
    {
      id: 'sichtpruefung',
      title: 'Sichtprüfung: fünf Handgriffe vor der Weitergabe',
      html: `
<p>Eine automatische Suche nach Namen, IBAN oder E-Mail-Adressen spart viel Zeit. Den Blick auf jede Seite ersetzt sie nicht. Der Bayerische Landesbeauftragte hält eine abschließende Kontrolle nach jeder Schwärzung für unerlässlich und warnt davor, sich auf automatische Vorschläge zu verlassen.</p>
<ol>
  <li><strong>In einem anderen Programm öffnen.</strong> Prüfen Sie die fertige Datei zum Beispiel im Browser, nicht nur dort, wo Sie geschwärzt haben.</li>
  <li><strong>Suchen.</strong> Mit <kbd>Strg</kbd> + <kbd>F</kbd> nach jedem geschwärzten Begriff, auch nach Teilen: Nachname, Aktenzeichen, die letzten Ziffern der IBAN.</li>
  <li><strong>Alles kopieren.</strong> <kbd>Strg</kbd> + <kbd>A</kbd>, <kbd>Strg</kbd> + <kbd>C</kbd> und in einen leeren Texteditor einfügen. Steht dort eine geschwärzte Angabe, geht die Datei nicht hinaus.</li>
  <li><strong>Nebenstellen ansehen.</strong> Dokumenteigenschaften, Kommentare, Anhänge und Lesezeichen.</li>
  <li><strong>Seite für Seite lesen.</strong> Vergrößert und in Ruhe: angeschnittene Buchstaben neben den Balken, andere Schreibweisen, Unterschriften und Angaben, die eine Person auch ohne Namen erkennen lassen.</li>
</ol>
<p>Ein einzelner Test ohne Fund beweist noch keine vollständige Schwärzung. Bei einem Scan ohne Textebene bleiben Suche und Kopierprobe immer leer, auch wenn alles lesbar ist. Dort zählt allein die Durchsicht. Am besten übernimmt sie jemand, der die Schwärzung nicht selbst vorgenommen hat.</p>`,
    },
    {
      id: 'lokal',
      title: 'PDF online schwärzen oder lokal auf dem Rechner?',
      html: `
<p>Onlinedienste sind schnell zur Hand. Hochgeladen wird dabei allerdings ausgerechnet die ungeschwärzte Datei. Beide Aufsichtsbehörden sind hier zurückhaltend: Bayern rät von frei zugänglichen Werkzeugen ab, bei denen offenbleibt, wo Dokumente verarbeitet und gespeichert werden. Niedersachsen zählt Dienste, die das Original in die Cloud laden, zu den ungeeigneten Methoden.</p>
<p>Bei lokaler Verarbeitung bleibt das Original auf Ihrem Rechner. Über die Qualität der Schwärzung sagt das noch nichts. Vor der Wahl eines Programms, ob kostenlos oder bezahlt, helfen drei Fragen:</p>
<ul>
  <li>Entfernt es den Inhalt oder legt es nur einen Balken darüber?</li>
  <li>Was geschieht mit Textebene, Kommentaren, Anhängen und Metadaten?</li>
  <li>Wo wird die Datei verarbeitet, und wer kann sie dort sehen?</li>
</ul>
<p>Noch ein Hinweis aus Niedersachsen: Schwärzen Sie nicht direkt auf dem USB-Stick, den Sie anschließend weitergeben. Die Originaldatei lässt sich dort unter Umständen wiederherstellen.</p>`,
    },
    {
      id: 'stempel',
      title: 'Anlagenstempel und Bates-Nummerierung',
      html: `
<p>In vielen Vorgängen folgt auf das Schwärzen das Ordnen: Alle Beteiligten sollen von derselben Seite sprechen, auch wenn der Stapel aus dreißig Dateien besteht. Dafür haben sich zwei Kennzeichen bewährt.</p>
${exhibitFigure()}
<p><strong>Der Anlagenstempel</strong> benennt ein ganzes Dokument. In deutschen Zivilverfahren ist zum Beispiel „Anlage K 1“ für die Klägerseite und „Anlage B 1“ für die Beklagtenseite üblich.</p>
<p><strong>Die Bates-Nummer</strong> kennzeichnet jede einzelne Seite mit einer <a href="https://www.everlaw.com/blog/best-practices/the-comprehensive-guide-to-bates-numbering" rel="noopener noreferrer">fortlaufenden Kennung</a>. Bekannt ist sie vor allem aus amerikanischen Verfahren. Sie hilft überall, wo viele Unterlagen zusammenkommen: bei internen Untersuchungen, Vertragsprüfungen oder umfangreichen Akten.</p>
<p>Halten Sie die Reihenfolge ein: erst schwärzen und prüfen, dann stempeln und nummerieren. So tragen die Kennzeichen genau die Fassung, auf die sich später alle beziehen. Öffnen Sie die gestempelte Datei zum Schluss noch einmal.</p>`,
    },
    {
      id: 'checkliste',
      title: 'Checkliste: geschwärzte Dokumente weitergeben',
      html: `
<p>Zwölf Punkte für jede Datei, die Ihr Haus verlässt. Die Häkchen auf dieser Seite werden nicht gespeichert.</p>
${checklistBoard()}
<p class="gdl">${btn('/assets/downloads/checkliste-pdf-schwaerzen.pdf', 'Checkliste herunterladen', { variant: 'secondary', iconName: 'doc' })}<span>PDF, eine Seite DIN A4, mit Feldern für Bearbeitung und Kontrolle</span></p>
<p>Dieser Ratgeber beschreibt das technische Vorgehen. Welche Angaben Sie schwärzen müssen oder dürfen, hängt vom Einzelfall ab und ist eine rechtliche Frage, die er nicht beantworten kann.</p>`,
    },
  ],
  appBox: {
    title: 'Stampwright: Schwärzen und Stempeln in einem Programm',
    tocTitle: 'Software in Qualitätssicherung',
    kicker: 'Windows-Programm von MP Digital Labs',
    text: 'Wir entwickeln ein Programm für genau diese Abläufe: Textstellen und Flächen schwärzen, Scans mit Texterkennung durchsuchen, Anlagen stempeln und Seiten fortlaufend nummerieren. Die Dokumente werden auf dem eigenen Rechner verarbeitet, nicht in einer Cloud.',
    note: 'Stampwright ist in der Qualitätssicherung und noch nicht erhältlich. Auch mit Stampwright bleibt die Sichtprüfung Ihre Aufgabe.',
    cta: 'Sie arbeiten regelmäßig mit solchen Unterlagen? Schreiben Sie uns, was Sie heute die meiste Zeit kostet.',
  },
  faq: [
    ['Reicht ein schwarzes Rechteck, um ein PDF zu schwärzen?', 'Nein. Ein Rechteck liegt nur über dem Text. Darunter lässt er sich weiter markieren, kopieren und durchsuchen. Verwenden Sie eine Schwärzungsfunktion, die den Inhalt entfernt, und prüfen Sie das Ergebnis.'],
    ['Lässt sich eine Schwärzung rückgängig machen?', 'Wurde der Text nur überdeckt, ja, oft mit wenigen Klicks. Wurde er wirklich aus der Datei entfernt, steht er dort nicht mehr. Heben Sie das ungeschwärzte Original deshalb getrennt auf, solange Sie es brauchen und aufbewahren dürfen.'],
    ['Kann man ein PDF kostenlos schwärzen?', 'Ja. Ganz ohne besondere Software geht es über Papier: ausdrucken, Stellen überkleben oder ausschneiden, kopieren und nur die Kopie weitergeben. Bei kostenlosen Programmen und Onlinediensten kommt es darauf an, ob Inhalte entfernt werden und wo die Datei verarbeitet wird.'],
    ['Wie schwärze ich ein eingescanntes Dokument?', 'Entfernen Sie die Stelle im Bild und in der Textebene, falls der Scan eine Texterkennung durchlaufen hat. Sehen Sie danach jede Seite selbst durch, weil die Suche Unterschriften, Stempel und falsch gelesene Zeichen nicht zuverlässig findet.'],
    ['Wie entferne ich Metadaten aus einem PDF?', 'Über die Dokumenteigenschaften oder die Funktion zur Dokumentprüfung Ihres PDF-Programms. Kontrollieren Sie Titel, Betreff, Autor und Schlagwörter und vergeben Sie einen neutralen Dateinamen.'],
    ['Was ist eine Bates-Nummer?', 'Eine fortlaufende Kennung, die jede Seite einer Dokumentensammlung eindeutig bezeichnet, zum Beispiel ABC000042. Sie läuft über alle Dateien weiter, sodass jede Seite genau einmal vorkommt.'],
    ['Wann ist Stampwright erhältlich?', 'Ein Termin steht noch nicht fest. Das Programm befindet sich in der Qualitätssicherung. Schreiben Sie uns, wenn wir Ihnen Bescheid geben sollen, sobald es erscheint.'],
  ],
  sources: [
    ['Bayerischer Landesbeauftragter für den Datenschutz: Dokumente erfolgreich schwärzen, Stand 1. März 2026', BAYLFD],
    ['Landesbeauftragter für den Datenschutz Niedersachsen: Hinweise zum datenschutzkonformen Schwärzen von Dokumenten, Stand Juli 2025', LFD],
    ['Cybersicherheitsagentur Baden-Württemberg: Umgang mit Metadaten in Dateien', 'https://www.cybersicherheit-bw.de/sites/default/files/2024-02/Factsheet_Umgang_mit_Metadaten_in_Dateien.pdf'],
    ['PDF-Spezifikation ISO 32000-1, Abschnitt 7.5.6 (Speichern von Änderungen)', 'https://opensource.adobe.com/dc-acrobat-sdk-docs/pdfstandards/PDF32000_2008.pdf'],
    ['Everlaw: Leitfaden zur Bates-Nummerierung (englisch)', 'https://www.everlaw.com/blog/best-practices/the-comprehensive-guide-to-bates-numbering'],
  ],
  sourcesAccessed: '2026-12-22',
  related: ['anlagen-stempeln'],
};
