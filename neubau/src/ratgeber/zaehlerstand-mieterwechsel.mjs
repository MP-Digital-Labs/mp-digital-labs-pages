// Ratgeber für Vermieter: Zählerübergabe beim Mieterwechsel.
// App-Aussagen nach Produktseite und APPS.verbrauchsmonitor. published/updated beim Einbau auf den Tag der Veröffentlichung setzen.
import { btn } from '../lib/ui.mjs';

const VORLAGE = '/assets/downloads/ablesebogen-zaehleruebergabe-2027.pdf';

export default {
  slug: 'zaehlerstand-mieterwechsel',
  app: 'verbrauchsmonitor',
  order: 2,
  campaign: 'ratgeber_mieterwechsel',
  campaignPeriod: '202701',
  topic: 'Für Vermieter',
  icon: 'doc',
  heroActions: btn(VORLAGE, 'Vorlage als PDF öffnen', { iconName: 'doc' }),
  download: {
    file: VORLAGE, image: 'ablesebogen-2027', size: [720, 1019],
    title: 'Ablesebogen 2027 und Zählerübergabe',
    text: 'Seite 1 für die monatliche Ablesung, Seite 2 für Einzug, Auszug und Leerstand mit Feldern für beide Unterschriften.',
    format: '2 Seiten, DIN A4',
  },
  title: 'Zählerstand beim Mieterwechsel: Vorlage zur Übergabe',
  description:
    'Welche Zähler Sie bei Einzug und Auszug ablesen, wer den Stand bekommt und welche Fristen gelten. Mit Übergabebogen als PDF zum Ausdrucken.',
  h1: 'Zählerstand beim Mieterwechsel richtig festhalten',
  lead: 'Beim Mieterwechsel entscheidet ein Termin darüber, wer welchen Verbrauch bezahlt. Mit einem Bogen, den beide Seiten unterschreiben, vermeiden Sie spätere Diskussionen.',
  teaser: 'Checkliste für Einzug, Auszug und Leerstand, mit Übergabebogen zum Ausdrucken.',
  published: '2027-01-01',
  updated: '2027-01-01',
  sections: [
    {
      id: 'checkliste',
      title: 'Checkliste für den Übergabetermin',
      html: `<ol>
  <li><strong>Zählernummer prüfen:</strong> Lesen Sie die Nummer am Gerät ab und übernehmen Sie sie nicht ungeprüft aus alten Unterlagen. Im Mehrfamilienhaus hängen oft mehrere Zähler nebeneinander.</li>
  <li><strong>Alle Zähler der Wohnung ablesen:</strong> Strom, Gas, Kaltwasser und Warmwasser, soweit vorhanden.</li>
  <li><strong>Datum und Uhrzeit eintragen</strong> und jeden Zähler zusammen mit seiner Nummer fotografieren.</li>
  <li><strong>Beide Seiten unterschreiben,</strong> und jede Seite bekommt eine Kopie oder ein Foto des Bogens.</li>
  <li><strong>Stände am selben Tag weitergeben,</strong> siehe nächster Abschnitt.</li>
</ol>`,
    },
    {
      id: 'melden',
      title: 'Wer den Zählerstand bekommt und welche Fristen gelten',
      html: `<p>Der Stand geht an den bisherigen und den neuen Lieferanten sowie an den Netz- oder Messstellenbetreiber. Hat die Mietpartei einen eigenen Vertrag, meldet sie sich selbst ab und an.</p>
<ul>
  <li><strong>Strom:</strong> Eine rückwirkende Anmeldung ist nicht möglich. Der neue Vertrag muss stehen, bevor der erste Strom fließt.</li>
  <li><strong>Gas:</strong> Bei Ein- und Auszug ist eine Meldung bis zu sechs Wochen rückwirkend möglich, wenn der Vertrag vorher vereinbart war.</li>
</ul>
<p>Wer Energie entnimmt, ohne einen Vertrag abgeschlossen zu haben, landet in der Grundversorgung. Weisen Sie neue Mieter deshalb schon bei der Vertragsunterschrift darauf hin.</p>`,
    },
    {
      id: 'heizung',
      title: 'Heizung und Warmwasser: die Zwischenablesung',
      html: `<p>Wird nach Verbrauch abgerechnet, schreibt § 9b der Heizkostenverordnung bei einem Nutzerwechsel innerhalb des Abrechnungszeitraums eine Zwischenablesung vor. Das Gesetz kennt Ausnahmen, und der Mietvertrag kann etwas anderes regeln. Beauftragen Sie den Messdienst früh genug vor dem Übergabetermin.</p>`,
    },
    {
      id: 'leerstand',
      title: 'Leerstand und Ferienwohnung',
      html: `<p>Steht die Wohnung zwischen zwei Mietverhältnissen leer, lesen Sie am ersten und am letzten Tag ab. So trennen Sie Ihren eigenen Verbrauch sauber von dem der Mietparteien.</p>
<p>In einer Ferienwohnung lohnt sich ein Stand bei jeder An- und Abreise oder mindestens am Monatsende. Sie sehen dann, was ein Aufenthalt an Strom und Gas kostet, und können Ihren Übernachtungspreis prüfen. Welche Abgaben je Übernachtung dazukommen, steht im <a href="/ratgeber/uebernachtungssteuer-ferienwohnung/">Ratgeber zur Übernachtungssteuer</a>. Belegung, Gäste und Rechnungen verwalten Sie mit <a href="/apps/fewocockpit/">FeWoCockpit</a>.</p>`,
    },
  ],
  appBox: {
    title: 'Mehrere Wohnungen, viele Zähler: alles in einer App',
    tocTitle: 'Zähler in der App',
    kicker: 'Android-App von MP Digital Labs',
    text: 'In VerbrauchsMonitor Zählerstand legen Sie jeden Zähler einzeln an und tragen Stände mit Datum und Notiz ein, zum Beispiel „Auszug“ oder „Einzug“. Das geht auch offline im Keller.',
    free: ['bis zu 2 Zähler', 'Erinnerungen an Ablesetermine', 'CSV-Import, Sicherung und Wiederherstellung'],
    pro: ['unbegrenzt viele Zähler, zum Beispiel für mehrere Wohnungen', 'Monats- und Jahresvergleich', 'Tarife und geschätzte Kosten'],
    note: 'Die App ist Ihr eigenes Verbrauchsprotokoll. Sie erstellt keine Nebenkostenabrechnung und meldet keine Stände an den Versorger.',
    cta: 'VerbrauchsMonitor Zählerstand ist kostenlos bei Google Play erhältlich. Pro ist ein einmaliger Kauf, kein Abo.',
  },
  faq: [
    ['Muss der Vermieter beim Auszug den Stromzähler ablesen?', 'Hat die Mietpartei einen eigenen Stromvertrag, meldet sie ihren Stand selbst. Ein gemeinsames Protokoll ist trotzdem sinnvoll, weil es den Übergang für beide Seiten belegt.'],
    ['Was tun, wenn sich beide Seiten über den Stand uneinig sind?', 'Lesen Sie gemeinsam noch einmal ab und fotografieren Sie Stand und Zählernummer zusammen. Weicht die Rechnung später ab, reichen Sie das Foto beim Lieferanten ein.'],
    ['Wo steht die Marktlokations-ID?', 'Auf der Strom- oder Gasabrechnung. Neue Lieferanten fragen bei der Anmeldung danach.'],
  ],
  sources: [
    ['Bundesnetzagentur: Lieferantenwechsel und Umzug', 'https://www.bundesnetzagentur.de/DE/Vportal/Energie/KuendigungLieferantenwechsel/Lieferantenwechsel/artikel.html'],
    ['Verbraucherzentrale: Was passiert beim Umzug mit Strom- oder Gasvertrag?', 'https://www.verbraucherzentrale.de/wissen/energie/preise-tarife-anbieterwechsel/was-passiert-beim-umzug-mit-stromvertrag-oder-gasvertrag-10915'],
    ['Heizkostenverordnung, § 9b', 'https://www.gesetze-im-internet.de/heizkostenv/__9b.html'],
  ],
  sourcesAccessed: '2026-12-29',
  related: ['zaehlerstand-jahreswechsel', 'uebernachtungssteuer-ferienwohnung'],
};
