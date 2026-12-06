// Online-Rechner „Betonrechner“ (Entwurf B2/MA-29 des BR-Marketings, Freigabe G1 vom 06.12.2026).
// Rechnet wie ConcreteCalculator der App BauRechner DE 1.0.0+53: ein Bauteil je Rechnung, kein Feld „Anzahl“.
import { example, proNote } from '../lib/rechner.mjs';

const platte = example('beton').out;
const fundament = example('beton', { laenge: '0,40', breite: '0,40', staerke: '80' }).out;
const saeckeFundament = parseInt(fundament.saecke, 10);

export default {
  slug: 'betonrechner',
  app: 'baurechner',
  order: 2,
  campaign: 'rechner_beton',
  topic: 'Beton',
  icon: 'box',
  tools: ['beton'],
  title: 'Betonrechner: Betonmenge & Säcke berechnen',
  description:
    'Betonmenge für Bodenplatte oder Fundament berechnen: Volumen mit Reserve, Anzahl Säcke und Kosten. Kostenlos, ohne Anmeldung.',
  h1: 'Betonrechner – Betonmenge und Säcke berechnen',
  cardTitle: 'Betonrechner',
  lead: 'Länge, Breite und Stärke eingeben, Reserve wählen: Der Rechner zeigt die Betonmenge in Kubikmetern und, wenn Sie die Ergiebigkeit kennen, die Zahl der Säcke. So sehen Sie schnell, ob Sackware reicht oder Transportbeton sinnvoller ist.',
  teaser: 'Betonmenge für Bodenplatte oder Fundament: Volumen mit Reserve, Säcke und Kosten.',
  published: '2026-12-06',
  updated: '2026-12-06',
  sections: [
    {
      id: 'so-rechnet-er',
      title: 'So wird die Betonmenge berechnet',
      html: `<p>Das Volumen ist Länge mal Breite mal Stärke, alles in Metern: 15 cm sind also 0,15 m. Auf das Volumen kommt eine Reserve für Unebenheiten, Schalung und Verluste; 5 % sind ein üblicher Startwert. Für Sackware teilen Sie das Volumen in Litern durch die Ergiebigkeit, die auf jedem Sack steht, und runden auf.</p>
<ol>
  <li>Volumen = Länge × Breite × Stärke</li>
  <li>Volumen mit Reserve = Volumen × (1 + Reserve in %)</li>
  <li>Säcke = Volumen mit Reserve in Litern ÷ Ergiebigkeit je Sack, aufgerundet</li>
</ol>`,
    },
    {
      id: 'beispiel-bodenplatte',
      title: 'Beispiel 1: Bodenplatte für ein Gartenhaus',
      html: `<p>3,00 m × 2,50 m × 0,15 m = ${platte.grundmenge} m³. Mit 5 % Reserve sind das ${platte.mitReserve} m³. Ergibt ein Sack laut Packung 20 Liter, brauchen Sie 1.181 l ÷ 20 l = 59,1, also ${platte.saecke}. Bei dieser Menge lohnt sich oft der Vergleich mit Transportbeton oder einem Mischer.</p>`,
    },
    {
      id: 'beispiel-fundamente',
      title: 'Beispiel 2: Punktfundamente für einen Carport',
      html: `<p>Ein Fundament mit 0,40 × 0,40 × 0,80 m hat ${fundament.grundmenge} m³, mit 5 % Reserve ${fundament.mitReserve} m³. Bei 20 Litern je Sack sind das ${fundament.saecke} je Fundament, für sechs Fundamente also ${6 * saeckeFundament} Säcke.</p>
<p class="note">Tipp: Jedes Fundament einzeln rechnen und aufrunden – so bleibt bei jedem Fundament genug übrig.</p>`,
    },
    {
      id: 'hinweise',
      title: 'Worauf Sie achten sollten',
      html: `<ul>
  <li>Die Ergiebigkeit steht auf der Packung und unterscheidet sich je Produkt. Die 20 l im Beispiel sind ein Beispielwert.</li>
  <li>Betonfestigkeit, Bewehrung, Frosttiefe und Untergrund klärt der Rechner nicht. Dafür gelten die Herstellerangaben und bei tragenden Bauteilen die Statik.</li>
</ul>`,
    },
  ],
  appBox: {
    title: 'Beton, Schalung und Einkauf in einem Projekt – mit BauRechner DE',
    tocTitle: 'Mit der App weiterplanen',
    kicker: 'Android-App von MP Digital Labs',
    text: 'In der Android-App BauRechner DE rechnen Sie denselben Betonbedarf, leiten daraus Material und Gebinde für die Einkaufsliste ab und halten Kosten, Fotos und Notizen im Projekt fest. Alle 15 Rechner sind kostenlos, die App funktioniert offline und ohne Konto.',
    note: proNote(),
  },
  faq: [
    ['Wie viel Reserve sollte ich einplanen?', '5 % sind ein üblicher Startwert. Bei unebenem Untergrund oder aufwendiger Schalung eher mehr.'],
    ['Wie viele Säcke brauche ich für 1 m³?', 'Das hängt von der Ergiebigkeit ab: Bei 20 l je Sack sind es 50 Säcke ohne Reserve. Verwenden Sie den Wert auf der Packung.'],
    ['Ersetzt der Rechner eine Statik?', 'Nein. Er berechnet nur Mengen.'],
  ],
  related: ['treppe-berechnen', 'trockenbau-rechner', 'materialbedarf-berechnen'],
};
