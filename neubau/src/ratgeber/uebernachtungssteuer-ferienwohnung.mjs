// Ratgeber Übernachtungssteuer und Registrierung (Bielefeld, Duisburg, Hürth, Lahr, München) mit Druckvorlage „Belegungsplan 2027“.
// Drei Pflichten immer getrennt halten: Steuer, steuerliche Anmeldung des Betriebs, Registrierungsnummer fürs Inserat.
// Fachangaben zur Steuer: Beherbergungssteuersatzung II-14 und FAQ der Stadt Bielefeld (Serviceportal),
// geprüft am 22.12.2026; Quartalsregel: FAQ Nr. 3.6. Zweckentfremdungssatzung: amtliche Bekanntmachung
// vom 19.12.2026 (§§ 6, 7, 12, 13, 15). Hürth: Satzung vom 29.09.2026 und FAQ der Stadt. Lahr: Satzung, öffentlich
// bekannt gemacht am 04.11.2026. München: Satzung (ZeS, § 5a) und Infoblatt des Sozialreferats, Starttermin laut
// Bundesnetzagentur geplant. Duisburg: Satzung 21.10 (Lesefassung), geprüft am 30.12.2026. Bei Änderungen nachziehen, vor allem München ab 20.01.2027.
// App-Aussagen belegt durch Store-Text und App-Code FeWoCockpit 1.1.1 (live seit 29.12.2026): feste Beträge mit Startdatum.
// Nicht behaupten: prozentuale Abgaben, Steueranmeldung durch die App, „passend für jede Gemeinde“, unterstützte Städte.

import { btn } from '../lib/ui.mjs';

const VORLAGE = '/assets/downloads/belegungsplan-ferienwohnung-2027.pdf';

export default {
  slug: 'uebernachtungssteuer-ferienwohnung',
  app: 'fewocockpit',
  order: 1,
  campaign: 'ratgeber_steuer',
  campaignPeriod: '202701',
  topic: 'Ferienwohnung vermieten',
  icon: 'euro',
  download: {
    file: VORLAGE, image: 'belegungsplan', size: [720, 509],
    title: 'Belegungsplan 2027',
    text: 'Zwei Halbjahre mit Feiertagen und Kalenderwochen, dazu eine Buchungsliste mit Feldern für Personen, Nächte und Steuer.',
    format: '3 Seiten, DIN A4 quer',
  },
  title: 'Übernachtungssteuer und Registrierung für Ferienwohnungen',
  description:
    'Bettensteuer oder Registrierungsnummer? Was private Vermieter 2027 in Bielefeld, Duisburg, Hürth, Lahr und München beachten müssen. Mit Belegungsplan.',
  h1: 'Übernachtungssteuer und Registrierung: Was private Vermieter tun müssen',
  cardTitle: 'Übernachtungssteuer und Registrierung für Ferienwohnungen',
  lead: 'Für Ferienwohnungen gelten in immer mehr Städten neue Vorschriften. Manche Städte erheben eine Übernachtungssteuer, auch Bettensteuer oder Beherbergungssteuer genannt. Andere verlangen eine Registrierungsnummer im Inserat, einige beides. Hier lesen Sie, worin sich die Pflichten unterscheiden und was 2027 in Bielefeld, Duisburg, Hürth, Lahr und München auf private Vermieter zukommt.',
  teaser: 'Steuer oder Registrierungsnummer? Pflichten und Fristen in Bielefeld, Duisburg, Hürth, Lahr und München. Dazu ein Belegungsplan 2027 zum Ausdrucken.',
  published: '2026-12-22',
  updated: '2027-01-01',
  sections: [
    {
      id: 'unterschied',
      title: 'Steuer oder Registrierungsnummer? Drei Pflichten, die Sie auseinanderhalten sollten',
      html: `<ul>
  <li><strong>Übernachtungssteuer:</strong> Sie ziehen den Betrag vom Gast ein und führen ihn an die Stadt ab. Ob es die Steuer gibt und wie hoch sie ist, legt jede Stadt in einer Satzung fest.</li>
  <li><strong>Steuerliche Anmeldung:</strong> Erhebt Ihre Stadt die Steuer, melden Sie ihr außerdem, dass Sie vermieten. Manche Städte nennen auch das „Registrierung“. Eine Nummer für Ihr Inserat ist damit nicht verbunden.</li>
  <li><strong>Registrierungsnummer für das Inserat:</strong> Sie dient dem Schutz von Wohnraum und hat mit der Steuer nichts zu tun. Verlangt Ihre Stadt eine solche Nummer, brauchen Sie sie für jede Unterkunft, bevor Sie sie online anbieten.</li>
</ul>
<p>Eine bundesweite Pflicht zur Registrierungsnummer gibt es nicht. Seit dem 20. Mai 2026 gilt zwar eine EU-Verordnung zur Kurzzeitvermietung. Registrieren müssen Sie Ihre Unterkunft laut Bundesnetzagentur aber nur, wenn Ihre Kommune ein solches Verfahren eingeführt hat. Die Nummer ersetzt auch keine Genehmigung, falls Ihre Stadt für die Vermietung eine verlangt.</p>`,
    },
    {
      id: 'vergleich',
      title: 'Bielefeld, Hürth, Lahr und München im Vergleich',
      html: `<div class="table-wrap"><table class="gtable">
  <caption>Steuer pro Person und Nacht. Nummer: Registrierungsnummer für das Inserat. Stand: 22. Dezember 2026</caption>
  <thead><tr><th scope="col">Stadt</th><th scope="col">Steuer</th><th scope="col">Nummer</th></tr></thead>
  <tbody>
    <tr><td><strong>Bielefeld</strong></td><td>3 €</td><td>ja</td></tr>
    <tr><td><strong>Hürth</strong></td><td>2,50 €</td><td>–</td></tr>
    <tr><td><strong>Lahr</strong></td><td>3 €</td><td>–</td></tr>
    <tr><td><strong>München</strong></td><td>keine</td><td>geplant</td></tr>
  </tbody>
</table></div>
<ul>
  <li><strong>Steuer:</strong> In Bielefeld und Hürth gilt sie ab dem 1. Januar 2027, in Lahr ab dem 1. April 2027.</li>
  <li><strong>Anmeldung für die Steuer, wenn Sie bereits vermieten:</strong> in Bielefeld bis 1. April 2027. In Hürth endete die Frist am 31. Dezember 2026, in Lahr am 15. Dezember 2026.</li>
  <li><strong>Nummer im Inserat:</strong> Ein Strich bedeutet, dass die Stadt nicht in der Liste der Bundesnetzagentur mit Registrierungsverfahren steht (Stand 26. Oktober 2026). In München ist der Start für den 20. Januar 2027 geplant.</li>
</ul>`,
    },
    {
      id: 'bielefeld',
      title: 'Bielefeld: die Steuer im Überblick',
      html: `<ul>
  <li><strong>Höhe:</strong> 3 € pro Person und Nacht, auch für Kinder.</li>
  <li><strong>Registrierung:</strong> Wer am 1. Januar 2027 bereits vermietet, registriert sich bis spätestens 1. April 2027 online bei der Stadt. Wer erst danach mit dem Vermieten beginnt, zeigt das vor dem Start an. Sie brauchen dafür die BundID oder „Mein Unternehmenskonto“.</li>
  <li><strong>Steuererklärung:</strong> einmal im Quartal, jeweils bis zum 10. April, 10. Juli, 10. Oktober und 10. Januar. Sie geben sie auch dann ab, wenn niemand übernachtet hat.</li>
  <li><strong>Zahlung:</strong> innerhalb von sieben Kalendertagen, nachdem Sie den Bescheid erhalten haben.</li>
  <li><strong>Mehrere Unterkünfte:</strong> Die Übernachtungen erklären Sie für jede Unterkunft einzeln.</li>
  <li><strong>Buchungsportale:</strong> Airbnb, Booking.com und andere Portale führen die Steuer in Bielefeld nicht für Sie ab. Sie ziehen sie selbst vom Gast ein, egal woher die Buchung kommt.</li>
</ul>`,
    },
    {
      id: 'rechnen',
      title: 'So rechnen Sie in Bielefeld',
      html: `<p class="card"><strong>Steuer = Personen × Nächte × Steuersatz</strong></p>
<p>Zwei Erwachsene und ein Kind bleiben vier Nächte: 3 × 4 × 3 € = <strong>36 €</strong>.</p>
<p>Auf der Rechnung weisen Sie die Steuer getrennt aus. Umsatzsteuer fällt darauf nach Angaben der Stadt nicht an.</p>`,
    },
    {
      id: 'quartalsende',
      title: 'Bielefeld: Aufenthalte über das Quartalsende',
      html: `<p>Geht ein Aufenthalt über das Quartalsende, teilen Sie ihn auf. Die Stadt ordnet die Übernachtungen dem Quartal zu, in dem der Gast sie in Anspruch genommen hat.</p>
<p>Ein Beispiel: Zwei Personen reisen am 29. März an und am 3. April ab.</p>
<div class="table-wrap"><table class="gtable">
  <caption>Beispielrechnung mit 3 € pro Person und Nacht</caption>
  <thead><tr><th scope="col">Quartal</th><th scope="col">Nächte</th><th scope="col">Übernachtungen</th><th scope="col">Steuer</th></tr></thead>
  <tbody>
    <tr><td>Januar bis März</td><td>3</td><td>6</td><td>18 €</td></tr>
    <tr><td>April bis Juni</td><td>2</td><td>4</td><td>12 €</td></tr>
    <tr><td><strong>Gesamt</strong></td><td><strong>5</strong></td><td><strong>10</strong></td><td><strong>30 €</strong></td></tr>
  </tbody>
</table></div>
<p>Die Nacht vom 31. März auf den 1. April steht im Beispiel im ersten Quartal, weil sie dort beginnt. Ausdrücklich geregelt hat die Stadt diese eine Nacht in ihren veröffentlichten Angaben nicht. Wenn Sie sichergehen möchten, fragen Sie beim Geschäftsbereich Steuern der Stadt nach.</p>`,
    },
    {
      id: 'sonderfaelle',
      title: 'Bielefeld: Storno, Nichtanreise und Befreiungen',
      html: `<ul>
  <li><strong>Storniert der Gast,</strong> fällt keine Steuer an.</li>
  <li><strong>Kommt der Gast nicht und hat auch nicht storniert,</strong> fällt die Steuer trotzdem an.</li>
  <li><strong>Befreit</strong> sind Klassenfahrten und andere schulische Veranstaltungen sowie Fahrten, die nachweislich der Jugendförderung dienen, jeweils einschließlich der Begleitpersonen. Befreit ist auch, wer unter der Adresse der Unterkunft gemeldet ist.</li>
  <li><strong>Den Nachweis</strong> gibt Ihnen der Gast schriftlich, spätestens bei der Abreise. Bewahren Sie ihn beim Buchungsvorgang auf. Nachträglich erstattet die Stadt nichts.</li>
</ul>`,
    },
    {
      id: 'zweckentfremdung',
      title: 'Bielefeld: Wohnraum-Identitätsnummer für das Inserat',
      html: `<p>Seit dem 20. Dezember 2026 gilt in Bielefeld eine Zweckentfremdungssatzung. Sie schützt Wohnraum und betrifft auch die Kurzzeitvermietung. Die Pflichten daraus bestehen zusätzlich zur Steuer:</p>
<ul>
  <li><strong>Vorher anzeigen:</strong> Wer Wohnraum kurzzeitig vermietet, zeigt das der Stadt vorher an, für jede Wohnung einzeln. Das gilt auch, wenn keine Genehmigung nötig ist.</li>
  <li><strong>Nummer angeben:</strong> Die Stadt teilt daraufhin eine Wohnraum-Identitätsnummer mit. Sie muss in jedem Angebot gut sichtbar stehen.</li>
  <li><strong>Jeden Aufenthalt melden:</strong> spätestens am zehnten Tag nach Beginn. Bleibt die Meldung aus, erlischt die Nummer.</li>
  <li><strong>Genehmigung einholen:</strong> Nötig ist sie, wenn Wohnraum im Kalenderjahr an mehr als 90 Tagen kurzzeitig vermietet wird. Bei Studierenden liegt die Grenze bei 180 Tagen.</li>
</ul>
<h3>Und wenn die Ferienwohnung schon länger besteht?</h3>
<p>Räume, die bereits vor Inkrafttreten der Satzung und seitdem ohne Unterbrechung anderen als Wohnzwecken dienten, zählen nicht zum geschützten Wohnraum. Ob das auf Ihre Ferienwohnung zutrifft, klären Sie am besten mit der Wohnungsaufsicht der Stadt. Auf Antrag bestätigt die Stadt mit einem Negativattest, dass keine Genehmigung erforderlich ist. Bewahren Sie Belege über Ihre bisherige Vermietung deshalb gut auf.</p>
<p>Verstöße können mit einem Bußgeld geahndet werden, im äußersten Fall mit bis zu 500.000 €.</p>`,
    },
    {
      id: 'huerth',
      title: 'Hürth: Steuer ab Januar, Anmeldefrist bereits abgelaufen',
      html: `<ul>
  <li><strong>Höhe:</strong> 2,50 € pro Gast und Übernachtung ab dem 1. Januar 2027. Minderjährige sind befreit. Bleibt ein Gast ohne Unterbrechung, fällt die Steuer für höchstens 21 Tage an.</li>
  <li><strong>Anmeldung als Vermieter:</strong> Wer zum 1. Januar 2027 vermietet, musste sich bis 31. Dezember 2026 bei der Stadt registrieren. Haben Sie das versäumt, holen Sie es umgehend nach. Das geht online. Gemeint ist die Anmeldung für die Steuer, keine Nummer für das Inserat.</li>
  <li><strong>Steueranmeldung:</strong> jeweils bis zum 15. Tag nach Quartalsende, erstmals bis zum 15. April 2027. Auch ohne Gäste geben Sie eine Nullmeldung ab.</li>
  <li><strong>Zahlung:</strong> bis zum 30. Tag nach Quartalsende, erstmals bis zum 30. April 2027.</li>
  <li><strong>Aufenthalt über das Quartalsende:</strong> Hier zählt anders als in Bielefeld das Quartal, in dem der Gast anreist.</li>
</ul>`,
    },
    {
      id: 'duisburg',
      title: 'Duisburg: Steuer ab Januar, Anzeigefrist bereits abgelaufen',
      html: `<p>Ab dem 1. Januar 2027 erhebt Duisburg eine Beherbergungssteuer von 3 € je Gast und entgeltlicher Übernachtung. Die Satzung nennt Ferienwohnungen ausdrücklich. Minderjährige sind ausgenommen. Die Steuer schuldet der Gast, Sie ziehen sie ein und führen sie ab.</p>
<p>Wer am 1. November 2026 schon vermietet hat, musste den Betrieb bis zum 30. November 2026 beim Amt für Rechnungswesen und Steuern anzeigen. Haben Sie das versäumt, holen Sie es nach. Neue Vermieter zeigen den Betrieb an, bevor sie beginnen. Diese Anzeige gehört zur Steuer. Ob Sie für Ihr Inserat eine Nummer brauchen, erfragen Sie getrennt bei der Stadt.</p>
<p>Die Steuer melden und zahlen Sie je Kalendervierteljahr, jeweils bis zum 10. Tag nach dessen Ende. Für das erste Quartal ist das der 10. April 2027.</p>
<p>Buchungen, die Sie vor dem Inkrafttreten der Satzung am 1. August 2026 rechtsverbindlich bestätigt haben, sind nicht abgabepflichtig.</p>
<p>Quelle: <a href="https://www.duisburg.de/rathaus/rathausundpolitik/ortsrecht/S21.10-Lesefassung.pdf" rel="noopener noreferrer">Beherbergungssteuersatzung der Stadt Duisburg</a>, Stand 30. Dezember 2026. Keine Steuerberatung.</p>`,
    },
    {
      id: 'lahr',
      title: 'Lahr: Steuer ab April, Anmeldefrist bereits abgelaufen',
      html: `<ul>
  <li><strong>Höhe:</strong> 3 € pro Gast und Übernachtung ab dem 1. April 2027, auf Camping- und Reisemobilplätzen 1,50 €. Unter 18 Jahren fällt keine Steuer an. Bleibt ein Gast ohne Unterbrechung, wird sie für höchstens 21 Tage erhoben.</li>
  <li><strong>Anmeldung als Vermieter:</strong> Wer am 1. Januar 2027 bereits vermietet, musste das der Stadt bis zum 15. Dezember 2026 anzeigen. Haben Sie das noch nicht getan, holen Sie es am besten sofort nach.</li>
  <li><strong>Steueranmeldung:</strong> jeweils bis zum 15. Tag nach Quartalsende. Für das erste Quartal mit Steuer ist das der 15. Juli 2027. Danach erhalten Sie einen Bescheid und zahlen innerhalb eines Monats.</li>
  <li><strong>Aufzeichnungen:</strong> Halten Sie Namen, Alter und Aufenthaltsdauer aller Gäste fest.</li>
  <li><strong>Ältere Buchungen:</strong> Aufenthalte, die beim Beschluss der Satzung am 21. Oktober 2026 nachweislich schon vertraglich vereinbart waren, bleiben steuerfrei.</li>
</ul>`,
    },
    {
      id: 'muenchen',
      title: 'München: keine Steuer, aber eine Registrierungsnummer',
      html: `<p>In Bayern dürfen Städte keine Übernachtungssteuer erheben. Der Bayerische Verfassungsgerichtshof hat dieses Verbot am 14. November 2025 bestätigt. Für Ferienwohnungen in München gilt stattdessen seit dem 1. August 2026 eine neue Zweckentfremdungssatzung:</p>
<ul>
  <li><strong>Registrieren:</strong> Wer eine Unterkunft über Online-Portale kurzzeitig vermieten will, muss sie vorher registrieren. Jede Unterkunft bekommt eine eigene Nummer, die ins Inserat gehört. Das ist kostenlos.</li>
  <li><strong>Start:</strong> Im Infoblatt der Stadt (Stand Juli 2026) war das Portal noch nicht benannt. Die Bundesnetzagentur nennt den 20. Januar 2027 als geplanten Termin. Bis zum Start können Sie sich noch nicht registrieren. Maßgeblich ist, was die Stadt bekannt gibt.</li>
  <li><strong>Genehmigung:</strong> Vermieten Sie eine ganze Wohnung mehr als acht Wochen im Kalenderjahr kurzzeitig, brauchen Sie zusätzlich eine Genehmigung. Die Nummer ersetzt sie nicht.</li>
</ul>`,
    },
    {
      id: 'notieren',
      title: 'Was Sie je Buchung notieren sollten',
      html: `<ol>
  <li>Unterkunft</li>
  <li>An- und Abreise</li>
  <li>Zahl der Erwachsenen und Kinder, wo nötig mit Namen und Alter</li>
  <li>eingezogene Steuer</li>
  <li>gegebenenfalls den Nachweis für eine Befreiung</li>
</ol>`,
    },
    {
      id: 'belegungsplan',
      title: 'Belegungsplan 2027 zum Ausdrucken',
      html: `<p>Die kostenlose Vorlage enthält alle zwölf Monate mit Wochenenden, Kalenderwochen und den bundesweiten Feiertagen. Dazu kommt eine Buchungsliste mit Spalten für Personen, Nächte und Steuer. Sie brauchen dafür keine Anmeldung.</p>
<p class="gdl">${btn(VORLAGE, 'Belegungsplan 2027 öffnen', { variant: 'secondary', iconName: 'doc' })}<span>PDF, 3 Seiten, DIN A4 quer</span></p>`,
    },
    {
      id: 'staedte',
      title: 'So prüfen Sie Ihre Stadt',
      html: `<ol>
  <li><strong>Steuer:</strong> Suchen Sie auf der Website Ihrer Stadt nach „Übernachtungssteuer“, „Beherbergungssteuer“ oder „Bettensteuer“. Achten Sie auf Satz, Befreiungen, Anmeldefrist und Termine.</li>
  <li><strong>Registrierungsnummer:</strong> Die Bundesnetzagentur veröffentlicht eine Liste der Kommunen mit Registrierungsverfahren und nennt geplante Starts.</li>
  <li><strong>Genehmigung:</strong> Fragen Sie nach einer Zweckentfremdungssatzung. Sie kann die Zahl der Vermietungstage begrenzen.</li>
</ol>
<p>Jede Stadt regelt das selbst. Maßgeblich ist immer die aktuelle Satzung.</p>
<p class="note"><strong>Hinweis:</strong> Dieser Beitrag fasst öffentliche Angaben der Städte und Behörden zusammen. Er ersetzt keine Steuer- oder Rechtsberatung.</p>`,
    },
  ],
  appBox: {
    title: 'Lieber auf dem Smartphone? Belegungsplan mit FeWoCockpit',
    tocTitle: 'Belegungsplan auf dem Smartphone',
    kicker: 'Android-App von MP Digital Labs',
    text: 'Mit FeWoCockpit führen Sie Belegungsplan, Buchungen und Zahlungen auf Ihrem Android-Gerät. Sie hinterlegen den Satz Ihrer Gemeinde mit Startdatum, getrennt für Erwachsene und Kinder. Die App berechnet daraus den Betrag je Buchung. Für eine Unterkunft mit insgesamt zwei Buchungen ist das kostenlos. Weitere Buchungen und die Quartalsauswertung gehören zu Pro.',
    free: ['eine Unterkunft mit insgesamt zwei Buchungen', 'Buchungen, Gäste und Zahlungen an einem Ort', 'Buchungsbestätigung per WhatsApp, E-Mail oder SMS'],
    pro: ['unbegrenzt viele Buchungen und mehrere Unterkünfte', 'Quartalsauswertung mit Übernachtungen und Betrag, auch als CSV', 'Buchungen als CSV-Tabelle mit Nächten, Erwachsenen und Kindern'],
    note: 'Welcher Satz gilt und wer befreit ist, steht in der Satzung Ihrer Stadt. Prozentuale Abgaben berechnet die App nicht, und die Steuererklärung geben Sie selbst ab.',
    cta: 'FeWoCockpit ist für eine Unterkunft mit insgesamt zwei Buchungen kostenlos. Pro ist ein einmaliger Kauf, kein Abo.',
  },
  faq: [
    ['Braucht jede Ferienwohnung in Deutschland eine Registrierungsnummer?', 'Nein. Die Pflicht besteht nur in Kommunen, die ein Registrierungsverfahren eingeführt haben. Welche das sind, veröffentlicht die Bundesnetzagentur.'],
    ['Reicht die Anmeldung für die Steuer auch für die Registrierungsnummer?', 'Verlassen Sie sich darauf nicht. In Bielefeld sind es zwei getrennte Meldungen: die Registrierung als Beherbergungsbetrieb für die Steuer und die Anzeige der Kurzzeitvermietung für die Wohnraum-Identitätsnummer.'],
    ['Muss ich für Kinder Übernachtungssteuer zahlen?', 'Das hängt von der Stadt ab. In Bielefeld ja, der Satz ist derselbe wie für Erwachsene. In Duisburg, Hürth und Lahr sind Gäste unter 18 Jahren befreit.'],
    ['Führt Airbnb die Bettensteuer in Bielefeld ab?', 'Nein. Die Stadt hat keine Vereinbarung mit Buchungsportalen. Sie ziehen die Steuer selbst vom Gast ein und führen sie ab.'],
    ['Muss ich etwas melden, wenn niemand übernachtet hat?', 'In Bielefeld und Hürth ja. Dort melden Sie für das Quartal null Übernachtungen.'],
    ['Was gilt in Bielefeld für Gäste, die schon im Dezember 2026 angereist sind?', 'Dazu nennt die Stadt in ihren veröffentlichten Angaben keine eigene Regel. Fragen Sie in diesem Fall beim Geschäftsbereich Steuern nach.'],
  ],
  sourcesAccessed: '2026-12-22',
  sources: [
    ['Stadt Bielefeld, Serviceportal: Beherbergungssteuer mit FAQ', 'https://service.bielefeld.de/detail/-/vr-bis-detail/dienstleistung/18720240/show'],
    ['Beherbergungssteuersatzung der Stadt Bielefeld (PDF)', 'https://www.bielefeld.de/sites/default/files/datei/2026/II-14-Beherbergungssteuersatzung-1.pdf'],
    ['Zweckentfremdungssatzung der Stadt Bielefeld (PDF)', 'https://www.bielefeld.de/sites/default/files/datei/2026/Zweckentfremdungssatzung_191226.pdf'],
    ['Stadt Hürth: Beherbergungssteuer mit Satzung und FAQ', 'https://www.huerth.de/vv/produkte/rathaus/dezernat2/steuer-finanzverwaltung/steuern/Beherbergungssteuer.php'],
    ['Stadt Hürth: Pressemitteilung vom 27. Oktober 2026', 'https://www.huerth.de/pressearchiv-2026/2026-10-27-Beherbergungssteuer.php'],
    ['Beherbergungssteuersatzung der Stadt Duisburg (PDF, abgerufen am 30. Dezember 2026)', 'https://www.duisburg.de/rathaus/rathausundpolitik/ortsrecht/S21.10-Lesefassung.pdf'],
    ['Stadt Lahr: Übernachtungssteuersatzung', 'https://www.lahr.de/oeffentliche-bekanntmachung-uebernachtungssteuersatzung-city-tax-online-veroeffentlicht-04-11-2026.290946.htm'],
    ['Landeshauptstadt München: Zweckentfremdungssatzung', 'https://stadt.muenchen.de/rathaus/stadtrecht/vorschrift/970/version2/0.html'],
    ['Landeshauptstadt München: Infoblatt Registrierungspflicht (PDF)', 'https://stadt.muenchen.de/dam/Home/Stadtverwaltung/Sozialreferat/wohnungsamt/Zweckentfremdung/LHM_Infoblatt_Registrierungspflicht_Kurzzeitvermietung.pdf'],
    ['Bayerischer Verfassungsgerichtshof: Pressemitteilung zu Vf. 3-VII-23 (PDF)', 'https://www.bayern.verfassungsgerichtshof.de/media/images/bayverfgh/3-vii-23-pressemitteilung.pdf'],
    ['Bundesnetzagentur: Kurzzeitvermietung', 'https://www.bundesnetzagentur.de/DE/Fachthemen/Digitales/Kurzzeitvermietung/artikel.html'],
  ],
};
