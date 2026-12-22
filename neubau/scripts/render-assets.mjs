// Erzeugt das Open-Graph-Bild (mit dem offiziellen Logo) mit einem
// lokal installierten Chrome/Edge im Headless-Modus. Nur bei Designänderungen nötig;
// die Ergebnisse liegen versioniert unter src/static/.
// Einzelnes Bild: ASSETS_ONLY=stampwright node scripts/render-assets.mjs

import { execFileSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, existsSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(root, 'src', 'static');
const fonts = pathToFileURL(path.join(out, 'assets', 'fonts')).href;

const browser = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].find((p) => p && existsSync(p));
if (!browser) throw new Error('Kein Chrome/Edge gefunden. CHROME_PATH setzen.');

const logo = pathToFileURL(path.join(out, 'assets', 'img', 'brand', 'mpdl-logo-640.webp')).href;

const base = `<style>
@font-face{font-family:Sora;src:url('${fonts}/Sora-Variable-latin.woff2') format('woff2');font-weight:100 800}
@font-face{font-family:Inter;src:url('${fonts}/Inter-Variable-latin.woff2') format('woff2');font-weight:100 900}
*{margin:0;box-sizing:border-box}html,body{width:100%;height:100%;overflow:hidden}
body{font-family:Inter,sans-serif;-webkit-font-smoothing:antialiased}
</style>`;

// Vorschaubilder Stampwright und Ratgeber „PDF richtig schwärzen“ (Daten erfunden)
const icon = pathToFileURL(path.join(root, 'brand-src', 'stampwright', 'Stampwright_Icon-A_512.png')).href;
const swCss = `<style>
body{background:#101f3f;color:#fff;position:relative}
.t{position:absolute;left:72px;top:0;height:630px;width:590px;display:flex;flex-direction:column;justify-content:center}
h1{font:500 62px/1.1 Sora;letter-spacing:-.03em}p{margin-top:26px;font-size:27px;line-height:1.42;color:#c9d5ec}
.m{position:absolute;left:72px;bottom:46px;font-size:21px;color:#c9d5ec}
.a{position:absolute;width:400px;height:560px;background:#fff;border-radius:6px;padding:44px 38px;color:#141b2b;font-size:21px;box-shadow:0 40px 70px -20px rgba(0,0,0,.6)}
.a h2{font-size:27px;font-weight:600;margin-bottom:24px}.a div{margin-bottom:15px;color:#5b667b;white-space:nowrap}
.a b{display:inline-block;margin-left:8px;padding:1px 7px;border-radius:3px;font-weight:500;color:#1c1403;background:#ffc65a}
.a b.k{background:#0b1220;color:#0b1220}.a i{display:block;height:9px;border-radius:3px;background:#dbe1eb;margin-top:17px}
.st{position:absolute;top:34px;right:32px;border:2.5px solid #16305e;border-radius:5px;color:#16305e;font-weight:600;padding:5px 13px;font-size:22px}
.no{position:absolute;right:32px;bottom:28px;font:600 20px Consolas,monospace;color:#16305e}
</style>`;
const swRows = (k) => [['Name', 'Nora Beispiel'], ['Geboren', '14.03.1988'], ['Konto', 'DE00 1234 5678'], ['Ort', '12345 Musterstadt']].map(([l, v]) => `<div>${l}<b${k ? ' class="k"' : ''}>${v}</b></div>`).join('');

const jobs = [
  {
    file: 'assets/img/og-pdf-schwaerzen.png',
    w: 1200,
    h: 630,
    html: `${base}${swCss}<div class="t"><h1>PDF richtig schwärzen</h1><p>Unter dem Balken steht oft noch alles. So entfernen Sie vertrauliche Daten dauerhaft.</p></div>
<div class="m">Ratgeber mit Checkliste · mp-digital-labs.de</div>
<div class="a" style="left:716px;top:76px;transform:rotate(-2deg)"><h2>Personalbogen</h2>${swRows(false)}<i></i><i></i><i style="width:70%"></i></div>
<div class="a" style="left:716px;top:76px;transform:rotate(-2deg);box-shadow:none;clip-path:polygon(0 0,62% 0,42% 100%,0 100%)"><h2>Personalbogen</h2>${swRows(true)}<i></i><i></i><i style="width:70%"></i></div>`,
  },
  {
    file: 'assets/img/og-stampwright.png',
    w: 1200,
    h: 630,
    html: `${base}${swCss}<div class="t"><img src="${icon}" alt="" style="width:104px;height:104px;margin-bottom:30px"><h1>Stampwright</h1><p>PDF schwärzen, Anlagen stempeln, Seiten nummerieren. Auf dem eigenen Rechner.</p></div>
<div class="m">Windows-Programm in Vorbereitung · mp-digital-labs.de</div>
<div class="a" style="left:750px;top:76px;transform:rotate(3deg);background:#dfe5f0"></div>
<div class="a" style="left:716px;top:66px;transform:rotate(-1.5deg);padding-top:112px"><span class="st">Anlage K 1</span><h2>Personalbogen</h2>${swRows(true)}<i></i><i></i><i style="width:70%"></i><span class="no">ABC000001</span></div>`,
  },
  {
    file: 'assets/img/og-image.png',
    w: 1200,
    h: 630,
    html: `${base}<style>
body{background:#060a12;color:#f2f5fa;position:relative;padding:78px 80px;overflow:hidden}
.glow{position:absolute;right:-180px;top:-260px;width:900px;height:900px;border-radius:50%;background:radial-gradient(circle,rgba(36,120,255,.32),rgba(36,120,255,.08) 40%,transparent 66%)}
.rings{position:absolute;right:-60px;top:-10px;width:650px;height:650px;border-radius:50%;background:repeating-radial-gradient(circle,transparent 0 51px,rgba(255,255,255,.08) 51px 52px);-webkit-mask-image:radial-gradient(circle,#000 25%,transparent 70%)}
.b{position:relative;font-family:Sora;font-size:24px;font-weight:300;letter-spacing:.18em;text-transform:uppercase}.b b{font-weight:600;letter-spacing:.08em}
h1{position:relative;margin-top:84px;font-family:Sora;font-size:72px;line-height:1.06;font-weight:300;letter-spacing:-.03em;max-width:640px}
h1 em{font-style:normal;background:linear-gradient(100deg,#f4f7fb 0%,#c3ccd9 40%,#73c9ff 70%,#2f80f6 100%);-webkit-background-clip:text;color:transparent}
p{position:relative;margin-top:30px;font-size:24px;color:rgba(226,233,244,.72)}
img{position:absolute;right:96px;top:130px;width:370px;height:370px;border-radius:50%;box-shadow:0 0 0 1px rgba(92,181,255,.2),0 0 120px -10px rgba(40,140,255,.45)}
</style><div class="glow"></div><div class="rings"></div><div class="b"><b>MP</b> Digital Labs</div>
<h1>Software mit klarem Zweck. <em>Gebaut für den Alltag.</em></h1>
<p>Eigene Apps aus Bielefeld</p>
<img src="${logo}" alt="">`,
  },
].filter((job) => !process.env.ASSETS_ONLY || job.file.includes(process.env.ASSETS_ONLY));

const tmp = mkdtempSync(path.join(tmpdir(), 'mpdl-assets-'));
try {
  for (const job of jobs) {
    const htmlFile = path.join(tmp, 'page.html');
    writeFileSync(htmlFile, `<!doctype html><meta charset="utf-8">${job.html}`);
    const target = path.join(out, job.file);
    const args = [
      '--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-first-run', '--no-default-browser-check',
      `--user-data-dir=${path.join(tmp, 'profile')}`, '--force-device-scale-factor=1', '--virtual-time-budget=1500',
      `--window-size=${job.w},${job.h}`, `--screenshot=${target}`,
    ];
    execFileSync(browser, [...args, pathToFileURL(htmlFile).href], { stdio: 'ignore' });
    console.log('✓', job.file);
  }
} finally {
  rmSync(tmp, { recursive: true, force: true });
}
