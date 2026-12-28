// Telefona quraşdırma (PWA). Yalnız öz saytında işləyir, claude.ai-də söndürülür.
const App = (() => {
  let ev = null; const web = !window.claude && 'serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost');
  const alone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true, ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); ev = e; const b = document.querySelector('#insb button'); if (b) b.removeAttribute('aria-disabled'); if (typeof render === 'function') render(); });
  addEventListener('appinstalled', () => { ev = null; if (typeof toast === 'function') toast('Oyun quraşdırıldı'); });
  if (web) addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => { }));
  /* açıq qalan köhnə səhifə yeni versiyaya özü keçir: oyun saxlanır, səhifə açılır, eyni yerdən davam edir */
  let tag0 = '', fresh = 0; const read = async first => (await Promise.all(['ui.js', 'fight.js', 'engine.js', 'city.js'].map(async f => { const r = await fetch(f, first ? { cache: 'force-cache' } : { method: 'HEAD', cache: 'no-store' }); if (!r.ok) throw 0; return (r.headers.get('etag') || r.headers.get('last-modified') || '').replace(/^W\//, ''); }))).join('|');
  const idle = () => { try { return $('modal').hidden && $('fight').hidden && $('city').hidden && !FB && !busy && !/^(INPUT|SELECT|TEXTAREA)$/.test(document.activeElement?.tagName || ''); } catch { return false; } };
  const swap = () => { if (!fresh || !idle()) return false; try { if (S) { save(1); sessionStorage.back = JSON.stringify({ id: store.cur, spd, tab, sel }); } sessionStorage.vt = fresh; } catch { return false; } location.reload(); return true; };
  const upd = async () => { if (fresh) return swap(); try { if (!tag0) tag0 = await read(1); const t = await read(); if (t !== tag0 && t !== sessionStorage.vt) { await Promise.all(['./', ...[...document.scripts].map(x => x.src), ...[...document.querySelectorAll('link[rel=stylesheet]')].map(x => x.href)].filter(u => u && new URL(u, location.href).origin === location.origin).map(u => fetch(u, { cache: 'reload' }))); if (await read(1) !== t) return false; fresh = t; return swap(); } } catch { } return false; };
  if (web) { addEventListener('load', () => { setTimeout(upd, 1500); setInterval(upd, 120000); setInterval(() => fresh && swap(), 3000); }); document.addEventListener('visibilitychange', () => { if (!document.hidden) upd(); });
    let b = null; try { b = JSON.parse(sessionStorage.back || 'null'); sessionStorage.removeItem('back'); } catch { } if (b) { const iv = setInterval(() => { try { if (!S) return; clearInterval(iv); if (store.cur !== b.id) return; sel = b.sel; act.tab(b.tab); act.spd(b.spd); toast('Oyun yeniləndi'); } catch { } }, 200); setTimeout(() => clearInterval(iv), 20000); } }
  const kind = () => { const u = navigator.userAgent; return /; wv\)|FBAN|FBAV|Instagram|Line\/|TikTok|Telegram/i.test(u) ? 'webview' : ios ? 'ios' : /Android/.test(u) ? 'android' : 'desk'; };
  return { upd, can: () => web && !alone(), ready: () => !!ev, kind, async install() { if (ev) { const e = ev; ev = null; e.prompt(); await e.userChoice.catch(() => { }); return ''; } return ios ? 'ios' : 'menu'; } };
})();
