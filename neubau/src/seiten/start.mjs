// Startseite
import { SITE, APPS, PRICES_AS_OF } from '../lib/site.mjs';
import { I, img, tel, tab, cut, id, symbol, btn, tl, laden } from '../lib/marke.mjs';
const { fewocockpit: fw, baurechner: br, stampwright: sw, verbrauchsmonitor: vm, kabinenkasse: kk, fuelandfortune: ff } = APPS;
const fest = { zoom: false };

const zeile = (app, frei, pro) => `<div class="pt__r"><div class="id">${symbol(app)}<a href="${app.path}">${app.name}</a></div><p><span class="lab">Kostenlos: </span>${frei}</p><p><span class="lab">Pro: </span>${pro}</p><div class="pt__p">${app.pricing.proPrice}</div>${laden(app, { cls: 'btn--sm', anlass: 'website' })}</div>`;
const zeileOhne = (app, name, text, ziel) => `<div class="pt__r pt__r--w"><div class="id">${symbol(app)}<a href="${app.path}">${name}</a></div><p>${text}</p>${tl(app.path, ziel)}</div>`;

export const preisliste = `<div class="pt"><div class="pt__r pt__r--h" aria-hidden="true"><span>Produkt</span><span>Kostenlos</span><span>Mit Pro zusätzlich</span><span style="text-align:right">Pro einmalig</span><span></span></div>
${zeile(fw, 'Eine Unterkunft, insgesamt zwei Buchungen', 'Unbegrenzt Buchungen, mehrere Unterkünfte, Rechnungen, Portal-Kalender, Einnahmen')}
${zeile(br, 'Ein aktives Projekt, alle 15 Rechner, Einkaufsliste und Kalkulation', 'Mehrere Projekte, Projekt-PDF, CSV-Export, Varianten und Budget')}
${zeile(vm, 'Zwei Zähler, Erinnerungen und Backups', 'Unbegrenzt Zähler, Monats- und Jahresvergleich, Tarife und Kosten')}
${zeile(kk, 'Eine Mannschaft, Strafenkatalog, Zahlungen und Kassenbuch', 'WhatsApp-Erinnerung, GiroCode, PDF-Bericht, mehrere Mannschaften')}
${zeileOhne(sw, 'Stampwright', 'In Qualitätssicherung, noch nicht erhältlich. Preis und Termin stehen noch nicht fest.', 'Mehr erfahren')}
${zeileOhne(ff, 'Fuel &amp; Fortune', 'Neue Version in Entwicklung, derzeit nicht erhältlich.', 'Zum Spiel')}
</div>
<p class="small muted" style="margin-top:16px">Preise in Deutschland, Stand ${PRICES_AS_OF}. Die Abrechnung läuft über Google Play.</p>`;

export const body = `
<section class="hero" aria-labelledby="page-title"><div class="wrap">
<h1 id="page-title">Software und Spiele aus eigener Entwicklung.</h1>
<div class="hero__row"><p class="lead"><b class="ls">Software mit klarem Zweck. Gebaut für den Alltag.</b> MP Digital Labs ist ein unabhängiges Entwicklungsstudio aus Bielefeld. Unsere Produkte planen, gestalten und programmieren wir selbst.</p><div class="acts">${btn('/apps/', 'Produkte und Preise')}${tl('#studio', 'Das Studio')}</div></div>
</div>
<div class="stage">
<a class="pan pan--a" href="#business">${cut()}<div class="pan__t"><strong>Business${I.arrow}</strong><span>FeWoCockpit, BauRechner und Stampwright</span></div>${tab('fw-tab-belegung', 'FeWoCockpit auf dem Tablet: Belegungsplan für drei Ferienwohnungen', '', { zoom: false, lazy: false })}</a>
<a class="pan pan--b" href="#alltag">${cut()}<div class="pan__t"><strong>Alltag${I.arrow}</strong><span>VerbrauchsMonitor und Kabinenkasse</span></div>${tel('vm-uebersicht', 'VerbrauchsMonitor Zählerstand: Übersicht der geschätzten Kosten', '', { zoom: false, lazy: false })}</a>
<a class="pan pan--c" href="#spiele">${cut()}${img('ff-abend', 'Tankstelle aus Fuel &amp; Fortune am Abend', { lazy: false, sizes: '(max-width: 700px) 100vw, 1000px' })}<div class="pan__t"><strong>Spiele${I.arrow}</strong><span>Fuel &amp; Fortune, in Entwicklung</span></div></a>
</div></section>

<section class="sec dunkel std" id="studio"><div class="wrap grz">
<div><h2>Was wir verkaufen, haben wir selbst entwickelt.</h2><p class="lead">Wir arbeiten an eigenen Produkten, nicht im Auftrag anderer. Jedes Produkt beginnt bei einer konkreten Aufgabe, und wir stehen mit unserem Namen dafür ein.</p><div class="acts">${tl('/studio/', 'MP Digital Labs kennenlernen')}</div></div>
<dl class="punkte"><div><dt>Vier Apps bei Google Play</dt><dd>FeWoCockpit, BauRechner DE, VerbrauchsMonitor Zählerstand und Kabinenkasse. Kostenlos starten, Pro einmalig kaufen.</dd></div><div><dt>Ein Windows-Programm in Qualitätssicherung</dt><dd>Stampwright schwärzt, stempelt und nummeriert PDF-Unterlagen auf dem eigenen Rechner.</dd></div><div><dt>Ein Spiel mit eigener 3D-Welt</dt><dd>Für die neue Generation von Fuel &amp; Fortune haben wir 245 eigene 3D-Modelle gebaut, von der Zapfpistole bis zum Rasthaus.</dd></div><div><dt>Persönliche Antworten</dt><dd>Ihre Nachricht geht direkt an uns und wird persönlich beantwortet.</dd></div></dl>
</div></section>

<section class="sec" id="business"><div class="wrap">
<div class="sec__h"><h2>Business</h2><p class="lead">Für Arbeiten, an denen Geld hängt: Buchungen und Rechnungen, Aufmaß und Kalkulation, vertrauliche Dokumente.</p></div>
<article class="box fwb bleed">${cut()}
<div class="fwb__t">${id(fw)}
<h3>Aus der Buchung wird eine Rechnung.</h3>
<p>Belegungsplan, Gäste, Zahlungen und Rechnungen für private Vermieter von Ferienwohnungen. Auf dem Smartphone und auf dem Tablet.</p>
<p class="price">Kostenlos testen mit einer Unterkunft und insgesamt zwei Buchungen. <b>Pro einmalig 69,99&nbsp;€.</b></p>
<div class="acts">${laden(fw, { text: 'Kostenlos testen', cls: 'btn--fw', anlass: 'website' })}${tl(fw.path, 'FeWoCockpit ansehen')}</div></div>
<div class="fwb__m">${tel('fw-tel-buchung', 'FeWoCockpit: geöffnete Buchung mit Preis und Zahlungen', '', fest)}<div class="paper sheet">${img('fw-rechnung', 'Rechnung aus FeWoCockpit als PDF', { sizes: '400px' })}</div></div>
</article>
<div class="duo bleed">
<article class="box brb">${cut()}${id(br, br.name)}<h3>Vom Aufmaß bis zur Projektdokumentation.</h3><p>Räume messen, Material berechnen, einkaufen, kalkulieren. <b>Ein Projekt kostenlos, Pro einmalig 24,99&nbsp;€.</b></p><div class="acts">${laden(br, { anlass: 'website' })}${tl(br.path, 'BauRechner ansehen')}</div>${tel('br-ergebnis', 'BauRechner DE: Kalkulation mit Brutto-Summe', 't1', fest)}${tel('br-aufmass', 'BauRechner DE: Aufmaße einer Badsanierung', 't2', fest)}</article>
<article class="box swb">${cut()}${id(sw)}<h3>PDF schwärzen und stempeln.</h3><p>Windows-Programm für Schwärzungen, Anlagenstempel und Bates-Nummern. Die Dokumente bleiben auf Ihrem Rechner.</p><div class="acts"><span class="tag">In Qualitätssicherung</span>${tl(sw.path, 'Vorankündigung')}</div>${img('sw-dokumente', 'Stampwright: Dokumentliste mit Bates-Nummern', { cls: 'shot', sizes: '620px' })}</article>
</div></div></section>

<section id="alltag"><div class="wrap"><div class="sec__h"><h2>Alltag</h2><p class="lead">Für alles, was sonst auf Zetteln landet: Zählerstände im Keller und offene Beträge in der Mannschaft.</p></div></div>
<div class="halves">
<article class="half half--vm">${id(vm, vm.name)}<h3>Verbrauch verstehen, ohne Tabellenchaos.</h3><p>Zählerstände für Strom, Gas, Wasser und Wärme erfassen und vergleichen. <b>Zwei Zähler kostenlos, Pro einmalig 9,99&nbsp;€.</b></p><div class="acts">${laden(vm, { anlass: 'website' })}${tl(vm.path, 'App ansehen')}</div>${tel('vm-analyse', 'VerbrauchsMonitor Zählerstand: Jahresverbrauch und geschätzte Kosten', 't1', fest)}${tel('vm-ablesen', 'VerbrauchsMonitor Zählerstand: Zählerstand eintragen', 't2', fest)}</article>
<article class="half half--kk">${id(kk)}<h3>Die Mannschaftskasse für den Kassenwart.</h3><p>Strafen buchen, Zahlungen eintragen, sehen, wer noch schuldet. <b>Eine Mannschaft kostenlos, Pro einmalig 9,99&nbsp;€.</b></p><div class="acts">${laden(kk, { cls: 'btn--white', anlass: 'website' })}${tl(kk.path, 'App ansehen')}</div>${tel('kk-1', 'Kabinenkasse: Kassenstand und offene Beträge', 't1', fest)}${tel('kk-4', 'Kabinenkasse: Tabelle der Spieler', 't2', fest)}</article>
</div></section>

<section class="game" id="spiele">${img('ff-abend', 'Autohof aus Fuel &amp; Fortune am Abend')}<div class="shade"></div><div class="wrap">
<h2>${ff.pause.title.replace('&', '&amp;')}</h2>
<p class="lead">${ff.pause.text.replace('3D-Welt', '<span class="nb">3D-Welt</span>')} Der Autohof auf dem Bild ist dabei ein Etappenziel, nicht das Ende.</p>
<div class="acts">${btn(ff.path, 'Zum Spiel', 'btn--white')}</div>
<p class="foot small">${ff.pause.state} Das Bild stammt aus der laufenden Entwicklung.</p>
</div></section>

<section class="sec" id="preise"><div class="wrap">
<div class="sec__h"><h2>Preise</h2><p class="lead">Sie laden die App kostenlos und probieren sie aus. Reicht der Umfang nicht, kaufen Sie Pro einmal. Ein Abo gibt es nicht.</p></div>
${preisliste}
<div class="facts"><div>${I.einmal}<h3 class="h4">Einmal kaufen</h3><p>Pro ist ein einmaliger Kauf, kein Abo.</p></div><div>${I.konto}<h3 class="h4">Kein Benutzerkonto</h3><p>Sie öffnen die App und fangen an.</p></div><div>${I.geraet}<h3 class="h4">Daten auf Ihrem Gerät</h3><p>Buchungen, Projekte, Zählerstände und Kassendaten bleiben bei Ihnen.</p></div><div>${I.offline}<h3 class="h4">Offline nutzbar</h3><p>Auf der Baustelle genauso wie im Keller am Zähler. Internet brauchen Sie zum Kaufen.</p></div></div>
</div></section>

<section class="sec gd" id="ratgeber"><div class="wrap">
<div class="sec__h"><h2>Ratgeber</h2><p class="lead">Anleitungen, Rechner und Vorlagen zum Ausdrucken. Kostenlos und ohne Anmeldung.</p></div>
<div class="gd__g"><a class="gd__l" href="/ratgeber/uebernachtungssteuer-ferienwohnung/"><div class="paper">${img('pdf-belegungsplan', 'Belegungsplan 2027 zum Ausdrucken', { sizes: '(max-width: 1180px) 100vw, 760px' })}</div><h3>Übernachtungssteuer und Registrierung für Ferienwohnungen</h3><p>Pflichten und Fristen in Bielefeld, Duisburg, Hürth, Lahr und München. Dazu der Belegungsplan 2027 zum Ausdrucken.</p></a>
<div class="gd__r"><ul class="gdl">${[
  ['/ratgeber/zaehlerstand-jahreswechsel/', 'Zählerstand zum Jahreswechsel', 'Checkliste in fünf Schritten, mit Foto als Beleg.'],
  ['/ratgeber/gas-kubikmeter-in-kwh/', 'Gas: m³ in kWh umrechnen', 'Formel, Rechenbeispiel und Rechner.'],
  ['/ratgeber/pdf-schwaerzen/', 'PDF richtig schwärzen', 'Warum ein schwarzer Balken nicht genügt. Mit Checkliste.'],
  ['/ratgeber/strafenkatalog-mannschaftskasse/', 'Strafenkatalog für die Mannschaftskasse', 'Vorlagen für Fußball, Handball und Kegelclub.'],
  ['/rechner/', 'Vier Rechner für die Baustelle', 'Beton, Materialbedarf, Treppe und Trockenbau.'],
].map(([h, a, b]) => `<li><a href="${h}"><h3 class="h4">${a}</h3><p>${b}</p></a></li>`).join('')}</ul><p style="margin-top:20px">${tl('/ratgeber/', 'Alle Ratgeber und Vorlagen')}</p></div></div>
</div></section>

<section class="sec" id="ueber"><div class="wrap who">
<div><blockquote>Mir ist wichtig, dass Sie vor dem Download wissen, was ein Programm kann, was es kostet und wo seine Grenzen liegen.</blockquote><p class="lead" style="margin-top:28px"><b>${SITE.owner}</b><br>Inhaber von MP Digital Labs, Bielefeld</p></div>
<div id="kontakt"><dl><div><dt>Telefon</dt><dd class="num"><a href="${SITE.phone.href}">${SITE.phone.label}</a></dd></div><div><dt>E-Mail</dt><dd><a href="mailto:${SITE.email}">${SITE.email}</a></dd></div><div><dt>Angebot</dt><dd>Ausschließlich eigene Software</dd></div></dl><div class="acts" style="margin-top:28px">${btn('/kontakt/', 'Kontakt aufnehmen')}${tl('/studio/', 'Über uns')}</div></div>
</div></section>`;
