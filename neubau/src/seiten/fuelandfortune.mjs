// Fuel & Fortune: neue Version in Entwicklung, bisherige Version vorübergehend nicht erhältlich
import { APPS } from '../lib/site.mjs';
import { img, tl, cut, btn, kopf, pfad, fragen, esc } from '../lib/marke.mjs';
const app = APPS.fuelandfortune;
const stufen = ['Landtankstelle', 'Dorftankstelle', 'Moderne Tankstelle', 'Servicestation', 'Autohof', 'Autohof am Abend'];
const breit = { sizes: '(max-width: 1180px) 100vw, 1296px' };

export const faqs = [
  ['Was passiert mit meinen Käufen bei einer Neuinstallation?', 'Dauerhafte Käufe wie Premium-Tankwart und Offline-Erweiterung stellt das Spiel automatisch über Ihr Google-Konto wieder her. Diamanten und Spielfortschritt sind Teil des Spielstands auf Ihrem Gerät; ob er auf ein neues Gerät übertragen wird, hängt von der Android-Sicherung ab (siehe Datenschutzerklärung, Abschnitt 3).'],
  ['Was kostet Fuel &amp; Fortune?', `${app.pause.state} Der Download war kostenlos. Optional gab es In-App-Käufe über Google Play: Diamantenpakete, ein Sonderangebot und dauerhafte Vorteile. Ein Abonnement gab es nicht.`],
  ['Kann ich ohne Internet weiterspielen?', 'Ja. Ein Benutzerkonto ist nicht nötig, und Sie können auch offline spielen. Für Belohnungsvideos und Käufe ist eine Internetverbindung erforderlich.'],
  ['Enthält das Spiel Werbung?', 'Ja, aber nur freiwillige Belohnungsvideos. Es gibt keine Banner und keine Werbeunterbrechungen; ein Video startet nur, wenn Sie es selbst auswählen.'],
  ['Wo ändere ich meine Einwilligung zur Werbung?', 'Jederzeit im Spiel unter Profil → Einstellungen (Zahnrad) → Datenschutzeinstellungen. Ohne Einwilligung bleibt das Spiel vollständig spielbar; Belohnungsvideos stehen dann in der EU, im EWR, im Vereinigten Königreich und in der Schweiz nicht zur Verfügung.'],
  ['Für wen ist das Spiel gedacht?', 'Fuel &amp; Fortune richtet sich an Personen ab 13 Jahren.'],
];

export const body = `<div style="--c:var(--ff)">
<section class="gh" aria-labelledby="page-title">${img('ff-station', 'Tankstelle mit Shop, Waschanlage und Werkstatt am Abend', { lazy: false })}<div class="shade"></div><div class="wrap"><h1 id="page-title">${esc(app.pause.title)}</h1><div><p class="lead">${app.pause.text.replace('3D-Welt', '<span class="nb">3D-Welt</span>')}</p><p style="margin-top:20px"><b>${app.pause.state}</b></p></div></div></section>
<section class="sec dark" id="einblicke"><div class="wrap">${kopf('Vom Holzkiosk zum Autohof. Und danach weiter.', 'Fünf Ausbaustufen sind für die erste Veröffentlichung geplant. Der Autohof ist ein Etappenziel, nicht das Ende des Spiels.')}
<div class="stg"><div class="stg__v">${cut('#0D3D44')}${img('ff-stufe-1', 'Ausbaustufe: Landtankstelle', breit)}</div><div class="stg__n" role="group" aria-label="Ausbaustufe wählen">${stufen.map((t, i) => `<button type="button" aria-pressed="${i === 0}" data-img="${pfad(`ff-stufe-${i + 1}`)}" data-alt="Ausbaustufe: ${t}">${t}</button>`).join('')}</div></div>
<div class="danach"><h3>Nach dem Autohof</h3><p>Fuel &amp; Fortune soll langfristig wachsen: mit neuen Standorten, weiteren Ausbaustufen und zusätzlichen Geschäftsfeldern. Diese Erweiterungen folgen erst nach der Veröffentlichung, Umfang und Termine stehen noch nicht fest.</p></div></div></section>
<section class="sec"><div class="wrap">${kopf('Eine neue Welt aus eigenen 3D-Modellen.', 'Zapfsäulen, Rasthaus, Waschanlage, Werkstatt: Alle gezeigten Gebäude und Fahrzeuge sind eigene Modelle, nichts davon ist zugekauft.')}
<div class="mos"><div class="w">${img('ff-autohof', 'Lkw-Tankstelle mit Rasthaus', breit)}</div><div class="h">${img('ff-zapf', 'Zapfsäulen unter dem Holzdach, ein Tankwart winkt', { sizes: '(max-width: 700px) 100vw, 640px' })}</div><div class="h">${img('ff-shop', 'Terrasse vor dem Shop', { sizes: '(max-width: 700px) 100vw, 640px' })}</div></div>
<p class="small muted" style="margin-top:16px">Alle Bilder stammen aus der laufenden Entwicklung und zeigen noch keine Spielszenen. Bis zur Veröffentlichung kann sich etwas ändern.</p></div></section>
<section class="sec tb"><div class="wrap">${kopf('Wie es weitergeht.')}<div class="st"><div><h3>Sie warten auf die neue Version?</h3><p style="margin-top:12px">Ein Termin steht noch nicht fest. Sobald das Spiel wieder erhältlich ist, finden Sie hier den Weg zu Google Play.</p></div><div><h3>Sie haben die bisherige Version gespielt?</h3><p style="margin-top:12px">Bei Fragen zu Ihrem Spielstand oder zu Käufen schreiben Sie uns. Sie erhalten eine persönliche Antwort.</p><div class="acts" style="margin-top:20px">${btn(app.support, 'Support öffnen')}${tl(app.privacy, 'Datenschutzerklärung')}</div></div></div></div></section>
${fragen(app, faqs).replace('<h2>Fragen</h2>', '<h2>Fragen zur bisherigen Version</h2>')}</div>`;
