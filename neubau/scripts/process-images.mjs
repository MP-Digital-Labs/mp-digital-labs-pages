// Erzeugt alle Rasterbilder der Website aus Originalquellen:
//  1. offizielle Produktbilder aus den öffentlichen Google-Play-Einträgen
//     (Download in Originalauflösung über „=s0“, Zwischenspeicher .cache/play/)
//  2. das offizielle, kreisförmige MP-Digital-Labs-Logo (brand-src/)
// Skalierung und Kodierung übernimmt ein lokal installierter Chrome/Edge (Canvas),
// es werden keine Bildinhalte verändert – nur zugeschnitten und skaliert.
//
// Aufruf: node scripts/process-images.mjs   (nur bei neuen Store-Bildern oder Logo-Änderung)

import { createServer } from 'node:http';
import { spawn } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync, existsSync, rmSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(root, 'src', 'static');
const cache = path.join(root, '.cache', 'play');
mkdirSync(cache, { recursive: true });

// Bild-IDs aus play.google.com/store/apps/details?id=… (VerbrauchsMonitor: siehe unten)
const LH = 'https://play-lh.googleusercontent.com/';
const PLAY = {
  // BauRechner DE 1.0.0 (Stand 30. November 2026): freigegebene Store-Endfassungen mit App-Symbol P1.
  // Google Play lieferte zu diesem Zeitpunkt noch die bisherigen Bilder aus; deshalb ohne Play-ID.
  // Die Originale werden vor dem Aufruf als .cache/play/br-*.png abgelegt (PNG, unverändert).
  'br-icon': null,
  'br-feature': null,
  'br-shot-1': null,
  'br-shot-2': null,
  'br-shot-3': null,
  'br-shot-4': null,
  'br-shot-5': null,
  'br-shot-6': null,
  'br-shot-7': null,
  'br-shot-8': null,
  // VerbrauchsMonitor DE: Store-Grafiken von Version 1.0.4 (Stand 21. November 2026)
  'vm-icon': 'CvQdnTUvviqcZkiEqSA1oSGED12DGgGYzAGjP8kinR-iQ9H-TTyJiY_1pZat_Ylq6YlGOxAreo5HrDkvVZzXLg',
  'vm-feature': 'B_cYqMga4RVQFXqP-xQtv1vqcKEoIVFhZEwG7b0qFz4JmsyElcQW7f0h-zksdP9rIlY0DytNIMwb-qsqxxqosA',
  'vm-shot-1': 'g8OCbvP08q6mWfSdH19PfcsxZsDyzjfNVOrzzHfLp8CbvARgmppXAxvQ0tK4-48XxzznHVhtNWcRRAuehKKUeg',
  'vm-shot-2': 'GBLIn7eAURpefU2_JjMVZld-0BweKepIpozvzKOkzAGzfJ0gOOKsEyS1csqEoPhwrjPT2l8P7LKDx69FT_mAag',
  'vm-shot-3': 'liVX3nwlCfHIm_a4X3CWAJmL0ImdfnvKCWwv70L2wpPQHbRsHPiS6zWqDLNS-_nhYVrnE_Ayt6kMa-agx0JBWjA',
  'vm-shot-4': 'ou_OnDLcct3jdQ1-UUQyU2vEthyE7NKCDu6BHow-cYN7rui-Qj4gpM0Oz2ujayDbwDZf-3Jcn9A0twMFX559FA',
  'vm-shot-5': 'VKqvV2oYZdevld_C1pMu4VtSM81LVmwjv2tJkltg_gac6GDL_oFVqpkEcKgTffSB3C0awxWV2h7taxU-9GgE',
  'vm-shot-6': 'mErE0xOk0RDalM5GoiK2fjKHNF6oBMuGF724zHpNvtyM9qS_daV60L7DU4DATAIG1LCKE6OOb65dDwePkPO7WA',
  'vm-shot-7': '57GjTC6SseZn6MTor5Lyn9bTG8HcFqa_E4P0Zs1_fqTlVmeO_vPfze7Bp_Lst2lY55NGGtKeKltzlPQkv8Hm',
  // Fuel & Fortune: Idle Tycoon (Stand 4. Dezember 2026): freigegebene Store-Grafiken 0.0.16+34 (deutsch, v02)
  // und App-Symbol Variante A v02, ohne Play-ID. Die Originale werden vor dem Aufruf unverändert als
  // .cache/play/ff-*.png abgelegt und per SHA-256 gegen die jeweilige FREIGABE.md geprüft.
  'ff-icon': null,
  'ff-feature': null,
  'ff-shot-1': null,
  'ff-shot-2': null,
  'ff-shot-3': null,
  'ff-shot-4': null,
  'ff-shot-5': null,
  // FeWoCockpit: Belegungsplan 1.1.0: Symbol und Vorstellungsgrafik aus dem öffentlichen Google-Play-Eintrag.
  // Screenshots (Smartphone fw-shot, Tablet fw-tab) und Standbilder der Videos (fw-video) liegen als unveränderte
  // Originale in .cache/play/. Abgleich mit den freigegebenen Store-Bildern 1.1.0 (SHA-256): 28. Dezember 2026.
  'fw-icon': 'pcsb/AEecphbAU5oy3fW2ZSiapiHVnRkDi_36ZEktPt2J7uEQzjQzNeDmTE5rjx_ZVaL1ZA0fbtixZXeEWKXJx2XkpjUlRmF6q4nZmg',
  'fw-feature': 'pcsb/AEecphZ3sM1ebBueih0A9_hlF25kZxcjDFM9ub_JnVRCXoebrrxZF2g0n49o2R9bVF-SkFrwoeIXNOc_EAeT0ZcHQm5NXLsc4A',
  'fw-shot-1': null,
  'fw-shot-2': null,
  'fw-shot-3': null,
  'fw-shot-4': null,
  'fw-shot-5': null,
  'fw-shot-6': null,
  'fw-shot-7': null,
  'fw-shot-8': null,
  'fw-tab-1': null,
  'fw-tab-2': null,
  'fw-tab-3': null,
  'fw-video-1': null,
  'fw-video-2': null,
  'fw-og': null, // Werbebild 01 (16:9) aus dem Werbemittelpaket 1.1.0, Vorschaubild für geteilte Links
  // Kabinenkasse: Mannschaftskasse 1.0.0 (Stand 22. Dezember 2026): Store-Grafiken des öffentlichen
  // Google-Play-Eintrags (de-DE), Reihenfolge der Screenshots wie im Eintrag
  'kk-icon': 'pcsb/AEecphZLhtA4SD52sQmtANSMEUa812ZX4JljvNESAupSH_Wcf4H5wV2HAO-POLzlyZtsESqmKEPcsjQnDefExSj2c0Mjoej5UCU',
  'kk-feature': 'pcsb/AEecphZq4woyBp-rl9blYp4Nu69PeS-n5Kt7SWJxZGQceeV_YUQRgNjTqQaEP_EjSax1UaWf_RrYRghdYrmVQaSs5RQ4fACxNgs',
  'kk-shot-1': 'pcsb/AEecphbTqRo-n8XJwvJWJayqAa6gckeIsE9zQRyQCHbfv_oMWxj6hBSr3l6B2tmktszkOOwMlfiyDLgq4OUiIPjP58izcvwHjkg',
  'kk-shot-2': 'pcsb/AEecphacf4HBtCvt8U_jIZFKGbexQvFjfdCZyS0IZcj2HSYuBCcwQWdWsn1T1bqGKU6Y1G6aA4BUZaUmijjxufWgYvUSUKfAAQ',
  'kk-shot-3': 'pcsb/AEecphahVIF-njjMESy5ldX1kJgCLsBrI7AS2M0lsaPw8IuSqQfZP9c5YkXTzJxoRlWwwqZHhTbrE0R1k4rxYjUl4ucgKSQYPfYD',
  'kk-shot-4': 'pcsb/AEecphZMjcHTWHNVfoPztdkM_pDk-NAo4kinTLgayN_pxosjZPfulI5jr9X5v-vexMpUHlqhtlb692nPULdRtSAtChbtebEUjKyO',
  'kk-shot-5': 'pcsb/AEecphYc8FyWz8EHexsAmWaj-kPXmRtRf37zA_tUfCRVDW2sDwr323pRQcniarXCrG1RMG8Vl-npDyXncDRySmiTxyx65c9gnUI',
  'kk-shot-6': 'pcsb/AEecphYM8iaOI-r86rW82z7QnXgOrJWZuD-P6FVxzYjPMGqoQ92UZgg2sAKA1OnPw8UMynMEM6MKiphZHTauWZvSbDTF4q77zVc',
};

// Optional nur die Bilder eines Produkts erzeugen (z. B. IMG_ONLY=fw), damit vorhandene
// Bilder nicht neu kodiert werden; Logo und Favicon bleiben dann unverändert.
const ONLY = process.env.IMG_ONLY || '';

const sources = { logo: path.join(root, 'brand-src', 'mpdl-logo-original.webp') };
for (const [name, id] of Object.entries(PLAY)) {
  if (ONLY && !name.startsWith(`${ONLY}-`)) continue; // Originale anderer Produkte werden dann nicht gebraucht
  const file = path.join(cache, `${name}.png`);
  if (!existsSync(file)) {
    if (!id) throw new Error(`Lokales Original fehlt: ${file}`);
    const res = await fetch(`${LH}${id}=s0`);
    if (!res.ok) throw new Error(`Store-Bild nicht abrufbar: ${name} (${res.status})`);
    writeFileSync(file, Buffer.from(await res.arrayBuffer()));
    console.log('↓', name);
  }
  sources[name] = file;
}

// Stampwright (Windows-Programm, nicht bei Google Play): lokale Bildoriginale, Nachweis in QUELLEN.json
const LOCAL = { 'sw-icon': 'Stampwright_Icon-A_512.png', 'sw-dokumente': 'Stampwright_Dokumentliste_de_046f9ba.png', 'sw-sichtpruefung': 'Stampwright_Hinweis-Sichtpruefung_de_046f9ba.png', 'sw-checkliste': 'Checkliste_Ansicht.png' };
for (const [name, file] of Object.entries(LOCAL)) sources[name] = path.join(root, 'brand-src', 'stampwright', file);

// Ausgaben: [Name, Quelle, Operation, Zielgröße, Format, Qualität]
const W = 'image/webp', P = 'image/png', J = 'image/jpeg';
const jobs = [
  // Offizielles Logo – Original-Kreis, Ecken transparent
  { out: 'assets/img/brand/mpdl-logo-640.webp', src: 'logo', op: 'circle', size: 640, type: W, q: 0.9 },
  { out: 'assets/img/brand/mpdl-logo-320.webp', src: 'logo', op: 'circle', size: 320, type: W, q: 0.9 },
  { out: 'assets/img/logo-512.png', src: 'logo', op: 'circle', size: 512, type: P },
  // Kompakte Variante für kleine Größen: Original-Ring + Original-Monogramm, ohne Schriftzeilen
  { out: 'assets/img/brand/mpdl-mark-160.webp', src: 'logo', op: 'mark', size: 160, type: W, q: 0.92 },
  { out: 'assets/img/brand/mpdl-mark-96.webp', src: 'logo', op: 'mark', size: 96, type: W, q: 0.92 },
  { out: 'assets/img/icon-192.png', src: 'logo', op: 'mark', size: 192, type: P },
  { out: 'assets/img/icon-512.png', src: 'logo', op: 'mark', size: 512, type: P },
  { out: 'assets/img/apple-touch-icon.png', src: 'logo', op: 'mark-square', size: 180, type: P },
  { out: '.favicon-32.png', src: 'logo', op: 'mark', size: 32, type: P },
  { out: '.favicon-48.png', src: 'logo', op: 'mark', size: 48, type: P },
];
for (const k of ['br', 'vm', 'ff', 'fw', 'kk']) {
  jobs.push({ out: `assets/img/apps/${k}-icon-192.webp`, src: `${k}-icon`, op: 'fit', size: 192, type: W, q: 0.9 });
  jobs.push({ out: `assets/img/apps/${k}-feature-1024.webp`, src: `${k}-feature`, op: 'width', size: 1024, type: W, q: 0.86 });
  jobs.push({ out: `assets/img/apps/${k}-feature-640.webp`, src: `${k}-feature`, op: 'width', size: 640, type: W, q: 0.86 });
  jobs.push({ out: `assets/img/apps/${k}-feature.jpg`, src: `${k}-feature`, op: 'width', size: 1024, type: J, q: 0.88 });
}
for (const name of Object.keys(PLAY).filter((n) => n.includes('-shot-'))) {
  jobs.push({ out: `assets/img/apps/${name}-480.webp`, src: name, op: 'width', size: 480, type: W, q: 0.84 });
  jobs.push({ out: `assets/img/apps/${name}-941.webp`, src: name, op: "width", size: 941, type: W, q: 0.86 }); // Originalbreite
}

// Querformate von FeWoCockpit: Tablet-Screenshots (2560 × 1440) und Standbilder der Videos (1920 × 1080)
for (const name of Object.keys(PLAY).filter((n) => n.startsWith('fw-tab-')))
  for (const size of [800, 1600]) jobs.push({ out: `assets/img/apps/${name}-${size}.webp`, src: name, op: 'width', size, type: W, q: 0.88 });
for (const name of Object.keys(PLAY).filter((n) => n.startsWith('fw-video-'))) jobs.push({ out: `assets/img/apps/${name}-1280.webp`, src: name, op: 'width', size: 1280, type: W, q: 0.84 });
jobs.push({ out: 'assets/img/apps/fw-og.jpg', src: 'fw-og', op: 'width', size: 1280, type: J, q: 0.88 });

jobs.push({ out: 'assets/img/apps/sw-icon-192.webp', src: 'sw-icon', op: 'fit', size: 192, type: W, q: 0.9 });
for (const [name, full, small] of [['sw-dokumente', 846, 480], ['sw-sichtpruefung', 1160, 640], ['sw-checkliste', 900, 480]])
  for (const size of [full, small]) jobs.push({ out: `assets/img/apps/${name}-${size}.webp`, src: name, op: 'width', size, type: W, q: 0.9 });

const run = ONLY ? jobs.filter((j) => j.src.startsWith(`${ONLY}-`)) : jobs;
if (!run.length) throw new Error(`Keine Bilder für IMG_ONLY=${ONLY}`);

const page = `<!doctype html><meta charset="utf-8"><body><script>
const jobs = ${JSON.stringify(run)};
const load = (k) => new Promise((ok, err) => { const i = new Image(); i.onload = () => ok(i); i.onerror = err; i.src = '/src/' + k; });
const send = (body) => fetch('/result', { method: 'POST', body: JSON.stringify(body) });
const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; return [c, x]; };

// Schrittweise Verkleinerung für maximale Schärfe
function scaled(img, w, h, sx = 0, sy = 0, sw = img.naturalWidth || img.width, sh = img.naturalHeight || img.height) {
  let [c, x] = canvas(sw, sh); x.drawImage(img, sx, sy, sw, sh, 0, 0, sw, sh);
  while (c.width / 2 > w) { const [n, nx] = canvas(Math.round(c.width / 2), Math.round(c.height / 2)); nx.drawImage(c, 0, 0, n.width, n.height); c = n; }
  const [f, fx] = canvas(w, h); fx.drawImage(c, 0, 0, w, h); return f;
}

// Geometrie des Original-Logos ermitteln (Ring, Hintergrund, Monogramm)
function analyse(img) {
  const N = img.naturalWidth, [c, x] = canvas(N, N); x.drawImage(img, 0, 0);
  const d = x.getImageData(0, 0, N, N).data, px = (X, Y) => { const i = (Y * N + X) * 4; return [d[i], d[i + 1], d[i + 2]]; };
  // Außenkante des blauen Rings in vier Richtungen → exakter Mittelpunkt und Radius
  const blue = (p) => p[2] > 70 && p[2] > p[0] + 35;
  const H = N / 2;
  let L = 0; while (L < H && !blue(px(L, H))) L++;
  let Rr = N - 1; while (Rr > H && !blue(px(Rr, H))) Rr--;
  let T = 0; while (T < H && !blue(px(H, T))) T++;
  let B = N - 1; while (B > H && !blue(px(H, B))) B--;
  const cx = (L + Rr) / 2, cy = (T + B) / 2;
  const ringOuter = Math.min(Rr - L, B - T) / 2 - 1;
  let ringInner = 0;
  for (let X = Math.round(cx + ringOuter); X > cx; X--) { const [r, g, b] = px(X, Math.round(cy)); if (!(b > 45 && b > r + 20)) { ringInner = X - cx; break; } }
  // Hintergrundfarbe: Mittel aus Punkten zwischen Ring und Inhalt
  let acc = [0, 0, 0], n = 0;
  for (let a = 0; a < 360; a += 15) { const R = ringInner * 0.9, X = Math.round(cx + R * Math.cos(a * Math.PI / 180)), Y = Math.round(cy + R * Math.sin(a * Math.PI / 180)); const p = px(X, Y); acc = acc.map((v, i) => v + p[i]); n++; }
  const bg = acc.map((v) => Math.round(v / n));
  // Monogramm: helle/blaue Pixel in der oberen Hälfte bis zum Beginn der Schriftzeile
  let minX = N, minY = N, maxX = 0, maxY = 0;
  const lum = (p) => Math.max(p[0], p[1], p[2]) - Math.max(bg[0], bg[1], bg[2]);
  const inside = (X, Y) => Math.hypot(X - cx, Y - cy) < ringInner - 30; // Ring ausschließen
  const rowHas = (Y) => { for (let X = Math.round(cx - ringInner * 0.85); X < cx + ringInner * 0.85; X += 2) if (inside(X, Y) && lum(px(X, Y)) > 70) return true; return false; };
  let Y0 = Math.round(cy - ringInner * 0.8); while (Y0 < cy && !rowHas(Y0)) Y0++;
  let Y1 = Y0; while (Y1 < N && rowHas(Y1)) Y1++; // erster durchgehender Block = Monogramm
  for (let Y = Y0; Y < Y1; Y++) for (let X = Math.round(cx - ringInner * 0.85); X < cx + ringInner * 0.85; X++) if (inside(X, Y) && lum(px(X, Y)) > 70) { if (X < minX) minX = X; if (X > maxX) maxX = X; }
  minY = Y0; maxY = Y1;
  // Hintergrund direkt um das Monogramm (für eine nahtlose Fläche)
  let a2 = [0, 0, 0], n2 = 0;
  for (let X = minX - 60; X <= maxX + 60; X += 6) for (const Y of [minY - 50, maxY + 30]) { const p = px(X, Y); a2 = a2.map((v, i) => v + p[i]); n2++; }
  const monoBg = a2.map((v) => Math.round(v / n2));
  return { N, cx, cy, ringOuter, ringInner, bg: monoBg, ringBg: bg, mono: [minX, minY, maxX - minX, maxY - minY] };
}

(async () => {
  const imgs = {}; let geo;
  for (const j of jobs) {
    const img = imgs[j.src] ||= await load(j.src);
    let c;
    if (j.op === 'width') {
      const h = Math.round(img.naturalHeight * j.size / img.naturalWidth); c = scaled(img, j.size, h);
    } else if (j.op === 'fit') {
      c = scaled(img, j.size, j.size);
    } else if (j.op === 'circle') {
      geo ||= analyse(img);
      const R = geo.ringOuter + 5, s = scaled(img, j.size, j.size, geo.cx - R, geo.cy - R, 2 * R, 2 * R);
      const [o, x] = canvas(j.size, j.size); x.beginPath(); x.arc(j.size / 2, j.size / 2, j.size / 2, 0, Math.PI * 2); x.clip(); x.drawImage(s, 0, 0); c = o;
    } else {
      // „mark“: Original-Ring und Original-Monogramm, Schriftzeilen entfernt
      geo ||= analyse(img);
      const N = geo.N, R = geo.ringOuter + 5;
      const [m, mx] = canvas(N, N);
      mx.save(); mx.beginPath(); mx.arc(geo.cx, geo.cy, R, 0, Math.PI * 2); mx.clip(); mx.drawImage(img, 0, 0); mx.restore();
      mx.fillStyle = 'rgb(' + geo.bg.join(',') + ')'; mx.beginPath(); mx.arc(geo.cx, geo.cy, geo.ringInner - 2, 0, Math.PI * 2); mx.fill();
      const [x0, y0, w0, h0] = geo.mono, pad = 40, scale = (geo.ringInner * 1.36) / (w0 + 2 * pad);
      const dw = (w0 + 2 * pad) * scale, dh = (h0 + 2 * pad) * scale;
      // Der Hintergrund des Originals ist einfarbig – das Monogramm wird unverändert übernommen
      const [t, tx] = canvas(Math.round(dw), Math.round(dh));
      tx.drawImage(img, x0 - pad, y0 - pad, w0 + 2 * pad, h0 + 2 * pad, 0, 0, t.width, t.height);
      // nur der Randbereich (außerhalb des Monogramms) wird weich ausgeblendet
      const f = pad * scale, [mk, mkx] = canvas(t.width, t.height);
      mkx.filter = 'blur(' + (f / 3) + 'px)'; mkx.fillStyle = '#000'; mkx.fillRect(f * 0.6, f * 0.6, t.width - f * 1.2, t.height - f * 1.2);
      tx.globalCompositeOperation = 'destination-in'; tx.drawImage(mk, 0, 0);
      mx.save(); mx.beginPath(); mx.arc(geo.cx, geo.cy, geo.ringInner - 2, 0, Math.PI * 2); mx.clip();
      mx.drawImage(t, geo.cx - dw / 2, geo.cy - dh / 2 + h0 * scale * 0.02); mx.restore();
      if (j.op === 'mark-square') {
        const [q, qx] = canvas(j.size, j.size); qx.fillStyle = 'rgb(' + geo.bg.join(',') + ')'; qx.fillRect(0, 0, j.size, j.size);
        const inner = Math.round(j.size * 0.86), s = scaled(m, inner, inner, geo.cx - R, geo.cy - R, 2 * R, 2 * R);
        qx.save(); qx.beginPath(); qx.arc(j.size / 2, j.size / 2, inner / 2, 0, Math.PI * 2); qx.clip(); qx.drawImage(s, (j.size - inner) / 2, (j.size - inner) / 2); qx.restore(); c = q;
      } else {
        const s = scaled(m, j.size, j.size, geo.cx - R, geo.cy - R, 2 * R, 2 * R);
        const [o, x] = canvas(j.size, j.size); x.beginPath(); x.arc(j.size / 2, j.size / 2, j.size / 2, 0, Math.PI * 2); x.clip(); x.drawImage(s, 0, 0); c = o;
      }
    }
    await send({ out: j.out, data: c.toDataURL(j.type, j.q), w: c.width, h: c.height });
  }
  await send({ done: true, geo });
})().catch((e) => send({ error: String(e && e.stack || e) }));
</script>`;

const browser = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].find((p) => p && existsSync(p));
if (!browser) throw new Error('Kein Chrome/Edge gefunden. CHROME_PATH setzen.');

const tmp = mkdtempSync(path.join(tmpdir(), 'mpdl-img-'));
let child;
const done = new Promise((resolve, reject) => {
  const server = createServer((req, res) => {
    if (req.method === 'GET' && req.url === '/') return res.end(page);
    if (req.method === 'GET' && req.url.startsWith('/src/')) {
      const file = sources[decodeURIComponent(req.url.slice(5))];
      if (!file) return res.writeHead(404).end();
      res.writeHead(200, { 'Content-Type': file.endsWith('.webp') ? 'image/webp' : 'image/png' });
      return res.end(readFileSync(file));
    }
    if (req.method === 'POST' && req.url === '/result') {
      let body = '';
      req.on('data', (c) => (body += c));
      req.on('end', () => {
        res.end('ok');
        const r = JSON.parse(body);
        if (r.error) { server.close(); reject(new Error(r.error)); return; }
        if (r.done) { server.close(); resolve(r.geo); return; }
        const buf = Buffer.from(r.data.split(',')[1], 'base64');
        const target = r.out.startsWith('.') ? path.join(tmp, r.out) : path.join(out, r.out);
        mkdirSync(path.dirname(target), { recursive: true });
        writeFileSync(target, buf);
        console.log(`✓ ${r.out.padEnd(44)} ${r.w}×${r.h}  ${(buf.length / 1024).toFixed(1)} KB`);
      });
      return;
    }
    res.writeHead(404).end();
  }).listen(0, '127.0.0.1', () => {
    const { port } = server.address();
    child = spawn(browser, ['--headless=new', '--disable-gpu', '--no-first-run', '--no-default-browser-check', `--user-data-dir=${path.join(tmp, 'profile')}`, '--remote-debugging-port=0', `http://127.0.0.1:${port}/`], { stdio: 'ignore' });
  });
});

try {
  const geo = await done;
  if (ONLY) {
    console.log(`Nur ${ONLY}-Bilder erzeugt; Logo und Favicon unverändert.`);
  } else {
  console.log('Logo-Geometrie:', JSON.stringify(geo));
  // favicon.ico mit 32×32 und 48×48 (PNG-kodiert)
  const imgs = [32, 48].map((s) => [s, readFileSync(path.join(tmp, `.favicon-${s}.png`))]);
  const head = Buffer.alloc(6 + 16 * imgs.length);
  head.writeUInt16LE(0, 0); head.writeUInt16LE(1, 2); head.writeUInt16LE(imgs.length, 4);
  let offset = head.length;
  imgs.forEach(([s, png], i) => {
    const o = 6 + i * 16;
    head.writeUInt8(s, o); head.writeUInt8(s, o + 1); head.writeUInt16LE(1, o + 4); head.writeUInt16LE(32, o + 6);
    head.writeUInt32LE(png.length, o + 8); head.writeUInt32LE(offset, o + 12); offset += png.length;
  });
  writeFileSync(path.join(out, 'favicon.ico'), Buffer.concat([head, ...imgs.map(([, p]) => p)]));
  console.log('✓ favicon.ico (32, 48)');
  }
} finally {
  child?.kill();
  setTimeout(() => rmSync(tmp, { recursive: true, force: true }), 500);
}
