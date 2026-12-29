/* Canlı xəritə və dost otağı. Hər vilayət 5 real qəsəbədən ibarətdir: hamısını alan oyunçu qonşu vilayətə keçir.
   Server yoxdur: hər oyunçu yalnız öz sənədini yazır, yerin sahibi onu ən son tutandır. Vaxt real saatla hesablanır,
   ona görə canlı xəritə oyun bağlı olanda da davam edir. Dost otağında isə siz yox ikən hər şey dayanır. */
const Live = (() => {
  const H = 36e5, MAXL = 10, B = {
    ev: { n: 'Evlər', d: 'əhali həddi +30%', c: 90 }, baz: { n: 'Bazar', d: 'gəlir +20%', c: 120 }, kaz: { n: 'Kazarma', d: 'əsgər 15% tez hazır olur', c: 110 }, zav: { n: 'Silah zavodu', d: 'hücum gücü +6%', c: 160 }, qal: { n: 'Qala', d: 'müdafiə +20%', c: 130 }
  }, BK = Object.keys(B), LORD = ['Qara bəy', 'Boz qurd', 'Dəmir xan', 'Ağ şahin', 'Qoca aslan', 'Tufan bəy', 'Qızıl əjdaha', 'Gecə atlısı'];
  const cl = (x, a, b) => Math.max(a, Math.min(b, x)), hash = n => { let x = (n + 1) * 2654435761 >>> 0; x ^= x >>> 15; x = Math.imul(x, 2246822519) >>> 0; x ^= x >>> 13; return (x >>> 0) / 4294967296; };
  const K = (p, i) => p * 5 + i, pOf = k => Math.floor(k / 5), iOf = k => k % 5, name = k => E.towns(pOf(k))[iOf(k)], room = w => w.key !== 'dunya';
  const base = k => { const t = E.townOf(pOf(k), iOf(k))?.[3] || 600; return Math.round(cl(350 + 22 * Math.sqrt(t), 500, 5000)); };
  const capP = (k, x) => base(k) * (1 + .3 * x.b.ev), cost = (k, l) => Math.round(B[k].c * Math.pow(1.7, l)), time = l => 6e4 * Math.pow(1.6, l);
  const keys = w => Object.keys(w.pl).map(Number), lv = (w, b) => Math.max(0, ...keys(w).map(k => w.pl[k].b[b])), pop = w => keys(w).reduce((s, k) => s + w.pl[k].p, 0);
  const inc = w => keys(w).reduce((s, k) => s + w.pl[k].p * 1.2 * (1 + .2 * w.pl[k].b.baz), 0), rnd = w => (w.sd = (w.sd * 16807 + 11) % 2147483647) / 2147483647;
  const ctv = (w, k) => w.ct?.[k] || 0, ct = (w, k, n) => { (w.ct ??= {})[k] = ctv(w, k) + n; };
  const nb = p => { const L = E.P(p)[8]; if (L?.length) return L; const [, , x, y] = E.P(p), d = []; for (let i = 0; E.P(i); i++) if (i !== p) d.push([Math.hypot((E.P(i)[2] - x) * Math.cos(y / 57.3), E.P(i)[3] - y), i]); return d.sort((a, b) => a[0] - b[0]).slice(0, 3).map(q => q[1]); };
  const full = (w, p) => [0, 1, 2, 3, 4].every(i => w.pl[K(p, i)]), fin = w => w.f.length;
  // kompüterin rəqibləri: hər vilayətdə 2–3 bəy. Bitirdiyiniz vilayət çoxaldıqca güclənirlər
  const lord = k => { const p = pOf(k), n = 2 + (hash(p) > .5 ? 1 : 0), j = Math.floor(hash(k * 3 + 1) * n); return LORD[Math.floor(hash(p * 7 + 2) * 8 + j * 3) % 8]; };
  const botMen = (w, k, t) => { const f = base(k) * .085 * (.55 + .9 * hash(k * 5 + 3)) * (1 + .4 * fin(w)) * (1 + Math.min(1.5, Math.max(0, t - w.c) / H * .015)), h = w.hb[k]; return Math.max(8, Math.round(f - (h ? h[0] * Math.max(0, 1 - (t - h[1]) / (2 * H)) : 0))); };
  const defOf = (w, k) => (w.m * .5 + w.pl[k].p * .03) * (1 + .2 * w.pl[k].b.qal) * 1.15;
  const say = (w, s, t, bad) => { w.lg.unshift([t, s, bad ? 1 : 0]); w.lg.length = Math.min(14, w.lg.length); };
  const mk = (k, t, p, b) => ({ t, p: p ?? base(k) * .55, b: b || { ev: 0, baz: 0, kaz: 0, zav: 0, qal: 0 }, q: null });
  /* başlanğıc yeri təsadüfidir, amma başqa oyunçu varsa, çox vaxt onun yaxınlığına düşür ki, qarşılaşa biləsiniz */
  function spawn(key, V, t, R = Math.random) {
    const taken = V.own, near = [...new Set([...taken.keys()].map(pOf))]; let C = null; if (near.length && (key !== 'dunya' || R() < .75)) { const s = near[Math.floor(R() * near.length)], a = new Set([s, ...nb(s)]); for (const x of [...a]) for (const y of nb(x)) a.add(y); C = [...a]; }
    let N = 0; while (E.P(N)) N++; let k = -1; for (let i = 0; i < 400 && k < 0; i++) { const p = C && i < 200 ? C[Math.floor(R() * C.length)] : Math.floor(R() * N), q = K(p, Math.floor(R() * 5)); if (((E.P(p)[8]?.length && E.townOf(p, 4)) || i > 300) && !taken.has(q)) k = q; }
    return { key, c: t, at: t, on: t, m: 160, $: 600, tq: null, pl: { [k]: mk(k, t) }, f: [], a: [], sn: [], hb: {}, lg: [[t, `${name(k)} sizin ilk qəsəbənizdir`, 0]], b: t, sd: 1 + Math.floor(R() * 2e9), nx: t + 3 * H, cd: 0, out: 0 };
  }
  // vaxtı irəli apar: əhali və pul artır, tikili və təlim bitir, qonşu bəylər hücum edir
  function evolve(w, t, solo) {
    if (!(t > w.at)) return w; const gap = t - w.at; if (room(w) && gap > 9e4) { for (const k of keys(w)) if (w.pl[k].q) w.pl[k].q.e += gap; if (w.tq) w.tq.e += gap; w.nx += gap; w.cd += gap; for (const k in w.hb) w.hb[k][1] += gap; w.c += gap; w.at = t; return w; }
    const st = Math.max(6e4, gap / 500); let a = w.at, g = 0;
    while (a < t && g++ < 4000) {
      let n = Math.min(t, a + st); for (const k of keys(w)) { const q = w.pl[k].q; if (q && q.e > a && q.e < n) n = q.e; } if (w.tq && w.tq.e > a && w.tq.e < n) n = w.tq.e; if (!solo && w.nx > a && w.nx < n) n = w.nx; const h = (n - a) / H; w.$ += inc(w) * h;
      for (const k of keys(w)) { const x = w.pl[k], c = capP(k, x); if (x.p < c) x.p = Math.min(c, c / (1 + (c / Math.max(1, x.p) - 1) * Math.exp(-.5 * h))); if (x.q && x.q.e <= n) { x.b[x.q.k] = Math.min(MAXL, x.b[x.q.k] + 1); ct(w, 'bl', 1); if (!solo) say(w, `${name(k)}: ${B[x.q.k].n} hazırdır`, n); x.q = null; } }
      if (w.tq && w.tq.e <= n) { w.m += w.tq.n; ct(w, 'tr', w.tq.n); if (!solo) say(w, `${w.tq.n} əsgər hazırdır`, n); w.tq = null; }
      if (!solo && w.nx <= n) { raid(w, n); w.nx = n + (2 + 3 * rnd(w)) * H; } a = n;
    } w.at = t; return w;
  }
  function raid(w, t) { // kompüter hücumu: yalnız bitməmiş vilayətdə, son qəsəbəni almır
    const L = keys(w).filter(k => !full(w, pOf(k)) && t - w.pl[k].t > 6e5); if (!L.length || t - w.c < 2 * H) return; const k = L[Math.floor(rnd(w) * L.length)], p = pOf(k), e = [0, 1, 2, 3, 4].map(i => K(p, i)).filter(q => !w.pl[q]).sort((a, b) => botMen(w, b, t) - botMen(w, a, t))[0], n = botMen(w, e, t) * (.5 + .7 * rnd(w)), d = defOf(w, k);
    if (n > d && keys(w).length > 1) { delete w.pl[k]; w.m = Math.round(w.m * .85); say(w, `${lord(e)} ${name(k)} qəsəbəsini aldı`, t, 1); } else { const l = Math.round(Math.min(w.m * .1, n * .2)); w.m -= l; say(w, `${lord(e)} ${name(k)} qəsəbəsinə hücum etdi, dəf edildi. İtki: ${l}`, t); }
  }
  const num = (x, a, b, d = 0) => { x = +x; return Number.isFinite(x) ? cl(x, a, b) : d; };
  // başqa oyunçunun məlumatına etibar yoxdur: hər rəqəm yoxlanır
  function clean(w, now) {
    if (!w || typeof w !== 'object' || !w.pl || typeof w.pl !== 'object') return null; const o = { key: String(w.key || '').slice(0, 24), c: num(w.c, 0, now), at: num(w.at, 0, now, now), on: num(w.on, 0, now), m: num(w.m, 0, 1e8), $: num(w.$, 0, 1e13), tq: null, pl: {}, f: [], a: [], sn: Array.isArray(w.sn) ? w.sn.slice(-120).map(String) : [], b: num(w.b, 0, now), hb: {}, lg: [], sd: 1, nx: 9e15, cd: 0, out: w.out ? 1 : 0 }; let n = 0;
    for (const k in w.pl) { const x = w.pl[k], q = +k; if (!Number.isInteger(q) || q < 0 || !E.P(pOf(q)) || !x || n++ > 600) continue; const t = num(x.t, 0, 9e15); if (t > now + 6e4) continue; const b = {}; for (const j of BK) b[j] = Math.round(num(x.b?.[j], 0, MAXL)); o.pl[q] = { t, p: num(x.p, 1, 3e4, 1), b, q: null }; }
    if (Array.isArray(w.f)) o.f = w.f.filter(p => Number.isInteger(p) && E.P(p)).slice(0, 500); if (Array.isArray(w.a)) o.a = w.a.slice(-30).filter(r => r && typeof r.i === 'string' && typeof r.u === 'string').map(r => ({ i: r.i.slice(0, 20), u: r.u, k: Math.round(num(r.k, 0, 1e6)), w: r.w ? 1 : 0, l: num(r.l, 0, 1e8), t: num(r.t, 0, now) })); return o;
  }
  function parse(u, j, now) { try { const d = JSON.parse(j), w = {}; for (const k of Object.keys(d.w || {}).slice(0, 6)) { const c = clean(d.w[k], now); if (c) { c.key = k; w[k] = c; } } return { u: String(u), n: String(d.n || '').replace(/\s+/g, ' ').trim().slice(0, 24) || 'Komandir', w }; } catch { return null; } }
  function world(docs, key, me, myId) { // yer → sahib: ən son tutan
    const own = new Map(), P = []; for (const d of docs) if (d && d.u !== myId && d.w[key] && !d.w[key].out) { P.push(d); for (const k of keys(d.w[key])) { const t = d.w[key].pl[k].t, o = own.get(k); if (!o || t > o.t || (t === o.t && d.u > o.u)) own.set(k, { u: d.u, t, d }); } }
    if (me) for (const k of keys(me)) { const o = own.get(k); if (!o || me.pl[k].t >= o.t) own.set(k, { u: myId, t: me.pl[k].t }); } return { own, P };
  }
  function merge(w, docs, id, t) { // başqalarının mənə etdiyi hücumlar və əlimdən çıxan yerlər
    for (const d of docs) { const o = d && d.u !== id && d.w[w.key]; if (!o) continue; for (const r of o.a) if (r.u === id && !w.sn.includes(r.i)) { w.sn.push(r.i); w.sn = w.sn.slice(-120); if (r.t < (w.b || 0)) continue; const l = Math.round(Math.min(r.l, w.m * .6)); w.m -= l; say(w, r.w ? `${d.n} ${name(r.k)} qəsəbəsini sizdən aldı. İtki: ${l}` : `${d.n} ${name(r.k)} qəsəbəsinə hücum etdi, dəf etdiniz. İtki: ${l}`, r.t, r.w); } }
    const V = world(docs, w.key, w, id); for (const k of keys(w)) if (V.own.get(k).u !== id) delete w.pl[k]; if (!keys(w).length) w.out = 1; return world(docs, w.key, w, id);
  }
  const reach = (w, p) => keys(w).some(k => pOf(k) === p) || w.f.some(f => nb(f).includes(p));
  const online = (o, t) => t - o.on < 9e4;
  function foe(w, V, k, t) { // hədəfin müdafiəsi
    const o = V.own.get(k); if (o?.d) { const c = evolve(clean(o.d.w[w.key], t), t, 1); for (const a of [w.a, ...V.P.map(d => d.w[w.key].a)]) for (const r of a) if (r.u === o.u && !c.sn.includes(r.i) && r.t >= c.b) c.m -= Math.min(r.l, c.m * .6); return { n: o.d.n, u: o.u, d: defOf(c, k), w: c, x: c.pl[k], no: room(w) && !online(o.d.w[w.key], t) ? 'Bu oyunçu indi oyunda deyil: dost otağında yoxlar qorunur' : t - c.c < H ? 'Yeni oyunçudur: ilk 1 saat qorunur' : t - c.pl[k].t < 6e5 ? 'Bu yer yenicə tutulub: 10 dəqiqə qorunur' : '' }; }
    return { n: lord(k), d: botMen(w, k, t) * 1.1, bot: 1, no: '' };
  }
  const whyNo = (w, V, k, t) => { if (w.pl[k]) return 'Bu yer sizindir'; if (!reach(w, pOf(k))) return 'Əvvəl indiki vilayəti tam alın, sonra qonşu vilayətə keçin'; if (w.m < 20) return 'Ən azı 20 əsgər lazımdır'; if (t < w.cd) return `Qoşun dincəlir: ${Math.ceil((w.cd - t) / 1000)} saniyə`; return foe(w, V, k, t).no; };
  const force = (w, s) => Math.round(w.m * s) * (1 + .06 * lv(w, 'zav'));
  function attack(w, V, k, s, t, R = Math.random) {
    const e = whyNo(w, V, k, t); if (e) return { e }; const f = foe(w, V, k, t), n = Math.round(w.m * s), a = force(w, s) * (.88 + .24 * R()), win = a > f.d, l = Math.round(win ? n * cl(.65 * f.d / a, .05, .65) : n * cl(.45 + .3 * (1 - a / f.d), .45, .75)); w.m -= l; w.cd = t + 2e4; const p = pOf(k), r = { win, l, f }; w.c = Math.min(w.c, f.bot ? w.c : t - H);
    if (!f.bot) { w.a.push({ i: 'h' + t.toString(36) + Math.floor(R() * 1e6).toString(36), u: f.u, k, w: win ? 1 : 0, l: Math.round(f.w.m * (win ? .35 : cl(.25 * a / f.d, .05, .25))), t }); w.a = w.a.slice(-30); }
    if (win) { ct(w, 'tk', 1); const b = f.x ? Object.fromEntries(BK.map(j => [j, Math.max(0, f.x.b[j] - 1)])) : null; w.pl[k] = mk(k, t, f.x ? f.x.p * .85 : base(k) * .5, b); delete w.hb[k]; r.$ = Math.round(base(k) * .15 + (f.w ? f.w.$ * .1 : 0)); w.$ += r.$; say(w, `${name(k)} alındı (${f.n}). İtki: ${l}`, t); if (full(w, p) && !w.f.includes(p)) { w.f.push(p); r.fin = Math.round(400 * Math.pow(1.35, w.f.length - 1)); w.$ += r.fin; say(w, `${E.P(p)[0]} vilayəti tam sizindir`, t); } }
    else { if (f.bot) w.hb[k] = [f.d * cl(.5 * a / f.d, .1, .5), t]; say(w, `${name(k)} alınmadı (${f.n}). İtki: ${l}`, t, 1); } return r;
  }
  function build(w, k, b, t) { const x = w.pl[k]; if (!x || !B[b]) return 'Bu yer sizin deyil'; if (x.q) return 'Burada artıq tikinti gedir'; const l = x.b[b], c = cost(b, l); if (l >= MAXL) return 'Ən yüksək səviyyədir'; if (w.$ < c) return 'Pul çatmır'; w.$ -= c; x.q = { k: b, s: t, e: t + time(l) }; return ''; }
  const tMax = w => Math.max(0, Math.floor(Math.min(w.$ / 4, pop(w) * .3 - w.m))), tTime = (w, n) => n * 900 / (1 + .15 * lv(w, 'kaz'));
  function train(w, n, t) { n = Math.floor(n); if (w.tq) return 'Təlim artıq gedir'; if (!(n > 0) || n > tMax(w)) return w.$ < 4 ? 'Pul çatmır' : 'Əhali bu qədər əsgərə çatmır: evlər tikin və ya yeni yer alın'; w.$ -= n * 4; const s = pop(w); for (const k of keys(w)) w.pl[k].p = Math.max(50, w.pl[k].p * (1 - n / s * .5)); w.tq = { n, s: t, e: t + tTime(w, n) }; return ''; }
  /* görevlər: eyni anda üç dənə, w.gq = [{k, a: başlanğıc, g: hədəf}], w.gn: bitənlərin sayı, w.ct: sayğaclar */
  const Q = { tut: { v: w => ctv(w, 'tk'), g: (a, w) => a + 1 + Math.min(4, Math.floor((w.gn || 0) / 4)), r: 1.5 }, tik: { v: w => ctv(w, 'bl'), g: a => a + 3, r: 1 }, tel: { v: w => ctv(w, 'tr'), g: (a, w) => a + Math.max(50, Math.round(pop(w) * .08 / 10) * 10), r: 1 }, eha: { v: pop, g: a => Math.ceil(a * 1.25 / 50) * 50, r: 1.1 }, gel: { v: inc, g: a => Math.ceil(a * 1.3 / 50) * 50, r: 1.1 }, vil: { v: fin, g: a => a + 1, r: 2.5 }, ord: { v: w => w.m, g: a => Math.ceil((a * 1.3 + 60) / 10) * 10, r: 1 }, qal: { v: w => lv(w, 'qal'), g: a => a + 1, ok: w => lv(w, 'qal') < MAXL, r: .9 } };
  const nq = (w, no) => { const C = Object.keys(Q).filter(k => k !== no && !w.gq.some(x => x.k === k) && (!Q[k].ok || Q[k].ok(w))), k = C[Math.floor(Math.random() * C.length)], a = Q[k].v(w); return { k, a, g: Q[k].g(a, w) }; };
  function quests(w) { if (!Array.isArray(w.gq)) w.gq = []; w.gq = w.gq.filter(x => Q[x.k]); while (w.gq.length < 3) w.gq.push(nq(w)); return w.gq.map((x, i) => { const v = Q[x.k].v(w); return { ...x, i, v, p: cl((v - x.a) / Math.max(1, x.g - x.a), 0, 1), done: v >= x.g, $: Math.round(Math.max(120, inc(w) * .12) * Q[x.k].r / 10) * 10 }; }); }
  function claim(w, i) { const x = quests(w)[i]; if (!x?.done) return 0; w.$ += x.$; w.gn = (w.gn || 0) + 1; w.gq[i] = nq(w, x.k); return x.$; }
  const power = w => w.m * (1 + .06 * lv(w, 'zav')) + keys(w).length * 40;
  return { quests, claim, B, BK, MAXL, K, pOf, iOf, name, base, capP, cost, time, keys, lv, pop, inc, nb, full, lord, botMen, defOf, spawn, evolve, clean, parse, world, merge, reach, online, foe, whyNo, force, attack, build, train, tMax, tTime, power, room };
})();
/* ---- ekran ---- */
let LV = null; // {key, w: mənim dünyam, D: başqaları, V: sahiblər, p: seçilmiş vilayət, con, rd: server oxundu}
let lvS = { w: {}, r: [] }; try { const s = JSON.parse(localStorage.getItem('taley-live')); if (s?.w && Array.isArray(s.r)) lvS = s; } catch { }
const lvKeep = () => { try { localStorage.setItem('taley-live', JSON.stringify(lvS)); } catch { } }, lvNow = () => Date.now();
document.body.insertAdjacentHTML('beforeend', '<section id="live" class="lv" hidden aria-label="Canlı xəritə"><header id="lvtop"></header><div id="lvst"><canvas id="lvc" aria-label="Canlı xəritə. Yerləri aşağıdakı siyahıdan da seçmək olar"></canvas><div id="lvz"><button data-a="lvz" data-v="1" aria-label="Yaxınlaşdır">+</button><button data-a="lvz" data-v="-1" aria-label="Uzaqlaşdır">−</button><button data-a="lvme" aria-label="Mənim yerlərim">◎</button></div></div><div id="lvp"></div></section>');
const lvc = $('lvc'), lx = lvc.getContext('2d'), LVV = { x: 0, y: 0, k: 1 }; let lvw = 0, lvh = 0, lvD = true;
const lvT = ms => { const s = Math.max(0, Math.ceil(ms / 1000)); return s < 60 ? `${s} san` : s < 3600 ? `${Math.floor(s / 60)} dəq ${s % 60} san` : `${Math.floor(s / 3600)} saat ${Math.floor(s % 3600 / 60)} dəq`; };
const lvAgo = t => { const m = Math.floor((lvNow() - t) / 6e4); return m < 1 ? 'indicə' : m < 60 ? `${m} dəq əvvəl` : m < 1440 ? `${Math.floor(m / 60)} saat əvvəl` : `${Math.floor(m / 1440)} gün əvvəl`; };
const lvRoom = () => LV && LV.key !== 'dunya', lvId = () => lvN()?.id || 'me', lvCol = u => { let h = 7; for (const c of String(u)) h = (h * 31 + c.charCodeAt(0)) % 360; return `hsl(${70 + h % 230} 45% 58%)`; };
/* ---------- xəritə ---------- */
function lvFit(p) { if (!shp[p]) return; const b = shp[p].b, w = Math.max(1.5, b[2] - b[0]), h = Math.max(1.5, b[3] - b[1]); LVV.k = clamp(Math.min(lvw / w, lvh / h) * .72, 1, 400); LVV.x = (b[0] + b[2]) / 2; LVV.y = (b[1] + b[3]) / 2; lvD = true; }
function lvDraw() {
  const { x, y, k } = LVV, d = devicePixelRatio || 1, x0 = x - lvw / 2 / k, x1 = x + lvw / 2 / k, y0 = y - lvh / 2 / k, y1 = y + lvh / 2 / k, own = LV.V.own, w = LV.w, me = lvId(), low = k < 4, seen = [], cut = new Set([...own.keys()].map(Live.pOf)); cut.add(LV.p);
  lx.setTransform(1, 0, 0, 1, 0, 0); lx.fillStyle = '#3b4c53'; lx.fillRect(0, 0, lvc.width, lvc.height); lx.setTransform(d * k, 0, 0, d * k, d * (lvw / 2 - x * k), d * (lvh / 2 - y * k)); lx.lineWidth = .8 / k; lx.strokeStyle = '#4a3b1e90';
  shp.forEach((s, i) => {
    const b = s.b; if (b[2] < x0 || b[0] > x1 || b[3] < y0 || b[1] > y1) return; const pa = low ? s.low : s.path; lx.fillStyle = Live.reach(w, i) ? '#e6d6a8' : '#a99c7c'; lx.fill(pa);
    if (cut.has(i)) { lx.save(); lx.clip(pa); twnCells(i).forEach((P, n) => { if (P.length < 3) return; const o = own.get(Live.K(i, n)); lx.beginPath(); P.forEach((q, j) => j ? lx.lineTo(q[0], q[1]) : lx.moveTo(q[0], q[1])); lx.closePath(); if (o) { lx.fillStyle = o.u === me ? '#d8392b' : lvCol(o.u); lx.fill(); } lx.stroke(); }); lx.restore(); }
    lx.stroke(pa); if ((b[2] - b[0]) * k > 90) seen.push(i);
  });
  lx.strokeStyle = '#fff3cf'; lx.lineWidth = 3 / k; lx.stroke(shp[LV.p].path); lx.setTransform(d, 0, 0, d, 0, 0); lx.textAlign = 'center'; lx.lineJoin = 'round'; const bx = [], t = lvNow();
  const put = (s, X0, Y0, f, c) => { lx.font = f; const m = lx.measureText(s).width / 2 + 3; if (bx.some(b => Math.abs(b[0] - X0) < b[2] + m && Math.abs(b[1] - Y0) < 17)) return 0; bx.push([X0, Y0, m]); lx.lineWidth = 3.5; lx.strokeStyle = '#1c1a16'; lx.strokeText(s, X0, Y0); lx.fillStyle = c; lx.fillText(s, X0, Y0); return 1; };
  const lab = i => { const wd = (shp[i].b[2] - shp[i].b[0]) * k; if (wd > 150 && cut.has(i)) twnPt(i).forEach((q, n) => { const kk = Live.K(i, n), o = own.get(kk), sx = (q[0] - x) * k + lvw / 2, sy = (q[1] - y) * k + lvh / 2; if (put(Live.name(kk), sx, sy, '600 14px "Fira Sans",sans-serif', '#fff')) put(o?.u === me ? 'Sizin' : o ? o.d.n : nf(Math.round(Live.botMen(w, kk, t) * .22) * 5), sx, sy + 17, '13px "Fira Sans",sans-serif', '#ffe2a0'); }); else put(E.P(i)[0], ((shp[i].b[0] + shp[i].b[2]) / 2 - LVV.x) * k + lvw / 2, ((shp[i].b[1] + shp[i].b[3]) / 2 - LVV.y) * k + lvh / 2, '600 14px "Fira Sans",sans-serif', '#fff'); };
  if (seen.includes(LV.p)) lab(LV.p); for (const i of seen) if (i !== LV.p) lab(i);
  for (const p of new Set(Live.keys(w).map(Live.pOf))) { if ((shp[p].b[2] - shp[p].b[0]) * k > 60) continue; const c = shp[p].c, sx = (c[0] - x) * k + lvw / 2, sy = (c[1] - y) * k + lvh / 2; lx.strokeStyle = '#fff'; lx.lineWidth = 2; lx.fillStyle = '#d8392b'; lx.beginPath(); lx.arc(sx, sy, 5, 0, 7); lx.fill(); lx.stroke(); }
}
function lvSize() { const r = $('lvst').getBoundingClientRect(), d = devicePixelRatio || 1; if (!r.width) return; const f = !lvw; lvw = r.width; lvh = r.height; lvc.width = lvw * d; lvc.height = lvh * d; lvD = true; if (f && LV?.p >= 0) lvFit(LV.p); }
new ResizeObserver(lvSize).observe($('lvst'));
function lvLoop() { if (!LV) return; requestAnimationFrame(lvLoop); if (lvD && lvw && LV.w) { lvD = false; lvDraw(); } }
{ const pts = new Map(); let mv = 0, pin = 0; const pos = e => { const r = lvc.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  lvc.addEventListener('pointerdown', e => { lvc.setPointerCapture(e.pointerId); pts.set(e.pointerId, pos(e)); if (pts.size === 1) mv = pin = 0; });
  lvc.addEventListener('pointermove', e => { const p = pts.get(e.pointerId); if (!p) return; const q = pos(e); pts.set(e.pointerId, q); mv += Math.abs(q[0] - p[0]) + Math.abs(q[1] - p[1]); if (pts.size === 2) { const [a, b] = [...pts.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pin) lvZoom(d / pin, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); pin = d; } else { LVV.x -= (q[0] - p[0]) / LVV.k; LVV.y -= (q[1] - p[1]) / LVV.k; lvD = true; } });
  const up = e => { const h = pts.delete(e.pointerId); pin = 0; if (h && LV?.w && e.type === 'pointerup' && mv < (e.pointerType === 'mouse' ? 8 : 16)) { const [px, py] = pos(e), x = (px - lvw / 2) / LVV.k + LVV.x, y = (py - lvh / 2) / LVV.k + LVV.y; lx.save(); lx.setTransform(1, 0, 0, 1, 0, 0); const i = shp.findIndex(s => x >= s.b[0] && x <= s.b[2] && y >= s.b[1] && y <= s.b[3] && lx.isPointInPath(s.path, x, y)); lx.restore(); if (i >= 0) { LV.p = i; LV.s = 0; lvD = true; lvR(1); } } if (pts.size) mv = 99; }; lvc.addEventListener('pointerup', up); lvc.addEventListener('pointercancel', up);
  lvc.addEventListener('wheel', e => { e.preventDefault(); lvZoom(Math.exp(-e.deltaY / 500), ...pos(e)); }, { passive: false }); }
function lvZoom(f, px = lvw / 2, py = lvh / 2) { const k = LVV.k; LVV.k = clamp(k * f, Math.max(.3, lvw / 2200), 400); const a = px - lvw / 2, b = py - lvh / 2; LVV.x += a / k - a / LVV.k; LVV.y += b / k - b / LVV.k; lvD = true; }
/* ---------- panel ---------- */
const lvE = e => `<b data-e="${e}">${lvT(e - lvNow())}</b>`;
function lvTown(k) { // bir qəsəbə: sahibi, müdafiəsi və nə etmək olar
  const w = LV.w, x = w.pl[k], t = lvNow(), n = esc(Live.name(k));
  if (x) return `<div class="lvt"><div class="item"><div><h3>${n}</h3><small>Sizin qəsəbə. Əhali <span data-n="${k}">${nf(x.p)}</span>, ən çoxu ${nf(Live.capP(k, x))}</small></div>${btn('lvs', LV.s === k ? 'Bağla' : 'Tikili', LV.s === k ? -1 : k, x.q ? '' : 'go')}</div>${x.q ? `<small>${Live.B[x.q.k].n} tikilir: ${lvE(x.q.e)}</small>` : ''}${LV.s === k ? Live.BK.map(b => { const l = x.b[b], c = Live.cost(b, l); return `<div class="item"><div><b>${Live.B[b].n}, səviyyə ${l}</b><small>Hər səviyyə: ${Live.B[b].d}</small></div>${btn('lvb', l >= Live.MAXL ? 'Tam' : `${nf(c)} pul<br><small>${lvT(Live.time(l))}</small>`, k + ' ' + b, '', x.q ? 'Burada artıq tikinti gedir' : l >= Live.MAXL ? 'Ən yüksək səviyyədir' : w.$ < c ? 'Pul çatmır' : '')}</div>`; }).join('') : ''}</div>`;
  const f = Live.foe(w, LV.V, k, t), no = Live.whyNo(w, LV.V, k, t), a = Live.force(w, 1) / Math.max(1, f.d), cd = t < w.cd;
  return `<div class="lvt"><div class="item"><div><h3>${n}</h3><small>${f.bot ? 'Kompüter' : 'Oyunçu'}: ${esc(f.n)}. Müdafiə təxminən ${nf(Math.round(f.d / 5) * 5)}</small><small class="${a > 1.15 ? 'good' : a > .9 ? '' : 'bad'}">${a > 1.15 ? 'Hamı ilə getsəniz, qalib gəlirsiniz' : a > .9 ? 'Şans yarı-yarıyadır' : 'Hələ gücünüz çatmır'}</small></div><div class="row">${btn('lva', 'Hamı ilə', k + ' 1', a > .9 ? 'go' : '', no && !cd ? no : '')}${btn('lva', 'Yarısı', k + ' .5', '', no && !cd ? no : '')}</div></div></div>`;
}
const LQ = { tut: g => `${g} qəsəbə al`, tik: g => `${g} tikili bitir`, tel: g => `${nf(g)} əsgər hazırla`, eha: (g, x) => `Əhalini ${nf(x.g)} nəfərə çatdır`, gel: (g, x) => `Gəliri saatda ${nf(x.g)} pula çatdır`, vil: () => 'Bir vilayəti tam al', ord: (g, x) => `Ordunu ${nf(x.g)} əsgərə çatdır`, qal: (g, x) => `Bir yerdə qalanı ${x.g} səviyyəyə qaldır` };
const lvQ = w => `<div id="lvq"><h3>Görevlər</h3><small>Bitirdiyiniz: ${w.gn || 0}</small>${Live.quests(w).map(x => `<div class="item gv"><div><b>${LQ[x.k](x.g - x.a, x)}</b><div class="bar"><i style="width:${Math.floor(x.p * 20) * 5}%"></i></div><small>Mükafat: ${nf(Math.round(x.$ / 50) * 50)} pul</small></div>${x.done ? btn('lvq', 'Al', x.i, 'go') : ''}</div>`).join('')}</div>`;
const lvSt = () => { const s = Net.worlds() ? null : Net.p2p()?.st(LV.key); return !s ? '' : `<b>${s.n ? 'Dostunuzla əlaqə var' : s.up ? 'Otaq açıqdır, dostunuzu gözləyir' : 'Otağa qoşulur…'}</b>`; };
const lvCn = p => DATA.find(r => r[1] === E.P(p)[1])?.[3] || '';
const lvKod = () => !lvRoom() ? '' : `<div class="buy" id="lvkod"><small>Otaq kodu</small><p class="lvkod">${esc(LV.key.slice(1).toUpperCase())}</p>${lvSt()}<div class="row">${btn('lvcp', 'Kodu kopyala', 'k', 'go gr')}${window.claude ? '' : btn('lvcp', 'Linki kopyala', 'l', 'gr')}</div><small>Dostunuz «Canlı oyun» bölməsində bu kodu yazıb «Qoşul» basır və ya linki açır. Siz oyunda olmayanda burada heç nə artmır və sizə hücum edilmir.</small></div>`;
function lvPanel() {
  const w = LV.w, p = LV.p, ks = Live.keys(w), mine = [0, 1, 2, 3, 4].filter(i => w.pl[Live.K(p, i)]).length, mx = Live.tMax(w), act1 = [...new Set(ks.map(Live.pOf))].find(q => !Live.full(w, q)), nxt = [...new Set(w.f.flatMap(Live.nb))].filter(q => !Live.full(w, q)).slice(0, 8), W = lvN();
  if (w.out) return `<h2>Bütün qəsəbələriniz alındı</h2><p>Yeni təsadüfi yerdən başlayın. Əlavə pul da verilir.</p>${btn('lvrs', 'Yenidən başla', '', 'go')}`;
  const P = LV.V.P.map(d => ({ d, o: d.w[LV.key] })).map(x => ({ ...x, n: Live.keys(x.o).filter(k => LV.V.own.get(k)?.u === x.d.u) })).filter(x => x.n.length).sort((a, b) => b.o.f.length - a.o.f.length || b.n.length - a.n.length).slice(0, 30);
  return `${lvKod()}${!W ? `<div class="buy"><b>${lvRoom() ? 'Otaq bu cihazdadır' : 'İndi kompüter rəqibləri ilə oynayırsınız'}</b><small>${Net.state === 'login' ? 'Başqa oyunçuları görmək üçün hesabınıza daxil olun.' : Net.state === 'wait' ? 'Başqa oyunçulara qoşulur…' : 'Başqa oyunçularla birlikdə oynamaq burada hələ qoşulmayıb.'}</small>${Net.state === 'login' ? btn('gin', 'Google ilə daxil ol', '', 'go') : ''}</div>` : ''}
  <div><h2>${esc(E.P(p)[0])}</h2>${lvCn(p) ? `<b>${esc(lvCn(p))}</b>` : ''}<small>${mine === 5 ? 'Bu vilayət tam sizindir. Qonşu vilayətlər açıqdır.' : Live.reach(w, p) ? `Vilayətin 5 qəsəbəsindən ${mine} sizindir. Hamısını alanda qonşu vilayətlər açılır.` : 'Bağlıdır. Əvvəl indiki vilayəti tam alın, sonra qonşuya keçin.'}</small><div class="bar" style="margin-top:8px"><i style="width:${mine * 20}%"></i></div></div>
  <div class="buy"><h3>Ordu</h3>${w.tq ? `<p>${nf(w.tq.n)} əsgər hazırlanır: ${lvE(w.tq.e)}</p>` : `<small>1 əsgər 4 puldur. Hər 10 nəfərdən ən çoxu 3-ü əsgər ola bilər.</small><div class="row">${[20, 100, 500].map(n => btn('lvt', nf(n), n, 'gr', n > mx ? 'Pul və ya əhali çatmır' : '')).join('')}${btn('lvt', 'Bacardığım qədər', 'max', 'go gr', mx < 1 ? 'Pul və ya əhali çatmır' : '')}</div>`}</div>
  <div>${[0, 1, 2, 3, 4].map(i => lvTown(Live.K(p, i))).join('')}</div>
  ${act1 !== undefined && act1 !== p ? btn('lvg', `Bitməmiş vilayətim: ${esc(E.P(act1)[0])}`, act1) : ''}${act1 === undefined && nxt.length ? `<div><h3>Növbəti vilayəti seçin</h3><div class="row" style="margin-top:8px">${nxt.map(q => btn('lvg', esc(E.P(q)[0]), q)).join('')}</div></div>` : ''}
  ${lvQ(w)}
  <div><h3>Oyunçular</h3>${P.length ? P.map(x => `<div class="item"><div><b><i class="lvdot" style="background:${lvCol(x.d.u)}"></i>${esc(x.d.n)}</b><small>${x.n.length} qəsəbə, ${x.o.f.length} vilayət, ${Live.online(x.o, lvNow()) ? 'oyundadır' : lvAgo(x.o.on)}</small></div>${btn('lvg', 'Bax', Live.pOf(x.n[0]))}</div>`).join('') : '<small>Hələ başqa oyunçu yoxdur.</small>'}</div>
  <div><h3>Son hadisələr</h3>${w.lg.map(([t, s, b]) => `<p class="lvl${b ? ' bad' : ''}">${esc(s)} <small>${lvAgo(t)}</small></p>`).join('')}</div>`;
}
let lvH = ''; function lvR(top) {
  if (!LV) return; const w = LV.w; if (!w) { $('lvtop').innerHTML = `<div><h2>${lvRoom() ? 'Dost otağı' : 'Canlı xəritə'}</h2><small>Yüklənir…</small></div>${btn('lvx', 'Çıx')}`; $('lvp').innerHTML = lvH = ''; return; }
  const h = `<div><h2>${lvRoom() ? `Otaq ${esc(LV.key.slice(1).toUpperCase())}` : 'Canlı xəritə'}</h2><small>${Live.keys(w).length} qəsəbə, ${w.f.length} vilayət</small></div><p><b>${num(w.$)}</b><small>pul, +${num(Live.inc(w))}/saat</small></p><p><b>${num(w.m)}</b><small>əsgər</small></p><p><b>${num(Live.pop(w))}</b><small>əhali</small></p>${btn('lvx', 'Çıx')}`;
  const tp = $('lvtop'); if (tp.querySelector('[data-a=lvx]') && tp.children.length === 5) { const d = document.createElement('div'); d.innerHTML = h; for (let i = 0; i < 4; i++) if (tp.children[i].innerHTML !== d.children[i].innerHTML) tp.children[i].innerHTML = d.children[i].innerHTML; } else tp.innerHTML = h;
  const n = lvPanel(), el = $('lvp'), key = n.replace(/<b data-e="\d+">[^<]*<\/b>|<span data-n="\d+">[^<]*<\/span>/g, ''); if (key !== lvH && (!busy || top)) { const y = el.scrollTop, a = document.activeElement?.closest?.('#lvp [data-a]'), s = a && [a.dataset.a, a.dataset.v]; lvH = key; el.innerHTML = n; el.scrollTop = top === 1 ? 0 : y; if (s) [...el.querySelectorAll('[data-a]')].find(b => b.dataset.a === s[0] && b.dataset.v === s[1])?.focus({ preventScroll: true }); }
  for (const b of el.querySelectorAll('[data-e]')) b.textContent = lvT(+b.dataset.e - lvNow()); for (const b of el.querySelectorAll('[data-n]')) if (w.pl[b.dataset.n]) b.textContent = nf(w.pl[b.dataset.n].p);
}
/* ---------- qoşulma və yadda saxlama ---------- */
/* bir cihazda iki hesab: hər hesabın öz dünyası olsun (köhnəsi serverdə qalır) */
const lvN = () => Net.worlds() || (lvRoom() ? Net.p2p() : null); // otaq hesabsız da işləyir
function lvUsr() { const id = Net.worlds()?.id; if (!id || lvS.u === id) return; if (lvS.u) { lvS = { w: {}, r: [] }; if (LV) { LV.w = null; LV.p = -1; } } lvS.u = id; lvKeep(); }
const lvC = new Map(); function lvParse([u, j]) { const o = lvC.get(u); if (o && o.j === j) return o.d; const d = typeof j === 'string' && j.length < 4e5 ? Live.parse(u, j, lvNow()) : null; lvC.set(u, { j, d }); return d; }
const lvBest = (a, b) => !a || !b ? a || b : a.b !== b.b ? (!a.out !== !b.out ? (a.out ? b : a) : a.b < b.b ? a : b) : (a.ac || 0) !== (b.ac || 0) ? ((a.ac || 0) > (b.ac || 0) ? a : b) : a.at >= b.at ? a : b;
async function lvCon() { // başqa oyunçulara qoşul; server cavab verməyincə ora heç nə yazılmır
  const L = LV, W = lvN(); L.con = W?.id || ''; L.offs?.(); L.offs = null; L.rd = 0; L.D = []; if (!W) return; lvUsr();
  try {
    const j = await W.own(L.key); if (LV !== L || lvN() !== W) return; let r = null; try { const a = j ? JSON.parse(j).w : {}; r = a[L.key]; for (const k in a) if (/^R[a-z0-9]{4,10}$/.test(k) && !lvS.r.includes(k)) lvS.r.push(k); } catch { } if (r && (typeof r.pl !== 'object' || !Array.isArray(r.f))) r = null; const o = L.w; L.w = lvBest(o || lvS.w[L.key], r) || null; if (o !== L.w && L.w && !L.w.out) { L.p = Live.pOf(Live.keys(L.w)[0]); lvFit(L.p); }
    L.offs = W.sub(L.key, A => { if (LV !== L) return; L.D = A.map(lvParse).filter(Boolean); const f = !L.rd; L.rd = 1; if (!L.w) lvNew(); lvMerge(); if (f) { lvPut(); if (L.w.out) lvR(1); } lvR(); });
  } catch { L.con = '?'; setTimeout(() => { if (LV === L) L.con = '-'; }, 15000); }
}
function lvNew(bonus = 0) { const L = LV; L.w = Live.spawn(L.key, Live.world(L.D, L.key, null, lvId()), lvNow()); L.w.b = L.w.c; L.w.$ += bonus; L.p = Live.pOf(Live.keys(L.w)[0]); lvS.w[L.key] = L.w; lvKeep(); if (lvw) lvFit(L.p); }
function lvMerge() { const L = LV; if (!L?.w) return; Live.evolve(L.w, lvNow()); L.V = L.w.out ? Live.world(L.D, L.key, L.w, lvId()) : Live.merge(L.w, L.D, lvId(), lvNow()); lvD = true; }
let lvPT = 0, lvPA = 0; function lvPut(now) { // öz sənədimi yaz: hərəkətdən sonra, sakit vaxtda dəqiqədə bir
  const L = LV; if (!L?.w) return; L.w.on = L.w.at; lvS.w[L.key] = L.w; lvKeep(); const W = lvN(); if (!W || !L.rd || W.id !== L.con) return; clearTimeout(lvPT); const go = () => { lvPA = Date.now(); W.put(L.key, store.nick || 'Komandir', JSON.parse(JSON.stringify(L.w, (k, v) => typeof v === 'number' && !Number.isInteger(v) ? Math.round(v * 100) / 100 : v))).catch(() => { }); }; const d = 1500 - (Date.now() - lvPA); if (now || d <= 0) go(); else lvPT = setTimeout(go, d);
}
const lvAct = () => { LV.w.ac = lvNow(); lvMerge(); lvPut(); lvR(2); };
let lvTk = 0; setInterval(() => { const L = LV; if (!L) return; lvTk++; if ((lvN()?.id || '') !== L.con && L.con !== '?') lvCon(); if (!L.w) { if (lvTk > 9 || (!lvN() && Net.state !== 'wait')) { L.w = lvS.w[L.key] || null; if (!L.w) lvNew(); L.p = L.p < 0 ? Live.pOf(Live.keys(L.w)[0] ?? 0) : L.p; lvFit(L.p); lvMerge(); lvR(1); } return; }
  const n = Live.keys(L.w).length, g = L.w.lg[0]; Live.evolve(L.w, lvNow()); if (n !== Live.keys(L.w).length || lvTk % 20 === 0) lvMerge(); if (g !== L.w.lg[0]) { lvD = true; lvPut(); if (L.w.lg[0][2]) toast(L.w.lg[0][1], 1); } if (lvTk % 55 === 0) lvPut(); lvR(); }, 1000);
function lvOpen(key) { if (!ready) return toast('Xəritə hələ yüklənir', 1); if (LV) act.lvx(); if (typeof CT !== 'undefined' && CT) act.ctx(); if (spd) spd0 = spd; spd = 0; if (!$('modal').hidden) closeD(); LV = { key, w: null, D: [], V: { own: new Map(), P: [] }, p: -1, s: -1, con: '-', rd: 0 }; lvTk = 0; $('live').hidden = false; lvH = ''; lvSize(); const o = lvS.w[key]; if (o) { LV.w = o; LV.p = Live.pOf(Live.keys(o)[0] ?? 0); lvMerge(); if (!o.out) { LV.p = Live.keys(o).map(Live.pOf).find(p => !Live.full(o, p)) ?? LV.p; } if (lvw) lvFit(LV.p); } if (key !== 'dunya' && !lvS.r.includes(key)) { lvS.r.push(key); lvKeep(); } lvR(1); lvLoop(); $('live').querySelector('[data-a=lvx]')?.focus(); }
Object.assign(act, {
  lvq(v) { lvMerge(); const n = Live.claim(LV.w, +v); if (!n) return; Snd.play('coin'); toast(`Görev mükafatı: +${nf(n)} pul`); lvAct(); },
  lvo: v => lvOpen(v), lvx() { if (!LV) return; if (LV.w) { lvMerge(); lvPut(1); } LV.offs?.(); LV = null; $('live').hidden = true; render(1); dirty = true; }, lvz: v => lvZoom(+v > 0 ? 1.6 : 1 / 1.6), lvg(v) { LV.p = +v; LV.s = -1; lvFit(LV.p); lvR(1); },
  lvme() { const k = Live.keys(LV.w || { pl: {} }), a = k.map(Live.pOf); if (a.length) act.lvg(a.find(p => !Live.full(LV.w, p)) ?? a[0]); }, lvs(v) { LV.s = +v; lvR(2); },
  lvb(v) { const [k, b] = v.split(' '); Live.evolve(LV.w, lvNow()); const e = Live.build(LV.w, +k, b, lvNow()); if (e) return toast(e, 1); Snd.play('build'); lvAct(); }, lvt(v) { Live.evolve(LV.w, lvNow()); const e = Live.train(LV.w, v === 'max' ? Live.tMax(LV.w) : +v, lvNow()); if (e) return toast(e, 1); lvAct(); },
  lva(v) { const [k, s] = v.split(' '); lvMerge(); if (LV.w.out) return lvR(1); const r = Live.attack(LV.w, LV.V, +k, +s, lvNow()); if (r.e) return toast(r.e, 1); Snd.play(r.win ? 'win' : 'lose'); toast(r.win ? `${Live.name(+k)} sizindir. İtki: ${nf(r.l)} əsgər, qənimət: ${nf(r.$)} pul${r.fin ? `. Vilayət bitdi: +${nf(r.fin)} pul, qonşu vilayətlər açıldı!` : ''}` : `${Live.name(+k)} alınmadı. İtki: ${nf(r.l)} əsgər`, r.win ? 0 : 1); lvAct(); },
  lvrs() { const m = LV.w.$; lvNew(Math.min(5000, Math.round(m * .3))); LV.w.ac = lvNow(); lvMerge(); lvPut(1); lvR(1); },
  lvmk() { if (lvS.r.length >= 5) return toast('Ən çoxu 5 otaq ola bilər. Əvvəl birini silin', 1); const x = $('lvcd')?.value.trim() || '', g = x ? lvCode() : mkCode(6); if (!g) return toast('Kod 4–10 hərf və rəqəmdən ibarətdir', 1); if (lvS.r.includes('R' + g)) return toast('Bu kodla otağınız var', 1); lvOpen('R' + g); },
  lvjn() { const g = lvCode(); if (!g) return toast(!$('lvcd').value.trim() ? 'Əvvəl dostunuzun kodunu yazın' : 'Kod 4–10 hərf və rəqəmdən ibarətdir', 1); if (lvS.r.length >= 5 && !lvS.r.includes('R' + g)) return toast('Ən çoxu 5 otaq ola bilər. Əvvəl birini silin', 1); lvOpen('R' + g); },
  async lvcp(v) { const c = LV.key.slice(1), k = v !== 'l', t = k ? c.toUpperCase() : location.origin + location.pathname + '#R-' + c; try { await navigator.clipboard.writeText(t); toast(k ? 'Kod kopyalandı, dostunuza göndərin' : 'Link kopyalandı, dostunuza göndərin'); } catch { toast(t); } },
  lvdq(v) { dialog(`<h2>Otaq ${esc(v.slice(1).toUpperCase())} silinsin?</h2><p>Bu otaqdakı qəsəbələriniz, ordunuz və pulunuz silinəcək. Geri qaytarmaq olmur.</p><div class="row">${btn('lvdl', 'Sil', v, 'war')}${btn('close', 'Saxla')}</div>`); },
  async lvdl(v) { closeD(); try { await (Net.worlds() || Net.p2p())?.del(v); } catch { return toast('İnternet yoxdur, otaq silinmədi', 1); } delete lvS.w[v]; lvS.r = lvS.r.filter(k => k !== v); lvKeep(); render(1); toast('Otaq silindi'); }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape' && LV && $('modal').hidden) act.lvx(); if (e.key === 'Enter' && e.target.id === 'lvcd') act.lvjn(); });
document.addEventListener('visibilitychange', () => { if (LV?.w) { lvMerge(); lvPut(document.hidden); lvR(); } });
const lvCode = () => okG($('lvcd').value.trim().replace(/[İI]/g, 'i').toLowerCase().replace(/^.*#r-/, '').replace(/ı/g, 'i')); // Azərbaycan klaviaturasında ı/İ kodu pozmasın
const lvInfo = k => { const w = lvS.w[k]; return !w ? 'Hələ başlamamısınız' : w.out ? 'Yerləriniz alınıb' : `${Live.keys(w).length} qəsəbə, ${w.f.length} vilayət`; };
const liveT = () => (lvUsr(), `<h2>Canlı oyun</h2><div class="buy" style="margin:10px 0"><h2>Dostla otaq</h2><p>Otaq açın, kodu dostunuza göndərin və bir xəritədə oynayın.</p><label class="f" for="nick">Adınız<input type="text" id="nick" maxlength="20" value="${esc(store.nick || '')}" placeholder="Komandir"></label><small>Otaq yadda qalır. Siz oyunda olmayanda heç nə artmır.</small>${lvS.r.map(k => `<div class="item"><div><b>${esc(k.slice(1).toUpperCase())}</b><small>${lvInfo(k)}</small></div><div class="row">${btn('lvo', 'Davam et', k, 'go')}${btn('lvdq', 'Sil', k)}</div></div>`).join('')}${Net.worlds() || Net.p2p() ? `<label class="f" for="lvcd">Otaq kodu<input type="text" id="lvcd" maxlength="80" placeholder="Məsələn: DOST2026" autocapitalize="characters" autocomplete="off"></label><div class="row">${btn('lvmk', 'Otaq aç', '', 'go gr')}${btn('lvjn', 'Qoşul', '', 'gr')}</div><small><b>Otaq açmaq:</b> kodu özünüz yazın və ya boş saxlayın, oyun kod verəcək. <b>Qoşulmaq:</b> dostunuzun kodunu yazın.</small>` : Net.state === 'login' ? `<small>Otaq üçün hesabınıza daxil olun.</small>${btn('gin', 'Google ilə daxil ol', '', 'go')}` : `<small>${Net.state === 'wait' ? 'Qoşulur…' : 'Otaqlar burada hələ qoşulmayıb.'}</small>`}</div>
  <div class="buy"><h2>Canlı xəritə</h2>${Net.worlds() ? '' : `<small>${Net.state === 'login' ? 'Başqa oyunçuları görmək üçün hesabınıza daxil olun.' : Net.state === 'wait' && !Net.p2on() ? 'Başqa oyunçulara qoşulur…' : 'Burada hələlik kompüter rəqibləri var. Dostunuzla oynamaq üçün aşağıda otaq açın.'}</small>`}<p>${Net.worlds() ? 'Bütün oyunçular bir dünyadadır. ' : ''}Başlanğıc yeriniz təsadüfi seçilir. Bir vilayəti bitirib qonşusuna keçirsiniz.</p><small>${lvInfo('dunya')}. Oyundan çıxanda da vaxt gedir: tikililər bitir, əhali və pul artır.</small>${btn('lvo', lvS.w.dunya ? 'Davam et' : 'Başla', 'dunya', 'go')}</div>`);
