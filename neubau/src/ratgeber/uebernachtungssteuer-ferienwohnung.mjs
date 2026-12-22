// Ratgeber Übernachtungssteuer (Beispiel Bielefeld) mit Druckvorlage „Belegungsplan 2027“.
// Fachangaben zur Steuer: Beherbergungssteuersatzung II-14 und FAQ der Stadt Bielefeld (Serviceportal),
// geprüft am 22.12.2026; Quartalsregel: FAQ Nr. 3.6. Zweckentfremdungssatzung: amtliche Bekanntmachung
// vom 19.12.2026 (§§ 6, 7, 12, 13, 15). Hürth: Seite der Stadt. Bei Änderungen der Satzungen nachziehen.
// App-Aussagen belegt durch Store-Text und App-Code FeWoCockpit 1.0.0: ein Kurtaxe-Satz je Unterkunft ohne Startdatum.
// Bis eine Version mit Startdatum verfügbar ist, die App hier nicht für die Steuer empfehlen.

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
  title: 'Übernachtungssteuer für Ferienwohnungen: Das ist zu tun',
  description:
    'Bettensteuer ab 2027 in Bielefeld: 3 € pro Person und Nacht. Was private Vermieter erfassen und bis wann sie melden. Mit Belegungsplan 2027 zum Ausdrucken.',
  h1: 'Übernachtungssteuer für Ferienwohnungen: Was private Vermieter tun müssen',
  cardTitle: 'Übernachtungssteuer für Ferienwohnungen',
  lead: 'Viele Städte erheben eine Übernachtungssteuer, auch Bettensteuer oder Beherbergungssteuer genannt. In Bielefeld gilt sie ab dem 1. Januar 2027, und zwar nicht nur für Hotels, sondern auch für Ferienwohnungen und Privatzimmer. Hier lesen Sie, was Sie festhalten und bis wann Sie es melden.',
  teaser: 'Fristen, Rechenbeispiel und Sonderfälle am Beispiel Bielefeld. Dazu ein Belegungsplan 2027 zum Ausdrucken.',
  published: '2026-12-22',
  updated: '2026-12-22',
  sections: [
    {
      id: 'bielefeld',
      title: 'Bielefeld: die wichtigsten Punkte',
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
      title: 'So rechnen Sie',
      html: `<p class="card"><strong>Steuer = Personen × Nächte × Steuersatz</strong></p>
<p>Zwei Erwachsene und ein Kind bleiben vier Nächte: 3 × 4 × 3 € = <strong>36 €</strong>.</p>
<p>Auf der Rechnung weisen Sie die Steuer getrennt aus. Umsatzsteuer fällt darauf nach Angaben der Stadt nicht an.</p>`,
    },
    {
      id: 'quartalsende',
      title: 'Aufenthalte über das Quartalsende',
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
      title: 'Storno, Nichtanreise und Befreiungen',
      html: `<ul>
  <li><strong>Storniert der Gast,</strong> fällt keine Steuer an.</li>
  <li><strong>Kommt der Gast nicht und hat auch nicht storniert,</strong> fällt die Steuer trotzdem an.</li>
  <li><strong>Befreit</strong> sind Klassenfahrten und andere schulische Veranstaltungen sowie Fahrten, die nachweislich der Jugendförderung dienen, jeweils einschließlich der Begleitpersonen. Befreit ist auch, wer unter der Adresse der Unterkunft gemeldet ist.</li>
  <li><strong>Den Nachweis</strong> gibt Ihnen der Gast schriftlich, spätestens bei der Abreise. Bewahren Sie ihn beim Buchungsvorgang auf. Nachträglich erstattet die Stadt nichts.</li>
</ul>`,
    },
    {
      id: 'notieren',
      title: 'Was Sie je Buchung notieren sollten',
      html: `<ol>
  <li>Unterkunft</li>
  <li>An- und Abreise</li>
  <li>Zahl der Erwachsenen und Kinder</li>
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
      id: 'zweckentfremdung',
      title: 'Ebenfalls neu in Bielefeld: die Zweckentfremdungssatzung',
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
      id: 'staedte',
      title: 'Andere Städte, andere Regeln',
      html: `<p>Steuersatz, Befreiungen und Fristen legt jede Stadt selbst fest. Hürth zum Beispiel erhebt die Steuer ebenfalls ab dem 1. Januar 2027, verlangt aber 2,50 € pro Gast und Übernachtung und nimmt Minderjährige aus. Maßgeblich ist immer die Satzung Ihrer Stadt.</p>
<p class="note"><strong>Hinweis:</strong> Dieser Beitrag fasst öffentliche Angaben der Städte zusammen. Er ersetzt keine Steuer- oder Rechtsberatung.</p>`,
    },
  ],
  appBox: {
    title: 'Lieber auf dem Smartphone? Belegungsplan mit FeWoCockpit',
    tocTitle: 'Belegungsplan auf dem Smartphone',
    kicker: 'Android-App von MP Digital Labs',
    text: 'Mit FeWoCockpit führen Sie Belegungsplan, Buchungen und Zahlungen auf Ihrem Android-Gerät. <strong>Für die neue Übernachtungssteuer ist die App noch nicht ausgelegt:</strong> Das Feld „Kurtaxe“ kennt je Unterkunft nur einen festen Satz ohne Startdatum. Tragen Sie dort die Steuer ein, ändern sich auch die Beträge bereits gespeicherter Buchungen.',
    free: ['eine Unterkunft mit vollständigem Belegungsplan', 'Buchungen, Gäste und Zahlungen an einem Ort', 'Buchungsbestätigung per WhatsApp, E-Mail oder SMS'],
    pro: ['mehrere Unterkünfte in einem Kalender', 'Buchungen als CSV-Tabelle mit Nächten, Erwachsenen und Kindern'],
    note: 'Unser Rat: Halten Sie die Steuer vorerst getrennt fest, zum Beispiel in der Buchungsliste unserer Druckvorlage. Befreiungen einzelner Gäste und eine Auswertung nach Quartalen bietet die App nicht, und die Steuererklärung geben Sie selbst ab.',
    cta: 'FeWoCockpit ist für eine Unterkunft kostenlos. Pro ist ein einmaliger Kauf, kein Abo.',
  },
  faq: [
    ['Muss ich für Kinder Übernachtungssteuer zahlen?', 'In Bielefeld ja, der Satz ist derselbe wie für Erwachsene. Andere Städte nehmen Kinder oder Jugendliche aus. Für Haustiere fällt in Bielefeld keine Steuer an.'],
    ['Führt Airbnb die Bettensteuer in Bielefeld ab?', 'Nein. Die Stadt hat keine Vereinbarung mit Buchungsportalen. Sie ziehen die Steuer selbst vom Gast ein und führen sie ab.'],
    ['Muss ich eine Steuererklärung abgeben, wenn niemand übernachtet hat?', 'Ja. Dann tragen Sie für das Quartal null Übernachtungen ein.'],
    ['Was gilt für Gäste, die schon im Dezember 2026 angereist sind?', 'Dazu nennt die Stadt in ihren veröffentlichten Angaben keine eigene Regel. Fragen Sie in diesem Fall beim Geschäftsbereich Steuern nach.'],
    ['Reicht die Registrierung für die Steuer auch für die Zweckentfremdungssatzung?', 'Verlassen Sie sich darauf nicht. Beide Satzungen sehen eigene Meldungen vor: die Registrierung als Beherbergungsbetrieb für die Steuer und die Anzeige der Kurzzeitvermietung für die Wohnraum-Identitätsnummer.'],
  ],
  sourcesAccessed: '2026-12-22',
  sources: [
    ['Stadt Bielefeld, Serviceportal: Beherbergungssteuer mit FAQ', 'https://service.bielefeld.de/detail/-/vr-bis-detail/dienstleistung/18720240/show'],
    ['Beherbergungssteuersatzung der Stadt Bielefeld (PDF)', 'https://www.bielefeld.de/sites/default/files/datei/2026/II-14-Beherbergungssteuersatzung-1.pdf'],
    ['Zweckentfremdungssatzung der Stadt Bielefeld (PDF)', 'https://www.bielefeld.de/sites/default/files/datei/2026/Zweckentfremdungssatzung_191226.pdf'],
    ['Stadt Hürth: Beherbergungssteuer', 'https://www.huerth.de/vv/produkte/rathaus/dezernat2/steuer-finanzverwaltung/steuern/Beherbergungssteuer.php'],
  ],
};
