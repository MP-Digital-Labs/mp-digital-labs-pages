// Ratgeber nach Entwurf E1 (Marketing, Kampagne Organisch-Reichweite-2026-12, MA-22).
// App-Aussagen belegt durch den Store-Text VerbrauchsMonitor 1.0.5 (live seit Dezember 2026).

export default {
  slug: 'zaehlerstand-jahreswechsel',
  app: 'verbrauchsmonitor',
  order: 1,
  topic: 'Zählerstände',
  icon: 'calendar',
  title: 'Zählerstand zum Jahreswechsel: Stromzähler am 31.12. ablesen',
  description:
    'Checkliste in fünf Schritten für Strom, Gas und Wasser: welche Ziffern zählen, was 1.8.0 beim digitalen Zähler bedeutet und warum ein Foto hilft.',
  h1: 'Zählerstand zum Jahreswechsel ablesen – so geht es richtig',
  cardTitle: 'Zählerstand zum Jahreswechsel ablesen',
  lead: 'Viele Versorger und Vermieter fragen zum Jahreswechsel nach Ihrem Zählerstand. Mit einem genauen Stand und einem Foto als Beleg vermeiden Sie Schätzungen und Rückfragen.',
  teaser: 'Checkliste in fünf Schritten: den richtigen Zähler finden, das Datum notieren, richtig ablesen und den Stand mit einem Foto belegen.',
  published: '2026-12-06',
  updated: '2027-01-05',
  sections: [
    {
      id: 'checkliste',
      title: 'Checkliste in fünf Schritten',
      html: `<ol>
  <li><strong>Den richtigen Zähler finden:</strong> Vergleichen Sie die Zählernummer auf dem Gerät mit der Nummer auf Ihrer letzten Rechnung oder dem Ableseschreiben. In Mehrfamilienhäusern hängen oft mehrere Zähler nebeneinander.</li>
  <li><strong>Datum notieren:</strong> Lesen Sie möglichst am Stichtag ab. Wenn das nicht geht, notieren Sie das tatsächliche Ablesedatum.</li>
  <li><strong>Nur die Vorkommastellen:</strong> Bei Strom- und Gaszählern zählen in der Regel die schwarzen Ziffern. Rot umrandete oder abgesetzte Nachkommastellen lassen Sie weg, wenn der Versorger nichts anderes verlangt.</li>
  <li><strong>Zweitarifzähler beachten:</strong> Hat Ihr Stromzähler zwei Zählwerke (HT/NT), lesen Sie beide ab.</li>
  <li><strong>Foto machen:</strong> Fotografieren Sie Zählerstand und Zählernummer zusammen. Das Foto ist Ihr Beleg, falls die Abrechnung nicht stimmt.</li>
</ol>`,
    },
    {
      id: 'zaehlerarten',
      title: 'Strom, Gas, Wasser und Wärme: worauf es ankommt',
      html: `<ul>
  <li><strong>Stromzähler mit Zählwerk:</strong> Die schwarzen Ziffern zeigen in der Regel die verbrauchten Kilowattstunden (kWh) – Nachkommastelle (oft rot umrandet) weglassen, wenn der Versorger nichts anderes verlangt.</li>
  <li><strong>Digitaler Stromzähler:</strong> Das Display wechselt oft zwischen mehreren Werten. Der Gesamtverbrauch steht in der Regel bei der Kennzahl 1.8.0, bei zwei Tarifen zusätzlich bei 1.8.1 und 1.8.2. Mit Einspeisung (z. B. Balkonkraftwerk) gibt es zusätzlich 2.8.0 – das ist die eingespeiste Menge, nicht Ihr Verbrauch.</li>
  <li><strong>Gaszähler:</strong> Er zählt Kubikmeter (m³), nicht Kilowattstunden. Wie daraus die kWh auf Ihrer Rechnung werden, erklärt unser <a href="/ratgeber/gas-kubikmeter-in-kwh/">Ratgeber zur Umrechnung</a>.</li>
  <li><strong>Wasserzähler:</strong> Ebenfalls in Kubikmetern; auch hier zählen in der Regel die schwarzen Ziffern.</li>
  <li><strong>Wärme:</strong> Wärmemengenzähler und Heizkostenverteiler in Mietwohnungen erfasst meist ein Messdienst. Für Ihre eigenen Aufzeichnungen können Sie den angezeigten Wert trotzdem notieren.</li>
</ul>`,
    },
    {
      id: 'aufzeichnungen',
      title: 'Warum sich eigene Aufzeichnungen lohnen',
      html: `<p>Wer seine Stände regelmäßig notiert, sieht früh, ob der Verbrauch steigt. Dann wissen Sie schon vor der Jahresabrechnung, ob der Abschlag passt. Ein fester Termin hilft: zum Beispiel jeweils am Monatsanfang oder zum Jahreswechsel.</p>
<p>Zum Ausdrucken: <a href="/assets/downloads/ablesebogen-zaehleruebergabe-2027.pdf">Ablesebogen 2027 (PDF)</a>. Auf Seite 2 steht ein Bogen für die Zählerübergabe beim Mieterwechsel.</p>`,
    },
  ],
  appBox: {
    title: 'Zählerstände mit VerbrauchsMonitor Zählerstand festhalten',
    tocTitle: 'Mit der App festhalten',
    kicker: 'Android-App von MP Digital Labs',
    text: 'Mit VerbrauchsMonitor Zählerstand tragen Sie zuerst das Ablesedatum und dann den Zählerstand ein. Die App zeigt den Verbrauch zwischen zwei Ablesungen.',
    free: ['bis zu 2 Zähler', 'Erinnerungen an Ablesetermine', 'CSV-Import, Sicherung und Wiederherstellung'],
    pro: ['unbegrenzt viele Zähler', 'Monats- und Jahresvergleich', 'Tarife und geschätzte Kosten'],
    note: 'Die Daten bleiben auf Ihrem Gerät, ein Benutzerkonto ist nicht nötig. Die berechneten Kosten sind Schätzungen und ersetzen keine Abrechnung Ihres Versorgers.',
    cta: 'VerbrauchsMonitor Zählerstand ist kostenlos bei Google Play erhältlich. Pro ist ein einmaliger Kauf, kein Abo.',
  },
  faq: [
    ['Muss ich meinen Zählerstand zum Jahreswechsel melden?', 'Das hängt von Versorger und Vertrag ab. Viele fordern ihn mit einem Ableseschreiben oder im Kundenportal an. Ohne Meldung wird der Verbrauch häufig geschätzt.'],
    ['Was passiert, wenn ich mich verlese?', 'Melden Sie den richtigen Stand mit Foto beim Versorger nach. Deshalb lohnt sich das Foto mit Datum.'],
    ['Kann die App meinen Zählerstand an den Versorger senden?', 'Nein. VerbrauchsMonitor Zählerstand ist Ihr eigenes Verbrauchsprotokoll. Die Meldung an den Versorger erfolgt über dessen Portal, App oder Ableseschreiben.'],
    ['Welche Zähler kann ich in der App erfassen?', 'Strom, Gas, Wasser und Wärme.'],
  ],
  related: ['gas-kubikmeter-in-kwh', 'zaehlerstand-mieterwechsel'],
};
