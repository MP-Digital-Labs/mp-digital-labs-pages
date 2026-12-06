// Ratgeberseiten zu VerbrauchsMonitor DE (Kampagne „Organisch-Reichweite-2026-12“).
// Texte inhaltlich unverändert aus den freigegebenen Marketing-Entwürfen übernommen:
//   E1_Website_Ratgeber_Jahresablesung_v01.md (MA-22)
//   E2_Website_Ratgeber_Gas-m3-in-kWh_v01.md (MA-27)
// Quelle: C:\MPDL\Marketing\VerbrauchsMonitor-DE\Kampagnen\Organisch-Reichweite-2026-12\03_Produktion\
// Inhaltliche Änderungen bitte über die VM-Marketing-Sitzung. App-Aussagen: Stand Store-Text 1.0.5.
// Play-Links mit Referrer laut UTM-Konzept (MA-16), keine Website-Analyse.

import { APPS } from '../lib/site.mjs';
import { breadcrumbs, playButton, faqLd } from '../lib/ui.mjs';

const app = APPS.verbrauchsmonitor;
const CAMPAIGN = 'vm_ratgeber_202612';
const appLink = `<a href="${app.path}"><strong>${app.name}</strong></a>`;
const play = () => `<div class="actions">${playButton(app, { size: 'lg', campaign: CAMPAIGN, prefix: 'Kostenlos bei' })}</div>`;

function page({ path, h1, crumb, fullTitle, description, content, jsonld = [] }) {
  const crumbs = [['Start', '/'], [app.name, app.path], [crumb, path]];
  return {
    path,
    title: crumb,
    fullTitle,
    description,
    theme: 'verbrauchsmonitor',
    priority: 0.7,
    lastmod: '2026-12-06',
    breadcrumbs: crumbs,
    jsonld,
    body: `
<section class="phero phero--compact" aria-labelledby="page-title">
  <div class="wrap phero__inner">
    ${breadcrumbs(crumbs)}
    <p class="eyebrow">Ratgeber</p>
    <h1 id="page-title" class="phero__title" style="max-width:18em">${h1}</h1>
  </div>
</section>
<section class="section" style="padding-top:clamp(2.5rem,4vw,4rem)">
  <div class="wrap">
    <article class="prose">
${content}
    </article>
  </div>
</section>
`,
  };
}

// ---------- E1: Zählerstand zum Jahreswechsel ----------
const e1Faq = [
  [
    'Muss ich meinen Zählerstand zum Jahreswechsel melden?',
    'Das hängt von Versorger und Vertrag ab. Viele fordern ihn mit einem Ableseschreiben oder im Kundenportal an. Ohne Meldung wird der Verbrauch häufig geschätzt.',
  ],
  [
    'Was passiert, wenn ich mich verlese?',
    'Melden Sie den richtigen Stand mit Foto beim Versorger nach. Deshalb lohnt sich das Foto mit Datum.',
  ],
  [
    'Kann die App meinen Zählerstand an den Versorger senden?',
    'Nein. VerbrauchsMonitor DE ist Ihr eigenes Verbrauchsprotokoll. Die Meldung an den Versorger erfolgt über dessen Portal, App oder Ableseschreiben.',
  ],
  ['Welche Zähler kann ich erfassen?', 'Strom, Gas, Wasser und Wärme.'],
];

const jahreswechsel = page({
  path: '/ratgeber/zaehlerstand-jahreswechsel/',
  crumb: 'Zählerstand zum Jahreswechsel',
  fullTitle: 'Zählerstand zum Jahreswechsel ablesen: Checkliste',
  description:
    'Strom, Gas und Wasser zum 31.12. richtig ablesen: Checkliste, Foto-Tipp und was Sie bei der Meldung an den Versorger beachten sollten.',
  h1: 'Zählerstand zum Jahreswechsel ablesen – so geht es richtig',
  jsonld: [faqLd(e1Faq)],
  content: `
      <p class="lead">Viele Versorger und Vermieter fragen zum Jahreswechsel nach Ihrem Zählerstand. Mit einem genauen Stand und einem Foto als Beleg vermeiden Sie Schätzungen und Rückfragen.</p>

      <h2 id="checkliste">Checkliste in fünf Schritten</h2>
      <ol>
        <li><strong>Den richtigen Zähler finden:</strong> Vergleichen Sie die Zählernummer auf dem Gerät mit der Nummer auf Ihrer letzten Rechnung oder dem Ableseschreiben. In Mehrfamilienhäusern hängen oft mehrere Zähler nebeneinander.</li>
        <li><strong>Datum notieren:</strong> Lesen Sie möglichst am Stichtag ab. Wenn das nicht geht, notieren Sie das tatsächliche Ablesedatum.</li>
        <li><strong>Nur die Vorkommastellen:</strong> Bei Strom- und Gaszählern zählen in der Regel die schwarzen Ziffern. Rot umrandete oder abgesetzte Nachkommastellen lassen Sie weg, wenn der Versorger nichts anderes verlangt.</li>
        <li><strong>Zweitarifzähler beachten:</strong> Hat Ihr Stromzähler zwei Zählwerke (HT/NT), lesen Sie beide ab.</li>
        <li><strong>Foto machen:</strong> Fotografieren Sie Zählerstand und Zählernummer zusammen. Das Foto ist Ihr Beleg, falls die Abrechnung nicht stimmt.</li>
      </ol>

      <h2 id="aufzeichnungen">Warum sich eigene Aufzeichnungen lohnen</h2>
      <p>Wer seine Stände regelmäßig notiert, sieht früh, ob der Verbrauch steigt. Dann weiß man vor der Jahresabrechnung, ob der Abschlag passt.</p>

      <h2 id="app">Zählerstände mit dem Smartphone festhalten</h2>
      <p>Mit ${appLink} (Android) tragen Sie zuerst das Ablesedatum und dann den Zählerstand ein. Die App zeigt den Verbrauch zwischen zwei Ablesungen.</p>
      <ul>
        <li><strong>Kostenlos:</strong> bis zu 2 Zähler, Erinnerungen an Ablesetermine, CSV-Import, Sicherung und Wiederherstellung</li>
        <li><strong>Pro (einmaliger Kauf, kein Abo):</strong> unbegrenzt Zähler, Monats- und Jahresvergleich, Tarife und geschätzte Kosten</li>
      </ul>
      <p>Die Daten bleiben auf Ihrem Gerät, ein Benutzerkonto ist nicht nötig.</p>
      ${play()}
      <p class="small"><em>Die berechneten Kosten sind Schätzungen und ersetzen keine Abrechnung Ihres Versorgers.</em></p>

      <h2 id="fragen">Häufige Fragen</h2>
      ${e1Faq.map(([q, a]) => `<h3>${q}</h3>\n      <p>${a}</p>`).join('\n      ')}
`,
});

// ---------- E2: Gas – m³ in kWh umrechnen ----------
const gas = page({
  path: '/ratgeber/gas-kubikmeter-in-kwh/',
  crumb: 'Gas: m³ in kWh umrechnen',
  fullTitle: 'Gasverbrauch: m³ in kWh umrechnen – mit Beispiel',
  description:
    'Ihr Gaszähler zählt Kubikmeter, die Rechnung kWh. So rechnen Sie mit Zustandszahl und Brennwert um – Schritt für Schritt mit Beispiel.',
  h1: 'Gas: Kubikmeter in Kilowattstunden umrechnen',
  content: `
      <p class="lead">Ihr Gaszähler misst Kubikmeter (m³). Abgerechnet wird aber in Kilowattstunden (kWh). Die Umrechnung ist einfach, wenn Sie zwei Werte von Ihrer Gasrechnung kennen.</p>

      <h2 id="formel">Die Formel</h2>
      <p class="formula"><strong>kWh = Verbrauch in m³ × Zustandszahl × Brennwert</strong></p>
      <ul>
        <li><strong>Verbrauch in m³:</strong> neuer Zählerstand minus alter Zählerstand</li>
        <li><strong>Zustandszahl:</strong> gleicht Druck und Temperatur am Zählerstandort aus; meist knapp unter 1</li>
        <li><strong>Brennwert:</strong> Energiegehalt des Gases in kWh pro m³; meist etwa 10 bis 12</li>
      </ul>
      <p>Beide Werte stehen auf Ihrer Gasrechnung. Sie können sich je nach Netzgebiet und Zeitraum unterscheiden.</p>

      <h2 id="beispiel">Beispiel</h2>
      <ul>
        <li>Zählerstand 1. Januar: 12.340 m³; Zählerstand 1. Februar: 12.480 m³ → Verbrauch 140 m³</li>
        <li>Zustandszahl 0,95; Brennwert 11,2 kWh/m³</li>
        <li>140 × 0,95 × 11,2 = <strong>1.489,6 kWh</strong></li>
      </ul>
      <p class="small"><em>Beispielwerte; maßgeblich sind die Werte auf Ihrer Rechnung.</em></p>

      <h2 id="verbrauch">Verbrauch regelmäßig festhalten</h2>
      <p>Wer monatlich abliest, sieht den Gasverbrauch der Heizsaison im Verlauf statt einmal im Jahr auf der Rechnung. Mit ${appLink} (Android) tragen Sie Ablesedatum und Zählerstand ein; der Verbrauch zwischen zwei Ablesungen erscheint in der Übersicht (kostenlos, bis zu 2 Zähler). Mit Pro (einmaliger Kauf, kein Abo) hinterlegen Sie Tarife mit Arbeits- und Grundpreis und sehen geschätzte Kosten.</p>
      ${play()}
`,
});

export default [jahreswechsel, gas];
