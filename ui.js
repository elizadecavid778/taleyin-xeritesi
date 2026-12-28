// Xəritə, ölkə ekranları və yaddaş
const E = Engine, $ = i => document.getElementById(i), KEY = 'taley-2';
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const nf = (x, d = 0) => (x || 0).toLocaleString('de', { maximumFractionDigits: d });
const num = x => { const a = Math.abs(x); return a >= 1e9 ? nf(x / 1e9, 2) + ' mlrd' : a >= 1e6 ? nf(x / 1e6, 1) + ' mln' : a >= 1e4 ? nf(x / 1e3, a < 1e5 ? 1 : 0) + ' min' : nf(Math.round(x)); };
const usd = m => { const a = Math.abs(m), s = m < 0 ? '−$' : '$'; return a < 1e-6 ? '$0' : s + (a >= 1e6 ? nf(a / 1e6, 2) + ' trln' : a >= 1e3 ? nf(a / 1e3, 1) + ' mlrd' : a >= 1 ? nf(a, a < 10 ? 1 : 0) + ' mln' : nf(a * 1e3, a < .01 ? 1 : 0) + ' min'); };
const pw = x => x >= 10 ? nf(x) : nf(x, 1);
const ys = y => y < 0 ? `e.ə. ${-y}` : String(y);
const MON = 'yanvar fevral mart aprel may iyun iyul avqust sentyabr oktyabr noyabr dekabr'.split(' ');
const btn = (act, label, arg = '', cls = '', dis) => `<button data-a="${act}" data-v="${esc(arg)}" class="${cls}" ${dis ? `aria-disabled="true"${typeof dis === 'string' ? ` data-why="${esc(dis)}"` : ''}` : ''}>${label}</button>`;
const off = b => b.disabled || b.getAttribute('aria-disabled') === 'true';
/* sönük düymə susmasın: niyə işləmədiyini desin */
function whyOff(a, v) {
  const m = S?.m, p = +v; if (a === 'advert' && m.ad) return `Kampaniya davam edir, ${m.ad} həftə qalıb`; if (a === 'levy') return `Yenidən yığmaq üçün ${E.levyWait()} həftə gözləyin`; if (a === 'take') return `Sandıq ${E.box().wait} həftəyə hazır olacaq`; if (a === 'loan') return 'Qaytarılası kreditiniz yoxdur';
  if (a === 'dev' && (S.dev[p] || 0) >= 8) return 'Ən yüksək səviyyədir'; if (a === 'fort' && (S.forts[p] || 0) >= 5) return 'Ən yüksək səviyyədir'; if (a === 'build') { if (m.bl[v] >= 10) return 'Ən yüksək səviyyədir'; if (m.ord.some(o => o.b)) return 'Eyni vaxtda bir dövlət binası tikilir, əvvəlki bitsin'; } if (a === 'mcap' && E.capOrd()) return 'Paytaxt artıq köçürülür'; if (a === 'site') { const [q, k] = v.split(' '), e = E.siteNo(+q, k); if (typeof e === 'string' && e) return e; }
  if (a === 'modern' && m.mod[v] >= 10) return 'Ən yüksək səviyyədir'; if (a === 'msend') return 'Göndərmək üçün say seçin'; if (a === 'demand') return 'Düşmən hələ bu şərtə razı deyil: döyüşdə qalib gəlib onu zəiflədin';
  if (a === 'pact') return E.pactInfo(p).no || `Hədiyyə üçün ${usd(E.pactInfo(p).cost)} lazımdır, sizdə ${usd(m.cash)} var`; if (a === 'vas') return E.vasInfo(p).no; if (a === 'merc' && E.mercInfo().left < 1) return 'Muzdlu qalmayıb, bir neçə həftə gözləyin'; if ((a === 'recruit' || a === 'rset') && E.recruitInfo(F).pool < 1) return 'Uyğun adam qalmayıb: yaşı və ya vilayəti dəyişin';
  if (a === 'peace') return E.peaceInfo(p).ok ? 'Sülh üçün pul çatmır' : 'Düşmən indi sülhə razı deyil, bir az gözləyin və ya döyüşdə qalib gəlin'; if (a === 'invite') return S ? 'Bu oyunçu indi döyüşdədir və ya kampaniyası yoxdur' : 'Bunun üçün əvvəl kampaniyanı açın'; if (a === 'sell') return 'Satmaq üçün texnikanız yoxdur';
  return m ? `Pul çatmır: sizdə ${usd(m.cash)} var` : 'Bu düymə hazırda işləmir';
}
const kv = o => `<div class="kv">${o.map(([k, v, c]) => `<div><b class="${c || ''}">${v}</b><span>${k}</span></div>`).join('')}</div>`;
const tbl = r => `<table>${r.map(x => `<tr><td>${x[0]}<td>${x[1]}`).join('')}</table>`;
const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
let S = null, tab = 'me', sel = -1, spd = 0, spd0 = 0, spdL = 1, last = 0, dirty = true, ownDirty = true, ready = false, busy = false;
let store = { slots: [], cur: null, xp: 0, wins: 0, del: {}, nick: '' }, NY = 2026, pick = 0, query = '';
const F = { a0: 18, a1: 35, reg: -1, vol: 1, wk: 8, n: 0 }; let how = 'make', pv = 'prov', wq = '', ws = 'pw', wall = 0;
const tname = (k, y) => k === 'inf' ? infName(y) : TYPES[k].name;

/* ---------- xəritə ---------- */
const map = $('map'), over = $('over'), cx = map.getContext('2d'), ox = over.getContext('2d'), st = $('stage');
const W = 2000, view = { x: 1270, y: 420, k: 1 }; let shp = [], arcs = [], arcO = [], bpath = null, labels = [], vw = 0, vh = 0, dpr = 1;
const X = lon => (lon + 180) / 360 * W, Y = lat => { const r = Math.PI / 180 * clamp(lat, -58, 84); return 560 - 1.25 * Math.log(Math.tan(Math.PI / 4 + .4 * r)) * W / 6.2832; };
function buildMap(w) {
  const t = w.topo, { scale: [sx, sy], translate: [tx, ty] } = t.transform;
  arcs = t.arcs.map(a => { let x = 0, y = 0; return a.map(p => { x += p[0]; y += p[1]; return [X(x * sx + tx), Y(y * sy + ty)]; }); });
  arcO = arcs.map(() => []);
  shp = t.objects.p.geometries.map((g, i) => {
    const path = new Path2D(), b = [1e9, 1e9, -1e9, -1e9], p = w.prov[i], c = [X(p[2]), Y(p[3])];
    for (const poly of !g.type ? [] : g.type === 'Polygon' ? [g.arcs] : g.arcs) for (const ring of poly) { let f = 1; for (const a of ring) { const k = a < 0 ? ~a : a; if (!arcO[k].includes(i)) arcO[k].push(i); for (const [x, y] of a < 0 ? arcs[k].slice().reverse() : arcs[k]) { f ? path.moveTo(x, y) : path.lineTo(x, y); f = 0; b[0] = Math.min(b[0], x); b[1] = Math.min(b[1], y); b[2] = Math.max(b[2], x); b[3] = Math.max(b[3], y); } } path.closePath(); }
    if (!g.type) { path.arc(c[0], c[1], .7, 0, 7); b[0] = c[0] - .7; b[1] = c[1] - .7; b[2] = c[0] + .7; b[3] = c[1] + .7; }
    return { path, b, c, dot: !g.type, ar: p[4] };
  });
}
const own = i => S ? S.own[i] : E.scenario(NY).own[i];
const LAND = ['#d9c58e', '#c2ae72', '#e6d6a8', '#b7a878', '#d6b37c', '#c9b98f', '#e0c795', '#a9a06c', '#cfa876', '#d8cfa4', '#b89c68', '#e9ddbb'];
function color(o) {
  if (S) { if (o === S.me) return '#d8392b'; if (E.warWith(o, S.me)) return '#3f454c'; if (E.vas(o)) return '#c98fb8'; if (E.isLord(o)) return '#7d5ba6'; if (S.pacts.includes(o) || (E.treaty(o, S.me) && E.allied(o, S.me))) return '#74b3a2'; } else if (o === pick) return '#d8392b';
  return LAND[(o * 7 + (o >> 3)) % 12];
}
function rebuild() { // sərhəd xətti və ad yerləri
  ownDirty = false; bpath = new Path2D(); arcs.forEach((a, k) => { const o = arcO[k]; if (!o.length || (o.length > 1 && own(o[0]) === own(o[1]))) return; a.forEach(([x, y], i) => i ? bpath.lineTo(x, y) : bpath.moveTo(x, y)); });
  const seen = new Uint8Array(shp.length), best = {}, PR = i => E.P(i);
  for (let i = 0; i < shp.length; i++) if (!seen[i]) { const o = own(i), q = [i]; seen[i] = 1; let A = 0, sx = 0, sy = 0; for (let h = 0; h < q.length; h++) { const p = q[h], a = shp[p].ar; A += a; sx += shp[p].c[0] * a; sy += shp[p].c[1] * a; for (const j of PR(p)[8]) if (!seen[j] && own(j) === o) { seen[j] = 1; q.push(j); } } if (!best[o] || A > best[o].A) { const mx = sx / A, my = sy / A, n = q.reduce((m, p) => Math.hypot(shp[p].c[0] - mx, shp[p].c[1] - my) < Math.hypot(shp[m].c[0] - mx, shp[m].c[1] - my) ? p : m); best[o] = { A, x: (mx + shp[n].c[0] * 2) / 3, y: (my + shp[n].c[1] * 2) / 3, o: +o }; } }
  labels = Object.values(best).sort((a, b) => b.A - a.A);
}
function size() { const r = st.getBoundingClientRect(); vw = r.width; vh = r.height; dpr = Math.min(2, devicePixelRatio || 1); for (const c of [map, over]) { c.width = vw * dpr; c.height = vh * dpr; } fit(); dirty = true; }
function fit() { view.k = clamp(view.k, Math.max(vw / W, vh / 1150), 90); view.x = clamp(view.x, vw / 2 / view.k, W - vw / 2 / view.k); view.y = clamp(view.y, Math.min(500, vh / 2 / view.k - 40), 1100 - vh / 2 / view.k); }
function focus(o) { // ölkənin əsas hissəsinə
  if (!ready) return; const q = (S ? E.SC : E.scenario(NY)).pol[o], c = shp[S ? E.capOf(o) : q.cap], L = q.pr.filter(p => Math.hypot(shp[p].c[0] - c.c[0], shp[p].c[1] - c.c[1]) < 130); let b = [1e9, 1e9, -1e9, -1e9]; for (const p of L) { const s = shp[p].b; b = [Math.min(b[0], s[0]), Math.min(b[1], s[1]), Math.max(b[2], s[2]), Math.max(b[3], s[3])]; }
  view.x = (b[0] + b[2]) / 2; view.y = (b[1] + b[3]) / 2; view.k = clamp(Math.min(vw / (b[2] - b[0]), vh / (b[3] - b[1])) * .5, 1, 15); fit(); dirty = true;
}
const SX = x => (x - view.x) * view.k + vw / 2, SY = y => (y - view.y) * view.k + vh / 2;
function drawMap() {
  if (!vw || !ready) return; if (ownDirty) rebuild();
  cx.setTransform(1, 0, 0, 1, 0, 0); cx.fillStyle = '#3b4c53'; cx.fillRect(0, 0, map.width, map.height);
  const k = view.k * dpr; cx.setTransform(k, 0, 0, k, (vw / 2 - view.x * view.k) * dpr, (vh / 2 - view.y * view.k) * dpr); cx.lineJoin = 'round';
  cx.strokeStyle = '#56686d'; cx.lineWidth = 7 / view.k; cx.stroke(bpath);
  const vis = []; shp.forEach((s, i) => { if (SX(s.b[2]) > 0 && SX(s.b[0]) < vw && SY(s.b[3]) > 0 && SY(s.b[1]) < vh) vis.push(i); });
  const cc = {}; for (const i of vis) { const o = own(i); cx.fillStyle = cc[o] ??= color(o); cx.fill(shp[i].path); }
  if (!S && mode && regP >= 0 && tab === 'new') { cx.fillStyle = '#ffd97a'; cx.fill(shp[regP].path); }
  if (view.k > 3) { cx.strokeStyle = '#5d4d2b55'; cx.lineWidth = .8 / view.k; for (const i of vis) cx.stroke(shp[i].path); }
  const front = i => S && (own(i) === S.me || E.warWith(own(i), S.me)); // öz və düşmən vilayətləri həmişə parça-parça görünür
  if (S && view.k > 1.3) { cx.lineWidth = (view.k > 3 ? 1.4 : .8) / view.k; for (const i of vis) if (front(i)) { cx.strokeStyle = own(i) === S.me ? '#6d130c' : '#aeb6bd'; cx.stroke(shp[i].path); } }
  cx.strokeStyle = '#4a3b1e'; cx.lineWidth = (view.k > 3 ? 1.8 : .9) / view.k; cx.stroke(bpath);
  if (S && E.myWars().length) { cx.strokeStyle = '#ffd98a'; cx.lineWidth = 2 / view.k; cx.setLineDash([6 / view.k, 4 / view.k]); for (const i of vis) if (E.warWith(own(i), S.me) && E.P(i)[8].some(j => own(j) === S.me)) cx.stroke(shp[i].path); cx.setLineDash([]); }
  if (sel >= 0) {
    cx.strokeStyle = '#fff'; cx.lineWidth = 3 / view.k;
    if (S && tab === 'prov' && pv === 'land') { const o = own(sel), h = new Path2D(); arcs.forEach((a, k) => { const u = arcO[k]; if (u.length && u.some(i => own(i) === o) && !(u.length > 1 && own(u[0]) === own(u[1]))) a.forEach(([x, y], i) => i ? h.lineTo(x, y) : h.moveTo(x, y)); }); cx.stroke(h); if (shp[sel].dot) cx.stroke(shp[sel].path); } // bütün ölkə
    else cx.stroke(shp[sel].path);
  }
  cx.setTransform(dpr, 0, 0, dpr, 0, 0); cx.textAlign = 'center'; cx.textBaseline = 'middle'; const box = [], pol = (S ? E.SC : E.scenario(NY)).pol;
  const put = (t, x, y, fs, c, w) => { if (x < -50 || x > vw + 50 || y < -20 || y > vh + 20) return; cx.font = `700 ${fs}px "Fira Sans Extra Condensed","Arial Narrow",sans-serif`; const tw = cx.measureText(t).width / 2 + 3; if (tw * 2 > w || box.some(b => Math.abs(b[0] - x) < b[2] + tw && Math.abs(b[1] - y) < (b[3] + fs) / 2)) return; box.push([x, y, tw, fs]); const l = c === '#d8392b' || c === '#3f454c'; cx.lineWidth = 3; cx.strokeStyle = l ? '#0007' : '#fff8'; cx.strokeText(t, x, y); cx.fillStyle = l ? '#fff' : '#2c2414'; cx.fillText(t, x, y); };
  for (const l of labels) { const w = Math.sqrt(l.A) * .055 * view.k; if (w > 24 && !(S?.reg && l.o === S.me && view.k > 4)) put(pol[l.o].name, SX(l.x), SY(l.y), clamp(w / 7, 14, 30), color(l.o), w * 2.2); }
  if (S && view.k > 5) for (const i of vis) if (own(i) === S.me && S.site[i]?.seh) { const s = shp[i]; if ((s.b[2] - s.b[0]) * view.k >= 34) put('★ ' + S.sn[i], SX((s.b[0] + s.b[2]) / 2), SY((s.b[1] + s.b[3]) / 2) - 34, 14, color(S.me), 200); } // yeni şəhərlər
  if (view.k > 4) for (const i of vis) { if (view.k <= 7 && !front(i)) continue; const s = shp[i], w = (s.b[2] - s.b[0]) * view.k; if (w > (front(i) ? 30 : 46)) put(E.P(i)[0], SX((s.b[0] + s.b[2]) / 2), SY((s.b[1] + s.b[3]) / 2), 14, color(own(i)), w * (front(i) ? 2 : 1.5)); }
  if (S && view.k > 5) for (const i of vis) if (own(i) === S.me && S.site[i]) { const s = shp[i], X = SX((s.b[0] + s.b[2]) / 2), K = Object.keys(S.site[i]), Y = SY((s.b[1] + s.b[3]) / 2) - 19; if ((s.b[2] - s.b[0]) * view.k < 34) continue; K.forEach((k, n) => siteIcon(cx, k, X + (n - (K.length - 1) / 2) * 15, Y)); }
  if (S && view.k > 7) for (const i of vis) if (own(i) !== S.me && E.warWith(own(i), S.me)) { const s = shp[i]; if ((s.b[2] - s.b[0]) * view.k > 46 && (s.b[3] - s.b[1]) * view.k > 40) put(num(E.garrisonOf(i).men), SX((s.b[0] + s.b[2]) / 2), SY((s.b[1] + s.b[3]) / 2) + 17, 14, color(own(i)), 200); } // düşmən qarnizonları
}
function siteIcon(c, k, x, y) { // xəritədə tikili nişanları
  c.save(); c.translate(x, y); c.fillStyle = '#1c1a16'; c.fillRect(-7, -7, 14, 14); c.fillStyle = '#ffe2a0'; c.strokeStyle = '#ffe2a0'; c.lineWidth = 1.6; c.beginPath();
  if (k === 'baz') { c.moveTo(-5, -1); c.lineTo(0, -5); c.lineTo(5, -1); c.fill(); c.fillRect(-4, 0, 2, 5); c.fillRect(2, 0, 2, 5); } else if (k === 'far') { for (const q of [-3, 0, 3]) { c.moveTo(q, 5); c.lineTo(q, -4); } c.moveTo(-5, 1); c.lineTo(5, 1); c.stroke(); } else if (k === 'med') { c.moveTo(-5, 5); c.lineTo(0, -5); c.lineTo(5, 5); c.fill(); } else if (k === 'zav') { c.fillRect(-5, 0, 10, 5); c.fillRect(-4, -5, 2.5, 5); c.fillRect(1, -3, 2.5, 3); } else if (k === 'lim') { c.arc(0, 0, 4.5, 0, 3.14); c.moveTo(0, -5); c.lineTo(0, 5); c.stroke(); } else { c.fillRect(-5, -1, 3, 6); c.fillRect(-1.5, -5, 3, 10); c.fillRect(2, 0, 3, 5); }
  c.restore();
}
function badge(c, x, y, t) { c.font = '700 14px "Fira Sans Extra Condensed","Arial Narrow",sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; const w = c.measureText(t).width / 2 + 7; c.fillStyle = '#1c1a16'; c.fillRect(x - w - 1, y - 11, w * 2 + 2, 22); c.fillStyle = '#e4d3a6'; c.fillRect(x - w, y - 10, w * 2, 20); c.fillStyle = '#1c1a16'; c.fillText(t, x, y + 1); }
function drawArmies(t) { // rayonlardakı və yoldakı qoşun
  const at = p => { const s = shp[p < 0 ? E.capOf(S.me) : p], b = s.b; return view.k > 7 ? [(b[0] + b[2]) / 2, (b[1] + b[3]) / 2] : s.c; }, bx = [];
  for (const [p, u] of Object.entries(S.st).sort((a, b) => b[1].men - a[1].men)) { const c = at(+p), x = SX(c[0]), y = SY(c[1]) + (view.k > 7 ? 20 : 0); if (bx.some(b => Math.abs(b[0] - x) < 58 && Math.abs(b[1] - y) < 22)) continue; bx.push([x, y]); badge(ox, x, y, u.men >= 1 ? num(u.men) : nf(sumEq(u)) + ' tex.'); }
  { const q = shp[E.capOf(S.me)].b, c = [(q[0] + q[2]) / 2, (q[1] + q[3]) / 2], x = SX(c[0]), y = SY(c[1]); ox.font = `700 ${view.k > 3 ? 20 : 15}px sans-serif`; ox.textAlign = 'center'; ox.lineWidth = 3; ox.strokeStyle = '#3d0a05'; ox.fillStyle = '#ffe08a'; { const d = view.k > 3 ? 16 : 11; ox.strokeText('★', x, y - d); ox.fillText('★', x, y - d); } }
  for (const o of S.mv) { const a = at(o.f), b = at(o.t), x1 = SX(a[0]), y1 = SY(a[1]), x2 = SX(b[0]), y2 = SY(b[1]), k = clamp((o.T - o.w + (spd ? Math.min(1, (t - last) * spd / 1200) : 0)) / o.T, 0, 1); ox.strokeStyle = '#1c1a16'; ox.lineWidth = 3; ox.setLineDash([4, 6]); ox.beginPath(); ox.moveTo(x1, y1); ox.lineTo(x2, y2); ox.stroke(); ox.setLineDash([]); badge(ox, x1 + (x2 - x1) * k, y1 + (y2 - y1) * k, num(o.men || sumEq(o)) + ' →'); }
}
function drawOver(t) {
  ox.setTransform(dpr, 0, 0, dpr, 0, 0); ox.clearRect(0, 0, vw, vh); if (!S || !ready) return;
  for (const w of S.wars) { const a = shp[E.capOf(w.a)].c, b = shp[E.capOf(w.d)].c, my = w.a === S.me || w.d === S.me, x1 = SX(a[0]), y1 = SY(a[1]), x2 = SX(b[0]), y2 = SY(b[1]), mx = (x1 + x2) / 2 - (y2 - y1) * .16, mY = (y1 + y2) / 2 + (x2 - x1) * .16; ox.lineWidth = my ? 4 : 2; ox.strokeStyle = my ? '#fff3cf' : '#7a3322'; ox.setLineDash([12, 8]); ox.lineDashOffset = still ? 0 : -t / 40; ox.beginPath(); ox.moveTo(x1, y1); ox.quadraticCurveTo(mx, mY, x2, y2); ox.stroke(); ox.setLineDash([]); if (my) { const u = still ? .5 : t / 7000 % 1, q = 1 - u; ox.save(); ox.translate(q * q * x1 + 2 * u * q * mx + u * u * x2, q * q * y1 + 2 * u * q * mY + u * u * y2); ox.scale(x2 < x1 ? -1 : 1, 1); Battle.G[E.year() > 1916 ? 'tank' : 'cav'](ox, 13, '#d8392b', { t: t / 1000, i: 0, mv: 1, y: E.year() }); ox.restore(); } }
  ox.setLineDash([]); drawArmies(t);
  if (S.ev) { const c = shp[S.ev.p].c, r = 14 + (still ? 0 : Math.sin(t / 200) * 5); ox.strokeStyle = '#ff5a43'; ox.lineWidth = 4; ox.beginPath(); ox.arc(SX(c[0]), SY(c[1]), r, 0, 7); ox.stroke(); }
}
{ const pts = new Map(); let mv = 0, pinch = 0;
  map.addEventListener('pointerdown', e => { map.setPointerCapture(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]); if (pts.size === 1) mv = 0; });
  map.addEventListener('pointermove', e => { const p = pts.get(e.pointerId); if (!p) return; const dx = e.clientX - p[0], dy = e.clientY - p[1]; pts.set(e.pointerId, [e.clientX, e.clientY]); mv += Math.abs(dx) + Math.abs(dy); if (pts.size === 2) { const [a, b] = [...pts.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pinch) zoom(d / pinch, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); pinch = d; } else { view.x -= dx / view.k; view.y -= dy / view.k; fit(); dirty = true; } });
  const up = e => { const h = pts.delete(e.pointerId); pinch = 0; if (h && e.type === 'pointerup' && mv < 8) tap(e); if (pts.size) mv = 99; }; map.addEventListener('pointerup', up); map.addEventListener('pointercancel', up);
  map.addEventListener('wheel', e => { e.preventDefault(); zoom(Math.exp(-e.deltaY / 500), e.clientX, e.clientY); }, { passive: false }); }
function zoom(f, px, py) { const r = st.getBoundingClientRect(), x = (px ?? r.left + vw / 2) - r.left - vw / 2, y = (py ?? r.top + vh / 2) - r.top - vh / 2, k = view.k; view.k *= f; fit(); view.x += x / k - x / view.k; view.y += y / k - y / view.k; fit(); dirty = true; }
$('zin').onclick = () => zoom(1.6); $('zout').onclick = () => zoom(1 / 1.6); $('zme').onclick = () => focus(S ? S.me : pick);
function tap(e) {
  if (!ready) return; const r = map.getBoundingClientRect(), px = e.clientX - r.left, py = e.clientY - r.top, x = (px - vw / 2) / view.k + view.x, y = (py - vh / 2) / view.k + view.y; let hit = -1;
  cx.save(); cx.setTransform(1, 0, 0, 1, 0, 0); for (let i = 0; i < shp.length; i++) { const b = shp[i].b; if (x >= b[0] && x <= b[2] && y >= b[1] && y <= b[3] && cx.isPointInPath(shp[i].path, x, y)) { hit = i; break; } } cx.restore();
  if (hit < 0) { let bd = 14; shp.forEach((s, i) => { if ((s.b[2] - s.b[0]) * view.k < 18) { const d = Math.hypot(SX(s.c[0]) - px, SY(s.c[1]) - py); if (d < bd) { bd = d; hit = i; } } }); }
  if (hit < 0) return; if (pk && S && mvd) { if (S.own[hit] !== S.me) return toast('Öz vilayətinizə toxunun', 1); pk = ''; mvd.t = hit; render(1); return moveD(); } sel = hit; if (S) { tab = 'prov'; pv = own(hit) === S.me || E.warWith(S.me, own(hit)) ? 'prov' : 'land'; } else { pick = own(hit); regP = hit; tab = 'new'; ownDirty = true; } dirty = true; render(1);
}

/* ---------- yaddaş ---------- */
const persist = cloud => { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch { } if (cloud && Net.cloud()) cloudSave(); };
let ct = 0, cbusy = 0, cok = 0;
function merge(c) { // başqa cihazın yaddaşını birləşdir: hər kampaniyanın ən yenisi qalır
  if (!c || !Array.isArray(c.slots)) return 0; let n = 0; Object.assign(store.del, c.del || {}); store.xp = Math.max(store.xp, +c.xp || 0); store.wins = Math.max(store.wins, +c.wins || 0); store.nick ||= String(c.nick || '').slice(0, 20); for (const k in c) if (/^h[a-z]{3}[AB]$/.test(k)) store[k] = 1;
  for (const s of c.slots) { if (s?.v !== 2 || store.del[s.id]) continue; const i = store.slots.findIndex(x => x.id === s.id); if (i < 0) { store.slots.push(s); n++; } else if (s.at > store.slots[i].at + 6e4 && !(S && store.cur === s.id)) { store.slots[i] = s; n++; } }
  store.slots = store.slots.filter(s => !store.del[s.id]); return n;
}
async function cloudSave() { if (!cok || cbusy || Date.now() - ct < 15000) return; cbusy = 1; ct = Date.now(); try { merge(await Net.read()); await Net.write(store); } catch { } cbusy = 0; }
function save(cloud) { if (S) { S.at = Date.now(); const d = E.pack(); d.id = store.cur; d.pwr = +E.power(S.me).toPrecision(3); d.own = E.provs(S.me).length; const i = store.slots.findIndex(s => s.id === store.cur); if (i < 0) store.slots.unshift(d); else store.slots[i] = d; } persist(cloud); }
async function cloudLoad(k = 0) {
  try { const n = merge(await Net.read()); cok = 1; if (n) { if (!S) render(1); toast('Başqa cihazdakı kampaniyalarınız da yükləndi'); } persist(1); } catch { if (k < 5) setTimeout(() => cloudLoad(k + 1), 4000 * (k + 1)); }
}
function open(id) {
  const d = store.slots.find(s => s.id === id); if (!d) return; S = E.load(d); store.cur = id; tab = 'me'; sel = -1; spd = spd0 = 0; dmSeen = ''; ownDirty = dirty = true; const r = E.offline(Date.now() - d.at); save(); size(); focus(S.me); render(1);
  if (r) dialog(`<h2>Siz yox ikən ${r.w} həftə keçdi</h2>${tbl([['Büdcə', `<span class="${r.cash < 0 ? 'bad' : 'good'}">${r.cash < 0 ? '' : '+'}${usd(r.cash)}</span>`], ['Hərbçi', '+' + num(r.men)], ...r.eq.map(([k, n]) => [TYPES[k].name, '+' + nf(n)])])}<p class="dim">Siz oyunda olmayanda heç kim hücum etmir. Daha çox artım üçün «Əsgər» və «Texnika» bölməsində daimi istehsalı qurun.</p>${btn('close', 'Davam et', '', 'go')}`);
  else if (S.ev) raid();
}
function migrate() { // birinci versiyanın saxlanmış oyunu
  try { const o = JSON.parse(localStorage.getItem('taley-1')); if (!o || o.v !== 1 || o.over === 'lost') return; const sc = E.scenario(2026), id = c => sc.pol.findIndex(q => q.iso === c), me = id(o.me); if (me < 0) return; S = E.start(2026, me); const n = o.n[o.me], m = S.m; m.cash = n.cash; m.men = Math.max(300, Math.round(n.P)); S.week = o.week; S.won = o.won || 0; for (const [a, b] of [['t', 'tk3'], ['d', 'uav'], ['a', 'jet'], ['s', 'sam']]) if (n.u[a]) (m.inv[b] ??= { n: 0, d: 0 }).n += Math.round(n.u[a]); for (const [a, b] of [['ind', 'sen'], ['bar', 'kaz'], ['aka', 'aka'], ['hos', 'hos'], ['def', 'qal']]) m.bl[b] = n.bl[a]; for (const c in o.owner) if (o.owner[c] === o.me && c !== o.me) { const i = id(c); if (i >= 0) { for (const p of sc.pol[i].pr) { S.own[p] = me; S.integ[p] = o.integ[c] || .5; } S.p[i].alive = 0; S.p[i].men = 0; } } store.cur = 'k' + Date.now(); save(); localStorage.setItem('taley-1-old', localStorage.getItem('taley-1')); localStorage.removeItem('taley-1'); E.close(); S = null; } catch { E.close(); S = null; }
}

/* ---------- köməkçilər ---------- */
function toast(t, err) { const p = document.createElement('p'); p.textContent = t; if (err) { p.className = 'err'; Snd.play('err'); } $('toasts').append(p); while ($('toasts').children.length > (innerWidth < 600 ? 1 : 3)) $('toasts').firstChild.remove(); setTimeout(() => p.remove(), 4500); }
const did = (e, ok) => { if (e) toast(e, 1); else { if (ok) toast(ok); save(); } render(); };
E.log = (t, big) => { if (big && S) toast(t); };
/* vaxt gedəndə açılan hər pəncərədə də Dur düyməsi var: bağlayanda oyun qaçmasın */
const holdT = () => { const v = spd || spd0; return `<span>${v ? `Bağlayanda vaxt ${v}× davam edəcək` : 'Vaxt dayanıb'}</span><button data-a="hold" class="${v ? '' : 'stop'}">${v ? '❚❚ Dur' : '▶ Davam'}</button>`; };
const canHold = () => S && !S.over && (spd || spd0) && ($('fight').hidden || (FB?.mode === 'war' && FB.done));
let autoAt = -1e9, grace = 0; // pəncərə özü açılanda toxunuş səhvən onun düyməsinə düşməsin
function dialog(h) { if ($('modal').hidden) $('toasts').innerHTML = ''; $('modal').innerHTML = `<div role="dialog" aria-modal="true">${canHold() ? `<div id="hold">${holdT()}</div>` : ''}${h}</div>`; $('modal').hidden = false; const d = $('modal').firstChild; d.tabIndex = -1; d.focus({ preventScroll: true }); d.scrollTop = 0; }
const closeD = () => { $('modal').hidden = true; };
const date = () => { const y = E.year(), d = new Date(2001, 0, 1 + S.week % 52 * 7); return `${d.getDate()} ${MON[d.getMonth()]} ${ys(y)}`; };
const rankL = () => S.p.map((t, i) => [i, E.power(i)]).filter(x => S.p[x[0]].alive).sort((a, b) => b[1] - a[1]);
const rel = r => r >= 60 ? 'dost' : r >= 10 ? 'yaxşı' : r > -20 ? 'neytral' : 'düşmən';

const weakest = o => E.provs(o).filter(p => !E.canAttack(p)).map(p => [p, strength(E.garrisonOf(p))]).sort((a, b) => a[1] - b[1])[0];
/* ---------- qoşun göndərmək ---------- */
let mvd = null, pk = '';
const pnm = p => p < 0 ? 'Ehtiyat ordu' : E.P(p)[0], sumEq = u => Object.values(u.eq).reduce((a, b) => a + b, 0), brief = u => `${num(u.men)} əsgər${sumEq(u) ? `, ${nf(sumEq(u))} texnika` : ''}`;
function moveD() {
  const M = mvd, src = E.pool(M.f), mine = E.provs(S.me).map(p => [p, E.P(p)[0]]).sort((a, b) => a[1].localeCompare(b[1], 'az')), T = M.f === M.t ? null : E.moveTime(M.f, M.t); M.men = clamp(Math.floor(M.men || 0), 0, src.men); for (const k in M.eq) if (!src.eq[k]) delete M.eq[k]; else M.eq[k] = clamp(Math.floor(M.eq[k] || 0), 0, src.eq[k]);
  const opt = (L, v) => L.map(([p, n]) => `<option value="${p}" ${p === v ? 'selected' : ''}>${esc(n)}</option>`).join(''), q = (id, n, max, v) => `<div class="mvq"><span>${n} <small>(var: ${nf(max)})</small></span><input type="range" data-mv="${id}" min="0" max="${max}" value="${v}" aria-label="${n}"><input type="number" data-mv="${id}" min="0" max="${max}" value="${v}" inputmode="numeric" aria-label="${n}, say"></div>`;
  const from = [[-1, `Ehtiyat ordu (${num(E.pool(-1).men)})`], ...mine.filter(([p]) => S.st[p]).map(([p, n]) => [p, `${n} (${num(S.st[p].men)})`])]; if (!from.some(x => x[0] === M.f)) from.push([M.f, pnm(M.f)]);
  dialog(`<h2>Qoşun göndər</h2><div class="two"><label>Haradan<select id="mvf">${opt(from, M.f)}</select></label><label>Hara<select id="mvt">${opt([[-1, 'Ehtiyat ordu'], ...mine], M.t)}</select></label></div>
  <div class="row">${btn('mpick', 'Yeri xəritədə seç', '', 'gr')}</div><p>${T ? `Məsafə ${nf(T.km)} km, yol ${T.w} həftə çəkir.` : 'Haradan və hara fərqli olmalıdır.'}</p>
  <div class="row four">${btn('mall', '0%', 0)}${btn('mall', '25%', 25)}${btn('mall', '50%', 50)}${btn('mall', 'Hamısı', 100)}</div>
  <div>${q('men', 'Əsgər', src.men, M.men)}${Object.keys(src.eq).map(k => q(k, TYPES[k].name, src.eq[k], M.eq[k] || 0)).join('')}</div>
  <div class="row foot">${btn('msend', 'Göndər', '', 'go gr', !T)}${btn('close', 'İmtina')}</div>`);
}
const stationed = p => { const u = S.st[p], c = S.mv.filter(o => o.t === p); return `<div><h3>Burada duran qoşun</h3>${u ? armyT({ men: u.men, eq: u.eq }) : '<p class="dim">Qoşun yoxdur. Hücum olsa, ehtiyat ordunun 75%-i gələcək.</p>'}${c.map(o => `<p class="dim">Yoldadır: ${brief(o)}, ${o.w} həftə</p>`).join('')}</div><div class="row">${btn('mto', 'Buraya qoşun göndər', p, 'go gr')}${u ? btn('mfrom', 'Buradan göndər', p, 'gr') : ''}</div>`; };
const deployT = () => `<div><h3>Ordunun yerləşməsi</h3><small>Ehtiyat ordu hər yerə hücuma və köməyə gedir. Rayonlardakı qoşunu da istənilən döyüşə çağıra bilərsiniz. Qoşun duran rayon müdafiədə üstünlük alır.</small>${[-1, ...Object.keys(S.st).map(Number).sort((a, b) => S.st[b].men - S.st[a].men)].map(p => `<div class="item"><div><h3>${esc(pnm(p))}</h3><small>${brief(E.pool(p))}</small></div>${btn('mfrom', 'Göndər', p)}</div>`).join('')}${S.mv.map(o => `<div class="item"><div><h3>${esc(pnm(o.f))} → ${esc(pnm(o.t))}</h3><small>${brief(o)}</small></div><b>${o.w} həftə</b></div>`).join('')}</div>`;
const pactB = o => { const x = E.pactInfo(o); if (x.no) return btn('pact', 'İttifaq', o, '', 1); return `<div class="row">${btn('pact', x.cost ? `İttifaq, ${usd(x.cost)}` : 'İttifaq bağla', o, 'go', S.m.cash < x.cost)}${x.cost ? btn('env', x.env ? `Elçi: ${x.env} həftə` : `Elçi, pulsuz, ${x.w} həftə`, o, x.env ? 'on' : '', x.env ? `Elçi yoldadır, ${x.env} həftə qalıb` : 0) : ''}</div>`; };
const pactS = o => { const x = E.pactInfo(o); return x.no || (x.cost ? 'Hədiyyə ilə dərhal, elçi ilə pulsuz razı olur' : 'Pulsuz razıdır') + (x.rs.length ? `. Təsir edir: ${x.rs.join(', ')}` : ''); };
const allyT = () => { // müttəfiqlər və ittifaqa uyğun ölkələr
  const L = rankL().filter(([o]) => o !== S.me && !E.vas(o) && E.allied(o, S.me)), foes = E.foesOf(S.me), near = new Set([S.me, ...foes].flatMap(o => E.neighbors(o))), C = rankL().filter(([o, p]) => o !== S.me && near.has(o) && !E.allied(o, S.me) && !foes.includes(o) && p > E.power(S.me) * .1).map(([o, p]) => [o, p, E.pactInfo(o)]).filter(x => !x[2].no).sort((a, b) => (a[2].cost <= S.m.cash ? 0 : 1) - (b[2].cost <= S.m.cash ? 0 : 1) || b[1] - a[1]).slice(0, 5);
  return `<div><h3>Müttəfiqlər</h3><small>Müttəfiq həm hücumda, həm müdafiədə sizinlə vuruşur. Pul verib dərhal, ya da elçi göndərib pulsuz ittifaq bağlayın. Başqa ölkə üçün xəritədə ona toxunun.</small>${L.slice(0, 6).map(([o, p]) => `<div class="item"><div><h3>${esc(E.nm(o))}</h3><small>Güc ${pw(p)}, müttəfiqinizdir</small></div>${btn('see', 'Bax', o)}</div>`).join('')}${L.length > 6 ? `<small>Daha ${L.length - 6} müttəfiqiniz var.</small>` : ''}${C.map(([o, p]) => `<div class="item"><div><h3>${esc(E.nm(o))}</h3><small>Güc ${pw(p)}. ${pactS(o)}</small></div></div>${pactB(o)}`).join('') || (L.length ? '' : '<p>Yaxınlıqda ittifaqa hazır ölkə yoxdur.</p>')}</div>`; };
const vasRow = v => { const d = E.vasDrift(v); return `<div class="buy"><div class="item"><div><h3>${esc(E.nm(v.o))}</h3><small>Həftədə +${usd(E.vasPay(v))}. Sədaqət ${nf(v.l)}%, <span class="${d < 0 ? 'bad' : 'good'}">${d < 0 ? 'azalır' : 'artır'}</span>${v.l < 15 ? '. <span class="bad">Üsyan edə bilər!</span>' : ''}</small></div>${btn('vfree', 'Azad et', v.o)}</div><div class="row">${['Yüngül', 'Orta', 'Ağır'].map((t, i) => btn('vrate', `${t} ${nf(E.RATE[i] * 100)}%`, v.o + ' ' + i, 'gr' + (v.r === E.RATE[i] ? ' on' : ''))).join('')}</div>${btn('aid', `Yardım, ${usd(E.aidCost(v.o))}: sədaqət +15%`, v.o, '', S.m.cash < E.aidCost(v.o))}</div>`; };
const vasT = () => { // xərac verənlər və bağlana bilənlər
  const V = S.vas.filter(v => E.vas(v.o)), C = E.neighbors(S.me).filter(o => !E.warWith(o, S.me)).map(o => [o, E.vasInfo(o)]).filter(x => !x[1].no).sort((a, b) => b[1].pay - a[1].pay).slice(0, 5);
  return `${S.lord ? `<div class="buy"><h3>Siz ${esc(E.nm(S.lord.o))} ölkəsinə xərac verirsiniz</h3><small>Həftədə ${usd(E.budget().lp)}. O, torpağınıza toxunmur. Pulunuz 4 həftə mənfi qalsa, hücum edəcək.</small>${btn('lst', E.lordFree() ? 'Xəracı dayandır, müstəqil ol' : 'Xəracı dayandır (müharibə olacaq)', '', E.lordFree() ? 'go' : '')}</div>` : ''}<div style="display:grid;gap:10px"><h3>Xərac verən ölkələr</h3><small>Zəif qonşu qorxudan, məğlub düşmən sülh üçün xərac verir. Onlar döyüşdə sizə kömək edir, sizə hücum etmir. Xərac ağır olanda sədaqət düşür və üsyan başlayır.</small>${V.map(vasRow).join('')}${C.map(([o, x]) => `<div class="item"><div><h3>${esc(E.nm(o))}</h3><small>Güc ${pw(E.power(o))}. Həftədə +${usd(x.pay)} verəcək</small></div>${btn('vas', 'Xəraca bağla', o, 'go')}</div>`).join('') || (V.length ? '' : '<p>Qonşularınız hələ xərac verməyə razı deyil: gücləri sizinkinin 40%-dən az olmalıdır.</p>')}</div>`; };
const tblH = r => r.map(([h, t]) => `<div><h3>${h}</h3><p>${t}</p></div>`).join('');
/* ---------- ölkənin ordusu ---------- */
const catSum = (a, c) => Object.entries(a.eq).reduce((s, [k, n]) => TYPES[k].cat === c ? s + n : s, 0);
function armyT(a, b) { // b verilsə, yanında sizin ordunuz
  const row = (n, x, y, c = '') => `<tr class="${c}"><td>${n}<td>${x}${b ? `<td>${y}` : ''}`, hd = b ? '<tr><th><th>Onlar<th>Siz' : '', C = Object.keys(CATS).filter(c => c !== 'inf' && (catSum(a, c) || (b && catSum(b, c)))), K = [...new Set([...Object.keys(a.eq), ...(b ? Object.keys(b.eq) : [])])].sort((x, y) => Object.keys(CATS).indexOf(TYPES[x].cat) - Object.keys(CATS).indexOf(TYPES[y].cat));
  return `<table class="${b ? 'cmp' : ''}">${hd}${row('Əsgər', num(a.men), b && num(b.men))}${C.map(c => row(CATS[c], nf(catSum(a, c)), b && nf(catSum(b, c)))).join('')}</table>${K.length ? `<details id="dty"><summary>Hər növ ayrıca</summary><table class="${b ? 'cmp' : ''}">${hd}${K.map(k => row(TYPES[k].name, nf(a.eq[k]), b && nf(b.eq[k]))).join('')}</table></details>` : ''}`;
}
function wlist() {
  const q = wq.toLocaleLowerCase('az'), A = rankL().map(([o, p]) => { if (ws === 'pw') return [o, p]; const a = E.army(o); return [o, ws === 'men' ? a.men : catSum(a, ws)]; }).sort((a, b) => b[1] - a[1]).map((x, i) => [...x, i]), L = A.filter(x => q ? E.nm(x[0]).toLocaleLowerCase('az').includes(q) : wall || x[2] < 30 || x[0] === S.me);
  return L.map(([o, v, i]) => `<button data-a="see" data-v="${o}" class="${o === S.me ? 'me' : ''}"><span>${i + 1}. ${esc(E.nm(o))}</span><b>${ws === 'pw' ? pw(v) : num(v)}</b></button>`).join('') + (L.length ? '' : '<p>Belə ölkə yoxdur.</p>') + (!q && !wall && A.length > 30 ? btn('wall', `Bütün ${A.length} ölkəni göstər`) : '');
}
const rels = o => { const w = E.warWith(S.me, o), t = S.p[o], al = E.allied(o, S.me);
  return `<div><h3>Münasibət: ${rel(t.rel)} (${nf(t.rel)})</h3>${E.treaty(o, S.me) ? `<p class="dim">Müqavilə: ${E.treaty(o, S.me)}</p>` : ''}<div class="bar"><i style="width:${(t.rel + 100) / 2}%"></i></div></div>
    ${E.vas(o) ? vasRow(E.vas(o)) : w ? '' : `<div class="row">${btn('aid', `Yardım, ${usd(E.aidCost(o))}`, o, '', S.m.cash < E.aidCost(o))}${btn('trade', S.trade.includes(o) ? 'Ticarəti dayandır' : 'Ticarət bağla', o, S.trade.includes(o) ? 'on' : '')}${S.pacts.includes(o) ? btn('pact', 'İttifaqı poz', o) : al ? '' : pactB(o)}</div>${al ? '' : `<small>İttifaq: ${pactS(o)}.</small>`}${al ? '' : (() => { const x = E.vasInfo(o); return `<div class="row">${btn('vas', `Xəraca bağla, həftədə +${usd(x.pay)}`, o, '', !!x.no)}</div>${x.no ? `<small>Xərac: ${x.no}.</small>` : ''}`; })()}<small>Yardım münasibəti 18 artırır. Ticarət üçün münasibət 10 olmalıdır. Müttəfiq döyüşünüzə qoşun göndərir.</small>`}`; };
function land(o) {
  const q = E.SC.pol[o], me = o === S.me, a = E.army(o), L = rankL(), r = L.findIndex(x => x[0] === o) + 1, w = E.warWith(S.me, o), k = me ? null : weakest(o), W = S.wars.filter(w => w.a === o || w.d === o).map(w => esc(E.nm(w.a === o ? w.d : w.a))), n = E.nukes(o), [t, c] = odds(E.power(S.me) / Math.max(.01, E.power(o)));
  return `<div><h2>${esc(q.name)}</h2><p class="dim">Gücünə görə ${r}-ci yer, ${E.provs(o).length} vilayət${W.length ? `. Müharibədədir: ${W.join(', ')}` : ''}</p></div>
    ${me ? '' : `<div class="duel"><div><span class="big">${pw(E.power(o))}</span><br><small>${esc(q.name)}</small></div><small>ümumi güc</small><div><span class="big">${pw(E.power(S.me))}</span><br><small>siz</small></div></div><b class="${c}">${t.split(',')[0].replace('Düşmən', 'Bu ölkə sizdən')}</b>`}
    <div><h3>Ordu</h3>${armyT(a, me ? null : E.army(S.me))}</div>
    ${tbl([['Döyüş keyfiyyəti', `${nf(a.q * 100)}%${me ? '' : `, sizdə ${nf(E.quality() * 100)}%`}`], ['Ruh yüksəkliyi', nf(a.mor) + '%'], ...(n ? [['Nüvə başlığı', nf(n)]] : []), ['Əhali', num(a.pop)], ['ÜDM', usd(a.gdp)]])}
    ${me ? '' : `<small>${E.SC.mod ? 'Əsgər sayı və hərbi xərc real statistikadan başlayır.' : 'Bu dövrün əsgər sayı təxminidir.'} Texnika sayı hərbi xərcə görə hesablanıb, dəqiq siyahı deyil.</small>
    ${k ? btn('attack', `${w ? 'Hücum et' : 'Müharibə elan et'}: ${esc(E.P(k[0])[0])}`, k[0], 'go') : `<small>Bu ölkəyə indi hücum etmək olmur: ${E.allied(o, S.me) ? 'ittifaqçınızdır' : 'sərhədiniz yoxdur və ya gəmi çatmır'}.</small>`}${rels(o)}`}`;
}
const SITEI = { baz: 'alverdən gəlir', far: 'ərzaq satışından gəlir', med: 'filiz və daş satışından gəlir', zav: 'mal istehsalından gəlir', lim: 'dəniz ticarətindən gəlir', seh: 'vilayətin ÜDM-i +10%, əsgər sayı +15%' };
let cityN = ''; document.addEventListener('input', e => { if (e.target.id === 'cn') cityN = e.target.value; });
const siteBtn = (p, k) => { const no = E.siteNo(p, k), o = E.siteOrd(p, k); return btn('site', o ? `${o.w} həftə` : E.siteLv(p, k) >= 3 ? 'Tam' : usd(E.siteCost(p, k)), `${p} ${k}`, '', !!no || S.m.cash < E.siteCost(p, k)); };
const sitesT = p => `<div><h3>Tikililər</h3>${E.sitesFor(p).map(k => { const l = E.siteLv(p, k); return `<div class="item"><div><h3>${k === 'seh' && S.sn[p] ? esc(S.sn[p]) + ' şəhəri' : E.siteName(k)}${l ? `, səviyyə ${l} / 3` : ''}</h3><small>Həftədə +${usd(E.siteInc(p, k))}, ${SITEI[k]}</small></div>${siteBtn(p, k)}</div>${k === 'seh' && !S.sn[p] ? `<label class="f">Yeni şəhərin adı<input id="cn" maxlength="24" value="${esc(cityN)}" placeholder="Yeni ${esc(E.P(p)[0])}"></label>` : ''}`; }).join('')}</div>`;
const bestT = () => { const O = S.m.ord.filter(o => o.s), L = E.siteBest(4); return `<div><h2>Gəlir gətirən yerlər</h2><small>Bazar, ferma, mədən, zavod və liman hər həftə pul verir. Yeni şəhər salmaq üçün xəritədə öz vilayətinizə toxunun.</small>${O.length ? `<p class="dim">Tikilir: ${O.map(o => `${esc(E.P(o.p)[0])}, ${o.s === 'seh' ? 'yeni şəhər' : E.siteName(o.s).toLocaleLowerCase('az')} (${o.w} həftə)`).join('; ')}</p>` : ''}${L.map(x => `<div class="item"><div><h3>${esc(E.P(x.p)[0])}: ${E.siteName(x.k)}</h3><small>Həftədə +${usd(x.i)}</small></div>${siteBtn(x.p, x.k)}</div>`).join('')}${L.length ? btn('sbulk', 'Pulun yarısına ən sərfəlilərini tik', '', 'go', S.m.cash * .5 < Math.min(...L.map(x => x.c))) : O.length ? '' : '<p>Bütün yerlər tikilib.</p>'}</div>`; };
const act_help = `<h2>Necə oynanır</h2>${tblH([['Bələdçi', 'Ekrandakı zolaq növbəti addımı deyir. «Göstər» lazım olan düyməni işıqlandırır, «Al» mükafatı və yığılan pulu xəzinəyə keçirir.'], ['Ölkəyə baxmaq', 'Xəritədə istənilən ölkəyə toxunun: ordusu sizinki ilə yanaşı görünür.'], ['Pul', '«Ölkə» bölməsində bazar, ferma, mədən və zavod tikin, ticarət bağlayın, turist çağırın. Qələbədən sonra qənimət də gəlir.'], ['Ordu', '«Əsgər» bölməsində muzdlu alın və ya öz əhalinizdən çağırın. «Texnika» bölməsində istehsal edin və ya başqa ölkədən alın.'], ['Rayonla başlamaq', 'Yeni kampaniyada «Rayon» və ya «Qəsəbə» seçin. Məğlub olsanız, eyni dünyada bir rayonla davam edə bilərsiniz.'], ['Qoşun göndərmək', 'Öz rayonunuza toxunub «Buraya qoşun göndər» basın, əsgər və texnika sayını özünüz yazın. Paytaxtı da oradan köçürə bilərsiniz.'], ['Hücum', '«Müharibə» bölməsində hədəf seçin. Döyüşdə «Hücum et» və ya «Cinahdan vur» basın. Döyüşün ortasında «Anlaşma» ilə danışıq apara bilərsiniz.'], ['Müttəfiq', '«Müharibə» bölməsində bir düyməyə basıb ittifaq bağlayın: müttəfiq döyüşə öz qoşunu ilə gəlir.'], ['Xərac', 'Zəif qonşunu və ya məğlub düşməni xəraca bağlayın: hər həftə pul verir və döyüşdə kömək edir. Sədaqəti düşəndə üsyan edir. Güclü qonşu da sizdən xərac istəyə bilər: versəniz toxunmur, verməsəniz sizi fəth etməyə çalışır.'], ['Müdafiə', 'Qonşular özləri də hücum edə bilər. Ticarət və ittifaq bunun qarşısını alır. Sərhəddə istehkam tikin. Düşmən gələndə səngər qazıb bayrağı qoruyun.'], ['Qələbə', 'Dünya hərbi gücünün 50%-ni toplayın. Düşmən zəifləyəndə «Müharibə» bölməsində sülh üçün torpaq tələb edin.']])}<div class="row">${btn('close', 'Aydındır', '', 'go')}</div>`;

/* ---------- ekranlar ---------- */
function head() {
  $('leg').hidden = !S; if (S) { const f = E.myWars().length, al = S.p.some((t, i) => i !== S.me && t.alive && (S.pacts.includes(i) || (E.treaty(i, S.me) && E.allied(i, S.me)))); $('leg').innerHTML = [['#d8392b', 'Siz'], ...(al ? [['#74b3a2', 'İttifaqçı']] : []), ...(S.vas.length ? [['#c98fb8', 'Xərac verən']] : []), ...(S.lord ? [['#7d5ba6', 'Xərac alan']] : []), ...(f ? [['#3f454c', 'Düşmən']] : [])].map(([c, n]) => `<span><i style="background:${c}"></i>${n}</span>`).join(''); }
  if (!S) { $('top').innerHTML = `<h1>Taleyin xəritəsi</h1><span class="dim hideS">İli və dövləti seç, ordunu yığ, vilayətləri tut</span>`; return; }
  const m = S.m, b = E.budget();
  $('top').innerHTML = `<h1>${esc(E.nm(S.me))}</h1><div class="st"><b class="${m.cash < 0 ? 'bad' : ''}">${usd(m.cash)}</b><span class="${b.net < 0 ? 'bad' : ''}">${b.net < 0 ? '' : '+'}${usd(b.net)} / həftə</span></div><div class="st"><b>${num(m.men)}</b><span>hərbçi</span></div><div class="st"><b>${pw(E.power(S.me))}</b><span>güc</span></div><div class="st hideS"><b>${nf(m.mor)}%</b><span>ruh yüksəkliyi</span></div><div class="st"><b>${date()}</b><span>${E.provs(S.me).length} vilayət</span></div>`;
}
/* ---------- bələdçi: tapşırıqlar, mükafatlar, növbəti addım ---------- */
const won = () => E.provs(S.me).filter(p => E.SC.own[p] !== S.me).length;
// [ad, şərt, izah, bölmə, göstəriləcək element]
const QU = [['Bir bina tikməyə başla', () => S.m.ord.some(o => o.b || o.s) || Object.keys(S.site).length || Object.values(S.m.bl).some(x => x), 'Bazar və ya ferma hər həftə pul gətirir', 'me', '[data-a=sbulk],[data-a=site]'],
  ['Əsgər çağır', () => S.m.ord.some(o => o.m) || S.m.coh.length, 'Vilayəti və yaşı seçin, sonra çağırın', 'men', '[data-a=recruit]'],
  ['Texnika istehsal et', () => S.m.ord.some(o => o.k), 'Güclü texnika döyüşdə itkini azaldır', 'eq', '[data-a=eq]'],
  ['Daimi istehsal qur', () => Object.values(S.m.auto).some(x => x), 'Siz oyunda olmayanda da ordu böyüyür', 'men', '[data-a=auto][data-v="men 1"]'],
  ['Turizm kampaniyası başlat', () => S.m.ad, '12 həftə gəlir artır', 'me', '[data-a=advert]'],
  ['İlk vilayəti tut', () => won(), 'Zəif qonşunu seçib hücum edin', 'war', '[data-a=attack]'],
  ['Bir dövləti məğlub et', () => S.won, 'Paytaxtını və vilayətlərini tutun', 'war', '[data-a=attack]'],
  ['Bir ölkə ilə ittifaq bağla', () => S.pacts.length, 'Müttəfiq döyüşdə qoşun göndərir', 'war', '[data-a=pact]'],
  ['Bir ölkəni xəraca bağla', () => S.vas.length, 'Hər həftə sizə pul ödəyəcək', 'war', '[data-a=vas]'],
  ['Bir istehkam tik', () => Object.values(S.forts).some(x => x), 'Sərhəd vilayətini qoruyur', 'war', '[data-a=fort]']];
const quest = n => { if (n < QU.length) return QU[n]; const k = 5 * (n - QU.length + 1); return [`${k} vilayət tut`, () => won() >= k, `Tutduğunuz: ${won()} / ${k}`, 'war', '[data-a=attack]']; };
const qGain = () => E.SC.pol[S.me].val * .04;
function rewards() { let n = 0; while (n < 20 && quest(S.m.quest + n)[1]()) n++; const x = E.box(); return { n, box: x.ok, cash: n * qGain() + (x.ok ? x.cash : 0) }; }
function nextStep() { // {t: başlıq, s: izah, b: düymə, hot}
  const m = S.m, go = (t, s, tb, el, l = 'Göstər') => ({ t, s, b: btn('gshow', l, tb + '|' + el, 'go') });
  if (S.ev) return { t: `${esc(E.nm(S.ev.e))} hücum edir!`, s: `${esc(E.P(S.ev.p)[0])} vilayətini qoruyun`, b: btn('raid', 'Qoru', '', 'go'), hot: 1 };
  if (S.dm) return { t: `${esc(E.nm(S.dm.o))} xərac istəyir!`, s: `Həftədə ${usd(E.dmPay())}. Cavab üçün ${Math.max(0, S.dm.t - S.week)} həftə qalıb`, b: btn('dmo', 'Cavab ver', '', 'go'), hot: 1 };
  if (S.of) return { t: S.of.k === 'vas' ? `Xərac verir: ${esc(E.nm(S.of.o))}` : `İttifaq istəyir: ${esc(E.nm(S.of.o))}`, s: S.of.k === 'vas' ? 'Sülh istəyir və hər həftə sizə pul verəcək' : 'Pulsuzdur, döyüşdə sizə kömək edəcək', b: `<div style="display:flex;gap:6px">${btn('ofy', 'Qəbul et', '', 'go')}${btn('ofn', 'Yox', '', '', 0).replace('<button', '<button style="min-width:52px"')}</div>`, hot: 1 };
  const r = rewards(); if (r.cash > 0) return { t: r.n && r.box ? 'Mükafat və xəzinə hazırdır!' : r.n ? 'Mükafat hazırdır!' : 'Xəzinə sandığı doldu!', s: r.n ? `Yerinə yetirdiniz: ${quest(m.quest)[0]}${r.n > 1 ? ` və daha ${r.n - 1}` : ''}` : 'Yığılan pulu götürün', b: btn('take', `Al<br><small>+${usd(r.cash)}</small>`, '', 'go'), hot: 1 };
  const net = E.budget().net; if (m.cash < 0 || (net < 0 && m.cash < -net * 12)) return !E.levyWait() && m.mor >= 50 ? go('Pul bitir!', 'Fövqəladə vergi yığın, ruh 12% düşür', 'me', '[data-a=levy]') : go('Pul bitir!', 'Hərbi büdcəni artırın və ya artıq qoşunu buraxın', 'me', '#share');
  const f = E.myWars().map(w => w.a === S.me ? w.d : w.a).find(f => !E.vasInfo(f).no); if (f !== undefined) return go(`${esc(E.nm(f))} zəifləyib`, 'Sülh üçün torpaq və ya xərac tələb edin', 'war', `[data-a=vas][data-v="${f}"]`);
  if (Object.values(m.inv).some(v => v.d >= 1) && m.ar === 0) return go('Zədəli texnika var', 'Təmir edin ki, döyüşə qayıtsın', 'eq', '[data-a=fixall]');
  const v = S.vas.find(v => v.l < 25); if (v) return go(`${esc(E.nm(v.o))} üsyan edə bilər`, 'Xəracı azaldın və ya yardım göndərin', 'war', `[data-a=vrate][data-v="${v.o} 0"]`);
  const q = quest(m.quest), T = { t: q[0], s: `${q[2]}. Mükafat ${usd(qGain())}`, b: btn('gshow', 'Göstər', q[3] + '|' + q[4]) }; if (m.quest === 0) return T;
  const c = E.siteBest(1)[0]; if (c && m.cash > c.c * 4 && m.cash > net * 20) return go('Pulunuz boş qalıb', 'Gəlir gətirən yerlər tikin', 'me', '[data-a=sbulk]'); return T;
}
let glow = null;
function guide() {
  const g = $('guide'), on = S && !S.over && store.gd !== 0 && tab !== 'new'; if (g.hidden === !!on) g.hidden = !on; if (!on || busy) return;
  const a = nextStep(), h = `<div><b>${a.t}</b><small>${a.s}</small></div>${a.b}`; if (g.dataset.h !== h) { g.dataset.h = h; g.innerHTML = h; } g.classList.toggle('hot', !!a.hot);
}
function glowOn() { document.querySelectorAll('.glow').forEach(x => x.classList.remove('glow')); if (!glow || performance.now() > glow.t) { glow = null; return; } const L = [...$('panel').querySelectorAll(glow.q)], x = L.find(x => !off(x)) || L[0]; if (x) x.classList.add('glow'); return x; }
const money = c => '$' + nf(c * 1e6), nice = x => { if (x < 10) return Math.floor(x); const d = 10 ** Math.floor(Math.log10(x)); return Math.floor(x / d * 2) / 2 * d; };
const rlab = r => `${num(F.n)} əsgər, ${usd(F.n * r.cost)}. Maaşı həftədə ${usd(F.n * E.mercInfo().wage)}`;
let sel1 = -1; // seçilmiş satıcı ölkə, -1 = ən ucuzu
function sellersT() { // xaricdən alış: kimdən
  const M = E.market(), c = {}; for (const k in M) for (const x of M[k]) (c[x.o] ??= { n: 0, w: x.w }).n++; const L = Object.keys(c).map(Number).sort((a, b) => (E.allied(b, S.me) - E.allied(a, S.me)) || S.p[b].rel - S.p[a].rel || c[b].n - c[a].n); if (!L.includes(sel1)) sel1 = -1;
  if (!L.length) return '<p>Hazırda sizə texnika satan ölkə yoxdur. Yardım göndərib münasibəti düzəldin və ya özünüz istehsal edin.</p>';
  return `<label class="f">Kimdən alırsınız?<select id="slr"><option value="-1">Ən ucuz satıcı</option>${L.map(o => `<option value="${o}" ${o === sel1 ? 'selected' : ''}>${esc(E.nm(o))}${E.allied(o, S.me) ? ', müttəfiq' : ''} (münasibət ${nf(S.p[o].rel)}, ${c[o].w} həftə)</option>`).join('')}</select></label><small>Münasibət yaxşı olanda qiymət düşür. Müharibədə olduğunuz ölkə sizə silah satmır.</small>${sel1 >= 0 ? `<div class="row">${btn('aid', `Yardım göndər, ${usd(E.aidCost(sel1))}`, sel1, '', S.m.cash < E.aidCost(sel1))}</div>` : ''}`;
}
const sname = s => E.scenario(s.y, s.reg).pol[s.me].name; let mode = 0, regP = -1; // mode: 0 ölkə, 1 rayon, 2 qəsəbə
const lostT = () => { const o = S.reg ? E.scenario(S.y).own[S.reg.p] : S.me, L = E.scenario(S.y).pol[o].pr.map(p => [p, E.P(p)[0]]).sort((a, b) => a[1].localeCompare(b[1], 'az')); return `<div class="buy"><h3>Bir yerdən yenidən qalxın</h3><p>Dünya olduğu kimi qalır. Vətəninizin bir rayonu və ya qəsəbəsi ilə başlayıb torpaqları geri alın.</p><label class="f">Haradan<select id="rbp">${L.map(([p, n]) => `<option value="${p}">${esc(n)} (${num(E.SC.pp[p])} nəfər)</option>`).join('')}</select></label><div class="row">${btn('reborn', 'Rayonla davam et', 0, 'go gr')}${btn('reborn', 'Qəsəbə ilə (çətin)', 1, 'gr')}</div></div>`; };
/* ---------- hesab, quraşdırma, köçürmə ---------- */
const regOpts = mine => { // yeni tutulanlar ayrıca qrupda, hər birinin yanında uyğun adam sayı
  const L = mine.map(p => [p, E.P(p)[0], E.recruitInfo({ ...F, reg: p }).pool]).sort((a, b) => a[1].localeCompare(b[1])), g = (t, X) => X.length ? `<optgroup label="${t}">${X.map(([p, n, k]) => `<option value="${p}" ${F.reg === p ? 'selected' : ''}>${esc(n)}: ${num(k)} nəfər</option>`).join('')}</optgroup>` : '', own = p => E.SC.own[p] === S.me;
  return `<option value="-1">Bütün vilayətlər: ${num(E.recruitInfo({ ...F, reg: -1 }).pool)} nəfər</option>${g('Yeni tutduqlarım', L.filter(x => !own(x[0])))}${g('Öz vilayətlərim', L.filter(x => own(x[0])))}`; };
const accT = () => { const u = Net.google() ? Net.user() : null, inst = typeof App !== 'undefined' && App.can(); return `<div class="buy"><h3>Hesab və telefon</h3>${Net.google() ? u ? `<p>${esc(u.name)}<br><small>${esc(u.mail)}</small></p><small>${cok ? 'Kampaniyalarınız bu hesabda saxlanılır. Başqa telefonda eyni hesabla daxil olub davam edin.' : 'Kampaniyalar yüklənir…'}</small><div class="row">${btn('gout', 'Hesabdan çıx')}</div>` : `<small>Daxil olsanız, oyununuz itmir və hər telefonda davam edir.</small><div class="row">${btn('gin', 'Google ilə daxil ol', '', 'go gr')}</div>` : ''}<div class="row">${inst || window.claude ? btn('inst', 'Telefona yüklə', '', 'go gr') : ''}${btn('xcp', 'Başqa yerdə davam et', '', 'gr')}</div></div>`; };
const b64 = u => { let s = ''; for (let i = 0; i < u.length; i += 8192) s += String.fromCharCode(...u.subarray(i, i + 8192)); return btoa(s); }, pipe = async (u, T) => new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(T)).arrayBuffer());
const HOME = 'https://elizadecavid778.github.io/taleyin-xeritesi/', linkT = u => `<input type="text" id="xu" readonly value="${esc(u)}" aria-label="Oyunun linki">`;
async function playUrl() { if (!S) return HOME; try { return HOME + '#' + (await xOut(store.cur)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); } catch { return HOME; } }
async function copyF(t, ok) { try { await navigator.clipboard.writeText(t.value); toast(ok); } catch { t.focus(); t.select(); let r = false; try { r = document.execCommand('copy'); } catch { } toast(r ? ok : 'Mətn seçildi: üstünə basıb saxlayın və «Kopyala» seçin'); } }
async function hashIn() { // linklə gələn kampaniya
  const h = location.hash; if (!h.startsWith('#TX1.')) return; history.replaceState(null, '', location.pathname + location.search);
  try { const id = await xIn(h.slice(1), 1); if (S) save(); S = null; open(id); setTimeout(() => toast('Kampaniya açıldı, davam edin'), 300); return 1; } catch { toast('Linkdəki kampaniya tam deyil. Linki yenidən kopyalayın', 1); }
}
async function xOut(id) { if (S) save(); const d = { slots: store.slots.filter(s => s.v === 2 && (!id || s.id === id)).slice(0, 30), xp: store.xp, wins: store.wins, nick: store.nick }; return 'TX1.' + b64(await pipe(new TextEncoder().encode(JSON.stringify(d)), new CompressionStream('deflate-raw'))); }
async function xIn(t, one) { // kod kənardan gəlir: yalnız gözlənilən formanı qəbul et
  t = t.replace(/\s/g, ''); t = t.slice(Math.max(0, t.indexOf('TX1.'))).replace(/-/g, '+').replace(/_/g, '/'); if (!t.startsWith('TX1.') || t.length > 4e6) throw 0; const d = JSON.parse(new TextDecoder().decode(await pipe(Uint8Array.from(atob(t.slice(4)), c => c.charCodeAt(0)), new DecompressionStream('deflate-raw')))), N = Number.isFinite;
  const L = (Array.isArray(d.slots) ? d.slots : []).filter(s => s && s.v === 2 && /^\w{1,40}$/.test(s.id) && [s.y, s.me, s.week, s.at, s.own, s.pwr].every(N) && s.m && Array.isArray(s.p) && Array.isArray(s.od) && ['', 'won', 'lost'].includes(s.over)).filter(s => { try { return !!sname(s); } catch { return false; } }); if (!L.length) throw 0;
  if (one) { const o = store.slots.find(s => s.id === L[0].id); if (o && L[0].week >= o.week) store.slots = store.slots.filter(s => s !== o); } // linkdəki daha irəlidirsə, onu götür
  for (const s of L) delete store.del[s.id]; const n = merge({ slots: L, xp: N(d.xp) ? d.xp : 0, wins: N(d.wins) ? d.wins : 0, nick: d.nick, del: {} }); persist(1); return one ? L[0].id : n;
}
const V = {
  new() {
    const sc = E.scenario(NY), l = sc.pol.map((q, i) => [i, E.scPower(sc, i)]).sort((a, b) => b[1] - a[1]), q = sc.pol[pick] || sc.pol[0], r = l.findIndex(x => x[0] === pick) + 1, e = k => q.est.includes(k) || mode ? ' (təxmin)' : ''; if (q.pr.length < 2) mode = 0; if (mode && !q.pr.includes(regP)) regP = q.pr.find(p => p !== q.cap) ?? q.pr[0]; const s1 = mode ? E.scenario(NY, { p: regP, t: mode - 1 }) : sc, i1 = mode ? s1.pol.length - 1 : pick, q1 = s1.pol[i1] || q;
    return `${store.slots.length ? `<div><h2>Kampaniyalarım</h2>${store.slots.map(s => { const n = sname(s); return `<div class="item"><div><h3>${esc(n)}, ${ys(s.y)}</h3><small>${ys(s.y + Math.floor(s.week / 52))}-ci il, ${s.own} vilayət, güc ${pw(s.pwr)}${s.over === 'lost' ? ', məğlub' : s.over === 'won' ? ', qalib' : ''}</small></div><div class="row">${s.over === 'lost' ? btn('rise', 'Rayonla davam', s.id, 'go') : btn('open', 'Davam', s.id, 'go')}${btn('del', 'Sil', s.id)}</div></div>`; }).join('')}</div>` : ''}
    ${accT()}
    <div><h2>Yeni kampaniya</h2><p class="dim">Hansı ildə başlayırsınız?</p></div>
    <div class="two"><label>İl<input type="number" id="yr" min="1" max="2026" value="${Math.abs(NY)}"></label><label>Era<select id="yera"><option value="1">bizim era</option><option value="-1" ${NY < 0 ? 'selected' : ''}>eramızdan əvvəl</option></select></label></div>
    <div class="chips">${[-323, 1200, 1400, 1492, 1650, 1783, 1914, 1919, 1938, 1960, 1994, 2026].map(y => btn('year', ys(y), y, y === NY ? 'on' : '')).join('')}</div>
    <small>${sc.mod ? 'Bugünkü sərhədlər və real statistika.' : `Xəritə: ${ys(sc.src)}-ci ilin sərhədləri${sc.src !== NY ? ' (mənbədə ən yaxın il)' : ''}. Köhnə dövrlərin rəqəmləri təxminidir.`}</small>
    <div><h3>Nə ilə başlayırsınız?</h3><div class="row">${['Ölkə', 'Rayon', 'Qəsəbə'].map((t, i) => btn('mode', t, i, 'gr' + (mode === i ? ' on' : ''), i && q.pr.length < 2)).join('')}</div>${mode ? `<small>${mode === 1 ? 'Bir rayon müstəqil olur. Kiçik ordu ilə başlayıb qonşu vilayətləri tutursunuz.' : 'Ən çətin başlanğıc: rayonun üçdə biri ilə başlayırsınız, qəsəbəniz zamanla böyüyür.'} İlk 20 həftə heç kim sizə hücum etmir.</small>` : ''}</div>
    ${mode ? `<label class="f">${esc(q.name)}: haradan başlayırsınız? Xəritədə də toxuna bilərsiniz<select id="rgp">${q.pr.map(p => [p, E.P(p)[0]]).sort((a, b) => a[1].localeCompare(b[1], 'az')).map(([p, n]) => `<option value="${p}" ${p === regP ? 'selected' : ''}>${esc(n)}</option>`).join('')}</select></label>` : ''}
    <div><h2>${esc(q1.name)}</h2><p class="dim">${mode ? esc(q.name) + ' ərazisindədir' : `Gücünə görə ${r}-ci yer, ${q.pr.length} vilayət`}</p></div>${kv([['əhali', num(q1.pop)], ['ÜDM', usd(q1.gdp)], ['hərbçi' + e('m'), num(q1.mil)], ['illik hərbi xərc' + e('s'), usd(q1.val)]])}
    ${btn('begin', `${esc(q1.name)} ilə başla`, '', 'go')}<div><h3>Ordusu</h3>${armyT(E.army(i1, s1))}<small>Texnika sayı hərbi xərcə görə hesablanıb, dəqiq siyahı deyil.</small></div><label class="f" for="q">Xəritədə toxunun və ya axtarın<input id="q" type="search" value="${esc(query)}" placeholder="Məsələn: ${NY > 1500 && NY < 1730 ? 'Səfəvilər' : 'Azərbaycan'}"></label><div class="list" id="ql">${plist(sc, l)}</div>
    <small>Mənbələr: Natural Earth (vilayətlər), Historical Basemaps (tarixi sərhədlər, GPL-3.0), Our World in Data, Dünya Bankı, SIPRI. Vilayətlər bugünkü bölgüyə əsaslanır, bəziləri birləşdirilib.</small>`;
  },
  me() {
    const m = S.m, b = E.budget(), x = E.box();
    return `<div><h2>Pul</h2>${tbl([['Hərbi büdcə', '+' + usd(b.tax)], [`${E.year() < 1850 ? 'Zəvvar və tacirlər' : 'Turizm'} (${num(b.tourists)} nəfər)`, '+' + usd(b.tur)], ['Ticarət müqavilələri', '+' + usd(b.trd)], ...(b.xr ? [['Xərac', '+' + usd(b.xr)]] : []), ['Tikililər', '+' + usd(b.site)], ['Texnikanın saxlanması', '−' + usd(b.up)], ['Maaşlar', '−' + usd(b.wage)], ...(b.lp ? [[`Verdiyiniz xərac (${esc(E.nm(S.lord.o))})`, '−' + usd(b.lp)]] : []), ...(b.int ? [['Kredit faizi', '−' + usd(b.int)]] : []), ['Həftəlik qalıq', `<span class="${b.net < 0 ? 'bad' : 'good'}">${usd(b.net)}</span>`]])}</div>
    <div><h3>Hərbi büdcə: ÜDM-in ${nf(m.share, 1)}%-i</h3><input type="range" id="share" min="0.5" max="35" step="0.5" value="${m.share}" aria-label="Hərbi büdcə"><small>Yüksək büdcə iqtisadi artımı və xalqın ruhunu azaldır. ÜDM: ${usd(b.G)}. Aqressivlik ${nf(S.agg)}/100 gəliri ${nf((1 - b.sanc) * 100)}% azaldır.</small></div>
    <div><div class="item"><div><h3>${E.year() < 1850 ? 'Qonaq dəvəti' : 'Turist kampaniyası'}</h3><small>${m.ad ? `Davam edir, ${m.ad} həftə qalıb` : '12 həftə turizm gəliri +70%. Müharibə turistləri qaçırır'}</small></div>${btn('advert', usd(E.adCost()), '', '', m.ad || m.cash < E.adCost())}</div>
    <div class="item"><div><h3>Kredit: ${usd(m.loan)}</h3><small>Hədd ${usd(E.loanMax())}, illik 10%</small></div><div class="row">${btn('loan', 'Götür', 1)}${btn('loan', 'Qaytar', -1, '', !m.loan)}</div></div>
    <div class="item"><div><h3>Ticarət: ${S.trade.length} / 8 müqavilə</h3><small>${S.trade.length ? S.trade.map(o => esc(E.nm(o))).join(', ') : 'Xəritədə ölkəyə toxunub müqavilə bağlayın'}</small></div></div></div>
    <div class="item"><div><h3>Xəzinə sandığı</h3><small>${x.ok ? 'Hər həftə dolur, 26 həftədə tam olur' : `${x.wait} həftəyə hazır olacaq`}</small></div>${btn('take', x.ok ? `Al, +${usd(x.cash)}` : 'Gözləyin', '', x.ok ? 'go' : '', !x.ok)}</div>
    <div class="item"><div><h3>Fövqəladə vergi</h3><small>${E.levyWait() ? `Yenidən yığmaq üçün ${E.levyWait()} həftə qalıb` : 'Pul dərhal gəlir, ruh yüksəkliyi 12% düşür'}</small></div>${btn('levy', '+' + usd(E.levyGain()), '', '', !!E.levyWait())}</div>
    ${bestT()}
    <details id="dbl"><summary>Dövlət binaları</summary>${m.ord.filter(o => o.b).map(o => `<p class="dim">${E.B[o.b][0]} tikilir, ${o.w} həftə qalıb</p><div class="bar"><i style="width:${100 - o.w / o.t * 100}%"></i></div>`).join('')}${Object.entries(E.B).map(([k, x]) => `<div class="item"><div><h3>${x[0]}, səviyyə ${m.bl[k]}</h3><small>Hər səviyyə: ${x[1]}</small></div>${btn('build', m.bl[k] >= 10 ? 'Tam' : usd(E.buildCost(k)), k, '', m.bl[k] >= 10 || m.cash < E.buildCost(k) || m.ord.some(o => o.b))}</div>`).join('')}</details>
    ${accT()}
    <div class="row">${btn('snd', Snd.on ? 'Səs açıqdır' : 'Səs bağlıdır', '', Snd.on ? 'on' : '')}${btn('mus', Snd.mus ? 'Musiqi açıqdır' : 'Musiqi bağlıdır', '', Snd.mus ? 'on' : '')}${btn('ar', m.ar === 0 ? 'Avtomatik təmir bağlıdır' : 'Avtomatik təmir açıqdır', '', m.ar === 0 ? '' : 'on')}</div>
    <div class="row">${btn('help', 'Necə oynanır')}${btn('gd', store.gd === 0 ? 'Bələdçi bağlıdır' : 'Bələdçi açıqdır', '', store.gd === 0 ? '' : 'on')}${btn('calm', S.calm ? 'Digər ölkələr döyüşmür' : 'Digər ölkələr də döyüşür')}${btn('menu', 'Kampaniyalarım və yeni oyun')}</div><small>${cok ? 'Oyun hesabınızda saxlanılır.' : 'Oyun bu brauzerdə saxlanılır.'} Bağlayanda da vaxt gedir: 20 dəqiqə = 1 həftə, ən çoxu 24 saat.</small>`;
  },
  men() {
    const mine = E.provs(S.me); if (F.reg >= 0 && !mine.includes(F.reg)) F.reg = -1; const m = S.m, r = E.recruitInfo(F), max = Math.floor(Math.min(r.pool, Math.max(0, m.cash) / r.cost)); F.n = clamp(F.n || Math.round(max / 4), 0, max);
    return `<div><h2>Əsgər</h2></div>${kv([['hərbçi', num(m.men)], ['döyüşə hazır', num(E.free())], ['orta keyfiyyət', nf(m.ql * 100) + '%'], ['yaralı', num(m.wnd.reduce((s, w) => s + w[0], 0))]])}${deployT()}
    ${(() => { const z = E.mercInfo(), hv = Math.floor(Math.min(z.left, Math.max(0, m.cash) / z.cost)), L = [...new Set([nice(z.left * .1), nice(z.left * .4)])].filter(n => n > 0 && n < z.left); return `<div class="buy"><h3>Muzdlu əsgər al</h3><small>Hazır təlimlidir, 1 həftəyə gəlir. Biri ${money(z.cost)}. Hazırda ${num(z.left)} nəfər var, sayı hər həftə artır.</small><div class="row">${L.map(n => btn('merc', `+${num(n)}<br><small>${usd(n * z.cost)}</small>`, n, 'gr', n > hv)).join('')}${btn('merc', `Ən çox: ${num(hv)}<br><small>${usd(hv * z.cost)}</small>`, hv, 'go gr', hv < 1)}</div>${hv < 1 ? `<small class="bad">${z.left < 1 ? 'Muzdlu qalmayıb, bir neçə həftə gözləyin.' : 'Pul çatmır.'}</small>` : ''}</div>`; })()}
    <div class="buy"><h3>Öz əhalinizdən çağır</h3><label class="f">Hansı vilayətdən<select id="reg" data-f="reg">${regOpts(mine)}</select></label>
    <div class="two"><label>Ən az yaş<select id="a0" data-f="a0">${ages(18, F.a1, F.a0)}</select></label><label>Ən çox yaş<select id="a1" data-f="a1">${ages(F.a0, 55, F.a1)}</select></label></div>
    <div class="two"><label>Xidmət<select id="vol" data-f="vol"><option value="1">Könüllü</option><option value="0" ${F.vol ? '' : 'selected'}>Məcburi çağırış</option></select></label><label>Təlim<select id="wk" data-f="wk">${[2, 4, 8, 12, 20, 30].map(w => `<option value="${w}" ${F.wk === w ? 'selected' : ''}>${w} həftə</option>`).join('')}</select></label></div>
    <p><b>${num(r.pool)}</b> uyğun adam var. Biri ${money(r.cost)}, keyfiyyət ${nf(r.ql * 100)}%.</p>${F.reg >= 0 && E.SC.own[F.reg] !== S.me ? '<small>Tutulmuş vilayətdir: əhali sizə öyrəşdikcə daha çox adam gəlir.</small>' : ''}
    <div class="row">${[.25, .5, 1].map(x => btn('rset', x === 1 ? 'Ən çox' : x * 100 + '%', x, 'gr' + (max && F.n === Math.floor(max * x) ? ' on' : ''), max < 1)).join('')}</div>
    <div class="two" style="align-items:end"><label>Əsgər sayı<input type="number" id="rnn" min="0" max="${max}" value="${F.n}" inputmode="numeric"></label><input type="range" id="rn" min="0" max="${max}" value="${F.n}" aria-label="Əsgər sayı" style="height:44px"></div><p id="rnl">${rlab(r)}</p>
    ${btn('recruit', 'Çağır və təlimə göndər', '', 'go', max < 1)}${max < 1 ? `<small class="bad">${r.pool < 1 ? 'Uyğun adam qalmayıb: yaşı genişləndirin və ya başqa vilayət seçin.' : 'Pul çatmır.'}</small>` : ''}
    <small>Uzun təlim keyfiyyəti artırır. Məcburi çağırış ucuzdur və çox adam verir, amma ruhu azaldır.</small></div>
    <div class="item"><div><h3>Daimi çağırış: ${num(m.auto.men || 0)} / həftə</h3><small>Oyunda olmayanda da işləyir (18–40 yaş, könüllü, 8 həftə təlim)</small></div><div class="row">${btn('auto', '−', 'men -1')}${btn('auto', '+', 'men 1')}</div></div>
    ${m.ord.some(o => o.m) ? `<div><h3>Təlimdə</h3>${tbl(m.ord.filter(o => o.m).map(o => [`${num(o.m)} nəfər, ${o.a[0]}–${o.a[1]} yaş${o.r >= 0 ? ', ' + esc(E.P(o.r)[0]) : ''}`, o.w + ' həftə']))}</div>` : ''}
    ${m.coh.length ? `<div><h3>Son buraxılışlar</h3>${tbl(m.coh.map(c => [`${num(c[1])} nəfər, ${c[2][0]}–${c[2][1]} yaş${c[3] >= 0 ? ', ' + esc(E.P(c[3])[0]) : ''}`, nf(c[4] * 100) + '%']))}</div>` : ''}${btn('dismiss', `10%-ni tərxis et (−${num(m.men * .1)})`)}`;
  },
  eq() {
    const m = S.m, y = E.year(), av = new Set(E.types(y)), all = [...new Set([...av, ...Object.keys(m.inv)])].filter(k => av.has(k) || m.inv[k].n + m.inv[k].d > 0), dm = all.filter(k => m.inv[k]?.d > 0);
    return `<div><h2>Texnika</h2><p class="dim">${ys(y)}-ci ildə mövcud olan silahlar. İllər keçdikcə yeniləri açılır.</p></div><div class="row">${btn('how', 'İstehsal et', 'make', how === 'make' ? 'on gr' : 'gr')}${btn('how', 'Xaricdən al', 'buy', how === 'buy' ? 'on gr' : 'gr')}</div><small>${how === 'make' ? 'Ucuzdur, zavodda bir neçə həftə çəkir.' : 'Bahadır, amma tez gəlir. Hər ölkənin satdığı silah və say fərqlidir.'}</small>${how === 'buy' ? sellersT() : ''}
    ${dm.length ? `<div class="quest"><h3>Zədəli texnika</h3><span>${dm.map(k => `${TYPES[k].name}: ${nf(m.inv[k].d)}`).join(', ')}</span>${btn('fixall', `Hamısını təmir et, ${usd(dm.reduce((s, k) => s + m.inv[k].d * E.repairCost(k), 0))}`, '', 'go')}</div>` : ''}
    ${Object.keys(CATS).filter(c => c !== 'inf' && all.some(k => TYPES[k].cat === c)).map(c => `<div><h3>${CATS[c]}</h3>${c === 'sea' ? '<small>Gəmilər dənizdən hücumda qoşun daşıyır.</small>' : ''}${all.filter(k => TYPES[k].cat === c).map(k => { const t = TYPES[k], v = m.inv[k] || { n: 0, d: 0 }, sl = how === 'buy' ? E.seller(k, sel1) : null, can = av.has(k) && (how === 'make' || sl), p = sl ? sl.c : E.cost(k, how), mx = Math.floor(Math.min(sl ? sl.n : 1e9, Math.max(0, m.cash) / p)), n = Math.min(sl ? sl.n : 1e9, Math.max(1, Math.round(E.SC.pol[S.me].val * .012 / p))), a = m.auto[k] || 0, q = m.ord.filter(o => o.k === k); return `<div class="item"><div><h3>${t.name}: ${nf(v.n)}</h3><small>${how === 'buy' ? sl ? `${esc(E.nm(sl.o))} satır: biri ${usd(p)}, ${sl.w} həftə, ${nf(sl.n)} ədəd var` : av.has(k) ? 'Satan yoxdur' : 'Artıq satılmır' : `Biri ${usd(p)}, ${t.weeks} həftə`}${can && mx < 1 ? '. <span class="bad">Pul çatmır</span>' : ''}${v.d ? `. Zədəli ${nf(v.d)}` : ''}${t.lift ? `. ${nf(t.lift)} əsgər daşıyır` : ''}${q.length ? `. Gəlir: ${nf(q.reduce((s, o) => s + o.n, 0))}, ${q[0].w} həftəyə` : ''}</small></div><div class="row">${can ? btn('eq', '+1', k + ' 1', '', m.cash < p) + (n > 1 ? btn('eq', '+' + nf(n), k + ' ' + n, '', m.cash < p * n) : '') + (how === 'buy' && mx > n ? btn('eq', '+' + nf(mx), k + ' ' + mx) : '') : ''}${v.d ? btn('fix', 'Təmir', k) : ''}</div>${av.has(k) && how === 'make' ? `<small>Daimi istehsal: ${nf(a)} / həftə</small><div class="row">${btn('auto', '−', k + ' -1', '', !a)}${btn('auto', '+', k + ' 1')}${v.n ? btn('sell', 'Sat', k) : ''}</div>` : ''}</div>`; }).join('')}</div>`).join('')}
    <div><h3>Modernləşdirmə</h3><small>Hər səviyyə həmin qoşun növünün gücünü 8% artırır.</small>${Object.keys(CATS).filter(c => c === 'inf' || (c !== 'sea' && all.some(k => TYPES[k].cat === c))).map(c => `<div class="item"><div><h3>${CATS[c]}, səviyyə ${m.mod[c]}</h3></div>${btn('modern', usd(E.modCost(c)), c, '', m.cash < E.modCost(c) || m.mod[c] >= 10)}</div>`).join('')}</div>`;
  },
  war() {
    const myS = p => { const a = E.attPool(p); return strength(E.myForce(a.men, a.eq)); };
    const ws = E.myWars(), oth = S.wars.filter(w => !ws.includes(w));
    return `<h2>Müharibə</h2>${S.ev ? `<div class="quest"><h3>${esc(E.nm(S.ev.e))} ${esc(E.P(S.ev.p)[0])} vilayətinə hücum edir!</h3>${btn('raid', 'Müdafiəyə qalx', '', 'go')}</div>` : ''}
    ${ws.length ? ws.map(w => { const f = w.a === S.me ? w.d : w.a, x = E.peaceInfo(f), L = E.provs(f), T = L.filter(p => !E.canAttack(p)).map(p => [p, E.P(p)[0]]); return `<div style="display:grid;gap:10px"><h3>${esc(E.nm(f))}: ${L.length} vilayət qalıb</h3><div class="duel"><div><span class="big">${pw(E.power(S.me))}</span><br><small>itkiniz ${num(w.a === S.me ? w.la : w.ld)}</small></div><small>${w.w} həftə</small><div><span class="big">${pw(E.power(f))}</span><br><small>itkisi ${num(w.a === S.me ? w.ld : w.la)}</small></div></div>${weakest(f) ? btn('attack', `Ən zəif yerə hücum et: ${esc(E.P(weakest(f)[0])[0])}`, weakest(f)[0], 'go') : ''}<p>Və ya özünüz seçin (yanında müdafiəçi sayı):</p><div class="row">${T.map(([p, n]) => [p, n, E.garrisonOf(p).men]).sort((a, b) => a[2] - b[2]).slice(0, 14).map(([p, n, m]) => btn('attack', `${esc(n)}${E.capOf(f) === p ? ' (paytaxt)' : ''}: ${num(m)}`, p)).join('') || '<small>Çatıla bilən vilayət yoxdur. Dənizdən hücum üçün gəmi lazımdır.</small>'}</div>${(() => { const c = E.cede(f).length; return c ? btn('demand', c >= L.length ? 'Tam təslim tələb et' : `Sülh tələb et: ${c} vilayət sizə keçsin`, f, 'go') : '<small>Düşmən zəiflədikcə sülh üçün torpaq verəcək: gücü sizinkinin 70%-dən az olmalıdır.</small>'; })()}${(() => { const v = E.vasInfo(f); return v.no ? `<small>Xərac: ${v.no}.</small>` : btn('vas', `Xəraca bağla və sülh et, həftədə +${usd(v.pay)}`, f, 'go'); })()}${btn('peace', x.ok ? `Sülh bağla${x.pay ? ', ' + usd(x.pay) : ''}` : 'Düşmən sülhə razı deyil', f, '', !x.ok)}</div>`; }).join('') : ''}
    ${ws.length ? '' : `<div><h3>Kimə hücum etmək olar?</h3>${E.neighbors(S.me).filter(o => !E.allied(o, S.me)).map(o => [o, weakest(o)]).filter(x => x[1]).sort((a, b) => a[1][1] - b[1][1]).slice(0, 8).map(([o, [p, g]]) => { const [t, c] = odds(myS(p) / g); return `<div class="item"><div><h3>${esc(E.nm(o))}</h3><small>Ən zəif vilayəti: ${esc(E.P(p)[0])}, ${num(E.garrisonOf(p).men)} əsgər. <span class="${c}">${t.split(',')[0]}</span></small></div>${btn('attack', 'Hücum', p)}</div>`; }).join('') || '<p>Hücum edə biləcəyiniz qonşu yoxdur.</p>'}</div>`}
    ${allyT()}
    ${vasT()}
    <div><h3>Müdafiə</h3><small>İstehkamlı vilayətdə daha çox səngər qazırsınız və itki azalır. Düşmən əvvəlcə zəif vilayətə hücum edir. Yandakı qiymət istehkamın növbəti səviyyəsidir.</small>${E.frontier().sort((a, b) => (S.forts[a] || 0) - (S.forts[b] || 0) || E.SC.pp[b] - E.SC.pp[a]).slice(0, 8).map(p => `<div class="item"><div><h3>${esc(E.P(p)[0])}</h3><small>İstehkam ${S.forts[p] || 0} / 5, qoşun ${num(E.pool(p).men)}</small></div><div class="row">${btn('mto', 'Qoşun', p)}${btn('fort', (S.forts[p] || 0) >= 5 ? 'Tam' : usd(E.fortCost(p)), p, '', (S.forts[p] || 0) >= 5 || S.m.cash < E.fortCost(p))}</div></div>`).join('') || '<p>Təhlükəli sərhədiniz yoxdur.</p>'}</div>
    <small>Paytaxtı və vilayətlərin yarısını alsanız, ölkə təslim olur.</small>${oth.length ? `<div><h3>Digər müharibələr</h3>${tbl(oth.map(w => [esc(E.nm(w.a)) + ' — ' + esc(E.nm(w.d)), w.w + ' həftə']))}</div>` : ''}<div><h3>Xronika</h3>${tbl(S.news.slice(0, 20).map(n => [esc(n[1]), `<small>${n[0]}-ci həftə</small>`]))}</div>`;
  },
  prov() {
    if (sel < 0) return V.war(); const p = E.P(sel), o = S.own[sel], q = E.SC.pol[o], BI = { field: 'düzənlik', steppe: 'çöl', desert: 'səhra', snow: 'qarlı', mount: 'dağlıq', jungle: 'cəngəllik' }[E.biome(sel)], lv = S.dev[sel] || 0;
    const seg = `<div class="seg">${btn('pv', 'Ölkə və ordu', 'land', pv === 'land' ? 'on' : '')}${btn('pv', 'Vilayət', 'prov', pv === 'land' ? '' : 'on')}</div>`; if (pv === 'land') return seg + land(o);
    let h = seg + `<div><h2>${esc(p[0])}</h2><p class="dim">${esc(q.name)}${E.capOf(o) === sel ? ', paytaxt' : ''}. Relyef: ${BI}</p></div>${kv([['əhali', num(E.SC.pp[sel])], ['ÜDM', usd(E.pgdp(sel))]])}`;
    if (o === S.me) return h + `${E.SC.own[sel] !== S.me ? `<p>Tutulmuş vilayət: iqtisadiyyatın ${nf((S.integ[sel] ?? .3) * 100)}%-i sizin üçün işləyir.</p>` : ''}${stationed(sel)}${(() => { const c = E.capOrd(); return E.capOf(S.me) === sel ? '<p class="good">★ Paytaxtınız: vilayətin gəliri 10% artıqdır, müdafiədə bütün ehtiyat ordu iştirak edir.</p>' : `<div class="item"><div><h3>Paytaxtı bura köçür</h3><small>${c ? `${esc(E.P(c.cp)[0])} vilayətinə köçürülür, ${c.w} həftə qalıb` : '4 həftə çəkir. Gəlir 10% artır, müdafiədə bütün ehtiyat ordu iştirak edir'}</small></div>${btn('mcap', usd(E.capCost()), sel, '', !!c || S.m.cash < E.capCost())}</div>`; })()}${sitesT(sel)}<div class="item"><div><h3>İnkişaf, səviyyə ${lv}</h3><small>Hər səviyyə vilayətin ÜDM-ini 6% artırır</small></div>${btn('dev', lv >= 8 ? 'Tam' : usd(E.devCost(sel)), sel, '', lv >= 8 || S.m.cash < E.devCost(sel))}</div><div class="item"><div><h3>İstehkam, səviyyə ${S.forts[sel] || 0} / 5</h3><small>Bu vilayətin müdafiəsində +1 səngər və daha az itki</small></div>${btn('fort', (S.forts[sel] || 0) >= 5 ? 'Tam' : usd(E.fortCost(sel)), sel, '', (S.forts[sel] || 0) >= 5 || S.m.cash < E.fortCost(sel))}</div>${btn('from', 'Buradan əsgər çağır', sel)}`;
    const w = E.warWith(S.me, o), no = E.canAttack(sel), g = E.garrisonOf(sel), nb = E.capOf(o) === sel ? E.nukeBlock(o) : 0;
    return h + `<div><h3>Vilayətin müdafiəsi</h3>${tbl([['Burada duran əsgər', num(g.here)], ['Hücumda köməyə gələn', num(g.men - g.here)], ['Cəmi müdafiəçi', num(g.men)], ...Object.entries(g.eq).map(([k, n]) => [TYPES[k].name, nf(n)]), ['Keyfiyyət', `${nf(g.q * 100)}% (sizdə ${nf(E.quality() * 100)}%)`], ...(g.h ? [['Kömək edən müttəfiqlər', g.h]] : [])])}</div>
    ${nb ? `<p class="bad">Nüvə dövlətinin paytaxtıdır. Almaq üçün ${nf(nb)} HHM sistemi lazımdır, yoxsa qələbə məcburi sülhlə bitəcək.</p>` : ''}${btn('attack', w ? 'Hücum et' : 'Müharibə elan et və hücum et', sel, 'go', !!no)}${no ? `<small>${no}.</small>` : ''}
    ${rels(o)}`;
  },
  world() {
    const sh = E.share() * 100;
    return `<div><h2>Dünya</h2><p>Dünya hərbi gücünün ${nf(sh, 1)}%-i sizdədir. 50%-ə çatan qalib gəlir. Xərac verənlərin gücünün yarısı da sizə sayılır.</p><div class="bar"><i style="width:${Math.min(100, sh * 2)}%"></i></div></div><label class="f" for="wq">Ölkəyə toxunun, ordusunu görün<input id="wq" type="search" value="${esc(wq)}" placeholder="Ölkə axtarın"></label><div class="chips">${[['pw', 'Güc'], ['men', 'Əsgər'], ...Object.entries(CATS).filter(([c]) => c !== 'inf' && E.types(E.year()).some(k => TYPES[k].cat === c))].map(([k, n]) => btn('ws', n, k, ws === k ? 'on' : '')).join('')}</div><div class="list" id="wl">${wlist()}</div>`;
  },
  fight: () => fightTab()
};
const ages = (a, b, v) => Array.from({ length: b - a + 1 }, (_, i) => `<option ${a + i === v ? 'selected' : ''}>${a + i}</option>`).join('');
const plist = (sc, l) => { const q = query.toLocaleLowerCase('az'); return l.map((x, n) => [...x, n]).filter(x => q ? sc.pol[x[0]].name.toLocaleLowerCase('az').includes(q) : !sc.pol[x[0]].tribe).slice(0, q ? 25 : 14).map(x => `<button data-a="pick" data-v="${x[0]}"><span>${x[2] + 1}. ${esc(sc.pol[x[0]].name)}</span><b>${pw(x[1])}</b></button>`).join('') || '<p>Bu ildə belə dövlət yoxdur.</p>'; };
const TABS = () => S ? [['me', 'Ölkə'], ['men', 'Əsgər'], ['eq', 'Texnika'], ['war', 'Müharibə'], ['world', 'Dünya'], ['fight', 'Döyüş']] : [['new', 'Kampaniya'], ['fight', 'Döyüş və onlayn']];
function render(force) {
  if (!ready) return; head(); guide(); const p = $('panel'), a = document.activeElement; if (!force && (busy || (a && p.contains(a) && /INPUT|SELECT/.test(a.tagName) && a.type !== 'range'))) return;
  if (!S && tab !== 'fight') tab = 'new'; const y = p.scrollTop, id = a?.id, op = [...p.querySelectorAll('details[open]')].map(d => d.id); p.innerHTML = (pk && S ? `<div class="quest"><h3>Qoşun hara getsin?</h3><span>Xəritədə öz vilayətinizə toxunun.</span>${btn('mstop', 'Ləğv et')}</div>` : '') + V[tab](); for (const i of op) if (i && $(i)) $(i).open = true; p.scrollTop = force === 1 ? 0 : y; if (id && p.contains($(id))) $(id).focus({ preventScroll: true });
  if (glow) glowOn(); const T = TABS(); $('tabs').style.gridTemplateColumns = `repeat(${T.length},1fr)`; $('tabs').innerHTML = T.map(([k, l]) => `<button data-a="tab" data-v="${k}" aria-pressed="${tab === k}">${l}${k === 'war' && S && E.myWars().length ? ' •' : ''}</button>`).join('');
}
const autoStep = k => k === 'men' ? Math.max(10, Math.round(E.SC.pol[S.me].mil * .001 / 10) * 10) : Math.max(1, Math.round(E.SC.pol[S.me].val * .0015 / E.price(k)));
function setYear(y) { y = Math.round(y) || 1; NY = clamp(y, -500, 2026); const sc = E.scenario(NY), az = sc.own[E.provsAZ ??= shp.findIndex((_, i) => E.P(i)[1] === 'AZE' && E.P(i)[7])]; pick = az; ownDirty = dirty = true; focus(pick); render(2); }

const act = {
  mto(v) { mvd = { f: -1, t: +v, men: 0, eq: {} }; moveD(); }, mfrom(v) { mvd = { f: +v, t: +v < 0 ? (S.own[sel] === S.me ? sel : E.frontier()[0] ?? E.provs(S.me)[0]) : -1, men: 0, eq: {} }; moveD(); },
  mall(v) { const s = E.pool(mvd.f); mvd.men = Math.floor(s.men * v / 100); mvd.eq = {}; for (const k in s.eq) mvd.eq[k] = Math.floor(s.eq[k] * v / 100); moveD(); }, mpick() { pk = 't'; closeD(); render(1); }, mstop() { pk = ''; mvd = null; render(1); },
  msend() { const M = mvd, e = E.move(M.f, M.t, M.men, M.eq); if (e) return toast(e, 1); mvd = null; closeD(); dirty = true; did('', `Qoşun yola düşdü: ${pnm(M.t)}`); },
  tab(v) { tab = v; dirty = true; render(1); }, year: v => setYear(+v), pick(v) { pick = +v; ownDirty = dirty = true; focus(pick); render(1); }, pv(v) { pv = v; dirty = true; render(1); }, ws(v) { ws = v; render(); }, wall() { wall = 1; render(); }, help() { dialog(act_help); }, see(v) { const c = E.capOf(v); sel = S.own[c] === +v ? c : E.provs(+v)[0]; pv = 'land'; focus(+v); tab = 'prov'; render(1); }, close() { closeD(); if (S && prep?.att && spd0) { spd = spd0; spd0 = 0; last = performance.now(); } prep = null; mvd = null; render(); },
  begin() { S = mode ? E.start(NY, pick, { p: regP, t: mode - 1 }) : E.start(NY, pick); S.m.cash *= 1 + Math.min(.5, store.xp * .05); store.cur = 'k' + Date.now(); tab = 'me'; sel = -1; spd = 1; ownDirty = dirty = true; save(1); size(); focus(S.me); render(1); toast(`${E.nm(S.me)}, ${ys(NY)}. Uğurlar!`); if (!store.hlp) { store.hlp = 1; persist(); act.help(); } },
  open: v => open(v), del(v) { const s = store.slots.find(s => s.id === v); dialog(`<h2>Kampaniya silinsin?</h2><p>${esc(sname(s))}, ${ys(s.y)}. Geri qaytarmaq olmayacaq.</p><div class="row">${btn('del2', 'Sil', v, 'go')}${btn('close', 'Saxla')}</div>`); }, del2(v) { store.slots = store.slots.filter(s => s.id !== v); store.del[v] = 1; if (store.cur === v) store.cur = null; persist(1); act.close(); render(1); },
  async gin() { const e = await Net.login(); if (e) toast(e, 1); else toast('Hesaba daxil oldunuz'); render(1); }, async gout() { if (S) save(1); await Net.logout(); toast('Hesabdan çıxdınız. Oyun bu cihazda qalır'); },
  /* telefona yükləmə: düymə hazır olan kimi canlanır, olmasa brauzerə uyğun addımlar */
  async inst() {
    const A = typeof App !== 'undefined' && App.can() ? App : null; if (A?.ready()) return void A.install(); const url = await playUrl(), k = A ? A.kind() : 'claude';
    const steps = { claude: ['Aşağıdakı linki telefonunuza göndərin (WhatsApp, e-poçt).', 'Linki telefonda Chrome (Android) və ya Safari (iPhone) ilə açın.', 'Oyunda «Telefona yüklə» düyməsinə basın.'], webview: ['Bu səhifə başqa tətbiqin içində açılıb, buradan yükləmək olmur.', 'Aşağıdakı düymə ilə Chrome-da açın və ya linki kopyalayıb brauzerə yapışdırın.', 'Orada «Telefona yüklə» düyməsinə basın.'], ios: ['Safari-də aşağıdakı «Paylaş» düyməsinə (yuxarı oxlu kvadrat) basın.', 'Siyahını aşağı çəkib «Ana ekrana əlavə et» (Add to Home Screen) seçin.', 'Yuxarıda «Əlavə et» (Add) basın.', 'Tətbiqin öz yaddaşı olur: kampaniyanı «Başqa yerdə davam et» ilə aparın.'], android: ['Yuxarıdakı düymə hələ aktiv deyilsə, 30 saniyə oynayıb yenidən basın.', 'Və ya brauzerin menyusunu (⋮) açın.', '«Ana ekrana əlavə et» və ya «Tətbiqi quraşdır» seçin, sonra «Quraşdır» basın.'], desk: ['Bu kompüterdir. Telefona yükləmək üçün linki telefonunuza göndərin və orada açın.', 'Kompüterə yükləmək üçün Chrome və ya Edge-də ünvan sətrinin sağındakı quraşdırma işarəsinə basın.'] }[k];
    dialog(`<h2>Telefona yükləmək</h2>${A ? `<div id="insb">${btn('inst2', 'İndi quraşdır', '', 'go', 'Brauzer hələ hazır deyil: aşağıdakı addımları edin')}</div>` : ''}<ol class="steps">${steps.map(x => `<li>${x}</li>`).join('')}</ol><div class="row">${k === 'webview' && /Android/.test(navigator.userAgent) ? `<a class="lnk go" href="intent://${esc(HOME.slice(8))}#Intent;scheme=https;package=com.android.chrome;end">Chrome-da aç</a>` : ''}${k === 'ios' || k === 'android' ? '' : btn('xsend', 'Linki göndər', '', 'go')}${btn('xlink', 'Linki kopyala')}${btn('close', 'Bağla')}</div>${linkT(url)}`);
  }, inst2() { closeD(); App.install(); },
  async xcp() { const url = await playUrl(); let c = ''; try { c = store.slots.length ? await xOut() : ''; } catch { }
    dialog(`<h2>Başqa yerdə davam et</h2>${S ? `<p><b>${esc(sname(S))}</b> bu linkin içində saxlanılır. Linki istənilən telefonda və ya brauzerdə açın, oyun qaldığınız yerdən davam edəcək.</p><div class="row"><a class="lnk go" target="_blank" rel="noopener" href="${esc(url)}">Brauzerdə aç</a>${btn('xsend', 'Telefona göndər', '', 'go')}${btn('xlink', 'Linki kopyala')}</div>${linkT(url)}<small>Link indiki vəziyyəti saxlayır. Sonra daha çox oynasanız, yenidən göndərin.</small>` : '<p>Bir kampaniyanı linklə aparmaq üçün əvvəl onu açın. Hamısını birdən aparmaq üçün aşağıdakı koddan istifadə edin.</p>'}
    <details ${S ? '' : 'open'}><summary>Bütün kampaniyalar, kodla</summary><div style="display:grid;gap:10px">${c ? `<label class="f">Bu cihazın kodu<textarea id="xo" rows="3" readonly>${esc(c)}</textarea></label><div class="row">${btn('xc', 'Kodu kopyala')}</div>` : ''}<label class="f">Başqa cihazın kodu və ya linki<textarea id="xi" rows="3" placeholder="Kodu və ya linki bura yapışdırın"></textarea></label><div class="row">${btn('xp', 'Kampaniyaları yüklə')}</div></div></details><div class="row">${btn('close', 'Bağla')}</div>`); },
  async xsend() { const u = $('xu').value; if (navigator.share) try { return await navigator.share({ title: 'Taleyin xəritəsi', url: u }); } catch (e) { if (e.name === 'AbortError') return; } act.xlink('Link kopyalandı. İndi onu özünüzə mesajla göndərin'); },
  async xlink(t) { copyF($('xu'), t || 'Link kopyalandı'); },
  xc() { copyF($('xo'), 'Kod kopyalandı'); },
  async xp() { try { const n = await xIn($('xi').value); if (S) save(); S = null; store.cur = null; persist(); closeD(); tab = 'new'; spd = 0; ownDirty = dirty = true; size(); render(1); toast(n ? `${n} kampaniya yükləndi` : 'Bu kampaniyalar artıq var'); } catch { toast('Kod düzgün deyil və ya tam kopyalanmayıb', 1); } },
  mcap: v => did(E.moveCap(+v), 'Paytaxt köçürülür, 4 həftəyə hazır olacaq'), mode(v) { mode = +v; dirty = true; render(1); }, merc(v) { const n = +v; did(E.merc(n), `${num(n)} muzdlu 1 həftəyə gəlir`); }, rset(v) { const r = E.recruitInfo(F); F.n = Math.floor(Math.floor(Math.min(r.pool, Math.max(0, S.m.cash) / r.cost)) * v); render(); },
  rise(v) { open(v); dialog(`<h2>${esc(E.nm(S.me))}</h2>${lostT()}${btn('menu', 'Geri')}`); }, reborn(v) { const e = E.reborn(+$('rbp').value, +v); if (e) return toast(e, 1); closeD(); tab = 'me'; sel = -1; spd = 0; F.reg = -1; F.n = 0; ownDirty = dirty = true; save(1); size(); focus(S.me); render(1); toast(`${E.nm(S.me)} müstəqildir. İlk 20 həftə heç kim hücum etmir`); },
  menu() { save(1); S = null; pk = ''; mvd = null; E.close(); store.cur = null; persist(); spd = 0; sel = -1; tab = 'new'; closeD(); ownDirty = dirty = true; size(); render(1); },
  hold() { if (spd || spd0) spd = spd0 = 0; else if (prep || FB?.mode === 'war') spd0 = spdL; else spd = spdL; if ($('hold')) $('hold').innerHTML = holdT(); },
  pp() { act.spd(spd ? 0 : spdL); }, spd(v) { spd = +v; if (spd) spdL = spd; spd0 = 0; last = performance.now(); if (S.ev && spd) raid(); render(); }, calm() { S.calm = !S.calm; did(); }, take() { const r = rewards(); if (!(r.cash > 0)) return toast('Hələ hazır mükafat yoxdur'); S.m.cash += r.n * qGain(); S.m.quest += r.n; if (r.box) E.boxTake(); did('', `+${usd(r.cash)} xəzinəyə keçdi`); }, gd() { store.gd = store.gd === 0 ? 1 : 0; persist(); render(); size(); },
  gshow(v) { const [t, ...q] = v.split('|'); glow = { q: q.join('|'), t: performance.now() + 5000 }; tab = t; dirty = true; render(1); const x = glowOn(); if (x) { x.closest('details')?.setAttribute('open', ''); x.scrollIntoView({ block: 'center' }); } else toast('Hazırda bunun üçün uyğun seçim yoxdur, bir az gözləyin'); setTimeout(glowOn, 5100); },
  site(v) { const [p, k] = v.split(' '), e = E.site(+p, k, cityN); if (!e && k === 'seh') cityN = ''; dirty = true; did(e, 'Tikinti başladı'); }, sbulk() { const r = E.siteBulk(); did(r.n ? '' : 'Pul çatmır', `${r.n} yer tikilir, ${usd(r.c)} xərcləndi`); }, levy: () => did(E.levy(), 'Vergi yığıldı'),
  build: v => did(E.build(v)), advert: () => did(E.advert(), 'Kampaniya başladı'), loan: v => did(E.loan(v * E.loanMax() / 4)), dev: v => did(E.develop(+v)), fort: v => did(E.fortify(+v), 'İstehkam gücləndirildi'), from(v) { F.reg = +v; F.n = 0; tab = 'men'; render(1); },
  recruit() { const n = F.n; F.n = 0; did(E.recruit(F, n), `${num(n)} əsgər təlimə göndərildi`); }, dismiss() { E.dismiss(Math.round(S.m.men * .1)); did(); },
  how(v) { how = v; render(); }, eq(v) { const [k, n] = v.split(' '); if (how === 'buy') { const x = E.seller(k, sel1); return did(E.importEq(k, +n, sel1), x && `${TYPES[k].name}: ${nf(+n)} ədəd, ${E.nm(x.o)}, ${x.w} həftəyə gəlir`); } did(E.order(k, +n, how)); }, fix: v => did(E.repair(v), 'Təmirə göndərildi, 2 həftəyə hazır olacaq'), fixall() { let e = ''; for (const k in S.m.inv) if (S.m.inv[k].d) e = E.repair(k); did(e, 'Təmirə göndərildi'); }, sell(v) { const n = Math.max(1, Math.round(S.m.inv[v].n * .1)); E.sell(v, n); did('', `${nf(n)} ədəd satıldı`); }, modern: v => did(E.modern(v)),
  auto(v) { const [k, d] = v.split(' '); S.m.auto[k] = Math.max(0, (S.m.auto[k] || 0) + d * autoStep(k)); did(); },
  vas(v) { const e = E.vassal(+v); ownDirty = dirty = true; if (!e) Snd.play('win'); did(e, `${E.nm(+v)} artıq sizə xərac verir`); }, vrate(v) { const [o, i] = v.split(' ').map(Number); did(E.vasRate(o, i), 'Xərac dəyişdi'); }, vfree(v) { did(E.vasFree(+v)); ownDirty = dirty = true; },
  dmo() { // düşmənin xərac tələbi
    const d = S.dm; if (!d) return; dmSeen = d.o + '_' + d.t; Snd.play('horn'); const w = E.warWith(d.o, S.me);
    dialog(`<h2>${esc(E.nm(d.o))} ${d.up ? 'xəracı artırır' : 'sizdən xərac tələb edir'}</h2><div class="duel"><div><span class="big">${pw(E.power(S.me))}</span><br><small>siz</small></div><small>güc</small><div><span class="big">${pw(E.power(d.o))}</span><br><small>${esc(E.nm(d.o))}</small></div></div>
    <p>İstədiyi məbləğ: <b>həftədə ${usd(E.dmPay())}</b> (hərbi büdcənizin ${nf(d.r * 100)}%-i).</p><p><b>Versəniz:</b> ${w ? 'müharibə dərhal bitir, ' : ''}torpağınıza toxunmayacaq, başqaları da sizə az hücum edəcək.</p><p><b>Verməsəniz:</b> sizi fəth etmək üçün hücuma keçəcək.</p><small>Ondan 10% güclü olanda xəracı müharibəsiz dayandıra bilərsiniz. Büdcə dəyişdikcə məbləğ də dəyişir.</small>
    <div class="row">${btn('dmy', 'Xərac verirəm', '', 'gr')}${btn('dmn', 'Vermirəm, vuruşacağam', '', 'go gr')}</div>${btn('close', 'Sonra cavab verərəm')}`); },
  dmy() { closeD(); ownDirty = dirty = true; did(E.dmYes(), 'Razılaşdınız: torpağınıza toxunmayacaq'); }, dmn() { closeD(); ownDirty = dirty = true; did(E.dmNo(), 'Tələbi rədd etdiniz: hücuma hazırlaşın'); },
  lst() { ownDirty = dirty = true; const f = E.lordFree(); did(E.lordStop(), f ? 'Artıq müstəqilsiniz' : 'Xərac dayandı: hücuma hazırlaşın'); }, ofy() { ownDirty = dirty = true; did(E.ofYes(), 'Təklif qəbul edildi'); }, ofn() { did(E.ofNo()); },
  env: v => did(E.envoy(+v), 'Elçi yola düşdü'), aid: v => did(E.aid(+v), 'Münasibət yaxşılaşdı'), trade: v => did(E.trade(+v)), pact(v) { const had = S.pacts.includes(+v); did(E.pact(+v), had ? 'İttifaq pozuldu' : `${E.nm(+v)} ilə ittifaq bağlandı`); ownDirty = dirty = true; }, peace(v) { did(E.peace(+v)); dirty = true; }, demand(v) { const e = E.demand(+v); ownDirty = dirty = true; if (!e) Snd.play('win'); did(e); finish(); }, snd() { Snd.toggle(); sndB(); render(); }, mus() { Snd.toggleMus(); render(); }, ar() { S.m.ar = S.m.ar === 0 ? 1 : 0; did(); }, raid: () => raid(), attack: v => prepare(+v)
};
document.addEventListener('click', e => { // pəncərə barmağın altında açılıbsa: Dur-a basılıbsa vaxtı saxla, qalan düymələrə keçirmə
  if (!$('modal').hidden && performance.now() - autoAt < 450) { e.stopPropagation(); e.preventDefault(); const r = $('play').getBoundingClientRect(); if ((spd || spd0) && e.clientX >= r.left - 12 && e.clientX <= r.right + 12 && e.clientY >= r.top - 12 && e.clientY <= r.bottom + 12) act.hold(); return; }
  const b = e.target.closest('[data-a]'); if (b && off(b)) return toast(b.dataset.why || whyOff(b.dataset.a, b.dataset.v), 1); if (b) { const a = b.dataset.a; Snd.play(['aid', 'trade', 'eq', 'advert', 'loan', 'levy', 'take', 'modern', 'sell', 'abuy', 'fixall', 'fix'].includes(a) ? 'coin' : ['site', 'sbulk', 'build', 'dev', 'fort'].includes(a) ? 'build' : a === 'fgo' ? 'horn' : 'click'); act[a]?.(b.dataset.v); } });
// böyük «Dur / Davam» düyməsi: xəritədə və döyüşdə eynidir, klaviaturada boşluq düyməsi
const playB = (b, run) => { const h = run ? '<i>❚❚</i>Dur' : '<i>▶</i>Davam'; if (b.dataset.h !== h) { b.dataset.h = h; b.innerHTML = h; b.classList.toggle('stop', !run); } };
addEventListener('keydown', e => { if (e.code !== 'Space' || e.repeat || /INPUT|SELECT|TEXTAREA|SUMMARY/.test(e.target.tagName) || !$('modal').hidden) return; const b = $('fight').hidden ? $('play') : $('fplay'); if (b.hidden || b.parentNode.hidden) return; e.preventDefault(); e.target.blur?.(); b.click(); });
const sndB = () => document.querySelectorAll('.snd').forEach(b => b.classList.toggle('off', !Snd.on));
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('modal').hidden) $('modal').querySelector('[data-a=close],[data-a=fstay]')?.click(); });
document.addEventListener('input', e => {
  const t = e.target; if (t.id === 'q') { query = t.value; const sc = E.scenario(NY); $('ql').innerHTML = plist(sc, sc.pol.map((q, i) => [i, E.scPower(sc, i)]).sort((a, b) => b[1] - a[1])); }
  if (t.dataset.mv && mvd) { const k = t.dataset.mv, v = clamp(Math.floor(+t.value || 0), 0, +t.max); if (k === 'men') mvd.men = v; else mvd.eq[k] = v; for (const x of $('modal').querySelectorAll(`[data-mv="${k}"]`)) if (x !== t) x.value = v; else if (+t.value > +t.max) t.value = v; }
  if (t.id === 'wq') { wq = t.value; $('wl').innerHTML = wlist(); }
  if (t.id === 'share') { S.m.share = +t.value; t.parentNode.querySelector('h3').textContent = `Hərbi büdcə: ÜDM-in ${nf(+t.value, 1)}%-i`; head(); }
  if (t.id === 'rn' || t.id === 'rnn') { F.n = clamp(Math.floor(+t.value) || 0, 0, +$('rn').max); $('rnl').textContent = rlab(E.recruitInfo(F)); $(t.id === 'rn' ? 'rnn' : 'rn').value = F.n; }
});
document.addEventListener('change', e => {
  const t = e.target; if (t.id === 'rnn') { t.blur(); return render(2); } if (t.id === 'slr') { sel1 = +t.value; t.blur(); return render(2); } if (t.id === 'rgp') { regP = +t.value; t.blur(); dirty = true; return render(2); } if (mvd && (t.id === 'mvf' || t.id === 'mvt')) { mvd[t.id === 'mvf' ? 'f' : 't'] = +t.value; return moveD(); } if (t.dataset.f) { F[t.dataset.f] = +t.value; F.n = 0; t.blur(); render(2); } if (t.id === 'yr' || t.id === 'yera') { const y = Math.abs(+$('yr').value) * +$('yera').value; t.blur(); setYear(y); } if (t.type === 'range' && S) { save(); render(); }
});
document.addEventListener('pointerdown', () => busy = true, true); for (const v of ['pointerup', 'pointercancel']) document.addEventListener(v, () => setTimeout(() => busy = false, 60), true);
let dmSeen = '';
function step() {
  const o = S.own.slice(); E.tick(); if (S.own.some((v, i) => v !== o[i])) ownDirty = true; dirty = true; if (S.week % 4 === 0) save(S.week % 12 === 0); if (S.ev) { Snd.play('horn'); raid(); } else if (S.dm && dmSeen !== S.dm.o + '_' + S.dm.t) act.dmo(); finish(); if (!$('modal').hidden) autoAt = performance.now(); render();
}
function finish() { if (!S.over || S.seen) return false; S.seen = 1; spd = 0; const w = S.over === 'won'; Snd.play(w ? 'win' : 'lose'); if (w) { store.wins++; store.xp += 2; } save(1); dialog(`<h2>${w ? 'Dünyanın ən güclüsü sizsiniz' : 'Dövlətiniz məğlub oldu'}</h2><p>${w ? 'Dünya hərbi gücünün yarısı sizdədir. Növbəti kampaniyaya 10% artıq büdcə ilə başlayacaqsınız.' : 'Daha güclü olan qazandı, amma hər şey bitməyib.'}</p>${w ? '' : lostT()}<div class="row">${w ? btn('close', 'Oynamağa davam et') : ''}${btn('menu', 'Yeni kampaniya', '', w ? 'go' : '')}</div>`); return true; }
let ferr = 0;
function frame(t) {
  requestAnimationFrame(frame); try { draw1(t); } catch (e) { if (ferr++ < 3) console.error(e); } // bir səhv xəritəni söndürməsin
}
function draw1(t) {
  Snd.music($('fight').hidden ? (S ? 'map' : '') : FB?.b && !FB.b.win && !FB.deploy && !FB.pause ? 'war' : '');
  if (S) { playB($('play'), !!spd); for (const b of $('pace').querySelectorAll('[data-v]')) b.classList.toggle('on', spd === +b.dataset.v); } $('pace').hidden = !S || !!S.over; if (!$('modal').hidden || !$('fight').hidden) grace = t + 1500;
  if (!$('fight').hidden) fightFrame(t); else { if (S && spd && $('modal').hidden && t > grace && t - last > 1200 / spd) { last = t; step(); } if (dirty) { dirty = false; drawMap(); } drawOver(t); }
}
addEventListener('pagehide', () => S && save()); document.addEventListener('visibilitychange', () => { if (document.hidden && S) save(1); });
async function need(src, ok) { // fayl yüklənməyibsə, yenidən cəhd et
  for (let i = 0; !ok() && i < 4; i++) { await new Promise(r => setTimeout(r, i * 700)); await new Promise(r => { const s = document.createElement('script'); s.src = src + (i ? '?r=' + i : ''); s.onload = s.onerror = r; document.head.append(s); }); } if (!ok()) throw new Error(src);
}
async function boot() {
  await need('sound.js', () => typeof Snd !== 'undefined'); sndB(); await need('net.js', () => typeof Net !== 'undefined'); await need('battle.js', () => typeof Battle !== 'undefined'); await need('fight.js', () => typeof fightInit !== 'undefined');
  const get = async (u, w) => { const r = await fetch(u); if (!r.ok) throw r.status; const rd = r.body.getReader(), ch = []; let n = 0; for (; ;) { const { done, value } = await rd.read(); if (done) break; ch.push(value); n += value.length; $('load').textContent = `${w}: ${nf(n / 1024)} KB`; } return JSON.parse(await new Blob(ch).text()); };
  const w = await get('world.json', 'Xəritə yüklənir'), e = await get('eras.json', 'Tarix yüklənir'); E.init(w, e); buildMap(w); ready = true; $('load').hidden = true;
  try { const s = JSON.parse(localStorage.getItem(KEY)); if (s?.slots) store = { ...store, ...s }; } catch { } if (!store.slots.length) migrate();
  size(); const viaLink = await hashIn(); if (viaLink) dirty = true; else if (store.cur && store.slots.some(s => s.id === store.cur && s.over !== 'lost')) open(store.cur); else setYear(2026); document.fonts?.ready.then(() => dirty = true); fightInit(); requestAnimationFrame(frame);
  addEventListener('hashchange', hashIn);
  Net.on(w => { if (w === 'cloud') { cok = 0; cloudLoad().then(() => render()); } else if (w === 'out') { cok = 0; render(); } else netEvent(); }); Net.init();
}
new ResizeObserver(size).observe(st);
addEventListener('DOMContentLoaded', () => boot().catch(e => { console.error(e); $('load').textContent = 'Xəritə yüklənmədi. İnterneti yoxlayıb səhifəni yeniləyin.'; }));
