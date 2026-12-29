/* MP Digital Labs – Produktseiten: Bildauswahl, Vergrößern, Video, Beispielrechner. Alles rechnet nur im Browser. */
(() => {
  'use strict';
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const zeige = (im, knopf) => {
    im.removeAttribute('srcset');
    im.src = knopf.dataset.img;
    im.alt = knopf.dataset.alt;
    im.closest('[data-zoom]')?.setAttribute('aria-label', `Bild vergrößern: ${knopf.dataset.alt}`);
  };

  // Bildauswahl neben dem Gerät und Ausbaustufen im Spiel
  $$('.sel').forEach((s) => $$('.sel__i', s).forEach((b) => b.addEventListener('click', () => {
    $$('.sel__i', s).forEach((x) => x.setAttribute('aria-expanded', String(x === b)));
    zeige(s.querySelector('.sel__v img'), b);
  })));
  $$('.stg').forEach((s) => $$('.stg__n button', s).forEach((b) => b.addEventListener('click', () => {
    $$('.stg__n button', s).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    zeige(s.querySelector('.stg__v img'), b);
  })));

  // Vergrößerte Ansicht für Bilder und das kurze Rechnungsvideo
  let box;
  const oeffne = (inhalt, name) => {
    if (!box) {
      box = document.createElement('dialog');
      box.className = 'lb';
      box.innerHTML = '<button class="lb__x" type="button">Schließen<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg></button><div></div>';
      const raeume = () => { box.lastElementChild.replaceChildren(); document.body.classList.remove('is-locked'); };
      box.addEventListener('click', (e) => { if (!e.target.closest('video')) { box.close(); raeume(); } });
      box.addEventListener('close', raeume);
      document.body.append(box);
    }
    box.setAttribute('aria-label', name);
    box.lastElementChild.replaceChildren(inhalt);
    document.body.classList.add('is-locked');
    box.showModal();
  };
  const film = (quelle) => Object.assign(document.createElement('video'), { src: quelle, controls: true, autoplay: true, playsInline: true });
  $$('[data-zoom]').forEach((b) => b.addEventListener('click', () => {
    const im = b.querySelector('img');
    oeffne(Object.assign(new Image(), { src: im.getAttribute('src'), alt: im.alt }), im.alt);
  }));
  $$('[data-film]').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); oeffne(film(a.getAttribute('href')), 'Video'); }));
  $$('[data-video]').forEach((a) => a.addEventListener('click', (e) => {
    e.preventDefault();
    const v = film(a.getAttribute('href'));
    const d = document.createElement('div');
    d.className = 'vid';
    d.append(v);
    a.replaceWith(d);
    v.focus();
  }));

  // Zahlen im deutschen Format lesen: „32,5“, „18.240“, „1.234,5“
  const lies = (text) => {
    let t = text.replace(/\s/g, '');
    if (!t) return NaN;
    if (t.includes(',')) t = t.replace(/\./g, '').replace(',', '.');
    else if (/^-?\d{1,3}(\.\d{3})+$/.test(t)) t = t.replace(/\./g, '');
    return /^-?\d*\.?\d+$|^-?\d+\.$/.test(t) ? Number(t) : NaN;
  };
  const f = (n, k) => n.toLocaleString('de-DE', { minimumFractionDigits: k, maximumFractionDigits: k });

  // VerbrauchsMonitor: Verbrauch aus zwei Zählerständen
  $$('[data-verbrauch]').forEach((d) => {
    const ART = {
      strom: ['kWh', '18240', '18492', '32', 'ct/kWh', 1],
      gas: ['m³', '5120', '5204', '11', 'ct/kWh', 10.64],
      wasser: ['m³', '312', '321', '4,60', '€/m³', 100],
    };
    let art = 'strom';
    const q = (n) => d.querySelector(`[name=${n}]`);
    const rechne = () => {
      const [alt, neu, tage, preis] = ['alt', 'neu', 'tage', 'preis'].map((n) => lies(q(n).value));
      const fehler = [alt, neu, tage, preis].some(Number.isNaN) ? 'Bitte alle Felder mit Zahlen ausfüllen.'
        : alt < 0 || neu < 0 ? 'Zählerstände können nicht negativ sein.'
        : neu < alt ? 'Der neue Zählerstand liegt unter dem alten.'
        : tage < 1 ? 'Zwischen den Ablesungen liegt mindestens ein Tag.'
        : preis < 0 ? 'Der Arbeitspreis kann nicht negativ sein.'
        : neu - alt > 99999 ? 'Der Verbrauch ist ungewöhnlich hoch. Bitte prüfen Sie die Zählerstände.' : '';
      const v = fehler ? 0 : neu - alt;
      const s = String(Math.round(v)).padStart(5, '0');
      $$('.odo b', d).forEach((b, i) => { b.textContent = fehler ? '–' : s[i]; b.classList.toggle('z', !!fehler || +s.slice(0, i + 1) === 0); });
      d.querySelector('[data-hinweis]').textContent = fehler;
      d.querySelector('[data-tag]').textContent = fehler ? '–' : `${f(v / tage, art === 'strom' ? 1 : 2)} ${ART[art][0]}`;
      d.querySelector('[data-eur]').textContent = fehler ? '–' : `${f((v * preis * ART[art][5]) / 100, 2)} €`;
    };
    $$('.seg button', d).forEach((b) => b.addEventListener('click', () => {
      art = b.dataset.m;
      $$('.seg button', d).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      const a = ART[art];
      q('alt').value = a[1]; q('neu').value = a[2]; q('preis').value = a[3];
      $$('[data-u]', d).forEach((u) => (u.textContent = a[0]));
      d.querySelector('[data-p]').textContent = a[4];
      rechne();
    }));
    $$('input', d).forEach((i) => i.addEventListener('input', rechne));
    rechne();
  });

  // BauRechner: Raum mit maßstäblichem Grundriss
  $$('[data-raum]').forEach((d) => {
    const q = (n) => d.querySelector(`[name=${n}]`);
    const plan = d.querySelector('[data-plan]');
    const rechne = () => {
      const [l, b, h] = ['laenge', 'breite', 'hoehe'].map((n) => lies(q(n).value));
      const fehler = [l, b, h].some(Number.isNaN) ? 'Bitte alle Maße als Zahl in Metern eintragen.'
        : Math.min(l, b, h) <= 0 ? 'Alle Maße müssen größer als null sein.'
        : Math.max(l, b, h) > 100 ? 'Bitte Maße in Metern eintragen, höchstens 100.' : '';
      d.querySelector('[data-hinweis]').textContent = fehler;
      const w = { boden: [l * b, 'm²'], material: [l * b * (q('verschnitt').checked ? 1.1 : 1), 'm²'], wand: [2 * (l + b) * h, 'm²'], umfang: [2 * (l + b), 'm'], volumen: [l * b * h, 'm³'] };
      $$('[data-w]', d).forEach((x) => { const [z, e] = w[x.dataset.w]; x.textContent = fehler ? '–' : `${f(z, 2)} ${e}`; });
      if (fehler) { plan.innerHTML = ''; return; }
      const m = Math.min(500 / l, 236 / b), W = l * m, H = b * m, x = 90 + (500 - W) / 2, y = 10 + (236 - H) / 2;
      const linie = (a) => `<path d="${a}" fill="none" stroke="#8FA0B6" stroke-width="1.5"/>`;
      let raster = '';
      for (let i = 1; i < l && l <= 30; i++) raster += `M${x + i * m} ${y}v${H}`;
      for (let i = 1; i < b && b <= 30; i++) raster += `M${x} ${y + i * m}h${W}`;
      plan.innerHTML = `<rect x="${x}" y="${y}" width="${W}" height="${H}" fill="#F47A3A"/><path d="${raster}" stroke="#0A101C" stroke-opacity=".22"/><rect x="${x}" y="${y}" width="${W}" height="${H}" fill="none" stroke="#fff" stroke-width="7"/>`
        + linie(`M${x} ${y + H + 26}h${W}M${x} ${y + H + 18}v16M${x + W} ${y + H + 18}v16M${x - 26} ${y}v${H}M${x - 34} ${y}h16M${x - 34} ${y + H}h16`)
        + `<text x="${x + W / 2}" y="${y + H + 56}" text-anchor="middle" fill="#fff" font-size="20" font-weight="600">${f(l, 2)} m</text><text transform="translate(${x - 42} ${y + H / 2}) rotate(-90)" text-anchor="middle" fill="#fff" font-size="20" font-weight="600">${f(b, 2)} m</text>`;
    };
    $$('input', d).forEach((i) => i.addEventListener('input', rechne));
    rechne();
  });
})();
