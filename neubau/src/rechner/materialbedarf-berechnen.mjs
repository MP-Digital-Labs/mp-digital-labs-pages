// Online-Rechner „Materialbedarf berechnen“ (Entwurf B4/MA-31 des BR-Marketings, Freigabe G1 vom 06.12.2026).
// Fliesen wie TileCalculator, Wandfarbe wie PaintCalculator der App BauRechner DE 1.0.0+53.
import { example, proNote } from '../lib/rechner.mjs';

const fl = example('fliesen').out;
const fa = example('farbe').out;

export default {
  slug: 'materialbedarf-berechnen',
  app: 'baurechner',
  order: 4,
  campaign: 'rechner_material',
  topic: 'Fliesen und Farbe',
  icon: 'calc',
  tools: ['fliesen', 'farbe'],
  title: 'Materialbedarf berechnen: Fliesen & Wandfarbe',
  description:
    'Wie viele Fliesen, Kartons und Liter Farbe? Fläche eingeben, Verschnitt und Ergiebigkeit wählen, Bedarf und Gebinde sofort sehen. Kostenlos.',
  h1: 'Materialbedarf berechnen – Fliesen und Wandfarbe',
  cardTitle: 'Materialbedarf: Fliesen und Farbe',
  lead: 'Die häufigste Frage vor dem Baumarkt: Wie viel muss ich kaufen? Hier rechnen Sie Fliesen und Wandfarbe mit Verschnitt und Reserve und sehen direkt, wie viele Kartons oder Eimer es werden.',
  teaser: 'Fliesen, Kartons und Liter Wandfarbe – mit Verschnitt, Reserve und Gebinden.',
  published: '2026-12-06',
  updated: '2027-01-01',
  sections: [
    {
      id: 'beispiel-fliesen',
      title: 'Beispiel: Bad-Boden mit großen Fliesen',
      html: `<p>Der Boden hat 5,88 m². Mit 10 % Verschnitt sind ${fl.mitVerschnitt} m² zu belegen. Eine Fliese mit 60 × 30 cm hat 0,18 m², also ${fl.fliesen.replace(' Stk.', '')} Fliesen. Bei 6 Fliesen je Karton sind das ${fl.kartons} Kartons, zusammen ${fl.kaufmenge} m².</p>
<p>Gerechnet wird: Fliesen = Fläche × (1 + Verschnitt) ÷ Fläche einer Fliese, aufgerundet; Kartons = Fliesen ÷ Fliesen je Karton, aufgerundet.</p>`,
    },
    {
      id: 'beispiel-farbe',
      title: 'Beispiel: Wohnzimmer zweimal streichen',
      html: `<p>42 m² Wandfläche, zwei Anstriche, die Farbe reicht laut Eimer für 7 m² je Liter: 84 m² ÷ 7 = ${fa.grundbedarf} l, mit 5 % Reserve ${fa.mitReserve} l. Ein 12,5-Liter-Eimer reicht also knapp nicht – ein typischer Fall, in dem eine Rechnung vor dem Einkauf Geld und Wege spart.</p>
<p>Die Ergiebigkeit von 7 m² je Liter ist ein Beispielwert. Maßgeblich ist die Angabe auf dem Gebinde; raue oder saugende Untergründe brauchen mehr Farbe.</p>
<p><a href="/ratgeber/aufmassblatt-vorlage/">Aufmaßblatt zum Ausdrucken (PDF)</a></p>`,
    },
    {
      id: 'weitere-rechner',
      title: 'Weitere Rechner',
      html: `<p>Online finden Sie außerdem den <a href="/rechner/betonrechner/">Betonrechner</a>, den <a href="/rechner/trockenbau-rechner/">Trockenbau-Rechner</a> und den <a href="/rechner/treppe-berechnen/">Treppenrechner</a>. In der App kommen Estrich, Mauerwerk, Mörtel, Putz, Pflaster, Holz, Dämmung, Gefälle und Mischungsverhältnis dazu – 15 Rechner, alle kostenlos.</p>`,
    },
  ],
  appBox: {
    title: 'Vom Materialbedarf zur Einkaufsliste – mit BauRechner DE',
    tocTitle: 'Mit der App weiterplanen',
    kicker: 'Android-App von MP Digital Labs',
    text: 'In der App leiten Sie aus Ihren Berechnungen Materialmengen und Gebinde ab und bereiten den Einkauf vor. Material, Kosten und Fotos bleiben im Projekt. Offline und ohne Konto.',
    note: proNote(),
  },
  faq: [
    ['Wie viel Verschnitt brauche ich bei Fliesen?', '10 % als Startwert; bei Diagonalverlegung oder vielen Ecken mehr.'],
    ['Woher kenne ich die Ergiebigkeit der Farbe?', 'Sie steht auf dem Gebinde, oft als m² je Liter. Raue Untergründe brauchen mehr.'],
  ],
  related: ['betonrechner', 'trockenbau-rechner', 'treppe-berechnen'],
};
