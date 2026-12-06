// Online-Rechner der Website (Treppe, Beton, Trockenbau, Fliesen, Wandfarbe).
//
// Rechnet exakt wie die Android-App BauRechner DE 1.0.0 (versionCode 53, Quellstand e3cfef2):
//   - Zahlen-Eingabe nach GermanNumberInput (Komma = Dezimaltrennzeichen, Punkt nur als Tausendertrenner)
//   - Formeln, Zwischenrundungen und Rundungsarten wie StairCalculator, ConcreteCalculator,
//     DrywallCalculator, TileCalculator und PaintCalculator (java.math.BigDecimal)
//   - Anzeige wie GermanNumberFormatter und GermanCounts (kaufmännisch gerundet, HALF_UP)
// Gerechnet wird mit ganzzahligen Dezimalwerten (BigInt), nie mit Gleitkommazahlen.
// Prüfung: neubau/test/rechner.test.mjs gegen die Prüfwerte aus dem App-Code.
//
// Die Datei ist zugleich ES-Modul für den Build (statische Beispielwerte im HTML) und Browser-Skript.
// Kein Tracking, keine Speicherung, keine Netzwerkzugriffe.

// ---------------------------------------------------------------- Dezimalzahlen
const TEN = 10n;
const pow10 = (n) => TEN ** BigInt(n);
const absB = (x) => (x < 0n ? -x : x);
const digitsOf = (x) => (x === 0n ? 1 : absB(x).toString().length);

// Wert = u × 10^(−s)
const D = (u, s = 0) => ({ u: BigInt(u), s });
const ZERO = D(0);
const ONE = D(1);
const dec = (str) => {
  const neg = str.startsWith('-');
  const [i, f = ''] = str.replace(/^[-+]/, '').split('.');
  const u = BigInt((i || '0') + f);
  return D(neg ? -u : u, f.length);
};
const align = (a, b) => {
  const s = Math.max(a.s, b.s);
  return [a.u * pow10(s - a.s), b.u * pow10(s - b.s), s];
};
const add = (a, b) => { const [x, y, s] = align(a, b); return D(x + y, s); };
const sub = (a, b) => { const [x, y, s] = align(a, b); return D(x - y, s); };
const mul = (a, b) => D(a.u * b.u, a.s + b.s);
const cmp = (a, b) => { const [x, y] = align(a, b); return x < y ? -1 : x > y ? 1 : 0; };
const intD = (n) => D(BigInt(n));

// Ganzzahlige Division n / d mit Rundungsart wie java.math.RoundingMode
function roundDiv(n, d, mode) {
  const q = n / d;
  const r = n % d;
  if (r === 0n) return q;
  const sign = (n < 0n) !== (d < 0n) ? -1n : 1n;
  const twice = absB(r) * 2n;
  const ad = absB(d);
  switch (mode) {
    case 'HALF_UP': return twice >= ad ? q + sign : q;
    case 'HALF_EVEN': return twice > ad || (twice === ad && q % 2n !== 0n) ? q + sign : q;
    case 'CEILING': return sign > 0n ? q + 1n : q;
    default: throw new Error(`Rundungsart ${mode}`);
  }
}
const normalize = (u, s) => (s < 0 ? D(u * pow10(-s), 0) : D(u, s));
// setScale(scale, mode)
const setScale = (a, scale, mode) =>
  scale >= a.s ? D(a.u * pow10(scale - a.s), scale) : D(roundDiv(a.u, pow10(a.s - scale), mode), scale);
// Rundung auf p signifikante Stellen (MathContext)
function roundPrec(a, p, mode) {
  const drop = digitsOf(a.u) - p;
  if (a.u === 0n || drop <= 0) return a;
  return normalize(roundDiv(a.u, pow10(drop), mode), a.s - drop);
}
// a.divide(b, scale, mode)
function divScale(a, b, scale, mode) {
  if (b.u === 0n) throw new Error('Division durch 0');
  // a/b = (a.u · 10^b.s) / (b.u · 10^a.s)
  const n = a.u * pow10(b.s);
  const d = b.u * pow10(a.s);
  return scale >= 0 ? D(roundDiv(n * pow10(scale), d, mode), scale) : normalize(roundDiv(n, d * pow10(-scale), mode), scale);
}
// a.divide(b, MathContext(p, mode))
function divPrec(a, b, p, mode) {
  if (b.u === 0n) throw new Error('Division durch 0');
  if (a.u === 0n) return ZERO;
  const n = absB(a.u * pow10(b.s));
  const d = absB(b.u * pow10(a.s));
  // Exponent e der ersten signifikanten Stelle: 10^e ≤ n/d < 10^(e+1)
  let e = digitsOf(n) - digitsOf(d);
  if (e >= 0 ? n < d * pow10(e) : n * pow10(-e) < d) e -= 1;
  return divScale(a, b, p - 1 - e, mode);
}
const MC16 = [16, 'HALF_UP']; // SITE_MC in SiteToolCalculators
const MC34 = [34, 'HALF_EVEN']; // MathContext.DECIMAL128 in ConcreteCalculator

// ---------------------------------------------------------------- Anzeige (GermanNumberFormatter)
const group = (digits) => digits.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
export function quantity(a, decimals = 2) {
  const r = setScale(a, decimals, 'HALF_UP');
  const neg = r.u < 0n;
  const s = absB(r.u).toString().padStart(decimals + 1, '0');
  const int = s.slice(0, s.length - decimals) || '0';
  const frac = decimals ? s.slice(s.length - decimals) : '';
  return `${neg ? '-' : ''}${group(int)}${frac ? `,${frac}` : ''}`;
}
const money = (a) => `${quantity(a, 2)} €`;
const grouped = (n) => group(String(n));
const pieces = (n) => `${grouped(n)} Stk.`;
const bags = (n) => `${grouped(n)} ${n === 1 ? 'Sack' : 'Säcke'}`;

// ---------------------------------------------------------------- Eingabe (GermanNumberInput)
const MAX_DIGITS = 30;
const INT_MAX = 2147483647n;
const SEPARATORS = ['.', ' ', ' ', ' '];
const MSG = {
  GROUPING: 'Tausenderpunkt an falscher Stelle, z. B. 1.500',
  INCOMPLETE_FRACTION: 'Nach dem Komma fehlt eine Ziffer',
  INCOMPLETE: 'Zahl unvollständig',
  MULTIPLE_COMMAS: 'Nur ein Komma erlaubt',
  SEPARATOR_AFTER_COMMA: 'Nach dem Komma nur Ziffern',
  INVALID_CHARACTERS: 'Nur Ziffern, Komma und Punkt',
  TOO_MANY_DIGITS: 'Zu viele Stellen',
  INTEGER_ONLY: 'Nur ganze Zahlen, ohne Komma',
  INTEGER_TOO_LARGE: 'Zahl zu groß',
};
// Diese Fehler entstehen auch beim normalen Tippen (1. → 1.5 → 1.500); sie werden erst beim Verlassen des Feldes gezeigt.
const PENDING = new Set(['DOT_AS_DECIMAL', 'GROUPING', 'INCOMPLETE_FRACTION', 'INCOMPLETE']);
const trimInput = (raw) => String(raw ?? '').replace(/^[\s  ]+|[\s  ]+$/g, '');
const invalid = (kind, message = MSG[kind]) => ({ kind: 'invalid', type: kind, message, pending: PENDING.has(kind) });

function groupedIntegerDigits(part) {
  if (part === '') return '';
  const seps = new Set([...part].filter((c) => SEPARATORS.includes(c)));
  if (seps.size === 0) return part;
  if (seps.size > 1) return null;
  const groups = part.split([...seps][0]);
  const first = groups[0];
  if (first.length < 1 || first.length > 3 || first.startsWith('0')) return null;
  if (groups.slice(1).some((g) => g.length !== 3)) return null;
  return groups.join('');
}

export function parseDe(raw) {
  const t = trimInput(raw);
  if (t === '') return { kind: 'empty' };
  const negative = t.startsWith('-');
  const body = t.startsWith('-') || t.startsWith('+') ? t.slice(1) : t;
  if (body === '') return invalid('INCOMPLETE');
  if ([...body].some((c) => !((c >= '0' && c <= '9') || c === ',' || SEPARATORS.includes(c)))) return invalid('INVALID_CHARACTERS');
  const commas = [...body].filter((c) => c === ',').length;
  if (commas > 1) return invalid('MULTIPLE_COMMAS');
  const intPart = body.split(',')[0];
  const frac = commas === 1 ? body.slice(body.indexOf(',') + 1) : null;
  if (frac !== null) {
    if (frac === '') return invalid('INCOMPLETE_FRACTION');
    if (!/^[0-9]+$/.test(frac)) return invalid('SEPARATOR_AFTER_COMMA');
  }
  const digits = groupedIntegerDigits(intPart);
  if (digits === null)
    return /^[0-9]+\.[0-9]+$/.test(intPart)
      ? invalid('DOT_AS_DECIMAL', `Bitte Komma statt Punkt verwenden: ${t.replaceAll('.', ',')}`)
      : invalid('GROUPING');
  if (digits === '' && frac === null) return invalid('INCOMPLETE');
  if (digits.length + (frac?.length ?? 0) > MAX_DIGITS) return invalid('TOO_MANY_DIGITS');
  return { kind: 'valid', value: dec(`${negative ? '-' : ''}${digits || '0'}${frac !== null ? `.${frac}` : ''}`) };
}

export function parseIntDe(raw) {
  const r = parseDe(raw);
  if (r.kind !== 'valid') return r;
  if (String(raw).includes(',')) return invalid('INTEGER_ONLY');
  if (absB(r.value.u) / pow10(r.value.s) > INT_MAX) return invalid('INTEGER_TOO_LARGE');
  return r;
}

// Feldprüfung wie in den App-Bildschirmen.
// art: 'pos' (> 0), 'nonneg' (≥ 0), 'int' (ganze Zahl > 0); optional: leeres Feld erlaubt.
// Ergebnis: { value } | { empty } | { error, pending }
function field(raw, art, optional) {
  const r = art === 'int' ? parseIntDe(raw) : parseDe(raw);
  if (r.kind === 'empty') return optional ? { empty: true } : { error: 'Bitte einen Wert eingeben.', pending: true, missing: true };
  if (r.kind === 'invalid') return { error: r.message, pending: r.pending };
  const v = r.value;
  if (art === 'nonneg' && cmp(v, ZERO) < 0) return { error: 'Bitte 0 oder mehr eingeben.', soft: optional };
  if (art === 'pos' && cmp(v, ZERO) <= 0) return { error: 'Bitte einen Wert größer als 0 eingeben.', soft: optional };
  if (art === 'int' && cmp(v, ZERO) <= 0) return { error: 'Bitte mindestens 1 eingeben.' };
  return { value: v };
}

// Liest alle Felder einer Rechnerdefinition. Optionale positive Felder mit 0 gelten wie in der App als „nicht angegeben“.
function readFields(spec, input) {
  const values = {};
  const errors = {};
  let missing = false;
  for (const [name, art, optional] of spec) {
    const f = field(input[name], art, optional);
    if (f.missing) { missing = true; errors[name] = f; continue; }
    if (f.error && f.soft) { values[name] = null; continue; }
    if (f.error) { errors[name] = f; continue; }
    values[name] = f.empty ? null : f.value;
  }
  return { values, errors, missing };
}

class CalcError extends Error {}
const require_ = (cond, msg) => { if (!cond) throw new CalcError(msg); };
const reserveFactor = (pct) => add(ONE, divScale(pct, intD(100), 12, 'HALF_UP'));
function ceilToInt(a) {
  const r = setScale(a, 0, 'CEILING');
  require_(r.u >= 0n && r.u <= INT_MAX, 'Ergebnis überschreitet den unterstützten Stückzahlbereich.');
  return Number(r.u);
}
const toInt = (a) => Number(setScale(a, 0, 'HALF_UP').u);

// ---------------------------------------------------------------- Rechner
export const STAIR_NOTE = 'Richtwerte, keine Normprüfung. Der Auftritt folgt hier aus 2 × Steigung + Auftritt = 63 cm.';
const STAIR_HINTS = {
  RISER_LOW: 'Steigung unter 14 cm – flacher als übliche Richtwerte (14–20 cm).',
  RISER_HIGH: 'Steigung über 20 cm – steiler als übliche Richtwerte (14–20 cm).',
  TREAD_SHORT: 'Auftritt unter 23 cm – kürzer als übliche Richtwerte (23–37 cm).',
  TREAD_LONG: 'Auftritt über 37 cm – länger als übliche Richtwerte (23–37 cm).',
};

const CALCS = {
  // StairCalculator
  treppe: {
    fields: [['hoehe', 'pos'], ['steigung', 'pos']],
    run({ hoehe, steigung }) {
      const count = setScale(divPrec(hoehe, steigung, ...MC16), 0, 'HALF_UP');
      if (count.u < 1n) throw new CalcError('Die Gesamthöhe ist kleiner als eine halbe Steigung. Bitte Höhe und Steigung prüfen.');
      require_(count.u <= INT_MAX, 'Zu viele Steigungen. Bitte Höhe und Steigung prüfen.');
      const n = Number(count.u);
      const exact = divPrec(hoehe, intD(n), ...MC16);
      const tread = roundPrec(sub(dec('63'), roundPrec(mul(exact, intD(2)), ...MC16)), ...MC16);
      require_(cmp(tread, ZERO) > 0, 'Mit diesen Werten ergibt sich kein sinnvoller Auftritt.');
      const run = roundPrec(mul(tread, intD(Math.max(n - 1, 0))), ...MC16);
      const hints = [];
      if (cmp(exact, dec('14')) < 0) hints.push(STAIR_HINTS.RISER_LOW);
      if (cmp(exact, dec('20')) > 0) hints.push(STAIR_HINTS.RISER_HIGH);
      if (cmp(tread, dec('23')) < 0) hints.push(STAIR_HINTS.TREAD_SHORT);
      if (cmp(tread, dec('37')) > 0) hints.push(STAIR_HINTS.TREAD_LONG);
      return {
        out: { steigungen: String(n), steigung: quantity(exact, 2), auftritt: quantity(tread, 2), lauflaenge: quantity(run, 1) },
        hints,
      };
    },
  },
  // ConcreteCalculator (Stärke in cm, wie im App-Bildschirm: movePointLeft(2))
  beton: {
    fields: [['laenge', 'pos'], ['breite', 'pos'], ['staerke', 'pos'], ['reserve', 'nonneg'], ['preisM3', 'nonneg', true], ['ergiebigkeit', 'pos', true], ['preisSack', 'nonneg', true]],
    run({ laenge, breite, staerke, reserve, preisM3, ergiebigkeit, preisSack }) {
      const t = D(staerke.u, staerke.s + 2);
      const base = roundPrec(mul(roundPrec(mul(laenge, breite), ...MC34), t), ...MC34);
      const factor = roundPrec(add(ONE, divPrec(reserve, intD(100), ...MC34)), ...MC34);
      const vol = roundPrec(mul(base, factor), ...MC34);
      const out = { grundmenge: quantity(base, 3), mitReserve: quantity(vol, 3) };
      if (preisM3) out.transportbeton = money(roundPrec(mul(vol, preisM3), ...MC34));
      if (ergiebigkeit) {
        const bagsD = divScale(roundPrec(mul(vol, intD(1000)), ...MC34), ergiebigkeit, 0, 'CEILING');
        require_(bagsD.u <= INT_MAX, 'Sackanzahl überschreitet den unterstützten Bereich.');
        const n = Number(bagsD.u);
        out.saecke = bags(n);
        if (preisSack) out.kostenSaecke = money(roundPrec(mul(preisSack, intD(n)), ...MC34));
      }
      return { out };
    },
  },
  // DrywallCalculator
  trockenbau: {
    fields: [['flaeche', 'pos'], ['plattenLaenge', 'pos'], ['plattenBreite', 'pos'], ['lagen', 'int'], ['verschnitt', 'nonneg'], ['preis', 'nonneg', true]],
    run({ flaeche, plattenLaenge, plattenBreite, lagen, verschnitt, preis }) {
      const covered = mul(flaeche, intD(toInt(lagen)));
      const withWaste = mul(covered, reserveFactor(verschnitt));
      const n = ceilToInt(divScale(withWaste, mul(plattenLaenge, plattenBreite), 12, 'HALF_UP'));
      const out = { beplankt: quantity(covered, 2), mitVerschnitt: quantity(withWaste, 2), platten: pieces(n) };
      if (preis) out.kosten = money(mul(preis, intD(n)));
      return { out };
    },
  },
  // TileCalculator
  fliesen: {
    fields: [['flaeche', 'pos'], ['laenge', 'pos'], ['breite', 'pos'], ['verschnitt', 'nonneg'], ['karton', 'int', true], ['preis', 'nonneg', true]],
    run({ flaeche, laenge, breite, verschnitt, karton, preis }) {
      const tileArea = divScale(mul(laenge, breite), intD(10000), 12, 'HALF_UP');
      const withWaste = mul(flaeche, reserveFactor(verschnitt));
      const n = ceilToInt(divScale(withWaste, tileArea, 12, 'HALF_UP'));
      const out = { mitVerschnitt: quantity(withWaste, 2), fliesen: pieces(n) };
      let purchase = mul(tileArea, intD(n));
      if (karton) {
        const per = toInt(karton);
        const boxes = Math.ceil(n / per);
        require_(boxes <= Number(INT_MAX), 'Ergebnis überschreitet den unterstützten Stückzahlbereich.');
        out.kartons = grouped(boxes);
        purchase = mul(mul(tileArea, intD(per)), intD(boxes));
      }
      out.kaufmenge = quantity(purchase, 2);
      if (preis) out.kosten = money(mul(preis, purchase));
      return { out };
    },
  },
  // PaintCalculator
  farbe: {
    fields: [['flaeche', 'pos'], ['anstriche', 'int'], ['ergiebigkeit', 'pos'], ['reserve', 'nonneg'], ['gebinde', 'pos', true], ['preis', 'nonneg', true]],
    run({ flaeche, anstriche, ergiebigkeit, reserve, gebinde, preis }) {
      const coated = mul(flaeche, intD(toInt(anstriche)));
      const base = divScale(coated, ergiebigkeit, 12, 'HALF_UP');
      const liters = mul(base, reserveFactor(reserve));
      const out = { streichflaeche: quantity(coated, 2), grundbedarf: quantity(base, 2), mitReserve: quantity(liters, 2) };
      if (gebinde) {
        const n = ceilToInt(divScale(liters, gebinde, 12, 'HALF_UP'));
        out.gebinde = pieces(n);
        if (preis) out.kosten = money(mul(preis, intD(n)));
      }
      return { out };
    },
  },
};

// Rechnet einen Rechner mit Feldtexten wie eingetippt.
// Ergebnis: { status: 'ok', out, hints } | { status: 'incomplete' | 'invalid', errors } | { status: 'error', message }
export function calculate(id, input) {
  const c = CALCS[id];
  if (!c) throw new Error(`Unbekannter Rechner: ${id}`);
  const { values, errors, missing } = readFields(c.fields, input);
  const real = Object.entries(errors).filter(([, e]) => !e.missing);
  if (real.length) return { status: 'invalid', errors };
  if (missing) return { status: 'incomplete', errors };
  try {
    const r = c.run(values);
    return { status: 'ok', out: r.out, hints: r.hints || [] };
  } catch (e) {
    if (e instanceof CalcError) return { status: 'error', message: e.message };
    throw e;
  }
}
export const CALC_IDS = Object.keys(CALCS);

// ---------------------------------------------------------------- Browser
if (typeof document !== 'undefined') {
  document.querySelectorAll('[data-rechner]').forEach((root) => {
    const id = root.dataset.rechner;
    const inputs = [...root.querySelectorAll('input[data-f]')];
    const status = root.querySelector('[data-status]');
    const hintBox = root.querySelector('[data-hints]');
    const touched = new Set();

    const showError = (inp, msg) => {
      const el = root.querySelector(`[data-err="${inp.name}"]`);
      inp.setAttribute('aria-invalid', msg ? 'true' : 'false');
      if (el) { el.textContent = msg || ''; el.hidden = !msg; }
    };

    const update = () => {
      const input = Object.fromEntries(inputs.map((i) => [i.name, i.value]));
      const r = calculate(id, input);
      for (const inp of inputs) {
        const e = r.errors?.[inp.name];
        showError(inp, e && (!e.pending || touched.has(inp.name)) ? e.error : '');
      }
      root.classList.toggle('is-empty', r.status !== 'ok');
      root.querySelectorAll('[data-out]').forEach((el) => {
        const v = r.status === 'ok' ? r.out[el.dataset.out] : undefined;
        el.textContent = v ?? '–';
        const box = el.closest('[data-opt]');
        if (box) box.hidden = v === undefined;
      });
      if (hintBox) {
        const hints = r.status === 'ok' ? r.hints : [];
        hintBox.innerHTML = '';
        hints.forEach((h) => { const li = document.createElement('li'); li.textContent = h; hintBox.append(li); });
        hintBox.hidden = !hints.length;
      }
      if (status) {
        status.textContent =
          r.status === 'error' ? r.message
          : r.status === 'invalid' ? 'Bitte die markierten Eingaben prüfen.'
          : r.status === 'incomplete' ? 'Bitte alle Pflichtfelder ausfüllen.'
          : '';
        status.hidden = !status.textContent;
      }
    };

    inputs.forEach((inp) => {
      inp.addEventListener('input', update);
      inp.addEventListener('blur', () => { touched.add(inp.name); update(); });
    });
    const reset = root.querySelector('[data-reset]');
    if (reset) reset.addEventListener('click', () => {
      inputs.forEach((i) => { i.value = i.defaultValue; });
      touched.clear();
      update();
    });
    root.classList.add('is-live');
    update();
  });
}
