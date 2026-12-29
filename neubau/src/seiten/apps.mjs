// Produkte und Preise, getrennt nach Business, Alltag und Spielen
import { APPS } from '../lib/site.mjs';
import { I, img, tel, id, btn, tl, laden } from '../lib/marke.mjs';
import { preisliste } from './start.mjs';
const { fewocockpit: fw, baurechner: br, stampwright: sw, verbrauchsmonitor: vm, kabinenkasse: kk, fuelandfortune: ff } = APPS;
const fest = { zoom: false };

// Eine Zeile je Produkt: links Farbfläche mit echter Ansicht, rechts Zweck, Umfang und Preis
const zeile = (app, anker, farbe, bild, h, text, frei, pro) => `<article class="pz" id="${anker}"><a class="pz__b" style="background:var(--${farbe})" href="${app.path}" tabindex="-1" aria-hidden="true">${bild}</a><div class="pz__t">${id(app, app.name)}<h3>${h}</h3><p>${text}</p><p class="pz__u"><b>Kostenlos:</b> ${frei}<br><b>Mit Pro:</b> ${pro}</p><ul class="mk">${['Einmalkauf', 'Offline nutzbar', 'Daten auf dem Gerät', 'Kein Benutzerkonto'].map((x) => `<li>${I.check}${x}</li>`).join('')}</ul><div class="pz__k"><p><b>${app.pricing.proPrice}</b><span>Pro, einmaliger Kauf</span></p><div class="acts">${laden(app, { anlass: 'website' })}${tl(app.path, 'Ansehen')}</div></div></div></article>`;

export const body = `
<section class="hero hero--seite" aria-labelledby="page-title"><div class="wrap"><h1 id="page-title">Produkte und Preise.</h1>
<div class="hero__row"><p class="lead">Die Apps laden Sie kostenlos bei Google Play. Reicht der kostenlose Umfang nicht, kaufen Sie Pro einmalig, ohne Abo.</p></div></div>
<nav class="spr" aria-label="Bereiche"><a class="spr--b" href="#business">Business</a><a class="spr--a" href="#alltag">Alltag</a><a class="spr--s" href="#spiele">Spiele</a><a class="spr--p" href="#preise">Preise</a></nav></section>

<section class="sec" id="business"><div class="wrap"><div class="sec__h"><h2>Business</h2><p class="lead">Buchungen und Rechnungen, Aufmaß und Kalkulation, vertrauliche Dokumente.</p></div>
${zeile(fw, 'vermietung', 'fw', `${tel('fw-tel-belegung', '', 't1', fest)}${tel('fw-tel-rechnung', '', 't2', fest)}`, 'Belegungsplan, Zahlungen und Rechnungen für Ferienwohnungen.', 'Für private Vermieter, auf Smartphone und Tablet.', 'eine Unterkunft, insgesamt zwei Buchungen', 'unbegrenzt Buchungen, mehrere Unterkünfte, Rechnungen, Portal-Kalender und Einnahmen')}
${zeile(br, 'handwerk', 'br', `${tel('br-start', '', 't1', fest)}${tel('br-ergebnis', '', 't2', fest)}`, 'Aufmaß, Material und Kalkulation auf der Baustelle.', 'Für Handwerk, Renovierung und Bauprojekte.', 'ein aktives Projekt und alle 15 Rechner', 'mehrere Projekte, Projekt-PDF, CSV-Export, Varianten und Budget')}
<article class="pz" id="unternehmen"><a class="pz__b pz__b--sw" style="background:var(--sw)" href="${sw.path}" tabindex="-1" aria-hidden="true">${img('sw-dokumente', '', { sizes: '620px' })}</a><div class="pz__t">${id(sw)}<h3>PDF schwärzen, stempeln und nummerieren.</h3><p>Windows-Programm für Kanzleien, Unternehmen und Verwaltungen. Die Dokumente bleiben auf dem eigenen Rechner.</p><div class="pz__k"><p><span class="tag">In Qualitätssicherung</span><span>Noch nicht erhältlich. Preis und Termin stehen noch nicht fest.</span></p><div class="acts">${btn(sw.contact, 'Interesse mitteilen', 'btn--ink')}${tl(sw.path, 'Ansehen')}</div></div></div></article>
</div></section>

<section class="sec sec--eng" id="alltag"><div class="wrap"><div class="sec__h"><h2>Alltag</h2><p class="lead">Zählerstände im Haushalt und die Kasse der Mannschaft.</p></div>
${zeile(vm, 'haushalt', 'vm', `${tel('vm-uebersicht', '', 't1', fest)}${tel('vm-monate', '', 't2', fest)}`, 'Strom, Gas, Wasser und Wärme im Blick.', 'Für Haushalte, die ihren Verbrauch verstehen wollen.', 'zwei Zähler, Erinnerungen und Backups', 'unbegrenzt Zähler, Monats- und Jahresvergleich, Tarife und Kosten')}
${zeile(kk, 'verein', 'kk', `${tel('kk-1', '', 't1', fest)}${tel('kk-6', '', 't2', fest)}`, 'Strafen, Zahlungen und Kassenstand der Mannschaft.', 'Für Kassenwarte in Verein, Kegelclub und Stammtisch.', 'eine Mannschaft mit beliebig vielen Spielern', 'Erinnerungen, GiroCode, PDF-Bericht und mehrere Mannschaften')}
</div></section>

<section class="game game--flach" id="spiele">${img('ff-abend', 'Autohof aus Fuel &amp; Fortune am Abend')}<div class="shade"></div><div class="wrap"><h2>Spiele</h2><p class="lead"><b>Fuel &amp; Fortune</b> wird größer: Eine neue Spielgeneration befindet sich in Entwicklung. Der Autohof ist darin ein Etappenziel, nicht das Ende. ${ff.pause.state}</p><div class="acts">${btn(ff.path, 'Zum Spiel', 'btn--white')}</div><p class="foot small">Das Bild stammt aus der laufenden Entwicklung.</p></div></section>

<section class="sec" id="preise"><div class="wrap"><div class="sec__h"><h2>Preise</h2><p class="lead">Alle Produkte im Vergleich.</p></div>${preisliste}</div></section>

<section class="tip"><div class="wrap frag"><h2>Nicht sicher, was passt?</h2><div><p>Schreiben Sie uns kurz, was Sie erledigen möchten. Wir sagen Ihnen offen, ob eines unserer Produkte dafür geeignet ist.</p><div class="acts">${btn('/kontakt/', 'Kontakt aufnehmen')}${tl('/support/', 'Hilfe zu einer App')}</div></div></div></section>`;
