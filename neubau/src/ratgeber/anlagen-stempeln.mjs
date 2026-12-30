// Fachangaben gestützt auf die unter sources genannten Hinweise (abgerufen am 29.12.2026).
// Zu Stampwright nur Angaben zum Entwicklungsstand: kein Preis, kein Termin, kein Vergleich mit anderen Programmen.
// published und updated = geplanter Tag der Veröffentlichung; bei Verschiebung anpassen.
import { btn } from '../lib/ui.mjs';
import { exhibitFigure } from '../lib/dokumentgrafik.mjs';

const BERLIN = 'https://www.berlin.de/gerichte/kammergericht/service/hinweise-zur-elektronischen-einreichung-von-schriftsaetzen-und-anlagen-bei-den-ordentlichen-gerichten-berlins_final2.pdf';
const LSA = 'https://sta-hal.sachsen-anhalt.de/fileadmin/Bibliothek/Politik_und_Verwaltung/MJ/MJ/sta_hal/dokumente/hinweisblatt-25-01-01.pdf';
const HAV = 'https://www.hav.de/files/media/downloads/Bezeichnung%20von%20Anlagen%20im%20beA.pdf';
const BANZ = 'https://justiz.de/laender-bund-europa/elektronische_kommunikation/bundesanzeiger_29_07_2025.pdf';
const BRAK = 'https://www.brak.de/newsroom/news/grossvolumige-dokumente-jetzt-auch-auf-usb-stick-einreichbar-1/';
const IWW = 'https://www.iww.de/ak/bea/bea-leserforum-wie-werden-anlagen-digital-gestempelt-f146270';
const LTO = 'https://www.lto.de/recht/legal-tech/l/legal-tech-stempeln-uebereinanderlegen-von-zwei-pdf-dateien';

const CHECK = [
  ['Dateien', [
    'Jede Anlage ist eine eigene PDF-Datei',
    'Dateinamen kurz, ohne Umlaute, Leerzeichen und Sonderzeichen',
    'Die unveränderten Originale sind getrennt gespeichert',
  ]],
  ['Stempel', [
    'Bezeichnung in Schriftsatz, Stempel und Dateiname stimmt überein',
    'Der Stempel verdeckt keinen Text',
    'Keine Nummer fehlt, keine ist doppelt vergeben',
  ]],
  ['Vor dem Versand', [
    'Angaben Dritter geprüft und, wo nötig, richtig geschwärzt',
    'Hinweise des zuständigen Gerichts gelesen',
    'Jede fertige Datei noch einmal geöffnet',
  ]],
];
const board = `<div class="board">${CHECK.map(
  ([t, items]) => `<fieldset><legend>${t}</legend>${items.map((i) => `<label><input type="checkbox"><span>${i}</span></label>`).join('')}</fieldset>`
).join('')}</div>`;

export default {
  slug: 'anlagen-stempeln',
  app: 'stampwright',
  order: 6,
  title: 'Anlagen stempeln und nummerieren: K1, K2 als PDF',
  description:
    'Anlagen zur Klage digital stempeln, nummerieren und für das beA benennen: drei Wege, Hinweise von Gerichten, Beispiel für Dateinamen und Checkliste.',
  h1: 'Anlagen zum Schriftsatz digital stempeln und nummerieren',
  lead: 'Wer Anlagen elektronisch einreicht, muss sie nicht ausdrucken, stempeln und wieder einscannen. Die Bezeichnung lässt sich direkt in die PDF-Datei setzen. Hier lesen Sie, was auf die Anlage gehört, wie die Datei heißen sollte und welche Wege es gibt.',
  teaser: 'Was auf die Anlage gehört, wie die Datei für das beA heißen sollte und drei Wege zum digitalen Anlagenstempel. Mit Checkliste.',
  cardTitle: 'Anlagen stempeln und nummerieren',
  topic: 'Dokumente',
  icon: 'doc',
  published: '2026-12-30',
  updated: '2026-12-30',
  about: { '@type': 'Thing', name: 'Kennzeichnung von Anlagen zu Schriftsätzen' },
  heroActions: btn('#checkliste', 'Zur Checkliste', { size: 'lg' }),
  sections: [
    {
      id: 'bezeichnung',
      title: 'Was auf die Anlage gehört',
      html: `
<p>In Zivilverfahren sind „Anlage K 1“, „K 2“ und so weiter für die Klägerseite üblich, „Anlage B 1“, „B 2“ für die Beklagtenseite. Diese Zählung empfiehlt auch ein Beitrag beim <a href="${HAV}" rel="noopener noreferrer">Hamburgischen Anwaltverein</a>. Achten Sie darauf, dass die Bezeichnung im Schriftsatz, auf der Anlage und im Dateinamen übereinstimmt.</p>
<p>Wo sie stehen soll, beschreiben Gerichte und Länder in eigenen Hinweisen. Zwei Beispiele:</p>
<ul>
  <li>Die <a href="${BERLIN}" rel="noopener noreferrer">ordentlichen Gerichte in Berlin</a> möchten die Anlagenbezeichnung auf sämtlichen Seiten der Anlage sehen, nach Möglichkeit oben rechts.</li>
  <li><a href="${LSA}" rel="noopener noreferrer">Sachsen-Anhalt</a> nennt als Mindestmaß eine druckfähige Bezeichnung wie „Anlage 1“ auf den Anlagen.</li>
</ul>
<p>Sehen Sie deshalb vor dem Einreichen in die Hinweise des zuständigen Gerichts.</p>`,
    },
    {
      id: 'dateinamen',
      title: 'Eine Datei je Anlage, mit klarem Namen',
      html: `
<p>Beide Hinweisblätter sehen für jede Anlage eine eigene Datei vor. Ein Beispiel aus Berlin:</p>
<p><span class="fname">01_20220121_AnlageK1_Kuendigung</span></p>
<p>Technische Vorgaben für den elektronischen Rechtsverkehr stehen in der <a href="${BANZ}" rel="noopener noreferrer">Bekanntmachung zu § 5 ERVV</a> vom Juli 2025:</p>
<ul>
  <li><strong>Länge:</strong> höchstens 90 Zeichen einschließlich Dateiendung.</li>
  <li><strong>Zeichen:</strong> deutsche Buchstaben, Ziffern, Unterstrich und Minus. Ein Punkt steht nur vor der Dateiendung.</li>
  <li><strong>Reihenfolge:</strong> eine logische Nummerierung, wenn Sie mehrere Dateien senden.</li>
  <li><strong>Menge:</strong> höchstens 1.000 Dateien und 200 Megabyte. So viel passt laut <a href="${BRAK}" rel="noopener noreferrer">Bundesrechtsanwaltskammer</a> auch in eine beA-Nachricht.</li>
</ul>
<p>Einzelne Gerichte wünschen engere Grenzen. Berlin bittet um höchstens 60 Zeichen und um Namen ohne Umlaute und ß. Wer sich daran hält, bleibt auch innerhalb der allgemeinen Vorgaben.</p>`,
    },
    {
      id: 'wege',
      title: 'Drei Wege zum digitalen Anlagenstempel',
      html: `
<h3>Stempelfunktion im PDF-Programm</h3>
<p>Für wenige Anlagen genügt oft die Stempel- oder Kommentarfunktion eines PDF-Programms, <a href="${IWW}" rel="noopener noreferrer">auch eines kostenlosen</a>. Legen Sie sich einen eigenen Stempel an und prüfen Sie bei jeder Datei Bezeichnung und Nummer. Speichern Sie das Ergebnis so, dass der Stempel fest zur Seite gehört und nicht als verschiebbarer Kommentar darüberliegt.</p>
<h3>Kommandozeile</h3>
<p>Wer sich damit auskennt, legt eine PDF-Datei mit dem Stempel über die Anlage. Eine <a href="${LTO}" rel="noopener noreferrer">Anleitung der Legal Tribune Online</a> zeigt das Verfahren am Beispiel eines Briefkopfs und nennt den Anlagenstempel als weitere Anwendung. Für jede Bezeichnung brauchen Sie eine eigene Stempelvorlage.</p>
<h3>Stapelverarbeitung</h3>
<p>Bei umfangreichen Verfahren hilft ein Programm, das alle Dateien in einem Durchgang stempelt und selbst weiterzählt. Legen Sie vorher die Reihenfolge fest und sehen Sie sich die Vorschau an. Eine später eingeschobene Anlage verschiebt sonst alle folgenden Nummern.</p>
<h3>Und Onlinedienste?</h3>
<p>Dabei verlassen die Unterlagen Ihren Rechner. Klären Sie vorher, wo sie verarbeitet werden und ob das mit Ihrer Pflicht zur Verschwiegenheit vereinbar ist.</p>`,
    },
    {
      id: 'seiten',
      title: 'Anlagenstempel oder Seitennummer?',
      html: `
${exhibitFigure()}
<p>Der Anlagenstempel bezeichnet das Dokument. Eine Bates-Nummer bezeichnet jede einzelne Seite und läuft über alle Dateien weiter. Sie ist vor allem aus amerikanischen Verfahren bekannt. Nützlich ist sie überall, wo viele Unterlagen zusammenkommen: Die Angabe „Seite ABC000008“ bleibt eindeutig, auch wenn jemand die Dateien anders sortiert.</p>
<p>Müssen Angaben unkenntlich gemacht werden, schwärzen und prüfen Sie zuerst und stempeln danach. Wie das geht, steht im Ratgeber <a href="/ratgeber/pdf-schwaerzen/">PDF richtig schwärzen</a>.</p>`,
    },
    {
      id: 'checkliste',
      title: 'Checkliste vor dem Einreichen',
      html: `
<p>Neun Punkte für jeden Schriftsatz mit Anlagen. Die Häkchen auf dieser Seite werden nicht gespeichert.</p>
${board}
<p>Dieser Ratgeber beschreibt das technische Vorgehen und ist keine Rechtsberatung. Maßgeblich sind die geltenden Vorschriften und die Hinweise des Gerichts.</p>`,
    },
  ],
  appBox: {
    title: 'Stampwright: viele Anlagen in einem Durchgang stempeln',
    tocTitle: 'Software in Qualitätssicherung',
    kicker: 'Windows-Programm von MP Digital Labs',
    text: 'Wir entwickeln ein Programm für genau diese Arbeit: Anlagenstempel und fortlaufende Seitennummern für viele PDF-Dateien, auf der ersten oder auf jeder Seite, mit Vorschau. Die Dokumente werden auf dem eigenen Rechner verarbeitet, nicht in einer Cloud.',
    note: 'Stampwright ist in der Qualitätssicherung und noch nicht erhältlich.',
    cta: 'Sie stempeln regelmäßig Anlagen? Schreiben Sie uns, was Sie heute die meiste Zeit kostet.',
  },
  faq: [
    ['Muss der Anlagenstempel auf jede Seite?', 'Das ist nicht überall gleich. Die ordentlichen Gerichte in Berlin möchten die Bezeichnung auf sämtlichen Seiten der Anlage. Sachsen-Anhalt nennt als Mindestmaß eine druckfähige Bezeichnung auf der Anlage. Fragen Sie im Zweifel beim Gericht nach.'],
    ['Muss ich Anlagen zum Stempeln ausdrucken?', 'Nein. Der Stempel lässt sich direkt in die PDF-Datei setzen. Das erspart das Scannen, und vorhandener Text bleibt durchsuchbar.'],
    ['Darf ich alle Anlagen in einer Datei senden?', 'Die Hinweise aus Berlin und Sachsen-Anhalt sehen für jede Anlage eine eigene Datei vor. Prüfen Sie, was Ihr Gericht verlangt.'],
    ['Was mache ich, wenn eine Anlage nachträglich dazukommt?', 'Ist der Schriftsatz noch nicht eingereicht, nummerieren Sie neu und gleichen alle Verweise im Text ab. Ist er schon eingereicht, setzen Sie die Zählung fort, damit die bereits verwendeten Nummern eindeutig bleiben.'],
  ],
  sources: [
    ['Ordentliche Gerichte Berlins: Hinweise zur elektronischen Einreichung von Schriftsätzen und Anlagen', BERLIN],
    ['Sachsen-Anhalt: Hinweise für die Einreichung elektronischer Dokumente, Stand 1. Januar 2025', LSA],
    ['Hamburgischer Anwaltverein: Bezeichnung von Anlagen im beA', HAV],
    ['Bekanntmachung zu § 5 ERVV, Bundesanzeiger vom 29. Juli 2025', BANZ],
    ['Bundesrechtsanwaltskammer: Meldung zur ERVB 2025, 1. August 2025', BRAK],
    ['IWW, beA-Leserforum: Wie werden Anlagen digital gestempelt? (2022)', IWW],
    ['Legal Tribune Online: Übereinanderlegen von zwei PDF-Dateien (2020)', LTO],
  ],
  sourcesAccessed: '2026-12-29',
  related: ['pdf-schwaerzen'],
};
