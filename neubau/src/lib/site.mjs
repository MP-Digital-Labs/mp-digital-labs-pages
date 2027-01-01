// Zentrale Unternehmens- und Produktdaten.
// Alle Inhalte stammen aus dem bisherigen Webauftritt (Impressum, Produktseiten,
// Datenschutzerklärungen, Google-Play-Einträge). Änderungen an Fakten bitte
// ausschließlich hier pflegen. Öffentlich gezeigt werden nur veröffentlichte Apps; einzige Ausnahme ist
// die als „In Qualitätssicherung“ gekennzeichnete Vorankündigung von Stampwright (GF-Auftrag 22.12.2026).

export const SITE = {
  url: 'https://mp-digital-labs.de',
  name: 'MP Digital Labs',
  claim: 'Software mit klarem Zweck.',
  description:
    'Unabhängiges Softwarestudio aus Bielefeld: Wir entwickeln und vertreiben eigene Softwareprodukte, die konkrete Aufgaben zuverlässig lösen.',
  locale: 'de_DE',
  year: 2027,
  owner: 'Manuel Petersson',
  legalForm: 'Nicht im Handelsregister eingetragenes gewerbliches Einzelunternehmen',
  address: {
    street: 'Splittenbrede 53',
    zip: '33613',
    city: 'Bielefeld',
    country: 'Deutschland',
    countryCode: 'DE',
  },
  email: 'contact@mp-digital-labs.de',
  // Geschäftliche Rufnummer, abgeglichen mit den Anbieterangaben bei Google Play (22.12.2026)
  phone: { label: '+49 521 48899170', href: 'tel:+4952148899170' },
  // Eigene Profile: Textlinks in der Fußzeile und sameAs in den strukturierten Daten, keine eingebetteten Inhalte
  social: [
    ['Instagram', 'https://www.instagram.com/mpdigitallabs/'],
    ['Facebook', 'https://www.facebook.com/profile.php?id=61597767906044'],
    ['Threads', 'https://www.threads.com/@mpdigitallabs'],
    ['X', 'https://x.com/MPDigitalLabs'],
    ['TikTok', 'https://www.tiktok.com/@mp.digital.labs'],
    ['YouTube', 'https://www.youtube.com/channel/UC0-g0DLO8zRl9Oqve62nhag'],
  ],
};

export const APPS = {
  baurechner: {
    key: 'baurechner',
    name: 'BauRechner DE',
    short: 'BauRechner',
    path: '/apps/baurechner-de/',
    privacy: '/datenschutz-baurechner.html',
    support: '/support/#baurechner',
    play: 'https://play.google.com/store/apps/details?id=de.mpdigitallabs.baurechner',
    utm: 'br', // Produktkürzel für Kampagnenkennungen (UTM-Konzept MA-16)
    packageId: 'de.mpdigitallabs.baurechner',
    icon: '/assets/img/apps/br-icon-192.webp',
    img: 'br',
    storeName: 'BauRechner DE – Projektplaner',
    // Store-Screenshots Version 1.0.0 (Stand 30. November 2026), Reihenfolge wie im Store-Eintrag;
    // Bildunterschriften im Stil der Website, inhaltlich nach den Bildüberschriften
    screenshots: [
      'Die Baustelle im Griff',
      '15 Fachrechner für die Praxis',
      'Eine Akte pro Baustelle',
      'Einkauf mit Gebinden und Preisen',
      'Kundenprojekte kalkulieren',
      'PDF und Export für Kunden',
      'Fotos, Aufgaben und Notizen',
      'Einmal kaufen, kein Abo',
    ],
    status: 'live',
    // Version 1.0.0: wieder bei Google Play erhältlich. Diesen Zweig erst zusammenführen, wenn der
    // Produktionsrelease 1.0.0 (versionCode 53) live ist – vorher stimmen Download-Links nicht.
    available: true,
    category: 'Bau & Handwerk',
    tagline: 'Vom Aufmaß bis zur Projektdokumentation.',
    summary:
      'Aufmaß, Berechnungen, Material, Einkauf, Kosten und Projektdokumentation in einer kompakten Baustellen-App – für Handwerk, Renovierung und Bauprojekte.',
    // Kurzform des Leistungsumfangs für Übersichten; Ausschnitt aus einem Original-Screenshot:
    // [Bild, kleine Breite, große Breite, Seitenverhältnis, Breite im Feld in %, Versatz x/y in % des Bildes]
    offer: { free: 'ein aktives Projekt und alle 15 Rechner', pro: 'mehrere Projekte, Projekt-PDF, CSV-Export, Varianten und Budget' },
    peek: ['br-shot-1', 480, 941, '480 / 853', 150, 16.6, 28],
    // Geprüft am 30. November 2026 gegen Version 1.0.0 (versionCode 53): App-Code (ProjectProTools,
    // ProAccessPolicy, ProScreen), Google-Play-Eintrag (Entwurf) und Preis in der Play Console.
    // Preis 24,99 € seit 30. November 2026 (vorher 14,99 €); bisherige Käufe bleiben gültig.
    pricing: {
      proPrice: '24,99 €',
      free: [
        'ein aktives Projekt mit beliebig vielen Aufmaßen',
        'alle 15 Rechner und „Ergebnis teilen“',
        'Material, Einkaufsliste und Kalkulation',
        'Fotos, Aufgaben und Notizen zum Projekt',
        'Datensicherung und Wiederherstellung',
      ],
      pro: [
        'mehrere Projekte gleichzeitig',
        'Projekt-PDF für Kunden erzeugen und teilen',
        'Einkaufslisten teilen und als CSV exportieren',
        'Berechnungsvarianten vergleichen',
        'Budget und Ist-Ausgaben verfolgen',
        'Projekte kopieren',
      ],
    },
    facts: [
      ['Plattform', 'Android · Google Play'],
      ['Download', 'kostenlos'],
      ['Pro', 'einmalig 24,99 € · kein Abo'],
      ['Daten', 'lokal auf dem Gerät'],
      ['Konto', 'nicht erforderlich'],
    ],
  },
  verbrauchsmonitor: {
    key: 'verbrauchsmonitor',
    name: 'VerbrauchsMonitor Zählerstand',
    short: 'VerbrauchsMonitor',
    path: '/apps/verbrauchsmonitor-de/',
    privacy: '/datenschutz-verbrauchsmonitor.html',
    support: '/support/#verbrauchsmonitor',
    play: 'https://play.google.com/store/apps/details?id=de.mpdigitallabs.verbrauchsmonitorde',
    utm: 'vm',
    packageId: 'de.mpdigitallabs.verbrauchsmonitorde',
    icon: '/assets/img/apps/vm-icon-192.webp',
    img: 'vm',
    storeName: 'VerbrauchsMonitor Zählerstand',
    // Reihenfolge wie im Google-Play-Eintrag (Version 1.0.4, Stand 21. November 2026);
    // Bildunterschriften im Stil der Website, inhaltlich nach den Store-Titeln
    screenshots: [
      'Alle Verbrauchskosten auf einen Blick',
      'Zählerstände einfach erfassen',
      'Verbrauch und Kosten verstehen',
      'Kosten aus Tarifen berechnet',
      'Verbrauchsentwicklung erkennen',
      'Daten sichern und wiederherstellen',
      'Verbrauchsdaten lokal gespeichert',
    ],
    status: 'live',
    available: true,
    category: 'Haushalt & Verbrauch',
    tagline: 'Verbrauch verstehen, ohne Tabellenchaos.',
    summary:
      'Zählerstände für Strom, Gas, Wasser und Wärme erfassen und die Verbrauchsentwicklung übersichtlich im Blick behalten.',
    offer: { free: 'bis zu 2 Zähler für Strom, Gas, Wasser und Wärme', pro: 'unbegrenzt viele Zähler, Auswertungen, Tarife und Kosten' },
    peek: ['vm-shot-1', 480, 941, '480 / 853', 143, 14.6, 44.5],
    // Geprüft am 2. November 2026 gegen Google-Play-Eintrag (Version 1.0.1) und App-Code.
    // Lokal lag nur der Stand 1.0.0+12 vor (MeterLimitPolicy, AnalysisScreen, AddTariffScreen);
    // Abweichungen in 1.0.1 sind daher nicht ausgeschlossen.
    // 6. November 2026: Pro-Auswertungen gegen Version 1.0.3+15 geprüft – keine
    // Jahreshochrechnung in der App, nur Monats-/Jahresauswertungen, Jahresvergleich,
    // Verbrauchstrends und zeitanteilig gekennzeichnete Schätzungen.
    pricing: {
      proPrice: '9,99 €',
      free: [
        'bis zu 2 Zähler verwalten',
        'Strom, Gas, Wasser und Wärme',
        'Zählerstände schnell erfassen',
        'individuelle Ableseerinnerungen',
        'lokale Backups und Wiederherstellung',
        'offline nutzbar, kein Konto',
      ],
      pro: [
        'unbegrenzt viele Zähler',
        'Monats- und Jahresauswertungen',
        'Jahresvergleich und Verbrauchstrends',
        'Tarife mit Grund- und Arbeitspreis',
        'Kostenanalysen und Kostenschätzungen',
      ],
    },
    facts: [
      ['Plattform', 'Android · Google Play'],
      ['Download', 'kostenlos'],
      ['Pro', 'einmalig 9,99 € · kein Abo'],
      ['Erfassung', 'Strom · Gas · Wasser · Wärme'],
      ['Konto', 'nicht erforderlich'],
    ],
  },
  fuelandfortune: {
    key: 'fuelandfortune',
    // Spiel statt Werkzeug-App: eigene Rubrik „Spiele“ in der App-Übersicht, kein Pro-Modell
    kind: 'game',
    name: 'Fuel & Fortune: Idle Tycoon',
    short: 'Fuel & Fortune',
    path: '/apps/fuel-and-fortune/',
    privacy: '/datenschutz-fuelandfortune.html',
    support: '/support/#fuelandfortune',
    // Store-Adresse ohne Parameter; Kampagnenkennung über playUrl (Kürzel ff, z. B. ff_produktseite_202612)
    play: 'https://play.google.com/store/apps/details?id=de.mpdigitallabs.fuelandfortune',
    utm: 'ff',
    packageId: 'de.mpdigitallabs.fuelandfortune',
    icon: '/assets/img/apps/ff-icon-192.webp',
    img: 'ff',
    storeName: 'Fuel & Fortune: Idle Tycoon',
    // Freigegebene Store-Screenshots Smartphone 01–05 (deutsch, Fassung v02, Freigabe 02.12.2026),
    // Reihenfolge wie im Store-Eintrag; Bildunterschriften nach den Bildüberschriften
    screenshots: [
      'Keine Zwangswerbung – Videos nur, wenn Sie wollen',
      'Die eigene Tankstelle ausbauen',
      'Neuer Standort: Stadtrand mit Waschanlage',
      'Bis zum Autobahn-Rastplatz',
      'Tägliche Missionen und Tagesgeschenk',
    ],
    status: 'live',
    // Produktion seit 03.12.2026 (1.0.0, Code 39), zuletzt 1.0.1 (Code 40). Seit 26.12.2026 auf Wunsch der GF bis zum
    // Relaunch nicht bei Google Play. Zum Relaunch auf true stellen: Links, QR-Codes und Texte sind dann wieder da.
    available: false,
    // Hinweistext der GF vom 28.12.2026, wortgleich; erscheint nur bei available: false
    pause: {
      title: 'Fuel & Fortune wird größer!',
      text: 'Eine neue Spielgeneration mit komplett überarbeiteter 3D-Welt, lebendiger Wirtschaftssimulation und umfangreichen Erweiterungsmöglichkeiten befindet sich in Entwicklung.',
      state: 'Die bisherige Version ist vorübergehend nicht verfügbar.',
    },
    category: 'Spiel · Simulation',
    tagline: 'Von der ersten Zapfsäule zum Tankstellen-Imperium.',
    summary:
      'Entspanntes Idle-Aufbauspiel: Zapfsäulen bauen, Shop und Kiosk eröffnen, Tankwarte einstellen und von der Landstraße bis zum Autobahn-Rastplatz wachsen.',
    offer: { free: 'ohne Werbung vollständig spielbar, Belohnungsvideos nur auf Wunsch' },
    peek: ['ff-shot-2', 480, 941, '480 / 853', 143, 15, 50],
    // Geprüft am 4. Dezember 2026 gegen freigegebene Store-Texte (0.0.16+34), Datenschutzerklärung
    // (Stand 2. Dezember 2026) und Play-Console-Einrichtung. Keine Preisangaben (Auftrag Q4, GF 06.12.2026);
    // Google Play zeigt die aktuellen Preise.
    inApp: {
      free: [
        'ohne Werbung vollständig spielbar',
        'keine Banner, keine Werbeunterbrechungen',
        'Belohnungsvideos nur auf Ihren Wunsch – etwa für x2 Einnahmen',
        'kein Benutzerkonto nötig',
        'auch offline spielbar',
      ],
      paid: [
        'Diamantenpakete – Premiumwährung für Reisebus, Skip-Tickets, Designs und Spezialverbesserungen',
        'ein Sonderangebot, höchstens einmal in 14 Tagen',
        'dauerhafte Vorteile: Premium-Tankwart und Offline-Erweiterung (bis zu 10 statt 2 Stunden)',
        'dauerhafte Käufe werden nach einer Neuinstallation über Ihr Google-Konto wiederhergestellt',
        'kein Abonnement',
      ],
    },
    facts: [
      ['Plattform', 'Android · Google Play'],
      ['Download', 'kostenlos'],
      ['Käufe', 'optional · kein Abo'],
      ['Werbung', 'nur freiwillige Videos'],
      ['Sprachen', '9 · darunter Deutsch'],
    ],
  },
  fewocockpit: {
    key: 'fewocockpit',
    name: 'FeWoCockpit',
    short: 'FeWoCockpit',
    path: '/apps/fewocockpit/',
    privacy: '/datenschutz-fewocockpit.html',
    support: '/support/#fewocockpit',
    play: 'https://play.google.com/store/apps/details?id=de.mpdigitallabs.fewocockpit',
    utm: 'fw',
    packageId: 'de.mpdigitallabs.fewocockpit',
    icon: '/assets/img/apps/fw-icon-192.webp',
    img: 'fw',
    storeName: 'FeWoCockpit: Belegungsplan',
    // Ansichten der Version 1.1.0, dieselben Bilder wie im Google-Play-Eintrag (de-DE, 28. Dezember 2026), 1440 × 2560
    screenshots: [
      'Belegungsplan für alle Unterkünfte',
      'Buchung mit Preis, Zahlungen und Rechnung',
      'Rechnung als PDF mit eigenem Logo (Pro)',
      'Wechseltage: wer abreist, wer ankommt, was offen ist',
      'Einnahmen je Monat und Unterkunft (Pro)',
      'Quartalsauswertung für die Kurtaxe (Pro)',
      'Portal-Kalender im Belegungsplan (Pro)',
      'Gäste und Stammgäste auf einen Blick',
    ],
    shotSource: 'Echte Ansichten der App mit erfundenen Beispieldaten',
    status: 'live',
    // Produktion seit 16.12.2026 (1.0.0), aktuell 1.1.1 (Code 4) seit 29.12.2026, 173 Länder
    available: true,
    category: 'Vermietung & Ferienwohnung',
    tagline: 'Der Belegungsplan für private Vermieter.',
    summary:
      'Belegungsplan, Buchungen, Gäste, Zahlungen und Rechnungen für private Vermieter von Ferienwohnungen, auf Smartphone und Tablet. Lokal auf dem Gerät, ohne Konto und ohne Abo.',
    offer: { free: 'eine Unterkunft mit insgesamt zwei Buchungen', pro: 'unbegrenzt viele Buchungen, mehrere Unterkünfte, Portal-Kalender, Rechnungen und Einnahmen' },
    peek: ['fw-shot-1', 480, 941, '480 / 853', 128, 0, 0],
    // Geprüft am 29. Dezember 2026: Umfang nach App-Code (054caf8) und Store-Texten 1.1.1, Gratisgrenze zwei Buchungen
    // insgesamt (GF 28.12.2026), Preis nach dem öffentlichen
    // Google-Play-Eintrag (de-DE)
    pricing: {
      proPrice: '69,99 €',
      free: [
        'eine Unterkunft mit vollständigem Belegungskalender',
        'insgesamt zwei Buchungen; vergangene, stornierte und gelöschte zählen mit',
        'Wechseltage mit An- und Abreisen',
        'Buchungen, Gäste, Anzahlungen und Zahlungen',
        'Buchungsbestätigung per WhatsApp, E-Mail oder SMS',
        'Sicherung an einem selbst gewählten Ort',
      ],
      pro: [
        'unbegrenzt viele Buchungen',
        'mehrere Unterkünfte in einem Kalender',
        'Rechnungen als PDF mit fortlaufender Nummer, Storno und eigenem Briefkopf (Vermietung in Deutschland, in Euro)',
        'Portal-Kalender per iCal übernehmen (nur lesend)',
        'Einnahmen je Monat und Unterkunft, Auslastung, Kurtaxe',
        'Quartalsauswertung für Kurtaxe oder Übernachtungssteuer, auch als CSV',
        'Reinigungsplanung mit Erledigt-Haken',
        'Exporte: Buchungen als CSV, Belegung als Kalenderdatei',
        'Saisonpreise für Ferien und Feiertage',
      ],
    },
    facts: [
      ['Plattform', 'Android · Smartphone und Tablet'],
      ['Download', 'kostenlos für eine Unterkunft mit insgesamt zwei Buchungen'],
      ['Pro', 'einmal 69,99 €, dauerhaft nutzen · kein Abo'],
      ['Daten', 'lokal auf dem Gerät'],
      ['Konto', 'nicht erforderlich'],
    ],
  },
  kabinenkasse: {
    key: 'kabinenkasse',
    name: 'Kabinenkasse',
    short: 'Kabinenkasse',
    path: '/apps/kabinenkasse/',
    privacy: '/datenschutz-kabinenkasse.html',
    support: '/support/#kabinenkasse',
    play: 'https://play.google.com/store/apps/details?id=de.mpdigitallabs.kabinenkasse',
    utm: 'kk',
    utmPeriod: '202701', // Kampagnenzeitraum Januar 2027 (z. B. kk_produktseite_202701)
    packageId: 'de.mpdigitallabs.kabinenkasse',
    icon: '/assets/img/apps/kk-icon-192.webp',
    img: 'kk',
    storeName: 'Kabinenkasse: Mannschaftskasse',
    // Store-Screenshots 1.0.0 aus dem öffentlichen Google-Play-Eintrag (de-DE, Stand 22. Dezember 2026),
    // Reihenfolge wie im Eintrag
    screenshots: [
      'Kassenstand und offene Beträge auf einen Blick',
      'Strafe für mehrere Spieler auf einmal buchen',
      'Zahlung erfassen, bar oder per Überweisung',
      'Tabelle: wer noch zahlen muss',
      'Spieler mit Verlauf und offenem Betrag',
      'Kassenbuch mit Einnahmen und Ausgaben',
    ],
    status: 'live',
    // Produktion seit Dezember 2026 (1.0.0, Code 2)
    available: true,
    category: 'Verein & Mannschaft',
    tagline: 'Die Mannschaftskasse für den Kassenwart.',
    summary:
      'Strafen, Zahlungen und Kassenstand der Mannschaft auf einen Blick. Nur der Kassenwart braucht die App – ohne Konto und ohne Abo.',
    offer: { free: 'eine Mannschaft mit beliebig vielen Spielern', pro: 'Erinnerungen, GiroCode, PDF-Bericht und mehrere Mannschaften' },
    peek: ['kk-shot-1', 480, 941, '480 / 853', 106, 0, 6],
    // Geprüft am 22. Dezember 2026 gegen den veröffentlichten Google-Play-Eintrag 1.0.0 (de-DE);
    // In-App-Preis laut Google Play in Deutschland: 9,99 €
    pricing: {
      proPrice: '9,99 €',
      free: [
        'eine Mannschaft mit beliebig vielen Spielern',
        'Strafenkatalog mit Vorlagen für Fußball, Handball, Kegelclub und Stammtisch',
        'Zahlungen, Guthaben und Tabelle',
        'Kisten getrennt vom Geld',
        'Kassenbuch mit Einnahmen und Ausgaben',
        'Sicherung als Datei, auch für den nächsten Kassenwart',
      ],
      pro: [
        'fertige WhatsApp-Erinnerung je Spieler',
        'Sammelerinnerung für die Team-Gruppe',
        'GiroCode: Die Banking-App füllt die Überweisung aus',
        'Kassenbericht als PDF und Export für Excel',
        'mehrere Mannschaften in einer App',
        'Statistik und Strafenkönig',
      ],
    },
    facts: [
      ['Plattform', 'Android · Google Play'],
      ['Download', 'kostenlos für eine Mannschaft'],
      ['Pro', 'einmalig 9,99 € · kein Abo'],
      ['Daten', 'lokal auf dem Gerät'],
      ['Konto', 'nicht erforderlich'],
    ],
  },
  // Vorankündigung: Windows-Programm, in der Qualitätssicherung, noch nicht erhältlich. Kein play-Link, kein
  // Preis, kein Termin. status 'qa' hält Stampwright aus Übersichten und Vergleichen der Apps heraus.
  stampwright: {
    key: 'stampwright',
    kind: 'software',
    name: 'Stampwright',
    short: 'Stampwright',
    path: '/apps/stampwright/',
    contact: '/apps/stampwright/#kontakt',
    os: 'Windows 10, Windows 11',
    icon: '/assets/img/apps/sw-icon-192.webp',
    img: 'sw',
    status: 'qa',
    available: false,
    category: 'PDF-Software für Unternehmen',
    tagline: 'PDF schwärzen und stempeln. In Qualitätssicherung.',
    summary:
      'Windows-Programm zum Schwärzen von PDF-Dokumenten, für Anlagenstempel und Bates-Nummern, mit Verarbeitung auf dem eigenen Rechner. In der Qualitätssicherung, noch nicht erhältlich.',
    peek: ['sw-dokumente', 480, 846, '846 / 488', 210, 0, 0],
    facts: [
      ['Stand', 'in Qualitätssicherung'],
      ['System', 'Windows 10 und 11'],
      ['Dokumente', 'bleiben auf dem Rechner'],
      ['Texterkennung', 'offline über Windows'],
      ['Sprachen', 'Deutsch und Englisch'],
    ],
  },
};

// Einstieg nach Zielgruppe. Startseite, Produktmenü, Mobilmenü, Fußzeile und Produktübersicht entstehen hieraus.
// Neues Produkt: in APPS anlegen und hier bei seiner Zielgruppe unter products eintragen (neue Zielgruppe: neue Zeile).
// Mehrere Produkte je Zielgruppe sind vorgesehen: Die Karte der Startseite führt dann zum Abschnitt /apps/#<key>.
// Eigene Übersichtsseiten je Zielgruppe oder Plattform erst ab etwa drei Produkten, sonst entstehen fast leere Seiten.
export const AUDIENCES = [
  { key: 'handwerk', label: 'Handwerker', task: 'Aufmaß, Material und Kosten je Baustelle festhalten', products: ['baurechner'] },
  { key: 'haushalt', label: 'Haushalte', task: 'Zählerstände erfassen und den Verbrauch verstehen', products: ['verbrauchsmonitor'] },
  { key: 'vermietung', label: 'Ferienwohnungsvermieter', task: 'Buchungen, Gäste und Zahlungen in einem Belegungsplan', products: ['fewocockpit'] },
  { key: 'verein', label: 'Vereine', task: 'Mannschaftskasse führen und offene Beträge sehen', products: ['kabinenkasse'] },
  { key: 'unternehmen', label: 'Unternehmen', task: 'PDF-Dokumente schwärzen, stempeln und nummerieren', products: ['stampwright'] },
  { key: 'spiele', label: 'Spieler', task: 'Die eigene Tankstelle bis zur Autobahn ausbauen', products: ['fuelandfortune'] },
].map((a) => ({ ...a, products: a.products.map((k) => APPS[k]) }));
export const PRODUCTS = AUDIENCES.flatMap((a) => a.products);
export const audienceOf = (app) => AUDIENCES.find((a) => a.products.includes(app));
// Bezeichnung nach Art des Produkts
export const productKind = (app) => ({ game: 'Android-Spiel', software: 'Windows-Programm' })[app.kind] || 'Android-App';

// Einheitlicher Hinweis für Apps mit available: false
export const unavailableText = (app) =>
  `${app.name} wird derzeit überarbeitet und ist vorübergehend nicht bei Google Play erhältlich.`;

// Preisangaben laut Google Play (Abrechnung über Google, Stand siehe PRICES_AS_OF)
export const PRICES_AS_OF = 'Dezember 2026'; // 22.12.2026: alle vier Pro-Preise gegen Google Play (de-DE) abgeglichen, FeWoCockpit erneut am 29.12.2026

// Google-Play-Links mit Kampagnenkennung (UTM-Konzept MA-16 vom 04.12.2026):
// referrer=utm_source=website&utm_medium=web&utm_campaign=<produkt>_<anlass>_<jjjjmm>, URL-codiert.
// Die Website selbst setzt kein Tracking; den Referrer wertet nur Google Play aus.
// Anlässe: produktseite (Produktseiten), ratgeber (Ratgeber-Seiten), website (übrige Seiten),
// rechner_<name> (je Online-Rechner eine eigene Kennung, Feld campaign der Inhaltsdatei, GF 06.12.2026),
// preis (Schaltfläche an den Preisen), qr (QR-Code für Besucher am Computer).
export const CAMPAIGN_PERIOD = '202612';
// Abweichender Zeitraum: utmPeriod je App oder campaignPeriod je Ratgeber (Seiten, die später online gehen).
export const playUrl = (app, anlass, period = app.utmPeriod || CAMPAIGN_PERIOD) =>
  anlass
    ? `${app.play}&referrer=${encodeURIComponent(
        `utm_source=website&utm_medium=web&utm_campaign=${app.utm}_${anlass}_${period}`
      )}`
    : app.play;

// QR-Codes liegen als SVG unter assets/img/qr/<utm>.svg (Dart-Paket qr 3.0.2, Fehlerkorrektur L). Die Adresse steht im
// Feld desc der Datei; der Build bricht ab, wenn sie nicht zu qrUrl passt. Zeitraum fest, damit die Codes gültig bleiben.
export const qrUrl = (app) => playUrl(app, 'qr', '202612');

// Die Adresse /studio/ bleibt bestehen (Suchmaschinen, Verweise), im Menü heißt die Seite „Über uns“.
export const NAV = [
  { label: 'Produkte', href: '/apps/', menu: true },
  { label: 'Ratgeber &amp; Vorlagen', href: '/ratgeber/' },
  { label: 'Support', href: '/support/' },
  { label: 'Über uns', href: '/studio/', also: '/arbeitsweise/' },
];
