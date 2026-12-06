// Online-Rechner „Treppe berechnen“ (Entwurf B1/MA-28 des BR-Marketings, Freigabe G1 vom 06.12.2026).
// Rechnet wie StairCalculator der App BauRechner DE 1.0.0+53; Beispielwerte werden beim Build berechnet.
import { example, proNote } from '../lib/rechner.mjs';

const row = (hoehe) => {
  const { out } = example('treppe', { hoehe });
  return `<tr><td>${hoehe} cm</td><td>${out.steigungen}</td><td>${out.steigung} cm</td><td>${out.auftritt} cm</td><td>${out.lauflaenge} cm</td></tr>`;
};
const ex = example('treppe').out;

export default {
  slug: 'treppe-berechnen',
  app: 'baurechner',
  order: 1,
  campaign: 'rechner_treppe',
  topic: 'Treppe',
  icon: 'stairs',
  tools: ['treppe'],
  title: 'Treppe berechnen: Steigung, Auftritt & Lauflänge',
  description:
    'Treppenrechner: Geschosshöhe eingeben, Steigungen, Auftritt und Lauflänge nach Schrittmaßregel sofort sehen. Kostenlos, ohne Anmeldung.',
  h1: 'Treppe berechnen – Steigung, Auftritt und Lauflänge',
  cardTitle: 'Treppe berechnen',
  lead: 'Geben Sie die Höhe zwischen den beiden fertigen Fußböden ein. Der Rechner verteilt sie auf gleich hohe Stufen und schätzt Auftritt und Lauflänge nach der Schrittmaßregel. Das ist eine schnelle Vorplanung, keine Treppenplanung.',
  teaser: 'Steigungen, exakte Stufenhöhe, Auftritt und Lauflänge aus der Geschosshöhe – nach der Schrittmaßregel.',
  published: '2026-12-06',
  updated: '2026-12-06',
  sections: [
    {
      id: 'so-rechnet-er',
      title: 'So rechnet der Treppenrechner',
      html: `<p>Ausgangspunkt ist die Gesamthöhe von Fertigfußboden zu Fertigfußboden. Sie wird durch die gewünschte Steigung geteilt und auf ganze Stufen gerundet. Daraus ergibt sich die tatsächliche Steigung jeder Stufe.</p>
<p>Den Auftritt schätzt die Schrittmaßregel: Zwei Steigungen plus ein Auftritt ergeben etwa 63 cm, also eine bequeme Schrittlänge. Die Lauflänge ist die Summe aller Auftritte; die oberste Stufe ist der obere Boden selbst und zählt deshalb nicht mit.</p>
<ol>
  <li>Steigungen = Gesamthöhe ÷ gewünschte Steigung, kaufmännisch auf eine ganze Zahl gerundet</li>
  <li>Exakte Steigung = Gesamthöhe ÷ Steigungen</li>
  <li>Auftritt = 63 cm − 2 × exakte Steigung</li>
  <li>Lauflänge = Auftritt × (Steigungen − 1)</li>
</ol>`,
    },
    {
      id: 'beispiel',
      title: 'Beispiel: Treppe ins Obergeschoss',
      html: `<p>Zwischen Erdgeschoss und Obergeschoss liegen 275 cm. Bei einer gewünschten Steigung von 17,5 cm ergeben sich 275 ÷ 17,5 = 15,7, also ${ex.steigungen} Steigungen. Jede Stufe ist 275 ÷ ${ex.steigungen} = ${ex.steigung} cm hoch. Der Auftritt liegt bei 63 − 2 × ${ex.steigung} = ${ex.auftritt} cm. Für ${Number(ex.steigungen) - 1} Auftritte braucht die Treppe rund ${ex.lauflaenge} cm Lauflänge im Grundriss.</p>
<div class="table-wrap"><table class="gtable">
  <caption>Rechenbeispiele bei 17,5 cm gewünschter Steigung</caption>
  <thead><tr><th scope="col">Gesamthöhe</th><th scope="col">Steigungen</th><th scope="col">Steigung</th><th scope="col">Auftritt</th><th scope="col">Lauflänge</th></tr></thead>
  <tbody>${['262', '275', '280'].map(row).join('')}</tbody>
</table></div>`,
    },
    {
      id: 'grenzen',
      title: 'Was der Rechner nicht abdeckt',
      html: `<ul>
  <li>gewendelte Treppen, Podeste, Kopfhöhe und Durchgangshöhe</li>
  <li>Grenzwerte aus DIN 18065 und der Landesbauordnung</li>
  <li>Statik und Herstellerangaben</li>
</ul>
<p>Vor Bau oder Bestellung prüft eine Fachfirma oder ein Planer die Maße.</p>`,
    },
  ],
  appBox: {
    title: 'Treppe im Projekt speichern – mit BauRechner DE',
    tocTitle: 'Mit der App weiterplanen',
    kicker: 'Android-App von MP Digital Labs',
    text: 'In der Android-App BauRechner DE steht derselbe Treppenrechner neben 14 weiteren Rechnern, etwa für Beton, Estrich und Trockenbau. Die Ergebnisse bleiben im Projekt zusammen mit Aufmaß, Material, Fotos und Notizen. Die App funktioniert offline und ohne Konto; alle Rechner sind kostenlos.',
    note: proNote(),
  },
  faq: [
    ['Welche Höhe gebe ich ein?', 'Die Höhe von Oberkante Fertigfußboden unten bis Oberkante Fertigfußboden oben, nicht die Rohbauhöhe.'],
    ['Warum 63 cm?', 'Die Schrittmaßregel (2 × Steigung + Auftritt ≈ 63 cm) beschreibt eine bequeme Schrittlänge. Sie ist ein Richtwert für die Vorplanung.'],
    ['Kann ich mit dem Ergebnis eine Treppe bestellen?', 'Nein. Das Ergebnis ist eine Vorplanung. Maße, Grenzwerte und Statik prüft eine Fachfirma.'],
  ],
  related: ['betonrechner', 'trockenbau-rechner', 'materialbedarf-berechnen'],
};
