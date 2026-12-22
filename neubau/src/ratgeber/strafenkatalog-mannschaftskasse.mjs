// Ratgeber Strafenkatalog mit Druckvorlage. Beträge = Startvorlagen der App Kabinenkasse 1.0.0
// (lib/domain/vorlagen.dart, deutsch); es sind Vorschläge, keine üblichen Durchschnittswerte.
// Anrede „du/ihr“ wie in der App und im Store-Eintrag.

import { btn } from '../lib/ui.mjs';

const VORLAGE = '/assets/downloads/strafenkatalog-mannschaftskasse.pdf';

const tabelle = (titel, zeilen) => `<h3>${titel}</h3>
<div class="table-wrap"><table class="gtable">
  <thead><tr><th scope="col">Strafe</th><th scope="col">Beispiel</th></tr></thead>
  <tbody>${zeilen.map(([t, b]) => `<tr><td>${t}</td><td>${b}</td></tr>`).join('')}</tbody>
</table></div>`;

export default {
  slug: 'strafenkatalog-mannschaftskasse',
  app: 'kabinenkasse',
  order: 1,
  campaign: 'ratgeber_strafenkatalog',
  topic: 'Mannschaftskasse',
  icon: 'doc',
  download: {
    file: VORLAGE, image: 'strafenkatalog', size: [720, 1019],
    title: 'Strafenkatalog für die Mannschaft',
    text: 'Je eine Seite für Fußball, Handball und Kegelclub, mit Beispielbeträgen und einer Spalte für eigene Werte.',
    format: '3 Seiten, DIN A4',
  },
  title: 'Strafenkatalog für die Mannschaftskasse: Vorlage',
  description:
    'Strafenkatalog für Fußball, Handball und Kegelclub zum Ausdrucken. Mit Beispielbeträgen und fünf Regeln, die Streit in der Kabine vermeiden.',
  h1: 'Strafenkatalog für die Mannschaftskasse',
  lead: 'Ein guter Strafenkatalog ist kurz, allen bekannt und vor der Runde beschlossen. Hier findest du Vorlagen für Fußball, Handball und Kegelclub, dazu fünf Regeln, die Streit in der Kabine vermeiden.',
  teaser: 'Vorlagen für Fußball, Handball und Kegelclub mit Beispielbeträgen, auch zum Ausdrucken.',
  published: '2026-12-22',
  updated: '2026-12-22',
  sections: [
    {
      id: 'vorlagen',
      title: 'Drei Vorlagen mit Beispielbeträgen',
      html: `<p>Die Beträge sind Vorschläge. Legt im Team gemeinsam fest, was zu euch passt.</p>
${tabelle('Fußball', [
  ['Zu spät zum Training', '2 €'],
  ['Zu spät zum Spiel', '5 €'],
  ['Training unentschuldigt verpasst', '10 €'],
  ['Ausrüstung vergessen', '3 €'],
  ['Gelbe Karte wegen Meckerns', '5 €'],
  ['Gelb-Rote oder Rote Karte', '15 €'],
  ['Handy in der Kabine', '2 €'],
  ['Erstes Saisontor', '1 Kiste'],
])}
${tabelle('Handball und Hallensport', [
  ['Zu spät zum Training', '2 €'],
  ['Zu spät zum Spiel', '5 €'],
  ['Training unentschuldigt verpasst', '10 €'],
  ['Unnötige Zeitstrafe', '3 €'],
  ['Rote Karte', '15 €'],
  ['Hallenschuhe vergessen', '3 €'],
  ['Harz in der Halle', '5 €'],
])}
${tabelle('Kegelclub', [
  ['Pudel', '0,20 €'],
  ['Kranz verpasst', '0,50 €'],
  ['Klingel oder Glocke', '0,50 €'],
  ['Zu spät', '2 €'],
  ['Entschuldigt gefehlt', '3 €'],
  ['Unentschuldigt gefehlt', '5 €'],
])}
<p>Viele Teams nehmen zusätzlich einen festen Monatsbeitrag. In unseren Vorlagen sind es 5 € für die Mannschaft und 10 € für den Kegelclub.</p>`,
    },
    {
      id: 'ausdrucken',
      title: 'Strafenkatalog zum Ausdrucken',
      html: `<p>Eine Seite je Sportart, mit freier Spalte für eure eigenen Beträge und Platz für weitere Strafen. Ausfüllen, unterschreiben, in der Kabine aufhängen.</p>
<p class="gdl">${btn(VORLAGE, 'Strafenkatalog öffnen', { variant: 'secondary', iconName: 'doc' })}<span>PDF, 3 Seiten, DIN A4</span></p>`,
    },
    {
      id: 'regeln',
      title: 'Fünf Regeln, die Streit vermeiden',
      html: `<ol>
  <li><strong>Das Team beschließt den Katalog,</strong> nicht der Kassenwart allein.</li>
  <li><strong>Jede Strafe wird am selben Tag eingetragen.</strong> Nach drei Wochen weiß niemand mehr, wer zu spät kam.</li>
  <li><strong>Den Kassenstand darf jeder jederzeit sehen.</strong></li>
  <li><strong>Es gibt einen festen Zahltag,</strong> zum Beispiel den Monatsersten.</li>
  <li><strong>Vor der Saison steht fest, wofür das Geld ist:</strong> Mannschaftsfahrt, Abschlussfeier oder neue Bälle.</li>
</ol>`,
    },
    {
      id: 'weglassen',
      title: 'Was besser nicht hineingehört',
      html: `<p>Bestraft, was jeder selbst in der Hand hat: Pünktlichkeit, Ausrüstung, Disziplin. Krankheit, Verletzungen und sportliche Fehler lasst ihr besser weg, denn sonst verliert die Kasse schnell ihren Spaß. Bei Jugendmannschaften sprecht ihr Strafen vorher mit den Eltern und dem Verein ab.</p>`,
    },
  ],
  appBox: {
    title: 'Lieber digital? Der Katalog ist in Kabinenkasse schon angelegt',
    tocTitle: 'Strafenkatalog in der App',
    kicker: 'Android-App von MP Digital Labs',
    text: 'In Kabinenkasse wählst du die Vorlage aus, passt die Beträge an und trägst Strafen mit wenigen Tipps ein. Nur der Kassenwart braucht die App; das Team muss nichts installieren.',
    free: ['Strafenkatalog mit Vorlagen, frei anpassbar', 'eine Mannschaft mit beliebig vielen Spielern', 'Zahlungen, Kisten und Kassenbuch'],
    pro: ['fertige WhatsApp-Erinnerung je Spieler oder für das ganze Team', 'GiroCode, der die Überweisung in der Banking-App ausfüllt', 'Kassenbericht als PDF'],
    note: 'Kabinenkasse bewegt kein Geld: Bezahlt wird bar oder per Überweisung.',
    cta: 'Kabinenkasse ist für eine Mannschaft kostenlos. Pro ist ein einmaliger Kauf, kein Abo.',
  },
  faq: [
    ['Wie hoch sollten Strafen in der Mannschaftskasse sein?', 'So, dass sie allen auffallen und niemandem wehtun. Kleine Beträge, die wirklich bezahlt werden, bringen der Kasse mehr als hohe, die offen bleiben.'],
    ['Wer verwaltet die Mannschaftskasse?', 'Am besten wählt das Team einen Kassenwart und eine Vertretung. Beide sollten den Stand jederzeit erklären können.'],
    ['Was passiert mit Sachstrafen wie einer Kiste?', 'Führt sie getrennt vom Geld. So bleibt der Kassenstand richtig, und trotzdem ist klar, wer noch eine Kiste schuldet.'],
  ],
};
