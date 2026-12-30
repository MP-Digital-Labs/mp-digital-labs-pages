// Ratgeber nach Entwurf E2 (Marketing, Kampagne Organisch-Reichweite-2026-12, MA-27).
// Fachangaben belegt durch die Bundesnetzagentur (Glossar „Brennwert (Gas)“ und Seite „Rechnungen“,
// geprüft am 06.12.2026). App-Aussagen belegt durch den Store-Text VerbrauchsMonitor 1.0.5.
// Nicht behauptet: dass die App selbst m³ in kWh umrechnet (nicht durch den Store-Text belegt).

import { icon, numInput } from '../lib/ui.mjs';

const rechner = `<div class="demo" data-demo="gas">
  <div class="demo__form" role="group" aria-labelledby="rechner">
    <p class="demo__label"><span>Eingabe</span><span>Gaszähler</span></p>
    ${numInput({ name: 'alt', label: 'Alter Zählerstand', min: 0, max: 999999, step: 0.001, value: 12340, unit: 'm³', range: false })}
    ${numInput({ name: 'neu', label: 'Neuer Zählerstand', min: 0, max: 999999, step: 0.001, value: 12480, unit: 'm³', range: false })}
    ${numInput({ name: 'zustand', label: 'Zustandszahl', min: 0.5, max: 1.5, step: 0.0001, value: 0.95, unit: '', range: false })}
    ${numInput({ name: 'brennwert', label: 'Brennwert', min: 5, max: 15, step: 0.001, value: 11.2, unit: 'kWh/m³', range: false })}
    <p class="demo__hint">Zählerstände ohne Tausenderpunkt eingeben, Nachkommastellen mit Komma (z. B. 12480,365).</p>
  </div>
  <div class="demo__out">
    <div class="aura" aria-hidden="true"></div>
    <p class="note" data-warn hidden>${icon('shield')}<span><strong>Bitte prüfen:</strong> <span data-warn-text>Der neue Zählerstand liegt unter dem alten.</span></span></p>
    <div class="demo__res">
      <div class="demo__kpi demo__kpi--main" aria-live="polite"><span>Verbrauch in Kilowattstunden (Näherung)</span><strong><span data-out="kwh">1.489,6</span><small>kWh</small></strong></div>
      <div class="demo__kpi"><span>Verbrauch in Kubikmetern</span><strong><span data-out="m3">140</span><small>m³</small></strong></div>
      <div class="demo__kpi"><span>Umrechnungsfaktor</span><strong><span data-out="faktor">10,64</span><small>kWh/m³</small></strong></div>
    </div>
    <p class="demo__note">${icon('sparkle')}<span><strong>Näherung – maßgeblich ist Ihre Rechnung.</strong> Gerechnet wird mit der Formel oben: m³ × Zustandszahl × Brennwert. Der Rechner rechnet nur in Ihrem Browser; Eingaben werden weder gespeichert noch übertragen. Voreingestellt sind die Beispielwerte unten.</span></p>
  </div>
</div>`;

export default {
  slug: 'gas-kubikmeter-in-kwh',
  app: 'verbrauchsmonitor',
  order: 2,
  // Eigene Kampagnenkennung für den Online-Rechner (GF 06.12.2026): vm_rechner_gas_202612
  campaign: 'rechner_gas',
  topic: 'Gasverbrauch',
  icon: 'flame',
  title: 'Gas: m³ in kWh umrechnen – Rechner und Formel',
  description:
    'm³ × Zustandszahl × Brennwert = kWh. Kostenlos online rechnen, mit Beispiel und Hinweis, wo beide Werte auf Ihrer Gasrechnung stehen.',
  h1: 'Gas: Kubikmeter in Kilowattstunden umrechnen',
  cardTitle: 'Gasverbrauch von m³ in kWh umrechnen',
  lead: 'Ihr Gaszähler misst Kubikmeter (m³). Abgerechnet wird aber in Kilowattstunden (kWh). Die Umrechnung ist einfach, wenn Sie zwei Werte von Ihrer Gasrechnung kennen.',
  teaser: 'Die Formel mit Zustandszahl und Brennwert, ein Rechenbeispiel und ein Rechner, der nur in Ihrem Browser rechnet.',
  published: '2026-12-06',
  updated: '2026-12-22',
  sections: [
    {
      id: 'formel',
      title: 'Die Formel',
      html: `<p class="card"><strong>kWh = Verbrauch in m³ × Zustandszahl × Brennwert</strong></p>
<ul>
  <li><strong>Verbrauch in m³:</strong> neuer Zählerstand minus alter Zählerstand.</li>
  <li><strong>Zustandszahl:</strong> Sie rechnet das gemessene Gasvolumen auf den Normzustand um (0 °C, 1.013,25 mbar) und berücksichtigt so Temperatur und Luftdruck am Zähler. Sie liegt meist knapp unter 1.</li>
  <li><strong>Brennwert:</strong> der Energiegehalt des Gases in kWh pro m³. Laut Bundesnetzagentur liegt er bei L-Gas zwischen 8,4 und ca. 11,2 kWh/m³, bei dem in Deutschland überwiegend gelieferten H-Gas bei ca. 10 bis 13,1 kWh/m³.</li>
</ul>`,
    },
    {
      id: 'werte',
      title: 'Wo stehen Zustandszahl und Brennwert?',
      html: `<p>Beide Werte stehen auf Ihrer Gasrechnung. Abgerechnet wird mit einem Abrechnungsbrennwert: einem Durchschnitt für den Abrechnungszeitraum. Der Brennwert hängt von der Zusammensetzung des Gases ab und schwankt deshalb; der Netzbetreiber veröffentlicht ihn monatsgenau. Zustandszahl und Brennwert unterscheiden sich je nach Netzgebiet und Zeitraum; maßgeblich sind immer die Werte auf Ihrer eigenen Rechnung. Wer zwischen zwei Rechnungen selbst rechnet, nimmt am einfachsten die Werte der letzten Rechnung und erhält so eine gute Näherung.</p>`,
    },
    {
      id: 'beispiel',
      title: 'Beispielrechnung',
      html: `<ul>
  <li>Zählerstand am 1. Januar: 12.340 m³, am 1. Februar: 12.480 m³ → Verbrauch 140 m³</li>
  <li>Zustandszahl 0,95; Brennwert 11,2 kWh/m³</li>
  <li>140 × 0,95 × 11,2 = <strong>1.489,6 kWh</strong></li>
</ul>
<p><em>Beispielwerte; maßgeblich sind die Werte auf Ihrer Rechnung.</em></p>`,
    },
    {
      id: 'rechner',
      title: 'Rechner: m³ in kWh',
      html: `<p>Tragen Sie Ihre Zählerstände und die Werte von Ihrer Rechnung ein.</p>
${rechner}`,
    },
  ],
  appBox: {
    title: 'Gasverbrauch mit VerbrauchsMonitor Zählerstand festhalten',
    tocTitle: 'Mit der App festhalten',
    kicker: 'Android-App von MP Digital Labs',
    text: 'Wer monatlich abliest, sieht den Gasverbrauch der Heizsaison im Verlauf statt einmal im Jahr auf der Rechnung. Mit VerbrauchsMonitor Zählerstand tragen Sie Ablesedatum und Zählerstand ein; der Verbrauch zwischen zwei Ablesungen erscheint in der Übersicht (kostenlos, bis zu 2 Zähler). Mit Pro (einmaliger Kauf, kein Abo) hinterlegen Sie Tarife mit Arbeits- und Grundpreis und sehen geschätzte Kosten.',
    note: 'Die Daten bleiben auf Ihrem Gerät, ein Benutzerkonto ist nicht nötig. Die berechneten Kosten sind Schätzungen und ersetzen keine Abrechnung Ihres Versorgers.',
    cta: 'VerbrauchsMonitor Zählerstand ist kostenlos bei Google Play erhältlich. Pro ist ein einmaliger Kauf, kein Abo.',
  },
  faq: [
    ['Warum ist der Brennwert nicht jeden Monat gleich?', 'Erdgas ist ein Naturprodukt; sein Energiegehalt hängt von der genauen Zusammensetzung ab. Für die Rechnung wird deshalb ein durchschnittlicher Abrechnungsbrennwert verwendet.'],
    ['Was ist der Unterschied zwischen H-Gas und L-Gas?', 'H-Gas hat einen höheren Energiegehalt als L-Gas. Welches Gas Sie erhalten, steht auf Ihrer Rechnung oder erfahren Sie bei Ihrem Netzbetreiber.'],
    ['Warum liegt die Zustandszahl unter 1?', 'Sie rechnet das Gasvolumen am Zähler auf den Normzustand bei 0 °C und 1.013,25 mbar um. Weil das Gas am Zähler in der Regel deutlich wärmer als 0 °C ist, ergibt sich meist ein Wert knapp unter 1.'],
  ],
  sourcesAccessed: '2026-12-06',
  sources: [
    ['Bundesnetzagentur: Brennwert (Gas)', 'https://www.bundesnetzagentur.de/SharedDocs/A_Z_Glossar/B/Brennwert%20(Gas).html'],
    ['Bundesnetzagentur: Rechnungen', 'https://www.bundesnetzagentur.de/DE/Vportal/Energie/RechnungenSperrungen/Rechnungen-table.html'],
  ],
  related: ['zaehlerstand-jahreswechsel'],
};
