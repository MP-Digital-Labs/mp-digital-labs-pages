/* MP Digital Labs – Menü am Smartphone und Kampagnenkennung. Kein Tracking, keine Cookies, kein Speicher. */
(() => {
  'use strict';
  const kopf = document.querySelector('.hd');
  const knopf = kopf.querySelector('.hd__m');
  const menue = document.getElementById('menue');
  const setze = (offen) => {
    knopf.setAttribute('aria-expanded', String(offen));
    menue.hidden = !offen;
    kopf.classList.toggle('is-open', offen);
    document.body.classList.toggle('is-locked', offen);
    if (offen) kopf.scrollTop = 0;
  };
  knopf.addEventListener('click', () => setze(knopf.getAttribute('aria-expanded') !== 'true'));
  menue.addEventListener('click', (e) => { if (e.target.closest('a')) setze(false); });
  document.addEventListener('keydown', (e) => {
    if (menue.hidden) return;
    if (e.key === 'Escape') { setze(false); knopf.focus(); }
    if (e.key === 'Tab') {
      // Fokus bleibt im geöffneten Menü
      const f = [...kopf.querySelectorAll('a,button')].filter((x) => x.offsetParent !== null);
      const i = f.indexOf(document.activeElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
    }
  });
  matchMedia('(min-width: 1181px)').addEventListener('change', (e) => e.matches && setze(false));

  /* Werbetest: feste Kampagnenkennung an den Google-Play-Link übergeben.
     Nur die hier aufgeführte Kennung; es wird nichts gespeichert und niemand wiedererkannt. */
  if (new URLSearchParams(location.search).get('utm_campaign') === 'fwc_werbetest_202612') {
    document.querySelectorAll('a[href*="id=de.mpdigitallabs.fewocockpit&"]').forEach((a) => {
      const ziel = new URL(a.href);
      ziel.searchParams.set('referrer', 'utm_source=meta&utm_medium=paid&utm_campaign=fwc_werbetest_202612');
      a.href = ziel.href;
    });
  }
})();
