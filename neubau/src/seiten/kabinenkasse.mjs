// Kabinenkasse (Ansprache: du)
import { APPS } from '../lib/site.mjs';
import { img, tel, tl, cut, laden, qr, pbar, kopf, preise, lim, daten, fragen, ende, vertrauen } from '../lib/marke.mjs';
const app = APPS.kabinenkasse;
const guide = '/ratgeber/strafenkatalog-mannschaftskasse/';

export const faqs = [
  ['Muss mein Team die App installieren?', 'Nein. Nur du als Kassenwart brauchst Kabinenkasse. Dein Team muss nichts installieren und kein Konto anlegen.'],
  ['Was ist kostenlos, was enthält Pro?', 'Kostenlos ist die komplette Kassenführung für eine Mannschaft mit beliebig vielen Spielern: Strafen, Zahlungen, Tabelle, Kassenbuch und Sicherung. Pro ergänzt fertige Erinnerungen, GiroCode, Kassenbericht, Excel-Export, mehrere Mannschaften und Statistik.'],
  ['Ist Pro ein Abo?', `Nein. Pro ist ein einmaliger Kauf über Google Play. In Deutschland kostet Pro ${app.pricing.proPrice}; in anderen Ländern zeigt Google Play vor dem Kauf den Preis in deiner Währung.`],
  ['Überweist die App Geld?', 'Nein. Kabinenkasse wickelt keine Zahlungen ab. Der GiroCode füllt die Überweisung in der Banking-App nur vor. Den Eingang trägst du danach selbst ein.'],
  ['Wie übergebe ich die Kasse an den nächsten Kassenwart?', 'Mit der Sicherung: Du speicherst sie als Datei und gibst sie weiter, der neue Kassenwart stellt sie auf seinem Gerät wieder her. Pro ist an das Google-Konto des Käufers gebunden und geht dabei nicht mit über.'],
  ['Funktioniert die App ohne Internet?', 'Ja. Strafen und Zahlungen trägst du auch am Sportplatz ohne Netz ein. Internet brauchst du nur für den Kauf und die Wiederherstellung von Pro.'],
  ['Ersetzt Kabinenkasse die Vereinsbuchhaltung?', 'Nein. Kabinenkasse ist eine Kassenhilfe für Teams. Buchhaltung und steuerliche Fragen des Vereins regelt ihr wie bisher.'],
  ['Gibt es Kabinenkasse für das iPhone?', 'Nein. Kabinenkasse gibt es nur für Android, bei Google Play.'],
];

const schritte = [
  ['Strafe antippen', '„Zu spät zum Training“ steht schon bereit. Der Betrag kommt aus eurem Katalog.', 'kk-1', 'Kabinenkasse: Kassenstand, offene Beträge und die häufigsten Strafen'],
  ['Spieler auswählen', 'Einer, zwei oder gleich die halbe Mannschaft: Alle werden auf einmal gebucht.', 'kk-2', 'Kabinenkasse: Gelbe Karte für zwei Spieler buchen'],
  ['Zahlung eintragen', 'Bezahlt wird bar oder per Überweisung. Du trägst den Eingang ein, die Tabelle stimmt sofort wieder.', 'kk-3', 'Kabinenkasse: Zahlung über zwölf Euro erfassen'],
];

export const body = `<div style="--c:var(--kk-y)">
${pbar(app, [['So geht’s', 'ablauf'], ['Funktionen', 'funktionen'], ['Pro', 'pro'], ['Preise', 'preise'], ['Fragen', 'fragen']], laden(app, { cls: 'btn--sm btn--ink' }))}
<section class="ph ph--kk" aria-labelledby="page-title"><div class="wrap"><div class="ph__t"><h1 id="page-title">Die Mannschafts&shy;kasse, die nur einer installieren muss.</h1><p class="lead">Zu spät zum Training, Trikot vergessen, Gelb fürs Meckern: Du trägst Strafen in Sekunden ein und weißt jederzeit, wer noch zahlen muss.</p><div class="acts">${laden(app, { cls: 'btn--gelb' })}${tl('#ablauf', 'So geht’s')}</div><p class="price">Eine Mannschaft kostenlos. <b>Pro einmalig 9,99&nbsp;€, kein Abo.</b></p>${qr(app, 'Du liest am Computer?<br>Code mit dem Smartphone scannen.')}</div>${tel('kk-1', 'Kabinenkasse: Kassenstand und offene Beträge auf einen Blick', 't1', { lazy: false })}${tel('kk-4', 'Kabinenkasse: Tabelle aller Spieler', 't2', { lazy: false })}</div></section>
${vertrauen([['einmal', 'Einmal kaufen', 'Pro kostet einmalig 9,99&nbsp;€. Kein Abo.'], ['offline', 'Offline nutzbar', 'Auch am Sportplatz ohne Netz. Internet brauchst du nur für Kauf und Wiederherstellung von Pro.'], ['geraet', 'Daten auf deinem Handy', 'Namen und Beträge liegen nicht auf einem Server von uns.'], ['konto', 'Kein Konto, keine Werbung', 'Du öffnest die App und legst dein Team an.']])}

<section class="sec" id="ablauf"><div class="wrap">${kopf('Drei Schritte, noch bevor alle umgezogen sind.')}
<ol class="drei">${schritte.map(([t, d, b, alt]) => `<li><h3>${t}</h3><p>${d}</p><div class="drei__b">${tel(b, alt)}</div></li>`).join('')}</ol></div></section>

<section class="inv inv--kk" id="funktionen"><div class="wrap"><div class="inv__p"><div class="paper">${img('kk-tabelle', 'Tabelle: Jonas schuldet 12 Euro, Leon 7 Euro, Max 3 Euro und Paul 2 Euro', { sizes: '(max-width: 700px) 100vw, 600px' })}</div></div><div class="inv__t"><h2>Wer schuldet der Kasse noch was?</h2><p class="lead">Die Tabelle zeigt offene Beträge, Kisten und Guthaben. Mit erfundenen Namen sieht das so aus wie hier.</p>
<dl class="punkte"><div><dt>Strafenkatalog</dt><dd>Vorlagen für Fußball, Handball und Hallensport, Kegelclub und Stammtisch. Beträge passt du jederzeit an.</dd></div><div><dt>Kisten extra</dt><dd>Wer noch eine Kiste schuldet, steht getrennt vom Geld. So stimmt der Kassenstand immer.</dd></div><div><dt>Kassenbuch</dt><dd>Neue Trainingsbälle, Startgeld, Abschlussfeier: Einnahmen und Ausgaben stehen an einem Ort.</dd></div></dl></div></div></section>

<section class="sec" id="pro"><div class="wrap prokk"><div class="prokk__b">${cut()}${tel('kk-5', 'Kabinenkasse: Spieler mit Verlauf, Erinnerung und GiroCode')}</div><div><h2>Pro übernimmt das Erinnern.</h2><dl class="punkte"><div><dt>Fertige WhatsApp-Nachricht</dt><dd>Mit Betrag und Kontoverbindung, für einen Spieler oder als Sammelerinnerung für die Team-Gruppe.</dd></div><div><dt>GiroCode</dt><dd>Die Banking-App füllt Empfänger, IBAN, Betrag und Zweck aus.</dd></div><div><dt>Kassenbericht</dt><dd>Zum Saisonende als PDF, dazu ein Export für Excel.</dd></div><div><dt>Mehrere Mannschaften</dt><dd>Alle in einer App, mit Statistik und Strafenkönig.</dd></div></dl></div></div></section>

<section class="tip" id="ratgeber"><div class="wrap"><div class="paper">${img('pdf-strafenkatalog', 'Strafenkatalog für die Mannschaftskasse zum Ausdrucken', { sizes: '(max-width: 700px) 100vw, 560px' })}</div><div><h2>Noch kein Strafenkatalog?</h2><p>Unsere Vorlagen für Fußball, Handball und Kegelclub könnt ihr ausdrucken und im Team beschließen.</p>${tl(guide, 'Vorlagen ansehen')}</div></div></section>

<section class="sec" id="preise"><div class="wrap">${kopf('Kasse führen kostenlos. Erinnern mit Pro.')}<div class="rahm">${preise(app, [['Mannschaften', 'eine', 'mehrere'], ['Spieler', 'beliebig viele', 'beliebig viele'], ['Strafenkatalog mit Vorlagen', 1, 1], ['Zahlungen, Guthaben und Tabelle', 1, 1], ['Kisten getrennt vom Geld', 1, 1], ['Kassenbuch mit Einnahmen und Ausgaben', 1, 1], ['Sicherung als Datei', 1, 1], ['WhatsApp-Erinnerung je Spieler und für die Gruppe', 0, 1], ['GiroCode für die Überweisung', 0, 1], ['Kassenbericht als PDF, Export für Excel', 0, 1], ['Statistik und Strafenkönig', 0, 1]], laden(app, { anlass: 'preis' }))}</div></div></section>

<section class="sec tb"><div class="wrap">${kopf('Was Kabinenkasse nicht kann.', 'Besser, du weißt es vor dem Kauf.')}${lim([['Kein Geld überweisen', 'Der GiroCode füllt die Überweisung in der Banking-App nur vor. Den Eingang trägst du danach selbst ein.'], ['Keine Vereinsbuchhaltung', 'Kabinenkasse ist eine Kassenhilfe für Teams. Buchhaltung und Steuerfragen des Vereins regelt ihr wie bisher.'], ['Keine Ansicht für die Mitspieler', 'Die Kasse liegt nur auf deinem Handy. Deinem Team schickst du bei Bedarf eine Nachricht.'], ['Kein iPhone', 'Kabinenkasse gibt es nur für Android.']])}</div></section>
${daten(app, 'Die Namen deines Teams landen in keiner fremden Cloud.', 'Mannschafts- und Kassendaten liegen nur auf deinem Handy. Es gibt kein Benutzerkonto, keine Werbung, keine Analyse und keinen Server von MP Digital Labs. Die Daten verlassen das Gerät nur, wenn du sie selbst teilst, eine Erinnerung verschickst oder eine Sicherung anlegst.', 'Für den Kauf von Pro nutzt die App Google Play. Die Google-Play-Bibliothek kann dabei technische Diagnosedaten an Google übertragen, keine Mannschafts- oder Kassendaten.')}
${fragen(app, faqs, true)}
${ende(app, 'Trag die erste Strafe ein.', 'Für eine Mannschaft kostenlos, ohne Konto. Pro gibt es bei Bedarf einmalig für 9,99&nbsp;€.', laden(app))}</div>`;
