// Unternehmenslogo 2027 „Faltung“ (GF-Freigabe 29.12.2026). logo.json erzeugt
// Marketing\MP-Digital-Labs\Marke\quelle\Logo-2027\logo.py; finale Dateien: Marke\freigegeben\Logo-2027.
import { readFileSync } from 'node:fs';
export const LOGO = JSON.parse(readFileSync(new URL('./logo.json', import.meta.url), 'utf8'));
let nr = 0;
// art: 'text' (Zeichen mit Schriftzug) oder 'zeichen'; grund: 'hell' oder 'dunkel'
export function logo(art, grund) {
  const [innen, breite] = LOGO[`${art}_${grund}`];
  nr += 1;
  return `<svg class="mpl" viewBox="-6 -6 ${Math.ceil(breite) + 12} 412" aria-hidden="true">${innen.replaceAll('@@', `l${nr}`)}</svg>`;
}
