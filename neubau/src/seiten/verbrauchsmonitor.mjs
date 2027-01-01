// VerbrauchsMonitor Zählerstand
import { APPS } from '../lib/site.mjs';
import { img, tel, tl, cut, laden, qr, pbar, kopf, sel, preise, lim, daten, fragen, ende, vertrauen } from '../lib/marke.mjs';
const app = APPS.verbrauchsmonitor;
const feld = (name, label, wert, einheit, attr = '', modus = 'decimal') => `<label class="fld">${label}<div><input name="${name}" inputmode="${modus}" autocomplete="off" value="${wert}"><i${attr}>${einheit}</i></div></label>`;

export const faqs = [
  ['Welche Zähler kann ich erfassen?', 'Strom, Gas, Wasser sowie Wärme oder Heizung. Kostenlos verwalten Sie bis zu zwei Zähler, mit Pro unbegrenzt viele.'],
  ['Kann ich Zähler für mehrere Wohnungen verwalten?', 'Ja. Jeden Zähler legen Sie einzeln an. Kostenlos sind zwei Zähler, mit Pro unbegrenzt viele. Eine Nebenkostenabrechnung erstellt die App nicht. Einen Übergabebogen finden Sie im <a href="/ratgeber/zaehlerstand-mieterwechsel/">Ratgeber zum Mieterwechsel</a>.'],
  ['Was ist kostenlos, was enthält Pro?', `Kostenlos verwalten Sie bis zu zwei Zähler, erfassen Zählerstände, nutzen Erinnerungen und Backups. Pro schaltet unbegrenzt viele Zähler sowie Auswertungen, Trends und Tarif- und Kostenanalysen frei, einmalig ${app.pricing.proPrice}, kein Abo.`],
  ['Ist Pro ein Abo?', `Nein. Pro ist ein einmaliger Kauf über Google Play, in Deutschland für ${app.pricing.proPrice}.`],
  ['Brauche ich ein Benutzerkonto?', 'Nein. Ihre Zählerstände werden auf Ihrem Gerät gespeichert.'],
  ['Werden Daten an Google übertragen?', 'Ihre Zählerstände und Verbräuche nicht. Für Kauf, Wiederherstellung und Prüfung von Pro verbindet sich die App mit Google Play. Die dafür eingebundene Google-Play-Bibliothek kann dabei technische Diagnosedaten verschlüsselt an Google übermitteln.'],
  ['Sind die Kostenwerte eine exakte Abrechnung?', 'Nein. Die App berechnet Schätzungen aus Ihren Zählerständen und Ihrem Tarif.'],
  ['Kann die App meinen Zählerstand an den Versorger senden?', 'Nein. VerbrauchsMonitor Zählerstand ist Ihr eigenes Verbrauchsprotokoll. Die Meldung an den Versorger erfolgt über dessen Portal, App oder Ableseschreiben.'],
  ['Wie rechne ich Kubikmeter Gas in Kilowattstunden um?', 'Mit Brennwert und Zustandszahl aus Ihrer Gasrechnung. Formel, Beispiel und Rechner stehen im <a href="/ratgeber/gas-kubikmeter-in-kwh/">Ratgeber zur Gasumrechnung</a>.'],
  ['Gibt es VerbrauchsMonitor Zählerstand für das iPhone?', 'Nein. VerbrauchsMonitor gibt es nur für Android, bei Google Play.'],
];

export const body = `<div style="--c:var(--vm)">
${pbar(app, [['Ausprobieren', 'demo'], ['Auswertung', 'auswertung'], ['Preise', 'preise'], ['Fragen', 'fragen']], laden(app, { cls: 'btn--sm btn--ink' }))}
<section class="ph ph--vm" aria-labelledby="page-title"><div class="wrap"><div class="ph__t"><h1 id="page-title">Zählerstände erfassen. Verbrauch verstehen.</h1><p class="lead">Strom, Gas, Wasser und Wärme in einer App für Android. Ohne Benutzerkonto, ohne Tabellen.</p><div class="acts">${laden(app)}${tl('#demo', 'Selbst ausprobieren')}</div><p class="price">Zwei Zähler kostenlos. <b>Pro einmalig 9,99&nbsp;€, kein Abo.</b></p>${qr(app, 'Sie lesen am Computer?<br>Code mit dem Smartphone scannen.')}</div>${tel('vm-uebersicht', 'VerbrauchsMonitor Zählerstand: Übersicht aller Zähler mit geschätzten Kosten', 't1', { lazy: false })}${tel('vm-analyse', 'VerbrauchsMonitor Zählerstand: Jahresverbrauch Strom', 't2', { lazy: false })}</div></section>
${vertrauen([['einmal', 'Einmal kaufen', 'Pro kostet einmalig 9,99&nbsp;€. Kein Abo.'], ['offline', 'Offline nutzbar', 'Auch im Keller ohne Empfang. Internet brauchen Sie für den Kauf.'], ['geraet', 'Daten auf Ihrem Gerät', 'Ihre Zählerstände speichert die App lokal.'], ['konto', 'Kein Benutzerkonto', 'Sie öffnen die App und tragen den ersten Stand ein.']])}
<div class="strip"><div class="wrap"><p>Zum Jahreswechsel den Zählerstand ablesen: So geht es richtig.</p>${tl('/ratgeber/zaehlerstand-jahreswechsel/', 'Checkliste öffnen')}</div></div>

<section class="sec" id="demo"><div class="wrap">${kopf('Zwei Zählerstände. Ein klares Bild.', 'Probieren Sie es hier aus. Gerechnet wird nur in Ihrem Browser.')}
<div class="dm" data-verbrauch><div class="dm__f"><div class="seg" role="group" aria-label="Zählerart"><button type="button" data-m="strom" aria-pressed="true">Strom</button><button type="button" data-m="gas" aria-pressed="false">Gas</button><button type="button" data-m="wasser" aria-pressed="false">Wasser</button></div>
${feld('alt', 'Letzter Zählerstand', '18240', 'kWh', ' data-u')}${feld('neu', 'Aktueller Zählerstand', '18492', 'kWh', ' data-u')}${feld('tage', 'Tage dazwischen', '30', 'Tage', '', 'numeric')}${feld('preis', 'Arbeitspreis', '32', 'ct/kWh', ' data-p')}</div>
<div class="dm__o"><h3>Ihr Verbrauch</h3><div class="odo"><b class="z">0</b><b class="z">0</b><b>2</b><b>5</b><b>2</b><span data-u>kWh</span></div><p class="dm__h" data-hinweis role="status"></p><div class="out"><div><span>Durchschnitt pro Tag</span><b data-tag>8,4 kWh</b></div><div><span>Kosten, geschätzt</span><b data-eur>80,64 €</b></div></div><p class="small dm__n">Vereinfachte Rechnung ohne Grundpreis. Bei Gas mit Beispielwerten für Brennwert (11,2) und Zustandszahl (0,95), siehe <a href="/ratgeber/gas-kubikmeter-in-kwh/">Gas in Kilowattstunden umrechnen</a>. In der App gehören Tarife und Kosten zu Pro.</p></div></div></div></section>

<section class="sec tb" id="auswertung"><div class="wrap">${kopf('Sie sehen, in welchem Monat es teuer wird.', 'Mit Pro vergleicht die App Monate und Jahre und rechnet Ihren Tarif mit ein. Geschätzte Werte sind als Schätzung gekennzeichnet.')}
<div class="vmv__g"><div class="fig">${cut('#EEF1F4')}${img('vm-chart', 'Balkendiagramm: Stromverbrauch je Monat im Jahr 2026', { sizes: '(max-width: 1180px) 100vw, 740px' })}</div><div class="fig fig--b"><h3>Was kostet der Oktober?</h3><p>Arbeitspreis und Grundpreis hinterlegen, Kosten ablesen.</p>${img('vm-kosten', 'Geschätzte Kosten mit Verbrauchskosten und anteiligem Grundpreis', { sizes: '(max-width: 1180px) 100vw, 520px' })}</div></div></div></section>

<section class="sec" id="funktionen"><div class="wrap">${kopf('Einmal im Monat kurz an den Zähler.')}${sel(app, [
  ['Die App erinnert Sie', 'Tag und Uhrzeit legen Sie selbst fest. Danach tragen Sie den Stand ein, auch ohne Empfang im Keller.', 'vm-ablesen'],
  ['Monat für Monat im Vergleich', 'Verbrauch und geschätzte Kosten jedes Monats untereinander, mit Pro.', 'vm-monate'],
  ['Mehr oder weniger als im Vorjahr?', 'Jahresvergleich und Trend zeigen, wohin sich Ihr Verbrauch entwickelt, mit Pro.', 'vm-verlauf'],
])}</div></section>

<section class="sec tb" id="preise"><div class="wrap">${kopf('Zwei Zähler kostenlos. Alles Weitere einmalig.')}${preise(app, [['Zähler für Strom, Gas, Wasser und Wärme', 'bis zu zwei', 'unbegrenzt'], ['Zählerstände mit Datum und Notiz', 1, 1], ['Eigene Ableseerinnerungen', 1, 1], ['Sicherung und Wiederherstellung', 1, 1], ['CSV-Import vorhandener Zählerstände', 1, 1], ['Offline nutzbar, ohne Benutzerkonto', 1, 1], ['Monats- und Jahresauswertungen', 0, 1], ['Jahresvergleich und Verbrauchstrends', 0, 1], ['Tarife mit Grund- und Arbeitspreis', 0, 1], ['Kostenanalysen und Kostenschätzungen', 0, 1]], laden(app, { anlass: 'preis' }))}</div></section>

<section class="sec"><div class="wrap">${kopf('Was VerbrauchsMonitor nicht kann.', 'Besser, Sie wissen es vor dem Kauf.')}${lim([['Keine Meldung an den Versorger', 'Den Zählerstand melden Sie über Portal, App oder Ableseschreiben Ihres Versorgers.'], ['Keine Abrechnung', 'Kosten sind Schätzungen aus Ihren Eingaben und ersetzen keine Rechnung.'], ['Keine automatische Ablesung', 'Sie tragen die Werte selbst ein und entscheiden, wann.'], ['Kein iPhone', 'VerbrauchsMonitor Zählerstand gibt es nur für Android.']])}</div></section>
${daten(app, 'Ihre Zählerstände bleiben auf dem Gerät.', 'VerbrauchsMonitor Zählerstand braucht kein Benutzerkonto. Sicherungen entstehen nur, wenn Sie eine anlegen.', 'Für den Kauf von Pro nutzt die App Google Play. Die Google-Play-Bibliothek kann dabei technische Diagnosedaten an Google übertragen, keine Verbrauchsdaten.')}
${fragen(app, faqs)}
${ende(app, 'Lesen Sie den ersten Zähler ab.', 'Kostenlos, ohne Konto. Pro kaufen Sie bei Bedarf einmalig für 9,99&nbsp;€.', laden(app))}</div>`;
