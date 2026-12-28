// Telefona quraşdırma (PWA). Yalnız öz saytında işləyir, claude.ai-də söndürülür.
const App = (() => {
  let ev = null; const web = !window.claude && 'serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost');
  const alone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true, ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); ev = e; if (typeof render === 'function') render(); });
  addEventListener('appinstalled', () => { ev = null; if (typeof toast === 'function') toast('Oyun quraşdırıldı'); });
  if (web) addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => { }));
  return { can: () => web && !alone(), async install() { if (ev) { const e = ev; ev = null; e.prompt(); await e.userChoice.catch(() => { }); return ''; } return ios ? 'ios' : 'menu'; } };
})();
