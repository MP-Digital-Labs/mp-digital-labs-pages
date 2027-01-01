// Erzeugt die Produktbilder der Website aus Originalquellen: offizielle Produktbilder aus den öffentlichen Google-Play-Einträgen
//     (Download in Originalauflösung über „=s0“, Zwischenspeicher .cache/play/)
// Logo, Icons und Vorschaubilder für geteilte Links erzeugt scripts/render-assets.mjs.
// Skalierung und Kodierung übernimmt ein lokal installierter Chrome/Edge (Canvas),
// es werden keine Bildinhalte verändert – nur zugeschnitten und skaliert.
//
// Aufruf: node scripts/process-images.mjs   (nur bei neuen Store-Bildern)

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
  // VerbrauchsMonitor Zählerstand: Store-Grafiken von Version 1.0.4 (Stand 21. November 2026)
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
// Bilder nicht neu kodiert werden.
const ONLY = process.env.IMG_ONLY || '';

const sources = {};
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

(async () => {
  const imgs = {};
  for (const j of jobs) {
    const img = imgs[j.src] ||= await load(j.src);
    let c;
    if (j.op === 'width') {
      const h = Math.round(img.naturalHeight * j.size / img.naturalWidth); c = scaled(img, j.size, h);
    } else {
      c = scaled(img, j.size, j.size);
    }
    await send({ out: j.out, data: c.toDataURL(j.type, j.q), w: c.width, h: c.height });
  }
  await send({ done: true });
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
        if (r.done) { server.close(); resolve(); return; }
        const buf = Buffer.from(r.data.split(',')[1], 'base64');
        const target = path.join(out, r.out);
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
  await done;
} finally {
  child?.kill();
  setTimeout(() => rmSync(tmp, { recursive: true, force: true }), 500);
}
