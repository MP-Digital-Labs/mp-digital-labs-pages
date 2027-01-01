// Erzeugt mit einem lokal installierten Chrome/Edge (Headless) aus dem Unternehmenslogo:
//  1. Browser-Symbol und Icons (favicon.ico, icon-192/512, apple-touch-icon, logo-512)
//  2. die Vorschaubilder für geteilte Links (assets/img/og/*.jpg, 1200 × 630)
// Nur bei Designänderungen nötig; die Ergebnisse liegen versioniert unter src/static/.
// Teilausgabe: ASSETS_ONLY=icons oder ASSETS_ONLY=fewocockpit node scripts/render-assets.mjs
import { execFileSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, writeFileSync, existsSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { LOGO, logo } from '../src/lib/logo.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(root, 'src', 'static');
const url = (p) => pathToFileURL(path.join(out, 'assets', p)).href;
const browser = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].find((p) => p && existsSync(p));
if (!browser) throw new Error('Kein Chrome/Edge gefunden. CHROME_PATH setzen.');
const nur = process.env.ASSETS_ONLY || '';
const tmp = mkdtempSync(path.join(tmpdir(), 'mpdl-assets-'));
const chrome = (html, ...args) => {
  const seite = path.join(tmp, 'seite.html');
  writeFileSync(seite, `<!doctype html><meta charset="utf-8">${html}`);
  return execFileSync(browser, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-first-run', '--no-default-browser-check', `--user-data-dir=${path.join(tmp, 'profil')}`,
    '--force-device-scale-factor=1', '--virtual-time-budget=4000', ...args, pathToFileURL(seite).href], { stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 64e6 }).toString();
};

function icons() {
  // Unter 64 px füllt das Zeichen fast die ganze Fläche, damit es im Browser-Tab lesbar bleibt
  const liste = [[16, 'symbol_klein'], [32, 'symbol_klein'], [48, 'symbol_klein'], [180, 'symbol'], [192, 'symbol'], [512, 'symbol']];
  const quellen = liste.map(([g, k]) => [g, Buffer.from(LOGO[k].replaceAll('@@', 'i').replace('<svg ', `<svg width="${g}" height="${g}" `)).toString('base64')]);
  const dom = chrome(`<body><script>(async()=>{for(const [g,d] of ${JSON.stringify(quellen)}){const i=new Image;i.src='data:image/svg+xml;base64,'+d;await i.decode();const c=document.createElement('canvas');c.width=c.height=g;c.getContext('2d').drawImage(i,0,0,g,g);const p=document.createElement('p');p.textContent=c.toDataURL('image/png');document.body.append(p)}})()</script>`, '--dump-dom');
  const png = [...dom.matchAll(/<p>data:image\/png;base64,([^<]+)<\/p>/g)].map((m) => Buffer.from(m[1], 'base64'));
  if (png.length !== liste.length) throw new Error(`${png.length} von ${liste.length} Symbolen erzeugt`);
  const [i16, i32, i48, i180, i192, i512] = png;
  for (const [name, daten] of [['apple-touch-icon', i180], ['icon-192', i192], ['icon-512', i512], ['logo-512', i512]]) writeFileSync(path.join(out, 'assets', 'img', `${name}.png`), daten);
  // favicon.ico mit 16, 32 und 48 px (PNG-kodiert)
  const klein = [[16, i16], [32, i32], [48, i48]], kopf = Buffer.alloc(6 + 16 * klein.length);
  kopf.writeUInt16LE(1, 2); kopf.writeUInt16LE(klein.length, 4);
  let ab = kopf.length;
  klein.forEach(([g, d], n) => {
    const o = 6 + n * 16;
    kopf.writeUInt8(g, o); kopf.writeUInt8(g, o + 1); kopf.writeUInt16LE(1, o + 4); kopf.writeUInt16LE(32, o + 6);
    kopf.writeUInt32LE(d.length, o + 8); kopf.writeUInt32LE(ab, o + 12); ab += d.length;
  });
  writeFileSync(path.join(out, 'favicon.ico'), Buffer.concat([kopf, ...klein.map(([, d]) => d)]));
  console.log('✓ favicon.ico (16, 32, 48), apple-touch-icon, icon-192, icon-512, logo-512');
}

// ---------- Vorschaubilder: weiße Kopfzeile mit Logo wie auf der Website, darunter die Produktfarbe ----------
const css = `<style>
@font-face{font-family:SG;src:url('${url('fonts/SchibstedGrotesk-Variable-latin.woff2')}') format('woff2');font-weight:400 900}
*{margin:0;box-sizing:border-box}body{width:1200px;height:630px;overflow:hidden;position:relative;background:#fff;color:#0A101C;font-family:SG;-webkit-font-smoothing:antialiased}
.l{position:absolute;left:56px;top:27px}.l svg{display:block;height:46px}
.f{position:absolute;left:0;right:0;top:100px;bottom:0;overflow:hidden}.c{position:absolute;right:0;top:0;width:84px;height:84px;background:#fff;clip-path:polygon(0 0,100% 0,100% 100%)}
h1{position:absolute;left:56px;top:52px;font-weight:800;font-size:66px;line-height:67px;letter-spacing:-.035em}
.id{position:absolute;left:56px;bottom:44px;display:flex;align-items:center;gap:18px;font-weight:700;font-size:32px;letter-spacing:-.015em}.id img{width:64px;height:64px;border-radius:14px}
.tel,.tab{position:absolute;background:#0B0F18}.tel{padding:8px;border-radius:40px}.tel img{display:block;width:100%;border-radius:32px}.tab{padding:13px;border-radius:28px}.tab img{display:block;width:100%;border-radius:16px}
.bild{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
</style>`;
const bild = (n) => `<img src="${url(`img/neu/${n}.webp`)}" alt="">`;
const tel = (n, l, o, b = 290) => `<div class="tel" style="left:${l}px;top:${o}px;width:${b}px">${bild(n)}</div>`;
const tab = (n, l, o, b) => `<div class="tab" style="left:${l}px;top:${o}px;width:${b}px">${bild(n)}</div>`;
const id = (n, name) => `<div class="id"><img src="${url(`img/apps/${n}-icon-192.webp`)}" alt="">${name}</div>`;
const flaeche = (farbe, inhalt, hell = false) => `<div class="l">${logo('text', 'hell')}</div><div class="f" style="background:${farbe}${hell ? ';color:#fff' : ''}">${inhalt}<div class="c"></div></div>`;
const h1 = (t, b, g = 66) => `<h1 style="width:${b}px;font-size:${g}px;line-height:${g + 1}px">${t}</h1>`;
const spalte = (l, b, farbe, name, inhalt, weiss = false) => `<div style="position:absolute;overflow:hidden;left:${l}px;top:318px;width:${b}px;bottom:0;background:${farbe}">${inhalt}<b style="position:absolute;left:${l ? 28 : 56}px;top:22px;font-size:34px;letter-spacing:-.03em${weiss ? ';color:#fff' : ''}">${name}</b><div class="c" style="width:64px;height:64px"></div></div>`;
// Blatt mit erfundenen Angaben für Stampwright und den Ratgeber „PDF schwärzen“
const blatt = (stempel) => `<style>.b{position:absolute;left:728px;top:56px;width:380px;height:560px;background:#fff;color:#0A101C;padding:40px 36px;font-size:21px}.b h2{font-size:28px;letter-spacing:-.02em;margin-bottom:26px}.b div{display:flex;margin-bottom:16px;color:#465061}.b div i{margin-left:auto;width:176px;height:28px;background:#0A101C}.b p{height:10px;background:#D3D9E0;margin-top:20px}.st{position:absolute;right:28px;top:-22px;padding:7px 16px;background:#fff;border:3px solid #16305E;color:#16305E;font-weight:800;font-size:24px}</style>
<div class="b">${stempel ? '<span class="st">Anlage K 1</span>' : ''}<h2>Personalbogen</h2>${['Name', 'Geboren', 'Konto', 'Anschrift'].map((x) => `<div>${x}<i></i></div>`).join('')}<p></p><p></p><p style="width:70%"></p></div>`;

const vorschau = {
  start: `<div class="l" style="top:40px">${logo('text', 'hell')}</div><h1 style="top:130px;width:1000px;font-size:74px;line-height:74px">Software und Spiele aus eigener Entwicklung.</h1>
${spalte(0, 540, '#FFC23C', 'Business', tab('fw-tab-belegung', 56, 94, 700))}${spalte(540, 320, '#63D3CF', 'Alltag', tel('vm-uebersicht', 28, 94, 236))}${spalte(860, 340, '#0D3D44', 'Spiele', `<img class="bild" src="${url('img/neu/ff-abend.webp')}" alt="">`, true)}`,
  fewocockpit: flaeche('#FFC23C', h1('Der Belegungsplan für Ihre Ferienwohnung.', 530, 58) + tab('fw-tab-belegung', 656, 112, 860) + tel('fw-tel-belegung', 600, 226, 214) + id('fw', 'FeWoCockpit')),
  baurechner: flaeche('#F47A3A', h1('Vom Aufmaß bis zur Kalkulation.', 520, 62) + tel('br-aufmass', 590, 60, 270) + tel('br-einkauf', 886, 112, 270) + id('br', 'BauRechner DE')),
  verbrauchsmonitor: flaeche('#63D3CF', h1('Zählerstände erfassen. Verbrauch verstehen.', 520) + tel('vm-uebersicht', 590, 60, 270) + tel('vm-analyse', 886, 112, 270) + id('vm', 'VerbrauchsMonitor<br>Zählerstand')),
  kabinenkasse: flaeche('#1F3BEF', h1('Die Mannschaftskasse,<br>die nur einer<br>installieren muss.', 530, 46) + tel('kk-1', 590, 60, 270) + tel('kk-4', 886, 112, 270) + id('kk', 'Kabinenkasse'), true),
  'fuel-and-fortune': flaeche('#0D3D44', `<img class="bild" src="${url('img/neu/ff-abend.webp')}" alt=""><div style="position:absolute;inset:0;background:linear-gradient(90deg,rgba(6,20,24,.86) 0,rgba(6,20,24,.62) 38%,transparent 68%)"></div>` + h1('Fuel &amp; Fortune wird größer!', 520) + `<p style="position:absolute;left:56px;bottom:52px;font-weight:600;font-size:28px">Neue Version in Entwicklung</p>`, true),
  stampwright: flaeche('#C7D4E6', h1('PDF schwärzen, Anlagen stempeln, Seiten nummerieren.', 600) + blatt(true) + id('sw', 'Stampwright, in Qualitätssicherung')),
  'pdf-schwaerzen': flaeche('#C7D4E6', h1('PDF richtig schwärzen', 560) + `<p style="position:absolute;left:56px;top:214px;width:540px;font-size:30px;line-height:42px">Unter dem Balken steht oft noch alles. So entfernen Sie vertrauliche Daten dauerhaft.</p>` + blatt(false) + `<p style="position:absolute;left:56px;bottom:52px;font-weight:700;font-size:28px">Ratgeber mit Checkliste</p>`),
};

try {
  if (!nur || nur === 'icons') icons();
  mkdirSync(path.join(out, 'assets', 'img', 'og'), { recursive: true });
  for (const [name, html] of Object.entries(vorschau).filter(([n]) => !nur || n === nur)) {
    chrome(`<html lang="de">${css}${html}`, '--window-size=1200,630', `--screenshot=${path.join(out, 'assets', 'img', 'og', `${name}.jpg`)}`);
    console.log(`✓ assets/img/og/${name}.jpg`);
  }
} finally {
  rmSync(tmp, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
}
