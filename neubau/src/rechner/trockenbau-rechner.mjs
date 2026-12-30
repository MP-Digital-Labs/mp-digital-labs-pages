// Online-Rechner „Trockenbau-Rechner“ (Entwurf B3/MA-30 des BR-Marketings, Freigabe G1 vom 06.12.2026).
// Rechnet wie DrywallCalculator der App BauRechner DE 1.0.0+53.
import { example, proNote } from '../lib/rechner.mjs';

const ex = example('trockenbau').out;

export default {
  slug: 'trockenbau-rechner',
  app: 'baurechner',
  order: 3,
  campaign: 'rechner_trockenbau',
  topic: 'Trockenbau',
  icon: 'layers',
  tools: ['trockenbau'],
  title: 'Trockenbau-Rechner: Gipskartonplatten berechnen',
  description:
    'Plattenbedarf für Ständerwand oder Decke berechnen: Fläche, Lagen und Verschnitt eingeben, Anzahl Gipskartonplatten sofort sehen. Kostenlos.',
  h1: 'Trockenbau-Rechner – wie viele Platten brauche ich?',
  cardTitle: 'Trockenbau-Rechner',
  lead: 'Fläche eingeben, Plattenformat und Lagen wählen: Der Rechner zeigt, wie viele Gipskartonplatten Sie einschließlich Verschnitt brauchen.',
  teaser: 'Plattenbedarf für Ständerwand oder Decke – mit Lagen und Verschnitt.',
  published: '2026-12-06',
  updated: '2027-01-01',
  sections: [
    {
      id: 'so-rechnet-er',
      title: 'So rechnet der Trockenbau-Rechner',
      html: `<p>Die Fläche wird mit der Zahl der Lagen multipliziert: Eine doppelt beplankte Seite zählt doppelt. Dazu kommt der Verschnitt, 10 % sind ein üblicher Startwert. Das Ergebnis wird durch die Fläche einer Platte geteilt und aufgerundet.</p>
<ol>
  <li>Beplankte Fläche = Fläche × Lagen</li>
  <li>Mit Verschnitt = beplankte Fläche × (1 + Verschnitt in %)</li>
  <li>Platten = Fläche mit Verschnitt ÷ (Plattenlänge × Plattenbreite), aufgerundet</li>
</ol>`,
    },
    {
      id: 'beispiel',
      title: 'Beispiel: Ständerwand im Altbau',
      html: `<p>Eine neue Wand ist 4,20 m lang und 2,60 m hoch, also 10,92 m² je Seite. Beide Seiten einlagig beplankt ergeben ${ex.beplankt} m². Mit 10 % Verschnitt sind es ${ex.mitVerschnitt} m². Eine Platte mit 2,60 × 1,25 m hat 3,25 m²: 24,02 ÷ 3,25 = 7,4, also ${ex.platten.replace(' Stk.', '')} Platten.</p>
<p>Für eine Tür in der Wand können Sie die Öffnung abziehen; in der App geht das über das Aufmaß.</p>
<p><a href="/ratgeber/aufmassblatt-vorlage/">Aufmaßblatt zum Ausdrucken (PDF)</a></p>`,
    },
    {
      id: 'nicht-enthalten',
      title: 'Was nicht enthalten ist',
      html: `<p>Die Rechnung ermittelt die Plattenmenge. Profile (CW, UW), Schrauben, Dämmung, Spachtel und Fugenband berechnet dieser Rechner nicht, ebenso wenig Fugenversatz und Zuschnittplanung. Dafür gelten die Systemangaben des Plattenherstellers.</p>`,
    },
  ],
  appBox: {
    title: 'Aufmaß, Platten und Einkauf zusammen – mit BauRechner DE',
    tocTitle: 'Mit der App weiterplanen',
    kicker: 'Android-App von MP Digital Labs',
    text: 'In BauRechner DE erfassen Sie die Wand im Aufmaß samt Tür- und Fensteröffnungen und verwenden die Fläche direkt im Trockenbau-Rechner weiter. Aus der Berechnung leiten Sie Material und Einkaufsliste ab; Kosten und Fotos bleiben im Projekt. Kostenlos, offline, ohne Konto.',
    note: proNote(),
  },
  faq: [
    ['Wie viel Verschnitt sollte ich ansetzen?', '10 % sind ein Startwert; bei vielen Ecken, Schrägen oder Ausschnitten mehr.'],
    ['Wie rechne ich doppelte Beplankung?', 'Stellen Sie die Lagen auf 2.'],
    ['Rechnet der Rechner Profile und Schrauben?', 'Nein, nur die Platten.'],
  ],
  related: ['betonrechner', 'materialbedarf-berechnen', 'treppe-berechnen'],
};
