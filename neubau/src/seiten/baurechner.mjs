// BauRechner DE
import { APPS } from '../lib/site.mjs';
import { calculatorsFor } from '../lib/ratgeber.mjs';
import { I, img, tel, tl, laden, qr, pbar, kopf, sel, preise, lim, daten, fragen, ende, vertrauen } from '../lib/marke.mjs';
const app = APPS.baurechner;
const online = Object.fromEntries(calculatorsFor(app.key).map((c) => [c.slug, c.path]));
const rechner = [
  ['Fläche &amp; Volumen'], ['Gefälle &amp; Höhe'], ['Treppen-Vorplanung', 'treppe-berechnen'], ['Mischungsverhältnis'], ['Beton', 'betonrechner'],
  ['Mauerwerk'], ['Estrich'], ['Mörtel'], ['Putz'], ['Pflaster'],
  ['Fliesen', 'materialbedarf-berechnen'], ['Trockenbau', 'trockenbau-rechner'], ['Farbe', 'materialbedarf-berechnen'], ['Holz'], ['Dämmung'],
];
const mass = (name, label, wert) => `<label class="fld">${label}<div><input name="${name}" id="d-${name}" inputmode="decimal" autocomplete="off" value="${wert}"><i>m</i></div></label>`;

export const faqs = [
  ['Was ist in der kostenlosen Version enthalten?', 'Ein aktives Projekt mit beliebig vielen Aufmaßen und darin Berechnungen, Material, Einkaufsliste und Kalkulation. Dazu alle 15 Rechner, „Ergebnis teilen“, Fotos, Aufgaben und Notizen sowie Datensicherung und Wiederherstellung. Vorhandene Projekte bleiben immer bearbeitbar.'],
  ['Ist BauRechner Pro ein Abo?', `Nein. Pro ist ein einmaliger Kauf über Google Play (derzeit ${app.pricing.proPrice}). Einmal gekauft, bleibt Pro auf dem Gerät dauerhaft aktiv, auch ohne Internet. Für ein neues Gerät stellen Sie den Kauf mit demselben Google-Konto wieder her.`],
  ['Brauche ich ein Benutzerkonto?', 'Nein. Für die Nutzung der Kernfunktionen ist kein Benutzerkonto bei MP Digital Labs erforderlich.'],
  ['Funktioniert die App ohne Internet?', 'Die eigentliche Projektarbeit, Berechnungen und lokale Datenspeicherung funktionieren offline. Für Google-Play-Käufe und deren Prüfung kann eine Verbindung erforderlich sein.'],
  ['Was passiert mit meinen Baustellenfotos?', 'Ausgewählte Fotos werden lokal in den App-Bereich übernommen und nicht automatisch auf Server von MP Digital Labs hochgeladen.'],
];

export const body = `<div style="--c:var(--br)">
${pbar(app, [['Ablauf', 'ablauf'], ['Ausprobieren', 'demo'], ['Rechner', 'rechner'], ['Preise', 'preise'], ['Fragen', 'fragen']], laden(app, { cls: 'btn--sm btn--ink' }))}
<section class="ph ph--br" aria-labelledby="page-title"><div class="wrap"><div class="ph__t"><h1 id="page-title">Vom Aufmaß bis zur Kalku&shy;lation.</h1><p class="lead">Räume messen, Material berechnen, einkaufen und den Projektpreis ausrechnen. Eine App für Handwerk, Renovierung und Bauprojekte.</p><div class="acts">${laden(app)}${tl('#demo', 'Raum ausprobieren')}</div><p class="price">Ein Projekt kostenlos. <b>Pro einmalig 24,99&nbsp;€, kein Abo.</b></p>${qr(app, 'Sie lesen am Computer?<br>Code mit dem Smartphone scannen.')}</div>${tel('br-aufmass', 'BauRechner DE: drei gespeicherte Aufmaße einer Badsanierung', 't1', { lazy: false })}${tel('br-einkauf', 'BauRechner DE: Einkaufsliste mit Gebinden und Preisen', 't2', { lazy: false })}${tel('br-ergebnis', 'BauRechner DE: Kalkulation mit Brutto-Summe', 't3', { lazy: false })}</div></section>
${vertrauen([['einmal', 'Einmal kaufen', 'Pro kostet einmalig 24,99&nbsp;€. Kein Abo.'], ['offline', 'Offline nutzbar', 'Messen und rechnen ohne Netz. Internet brauchen Sie für den Kauf.'], ['geraet', 'Daten auf Ihrem Gerät', 'Projekte und Fotos speichert die App lokal.'], ['konto', 'Kein Benutzerkonto', 'Sie öffnen die App und legen das erste Projekt an.']])}

<section class="sec" id="ablauf"><div class="wrap">${kopf('Einmal gemessen, überall weiterverwendet.', 'Jeder Schritt übernimmt die Werte aus dem vorigen. Am Beispiel einer Badsanierung.')}${sel(app, [
  ['Aufmaß', 'Räume, Wände und Öffnungen erfassen. Boden, Wand netto und Volumen stehen sofort da.', 'br-aufmass'],
  ['Berechnung', 'Sie wählen Fliesen, Estrich oder Trockenbau und übernehmen die gespeicherten Flächen mit einem Tipp.', 'br-berechnungen'],
  ['Einkauf', 'Aus dem Bedarf werden Kartons, Säcke und Eimer. Was im Wagen liegt, haken Sie ab.', 'br-einkauf'],
  ['Kalkulation', 'Material, Arbeitszeit, weitere Kosten, Aufschlag und Mehrwertsteuer ergeben den Projektpreis.', 'br-ergebnis'],
  ['Dokumentation', 'Fotos, Aufgaben und Notizen liegen in derselben Projektakte.', 'br-doku'],
])}</div></section>

<section class="inv inv--br"><div class="wrap"><div class="inv__p"><div class="paper">${img('br-summe', 'Ergebnis der Kalkulation: Material, Arbeitszeit, Aufschlag, Mehrwertsteuer und 3.516,89 Euro brutto', { sizes: '(max-width: 700px) 100vw, 640px' })}</div></div><div class="inv__t"><h2>Sie nennen einen Preis und können ihn erklären.</h2><p class="lead">Jede Zeile der Kalkulation führt zurück zu Aufmaß, Einkauf und Stunden. Gerechnet wird mit den Preisen, die Sie eintragen.</p><ul class="ck">${['Projekt-PDF für Kunden erzeugen und teilen', 'Einkaufsliste als Text oder CSV weitergeben', 'Berechnungsvarianten vergleichen', 'Budget und Ist-Ausgaben verfolgen'].map((x) => `<li>${I.check}${x}</li>`).join('')}</ul><p class="fine">Diese vier Funktionen gehören zu Pro. Die Kalkulation selbst ist kostenlos.</p></div></div></section>

<section class="sec" id="demo"><div class="wrap">${kopf('Ein Raum, fünf Werte.', 'Tragen Sie die Maße ein. Gerechnet wird nur in Ihrem Browser.')}
<div class="dm dm--raum" data-raum><div class="dm__f">${mass('laenge', 'Länge', '6,30')}${mass('breite', 'Breite', '3,90')}${mass('hoehe', 'Raumhöhe', '2,50')}<label class="hk"><input type="checkbox" name="verschnitt" checked><span>10&nbsp;% Verschnitt für Fliesen oder Bodenbelag</span></label></div>
<div class="dm__o"><div class="plan"><svg viewBox="0 0 640 330" role="img" aria-label="Grundriss des Raums im Maßstab"><g data-plan></g></svg></div><p class="dm__h" data-hinweis role="status"></p>
<dl class="werte"><div><dt>Bodenfläche</dt><dd data-w="boden">24,57 m²</dd></div><div><dt>mit Verschnitt</dt><dd data-w="material">27,03 m²</dd></div><div><dt>Wandfläche</dt><dd data-w="wand">51,00 m²</dd></div><div><dt>Umfang</dt><dd data-w="umfang">20,40 m</dd></div><div><dt>Volumen</dt><dd data-w="volumen">61,43 m³</dd></div></dl>
<p class="small dm__n">Vereinfachte Rechnung ohne Fenster und Türen. Die App zieht Öffnungen ab und speichert das Aufmaß im Projekt.</p></div></div></div></section>

<section class="sec r15" id="rechner"><div class="wrap">${kopf('15 Rechner, alle kostenlos dabei.', 'Fünf davon können Sie gleich hier im Browser benutzen, mit derselben Rechenlogik wie in der App.')}
<ul class="r15__l">${rechner.map(([t, s]) => (s ? `<li><a href="${online[s]}">${t}<span>online rechnen${I.arrow}</span></a></li>` : `<li>${t}</li>`)).join('')}</ul></div></section>

<section class="sec tb" id="preise"><div class="wrap">${kopf('Ein Projekt kostenlos. Alle weiteren einmalig.')}${preise(app, [['Projekte', 'ein aktives', 'mehrere'], ['Aufmaße je Projekt', 'beliebig viele', 'beliebig viele'], ['Alle 15 Rechner und „Ergebnis teilen“', 1, 1], ['Material, Einkaufsliste und Kalkulation', 1, 1], ['Fotos, Aufgaben und Notizen', 1, 1], ['Datensicherung und Wiederherstellung', 1, 1], ['Projekt-PDF für Kunden', 0, 1], ['Einkaufsliste teilen und als CSV exportieren', 0, 1], ['Berechnungsvarianten vergleichen', 0, 1], ['Budget und Ist-Ausgaben', 0, 1], ['Projekte kopieren', 0, 1]], laden(app, { anlass: 'preis' }))}</div></section>

<section class="sec"><div class="wrap">${kopf('Was BauRechner nicht kann.', 'Besser, Sie wissen es vor dem Kauf.')}${lim([['Keine Statik und keine Normprüfung', 'Die Rechner liefern überschlägige Mengen. Fachliche Prüfung und Herstellerangaben ersetzen sie nicht.'], ['Keine Händlerpreise', 'Die App rechnet mit den Preisen, die Sie selbst eintragen.'], ['Kein automatischer Abgleich zwischen Geräten', 'Ihre Projekte liegen nur auf dem Gerät. Auf ein anderes Gerät übertragen Sie sie mit der Datensicherung.'], ['Kein iPhone', 'BauRechner DE gibt es nur für Android.']])}</div></section>
${daten(app, 'Ihre Projekte bleiben auf dem Gerät.', 'Projekt-, Material-, Foto- und Eingabedaten speichert die App lokal. Es gibt kein MP-Digital-Labs-Konto und kein eigenes Cloud-Backend.', 'Backups und Exporte entstehen nur, wenn Sie sie selbst anlegen und einen Speicherort oder eine andere App auswählen.')}
${fragen(app, faqs)}
${ende(app, 'Messen Sie den ersten Raum auf.', 'Kostenlos, ohne Konto. Pro kaufen Sie bei Bedarf einmalig für 24,99&nbsp;€.', laden(app))}</div>`;
