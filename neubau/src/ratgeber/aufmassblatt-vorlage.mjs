// Ratgeber mit Aufmaßblatt (PDF und Text aus dem BauRechner-Thread, an die Website-Regeln angeglichen). Entwurf vom 29.12.2026.
// published/updated beim Einbau auf den Tag der Veröffentlichung setzen.
import { btn } from '../lib/ui.mjs';

const VORLAGE = '/assets/downloads/aufmassblatt-vorlage.pdf';

export default {
  slug: 'aufmassblatt-vorlage',
  app: 'baurechner',
  order: 1,
  campaign: 'ratgeber_aufmassblatt',
  campaignPeriod: '202701',
  topic: 'Aufmaß',
  icon: 'doc',
  heroActions: btn(VORLAGE, 'Aufmaßblatt als PDF öffnen', { iconName: 'doc' }),
  download: {
    file: VORLAGE, image: 'aufmassblatt', size: [720, 1019],
    title: 'Aufmaßblatt für Wände und Räume',
    text: 'Wände, Fenster und Türen eintragen, Nettofläche ausrechnen. Mit einem ausgefüllten Beispiel.',
    format: '2 Seiten, DIN A4',
  },
  title: 'Aufmaßblatt Vorlage als PDF: Wände, Fenster, Türen',
  description:
    'Aufmaßblatt kostenlos als PDF zum Ausdrucken: Wandflächen, Fenster und Türen eintragen, Nettofläche berechnen. Mit ausgefülltem Beispiel.',
  h1: 'Aufmaßblatt als PDF zum Ausdrucken',
  lead: 'Mit diesem Blatt nehmen Sie einen Raum mit Wänden, Fenstern und Türen auf. Ausdrucken, Maße in Metern eintragen, fertig. Eine Anmeldung brauchen Sie nicht.',
  teaser: 'Wände, Fenster und Türen aufnehmen und die Nettofläche ausrechnen, mit Beispiel.',
  published: '2027-01-01',
  updated: '2027-01-01',
  sections: [
    {
      id: 'ausfuellen',
      title: 'So füllen Sie das Aufmaßblatt aus',
      html: `<ol>
  <li>Länge, Breite und Höhe des Raums messen.</li>
  <li>Fenster und Türen eintragen: Anzahl × Breite × Höhe.</li>
  <li>Jede Wand mit Länge × Höhe berechnen und die Öffnungen abziehen.</li>
  <li>Nettoflächen addieren.</li>
</ol>`,
    },
    {
      id: 'beispiel',
      title: 'Beispiel: Raum mit einem Fenster und einer Tür',
      html: `<p>Ein Raum mit 4,20 × 3,50 m und 2,60 m Höhe hat 40,04 m² Wandfläche. Ein Fenster (1,40 × 1,30 m) und eine Tür (0,90 × 2,00 m) nehmen 3,62 m² weg. Es bleiben <strong>36,42 m²</strong>.</p>`,
    },
    {
      id: 'vob',
      title: 'Abrechnung nach VOB/C',
      html: `<p>Das Blatt zieht jede Öffnung vollständig ab. Das passt für die Materialplanung. Für die Abrechnung nach VOB/C gelten je Gewerk eigene Abzugsregeln. Prüfen Sie dafür Vertrag und Norm.</p>`,
    },
  ],
  appBox: {
    title: 'Lieber gleich am Handy rechnen?',
    tocTitle: 'Aufmaß in der App',
    kicker: 'Android-App von MP Digital Labs',
    text: 'BauRechner DE zieht Fenster und Türen automatisch ab. Die Fläche übernehmen Sie in den passenden Rechner, etwa für Putz, Farbe oder Trockenbau.',
    free: ['ein aktives Projekt mit beliebig vielen Aufmaßen', 'alle 15 Rechner', 'Material, Einkaufsliste und Kalkulation'],
    pro: ['mehrere Projekte gleichzeitig', 'Projekt-PDF für Kunden', 'Einkaufslisten als CSV'],
    note: 'Die Projektdaten bleiben auf Ihrem Gerät, ein Benutzerkonto ist nicht nötig.',
    cta: 'BauRechner DE ist kostenlos bei Google Play erhältlich. Pro ist ein einmaliger Kauf, kein Abo.',
  },
  related: ['materialbedarf-berechnen', 'trockenbau-rechner'],
};
