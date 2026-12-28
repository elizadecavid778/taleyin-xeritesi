// Onlayn otaq və bulud yaddaşı. claude.ai-dən kənarda səssizcə söndürülür.
const Net = (() => {
  let room = null, db = null, uid = null, state = 'off', cb = () => { };
  // yalnız localhost-da yoxlama üçün: iki vərəq arasında otaq
  function mock() {
    const id = Math.random().toString(36).slice(2, 10); const mk = n => { const ch = new BroadcastChannel('tx-' + n), ps = new Map(), hs = new Set(); let me = {}; const fire = () => hs.forEach(h => h({ peers: api.peers() })); const send = () => ch.postMessage({ id, me }); ch.onmessage = e => { if (e.data.bye) ps.delete(e.data.id); else { if (!ps.has(e.data.id)) send(); ps.set(e.data.id, { p: e.data.me, t: Date.now() }); } fire(); };
      const iv = setInterval(send, 1000), api = { peers: () => [{ peer: id, sameTab: true, isMe: true, kind: 'viewer', presence: me }, ...[...ps].map(([k, v]) => ({ peer: k, sameTab: false, isMe: false, kind: 'viewer', presence: v.p }))], presence: async p => { me = { ...me, ...p }; for (const k in me) if (me[k] === null) delete me[k]; send(); fire(); }, onPeers: h => { hs.add(h); queueMicrotask(fire); return () => hs.delete(h); }, connected: () => true, leave: async () => { ch.postMessage({ id, bye: 1 }); clearInterval(iv); ch.close(); } }; addEventListener('pagehide', () => { try { ch.postMessage({ id, bye: 1 }); } catch { } }); return api; };
    return { ...mk('lobby'), join: async n => mk(n) };
  }
  /* öz saytında: Google hesabı (Firebase), kampaniyalar və otaqlar onun bazasında */
  let user = null, auth = null, bs = null; // bs: {id, list, put}, oyunda olmayanların müdafiə qüvvəsi (bases/<oyunçu>)
  const FV = 'https://www.gstatic.com/firebasejs/13.5.1/firebase-', js = u => new Promise((ok, no) => { const s = document.createElement('script'); s.src = u; s.onload = ok; s.onerror = no; document.head.append(s); });
  function frm(rt, u, name) { // otaq: rooms/<ad>/<oyunçu> = {u, j, t}
    const base = rt.ref('rooms/' + name), mine = base.push(), id = mine.key, ps = new Map(), hs = new Set(); let me = {}, up = true, last = ''; const fire = () => hs.forEach(h => h[0]());
    const send = () => { const j = JSON.stringify(me); last = j; return mine.set({ u, j, t: firebase.database.ServerValue.TIMESTAMP }); }; mine.onDisconnect().remove();
    const put = s => { const v = s.val(); if (s.key === id || typeof v?.j !== 'string') return; try { const p = JSON.parse(v.j); if (p && typeof p === 'object') ps.set(s.key, p); } catch { } fire(); }, bad = () => { up = false; hs.forEach(h => h[1]?.()); };
    base.on('child_added', put, bad); base.on('child_changed', put); base.on('child_removed', s => { ps.delete(s.key); fire(); }); const con = rt.ref('.info/connected'); let first = 1; const cn = s => { if (s.val() && !first && last) { mine.onDisconnect().remove(); send().catch(() => { }); } if (s.val()) first = 0; }; con.on('value', cn);
    return { peers: () => [{ peer: id, sameTab: true, isMe: true, kind: 'viewer', presence: me }, ...[...ps].map(([k, p]) => ({ peer: k, sameTab: false, isMe: false, kind: 'viewer', presence: p }))], presence: async p => { me = { ...me, ...p }; for (const k in me) if (me[k] === null) delete me[k]; if (JSON.stringify(me) !== last) await send(); }, onPeers: (h, e) => { const x = [h, e]; hs.add(x); queueMicrotask(h); return () => hs.delete(x); }, connected: () => up, leave: async () => { base.off(); con.off('value', cn); hs.clear(); await mine.remove().catch(() => { }); }, join: async n => frm(rt, u, n) };
  }
  async function fire(cfg) {
    state = 'wait'; try { await js(FV + 'app-compat.js'); await js(FV + 'auth-compat.js'); await js(FV + 'database-compat.js'); } catch { state = 'off'; return cb('peers'); }
    firebase.initializeApp(cfg); auth = firebase.auth(); auth.languageCode = 'az'; const rt = firebase.database();
    auth.onAuthStateChanged(async u => {
      if (room) { await room.leave(); room = null; } user = u; uid = u?.uid || null; db = bs = null; if (!u) { state = 'login'; cb('out'); return cb('peers'); }
      db = { doc: () => { const r = rt.ref('users/' + uid); return { get: async () => { const s = await r.get(); return { exists: s.exists(), data: () => s.val() }; }, set: v => r.set(v) }; } }; { const id = uid; bs = { id, list: async () => { const v = (await rt.ref('bases').get()).val() || {}; return Object.entries(v).map(([k, x]) => [k, x?.j]); }, put: j => rt.ref('bases/' + id).set({ j }) }; } room = frm(rt, uid, 'lobby'); state = 'on'; room.onPeers(() => cb('peers'), () => { state = 'off'; room = null; cb('peers'); }); cb('cloud'); cb('peers');
    });
  }
  async function login() {
    if (!auth) return 'İnternet yoxdur və ya giriş hələ yüklənir'; const p = new firebase.auth.GoogleAuthProvider(); p.setCustomParameters({ prompt: 'select_account' });
    try { await auth.signInWithPopup(p); return ''; } catch (e) { return e.code === 'auth/popup-blocked' ? 'Brauzer pəncərəni blokladı: açılan pəncərələrə icazə verin' : /closed|cancelled/.test(e.code) ? 'Giriş ləğv edildi' : e.code === 'auth/unauthorized-domain' ? 'Bu sayt Firebase-də icazəli domenlərə əlavə olunmayıb' : 'Giriş alınmadı, yenidən cəhd edin'; }
  }
  async function init() {
    const c = window.claude; state = 'wait'; if (!c && window.TX_FIREBASE) return fire(window.TX_FIREBASE);
    if (c?.use) {
      c.use('db').then(async d => { db = d; const u = await c.use('user'); uid = await u?.id?.(); if (uid) { const id = uid; bs = { id, list: async () => { const s = await d.collection('bases').limit(200).get(); return s.docs.map(x => [x.id, x.data()?.j]); }, put: j => d.doc('bases/' + id).set({ j }) }; } cb('cloud'); }).catch(() => { });
      room = await c.use('room').catch(() => null);
    } else if (location.hostname === 'localhost' || location.hostname === '127.0.0.1') { room = mock(); let id = sessionStorage.txid ||= 'u' + Math.random().toString(36).slice(2, 10); const all = () => JSON.parse(localStorage.getItem('tx-bases') || '{}'); bs = { id, list: async () => Object.entries(all()), put: async j => localStorage.setItem('tx-bases', JSON.stringify({ ...all(), [id]: j })) }; }
    state = room ? 'on' : 'off'; if (room) room.onPeers(() => cb('peers'), () => { state = 'off'; room = null; cb('peers'); }); cb('peers');
  }
  const path = () => `data/users/${uid}/taley`;
  return { init, login, logout: () => auth?.signOut(), google: () => !window.claude && !!window.TX_FIREBASE, user: () => user && { name: user.displayName || 'Google hesabı', mail: user.email || '' }, on: f => cb = f, get state() { return state; }, me: () => room?.peers().find(p => p.sameTab)?.peer, peers: () => room ? room.peers().filter(p => !p.sameTab && p.kind !== 'agent' && p.presence?.pl) : [], set: p => room?.presence(p).catch(() => { }), join: n => room.join(n), bases: () => bs,
    cloud: () => !!(db && uid), // keşdən gələn cavab sübut deyil: yalnız serverin cavabına güvən
    read: async () => { const s = await db.doc(path()).get(); if (s.metadata?.fromCache) throw new Error('cache'); return s.exists ? JSON.parse(s.data().j) : null; }, write: d => db.doc(path()).set({ j: JSON.stringify(d), at: Date.now() }) };
})();
