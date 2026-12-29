// Döyüş ekranı: qüvvə seçimi, idarəetmə, kompüterə qarşı və onlayn
let FB = null; // {b, side, mode:'war'|'def'|'free'|'hist'|'host'|'guest', deploy, sp, pause, ...}
const fc = $('fc'), fx = fc.getContext('2d'), fv = { x: 800, y: 500, k: 1 }; let fw = 0, fh = 0, fsel = new Set(), fbox = null, boxMode = false, facc = 0, flast = 0, thinkAt = 0, sentAt = 0;
const inMod = () => $('modal').hidden === false;

/* ---------- hazırlıq ---------- */
let prep = null;
function prepare(p) { // hücum
  const no = E.canAttack(p); if (no) return toast(no, 1); if (spd) spd0 = spd; spd = 0; E.look(p); const r = E.reach(p), A = E.attPool(p); prep = { pool: A.eq, p, foe: S.own[p], att: 1, G: E.garrisonOf(p), home: A.men, lift: r.land ? 1e12 : r.lift, land: r.land, hp: E.aides(S.own[p]) }; setup();
}
const raidP = v => { const D = E.defPool(v.p); return { pool: D.eq, p: v.p, foe: v.e, att: 0, G: E.evForce(v), home: D.men, lift: 1e12, land: 1, hp: E.aides(v.e) }; };
function raid() { // müdafiə: oyunçu özü qoşulur
  const v = S.ev; if (!v) return; if (spd) spd0 = spd; spd = 0; prep = raidP(v); setup();
}
/* hücum olanda ölkə özü qorunur (S.ad === 0 deyilsə): ekrana heç nə çıxmır, vaxt dayanmır, nəticə «Müharibə» bölməsinə yazılır.
   «Müharibə» bölməsi açıqdırsa, «Qoru» düyməsi üçün 9 saniyə vaxt verilir, açıq deyilsə, döyüş dərhal keçir */
let fsp = .5; // döyüş sürəti növbəti döyüşdə də qalır
const EVW = () => tab === 'war' ? 9000 : 1200, holdOn = () => !!S && S.ad !== 0; let evT = 0, evK = null, evS = '', quiet = 0;
/* döyüş hesabı kadrlara bölünür ki, ekran donmasın. Pəncərə açıq olanda gözləyir, şərait dəyişibsə ləğv olunur */
let job = null; const calc = (b, ok, done, sl) => { if (!sl) { Battle.auto(b); return done(); } job = { b, n: 0, ok, done, s: S }; };
function jobRun() {
  const j = job; if (!j) return; if (j.s !== S || !j.ok()) { job = null; return; } if (FB || inMod()) return; const t = performance.now(), b = j.b;
  while (!b.win && j.n++ < 6000) { if (j.n % 15 === 1) { Battle.think(b, 'A', 1); Battle.think(b, 'B', b.duel); } Battle.step(b); if (performance.now() - t > 6) return; } job = null; j.done();
}
function autoHold(sl) {
  const v = S.ev; if (!v) return; if (S.own[v.p] !== S.me || !S.p[v.e]?.alive || !E.warWith(v.e, S.me)) { S.ev = null; return render(); } // hücum edən artıq yoxdur
  const P = raidP(v); P.men = Math.max(100, Math.floor(P.home)); P.rm = 0; P.re = {}; P.eq = {}; for (const k in P.pool) if (P.pool[k] >= 1) P.eq[k] = Math.floor(P.pool[k]); P.tot = full(P);
  const b = mk(P, P.p * 7 + S.week + 1); dig(b, 'B', trN(P.p)); calc(b, () => S.ev === v && S.own[v.p] === S.me, () => {
  const win = b.win === 'B', L = Battle.losses(b, 'B'), fo = Battle.losses(b, 'A');
  const part = g => ({ men: Math.round(L.men * g.men / Math.max(1, P.tot.men)), eq: Object.fromEntries(Object.entries(L.eq).map(([k, n]) => [k, n * (g.eq[k] || 0) / Math.max(1e-9, P.tot.eq[k] || 0)])) }), me = part(P), H = P.hp.filter(h => h.on); for (const h of H) E.hurt(h.o, part(h.G), 2);
  quiet = 1; try { E.settle({ p: P.p, foe: P.foe, att: 0, win, lossMe: me, lossFoe: fo }); } finally { quiet = 0; } S.ev = null; ownDirty = dirty = true; const n = E.P(P.p)[0], t = `${n} ${win ? 'qorundu' : 'itirildi'}: ${E.nm(P.foe)} ${num(fo.men)}, siz ${num(me.men)} əsgər itirdiniz${H.length ? `. ${H.map(h => E.nm(h.o)).join(', ')} kömək etdi` : ''}`;
  (S.dl ??= []).unshift([S.week, t, win ? 1 : 0]); S.dl.length = Math.min(6, S.dl.length); save(); finish(); stepR(); }, sl);
}
/* zəifləmə xəbəri: eyni yerdə, 10 saniyə */
let wkN = null, wkT = 0; /* bir sətirlik kiçik yazı, 4,5 saniyə */ const WKT = { pw: x => [`Zəiflədiniz: gücünüz ${nf(x.d * 100)}% düşdü`, `${x.men >= 100 ? `Son ${x.w} həftədə ${num(x.men)} əsgər azalıb. ` : ''}Yeni əsgər yığın və zədəli texnikanı təmir edin`, 'men'], cash: x => [x.w ? 'Pulunuz bitir' : 'Xəzinəniz boşdur', `${x.w ? `Təxminən ${x.w} həftəyə xəzinə boşalacaq. ` : ''}${x.net < 0 ? `Büdcə həftədə ${usd(-x.net)} azalır: xərci azaldın və ya gəliri artırın` : 'Gəliri artırın'}`, 'me'], mor: x => [`Xalqın ruhu düşüb: ${nf(x.v)}%`, 'Ordu pis vuruşur, üsyan ola bilər. Hərbi vergini azaldın', 'me'] };
function weakShow() { const x = S && S.over !== 'lost' && E.weaken(); if (!x) return; const [t, d, b] = WKT[x.k](x); wkN = { s: S, t, d, b }; wkT = 4500; }
Object.assign(act, { wkg() { const b = wkN?.b || 'me'; wkN = null; if (CT) act.ctx(); act.tab(b); }, wkx() { wkN = null; } });
document.body.insertAdjacentHTML('beforeend', '<div id="evb" class="wk" hidden role="status"></div>');
const evWho = v => esc(E.nm(v.e)) + (v.h?.length ? ` + ${v.h.map(j => esc(E.nm(j))).join(' + ')}` : '');
function evFrame(dt) { // hər kadrda çağırılır
  const free = $('modal').hidden && $('fight').hidden, w = wkN && S && wkN.s === S && S.over !== 'lost' && wkT > 0 && free; dt = Math.min(dt, 250);
  if (!w) { if (wkN && (wkN.s !== S || wkT <= 0)) wkN = null; if (!$('evb').hidden) $('evb').hidden = true; }
  else { wkT -= dt; if (evS !== wkN && !busy) { evS = wkN; $('evb').innerHTML = btn('wkg', `<span>${wkN.t}</span>`).replace('<button', `<button title="${esc(wkN.d)}"`); } if (evS === wkN) $('evb').hidden = false; }
  if (job && !S?.ev) jobRun(); const v = S?.ev; if (!v || !holdOn() || S.over === 'lost') { evK = null; return; } if (evK !== v) { evK = v; evT = 0; } if (spd && free) evT += dt;
  jobRun(); if (evT >= EVW() && free && !busy && !job) { evK = null; autoHold(1); }
}
/* prep: men/eq döyüşə başlayanlar, rm/re yedək, gar qarnizon da çağırılıb */
const maxM = () => Math.max(100, Math.floor(prep.home + (prep.gar ? Math.floor(E.garrison()) : 0)));
const maxA = () => Math.min(maxM(), Math.max(100, Math.floor(prep.lift))); // dənizdə ilk səfərə gəmilərin tutumu qədər, qalanı yedək kimi ikinci səfərlə
function setup() { prep.gar = 0; plan(100, 0); prepD(); }
function plan(a, r) { const P = prep, m = maxM(); P.pc = a + ' ' + r; P.men = Math.min(maxA(), Math.round(m * a / 100)); P.rm = Math.min(m - P.men, Math.round(m * (a + r) / 100) - P.men); P.eq = {}; P.re = {}; for (const k in P.pool) { P.eq[k] = Math.ceil(P.pool[k] * a / 100); P.re[k] = Math.min(P.pool[k] - P.eq[k], Math.round(P.pool[k] * r / 100)); } }
const reD = f => { const m = $('modal').firstChild, y = m?.scrollTop || 0, o = [...$('modal').querySelectorAll('details')].map(d => d.open); f(); prepD(); $('modal').querySelectorAll('details').forEach((d, i) => d.open = o[i]); $('modal').firstChild.scrollTop = y; };
act.plan = v => reD(() => plan(...v.split(' ').map(Number)));
act.gar = () => reD(() => { prep.gar = prep.gar ? 0 : 1; const [a, r] = (prep.pc || '100 0').split(' ').map(Number); plan(a, r); });
const resF = P => E.myForce(P.rm, Object.fromEntries(Object.entries(P.re).filter(x => x[1] > 0))), hasR = P => P.rm > 0 || Object.values(P.re).some(n => n > 0);
const defBase = y => y < 1935 ? .3 : .42; // müdafiəçinin üstünlüyü (tools/test-stance.mjs ilə ölçülüb)
const odds = r => r > 1.2 ? ['Üstünlük sizdədir', 'good'] : r > .85 ? ['Qüvvələr bərabərdir, taktika həll edəcək', ''] : ['Düşmən güclüdür, risk böyükdür', 'bad'];
const full = P => { const F = E.join(E.myForce(P.men, P.eq), P.hp.filter(h => h.on).map(h => h.G)); return P.att ? P.land ? F : { ...F, q: F.q * (1 + E.navy()) } : E.P(P.p)[6] ? { ...F, q: F.q * (1 + E.navy()) } : F; }; // siz + müttəfiqlər
/* düşmən də qoşununun 20%-ni yedəkdə saxlayır */
const cut = (G, k) => { const eq = {}; for (const t in G.eq) { const r = Math.floor(G.eq[t] * .2), n = k < .5 ? r : G.eq[t] - r; if (n > 0) eq[t] = n; } const r = Math.floor(G.men * .2); return { ...G, men: k < .5 ? r : G.men - r, eq }; };
const trN = p => 2 + (S.forts[p] || 0) + (E.caps().includes(p) ? 2 + Math.floor(E.cityLv(p, 'div') / 3) : 0); // səngər sayı: istehkam və paytaxt
const mk = (P, seed) => { const me = full(P), en = P.G.men >= 1000 ? cut(P.G, .8) : P.G, b = Battle.create({ seed, bi: E.biome(P.p), A: P.att ? me : en, B: P.att ? en : me, fort: P.att ? .06 : Math.min(.65, defBase(E.year()) + .03 * S.m.bl.qal + (S.st[P.p] ? .05 : 0) + .04 * (S.forts[P.p] || 0) + .01 * (E.caps().includes(P.p) ? E.cityLv(P.p, 'div') : 0)) }); b.rs = {}; if (hasR(P)) b.rs[P.att ? 'A' : 'B'] = { f: resF(P) }; if (en !== P.G) b.rs[P.att ? 'B' : 'A'] = { f: cut(P.G, .2) }; return b; };
act.ally = v => reD(() => { const h = prep.hp.find(h => h.o === +v); h.on = h.on ? 0 : 1; });
/* udma ehtimalı: eyni qüvvələrlə 8 müxtəlif meydanda sınaq döyüşü, hissə-hissə hesablanır ki, ekran donmasın */
let simN = 0;
function chance() {
  const id = ++simN, P = prep, R = []; let b = null, n = 0; const box = () => $('pch'); if (!box()) return; box().textContent = 'Udma ehtimalı hesablanır…'; box().className = '';
  const go = () => {
    if (id !== simN || prep !== P || !box()) return; const t = performance.now();
    while (performance.now() - t < 14) { if (!b) { b = mk(P, 101 + R.length * 37); if (!P.att) dig(b, 'B', trN(P.p)); n = 0; } if (n++ % 15 === 0) { Battle.think(b, 'A', true); Battle.think(b, 'B', false); } Battle.step(b); if (b.win || n > 6000) { R.push(b.win === (P.att ? 'A' : 'B')); b = null; if (R.length === 8) break; } }
    const w = R.filter(x => x).length; if (R.length === 8) { const c = Math.round(w / 8 * 100); box().textContent = `Udma ehtimalı: ${c === 100 ? '95%-dən çox' : c === 0 ? '5%-dən az' : '~' + c + '%'}`; box().className = c >= 70 ? 'good' : c <= 35 ? 'bad' : ''; } else setTimeout(go, 4);
  }; setTimeout(go, 250);
}
/* düzgün texnika: düşmənin hər qoşun növünə qarşı ən təsirli silah */
const CL = { ds: ['piyada və yüngül qoşun', 'piyadaya'], dh: ['zirehli texnika', 'zirehə'], da: ['aviasiya və dron', 'təyyarəyə'] }, clsOf = k => TYPES[k].air ? 'da' : TYPES[k].hard ? 'dh' : 'ds';
function advice(P) {
  const V = { ds: P.G.men, dh: 0, da: 0 }; for (const k in P.G.eq) V[clsOf(k)] += P.G.eq[k] * TYPES[k].price * 10; const T = V.ds + V.dh + V.da, F = full(P), av = E.types(E.year()).filter(k => TYPES[k].cat !== 'sea');
  return Object.keys(V).filter(c => V[c] / T > .07).map(c => { const aa = Object.keys(P.G.eq).some(k => TYPES[k].cat === 'aa'), ef = k => TYPES[k][c] * (TYPES[k].air && !aa ? 1.9 : 1), L = av.filter(k => TYPES[k][c] > 1).sort((a, b) => ef(b) - ef(a)); if (!L.length) return ''; let need = V[c] * (c === 'ds' ? .1 : .4); for (const k in F.eq) if (TYPES[k][c] > 1.5) need -= F.eq[k] * TYPES[k].price * 10 * TYPES[k][c] / TYPES[L[0]][c]; const ok = need <= 0, k = L.find(k => TYPES[k].price * 10 <= Math.max(need, 1) * 1.6) || L[0], n = Math.max(1, Math.ceil(need / (TYPES[k].price * 10))), c1 = E.cost(k, 'buy'), m = Math.min(n, Math.floor(S.m.cash / c1));
    return `<div class="item"><div><b class="${ok ? 'good' : 'bad'}">${ok ? '✓' : '!'} ${CL[c][0]}: ${nf(V[c] / T * 100)}%</b><small style="display:block">Ən yaxşı cavab: ${TYPES[k].name}. ${ok ? 'Texnikanız çatır.' : `Hələ ${nf(n)} ədəd lazımdır.`}</small></div>${ok || !P.att ? '' : btn('abuy', m ? `Al ${nf(m)}, ${usd(m * c1)}` : 'Pul çatmır', `${k} ${m}`, '', !m)}</div>`; }).join('');
}
act.abuy = v => { const [k, n] = v.split(' '), e = E.order(k, +n, 'buy'); if (e) return toast(e, 1); save(); head(); toast(`${nf(+n)} ədəd ${TYPES[k].name} alındı, 1 həftəyə gəlir. Sonra hücum edin.`); reD(() => { }); };
const all = P => hasR(P) ? E.join(full(P), [resF(P)]) : full(P);
const oddsT = () => { const [t, c] = odds(strength(all(prep)) / strength(prep.G)); return `<b class="${c}">${t}</b>`; };
const strength = f => (f.men + E.eqOf(f.eq)) * Math.pow(f.q, .7) ** 2 / 1e3;
function prepD() {
  const P = prep, war = E.warWith(S.me, P.foe), my = () => strength(all(P));
  dialog(`<h2>${P.att ? `${esc(E.P(P.p)[0])} üzərinə hücum` : `${esc(E.P(P.p)[0])} vilayətinin müdafiəsi`}</h2>${P.att && !war ? `<p class="bad">Bu, ${esc(E.nm(P.foe))} ilə müharibə deməkdir.</p>` : ''}
  <div class="duel"><div><span class="big" id="pmy">${pw(my())}</span><br><small>siz${P.hp.some(h => h.on) ? ' və müttəfiqlər' : ''}</small></div><small>qüvvə</small><div><span class="big">${pw(strength(P.G))}</span><br><small>${esc(E.nm(P.foe))}: ${num(P.G.men)} əsgər</small></div></div>
  <div><b id="pch"></b><p id="podds">${oddsT()}</p></div>${P.att ? '' : `<p>Müdafiədə vaxt sizin tərəfinizdədir. Səngərlər: ${trN(P.p)}, istehkam səviyyəsi ${S.forts[P.p] || 0}.</p>`}
  <div style="display:grid;gap:10px"><h3>Qoşunu bölün</h3><small>Bütün rayonlardakı qoşununuz gedə bilər. Döyüşə gedənlər dərhal vuruşur. Yedək arxada gözləyir, döyüşün ortasında «Yedəyi göndər» basanda təzə qüvvə kimi girir.</small>
  ${P.land ? '' : `<small>Dənizdən desant: gəmiləriniz bir səfərə ${num(maxA())} əsgər daşıyır, onlar döyüşə başlayır. Qalan əsgərlər yedək kimi ikinci səfərlə gəlir. Gəmi alsanız, daha çoxu birdən çıxar.</small>`}
  <div class="plan">${[['100 0', 'Hamısı döyüşə'], ['75 25', '75% döyüşə, 25% yedəyə'], ['50 50', 'Yarısı yedəyə'], ['50 0', 'Yarısı getsin, yarısı qalsın']].map(([v, l]) => btn('plan', l, v, P.pc === v ? 'on' : '')).join('')}</div>
  <div class="trp"><b>Qoşun</b><b>Döyüşə</b><b>Yedəyə</b>${trow('men', infName(E.year()), maxM(), P.men, P.rm)}${Object.keys(P.pool).map(k => trow(k, TYPES[k].name, P.pool[k], P.eq[k], P.re[k])).join('')}</div>
  ${(() => { const g = Math.floor(E.garrison()); return g >= 1 && P.land ? `<div class="item"><div><b>Qarnizonu da götür: ${num(g)} əsgər</b><small style="display:block">Tutulmuş vilayətləri qoruyurlar. Çağırsanız, ruh yüksəkliyi 4% düşür.</small></div>${btn('gar', P.gar ? 'Gəlir ✓' : 'Çağır', '', P.gar ? 'on' : '')}</div>` : ''; })()}</div>
  <div><h3>Müttəfiq köməyi</h3>${P.hp.length ? P.hp.map(h => `<div class="item"><div><b>${esc(E.nm(h.o))}</b><small style="display:block">${num(h.G.men)} əsgər, ${nf(Object.values(h.G.eq).reduce((a, b) => a + b, 0))} texnika</small></div>${btn('ally', h.on ? 'Gəlir ✓' : 'Çağır', h.o, h.on ? 'on' : '')}</div>`).join('') : `<small>${S.pacts.length ? 'Müttəfiqləriniz bu düşmənlə vuruşmur: onunla müqavilələri var.' : 'Müttəfiqiniz yoxdur. «Müharibə» bölməsində ittifaq bağlayın.'}</small>`}</div>
  <details id="padv"><summary>Hansı texnika lazımdır?</summary>${advice(P)}<small>Faiz düşmən qüvvəsinin tərkibidir.${Battle.ammo(full(P)) < .95 ? ' Toplarınız qoşunun 15%-dən çoxdur, mərmi hamısına çatmır: piyada və zirehli əlavə edin.' : ''}</small></details>
  <div class="row foot">${btn('go', 'Özüm idarə edim', 'me', 'go gr')}${btn('go', 'Avtomatik döyüş', 'auto', 'gr')}${btn(P.att ? 'close' : 'giveup', P.att ? 'İmtina' : 'Geri çəkil')}</div>`); chance();
}
const trow = (k, n, mx, a, r) => `<div><span>${n}</span><small id="tl-${k}">${trl(mx, a, r)}</small></div>${[['a', a, 'döyüşə'], ['r', r, 'yedəyə']].map(([w, v, l]) => `<input type="number" inputmode="numeric" min="0" max="${mx}" value="${v}" data-tr="${k}" data-w="${w}" aria-label="${n}, ${l}">`).join('')}`;
const trl = (mx, a, r) => `Var ${nf(mx)}, qalır ${nf(Math.max(0, mx - a - r))}`;
document.addEventListener('input', e => { // say yazılanda: ikisinin cəmi olandan çox olmasın, artığı o biri sütundan çıxsın
  const t = e.target, k = t.dataset?.tr; if (!prep || !k) return; const P = prep, M = k === 'men', mx = M ? maxM() : P.pool[k], v = clamp(Math.floor(+t.value) || 0, 0, mx), w = t.dataset.w; let a = M ? P.men : P.eq[k], r = M ? P.rm : P.re[k]; if (w === 'a') { a = M ? Math.min(v, maxA()) : v; r = Math.min(r, mx - a); if (a < v) t.value = a; } else { r = v; a = Math.min(a, mx - r); }
  if (M) { P.men = a; P.rm = r; } else { P.eq[k] = a; P.re[k] = r; } P.pc = ''; if (+t.value > mx) t.value = mx; const o = $('modal').querySelector(`[data-tr="${k}"][data-w="${w === 'a' ? 'r' : 'a'}"]`); if (o) o.value = w === 'a' ? r : a; $('tl-' + k).textContent = trl(mx, a, r); $('modal').querySelectorAll('.plan .on').forEach(x => x.classList.remove('on')); $('pmy').textContent = pw(strength(all(P))); $('podds').innerHTML = oddsT(); chance();
});
act.giveup = () => { const P = prep; prep = null; E.settle({ p: P.p, foe: P.foe, att: 0, win: 0, lossMe: { men: 0, eq: {} }, lossFoe: { men: 0, eq: {} } }); ownDirty = dirty = true; closeD(); save(); if (finish()) return; if (spd0) { spd = spd0; spd0 = 0; last = performance.now(); } render(1); };
act.go = v => {
  const P = prep; if (P.men < 100 && !Object.values(P.eq).some(n => n > 0)) return toast('Döyüşə ən azı 100 əsgər göndərin', 1); P.men = Math.max(P.men, 1); for (const k in P.eq) if (!P.eq[k]) delete P.eq[k]; if (P.gar && P.men + P.rm > P.home) S.m.mor = Math.max(10, S.m.mor - 4); prep = null; closeD(); if (P.att && !E.warWith(S.me, P.foe)) E.declare(S.me, P.foe); P.tot = full(P);
  const b = mk(P, P.p * 7 + S.week + 1); FB = { b, side: P.att ? 'A' : 'B', mode: 'war', P, tr: P.att ? 0 : trN(P.p) }; if (b.rs[FB.side] && v !== 'auto') b.rs[FB.side].man = 1; if (v === 'auto') { if (!P.att) autoTr(); Battle.auto(b); endFight(); } else enter();
};

/* ---------- üsyanla döyüş və avtomatik hücum ---------- */
const rebMy = (p, G) => { const D = E.defPool(p), n = Math.min(D.men, Math.max(500, Math.round(G.men * 3))), k = D.men > 0 ? n / D.men : 0, eq = {}; for (const t in D.eq) { const c = Math.floor(D.eq[t] * k); if (c > 0) eq[t] = c; } return E.myForce(Math.max(1, n), eq); }; // üsyançıdan 3 dəfə çox əsgər və ona uyğun texnika
const rebMk = p => { const G = E.rebForce(p); return Battle.create({ seed: p * 13 + S.week + 1, bi: E.biome(p), A: rebMy(p, G), B: G, fort: .06 }); };
act.rbf = v => { const [p, how] = v.split(' '); if (!E.rebSt(+p)?.arm) return closeD(); if (E.defPool(+p).men < 100) return toast('Boş əsgər yoxdur: əvvəl əsgər çağırın', 1); if (spd) spd0 = spd; spd = 0; closeD(); FB = { b: rebMk(+p), side: 'A', mode: 'reb', rp: +p, tr: 0 }; if (how === 'auto') { Battle.auto(FB.b); endFight(); } else enter(); };
const aaLog = t => { (S.aa.log ??= []).unshift([S.week, t]); S.aa.log.length = Math.min(6, S.aa.log.length); toast('Avto: ' + t); };
function autoReb() { // hər həftə ən çoxu bir üsyan
  for (const p of E.rebs()) { const r = E.rebSt(p); if (!r.arm) { if (!E.rebPolice(p)) { aaLog(`${E.P(p)[0]}, etiraz dağıdıldı`); return 1; } continue; } const G = E.rebForce(p); if (E.defPool(p).men < 100 || strength(rebMy(p, G)) < strength(G) * 1.2) continue; const b = rebMk(p); Battle.auto(b); const l = Battle.losses(b, 'A'), w = b.win === 'A'; E.rebEnd(p, w, l, Battle.losses(b, 'B').men); aaLog(`${E.P(p)[0]}, üsyan ${w ? 'yatırıldı' : 'yatırılmadı'}, itki ${num(l.men)}`); return 1; } return 0;
}
function autoBomb() { // yalnız qayıdan silahlar: ən zəif sərhəd vilayətini yumşaldır
  if (E.year() < 1915 || !Object.keys(S.m.inv).some(k => TYPES[k].air && S.m.inv[k].n >= 1)) return; for (const w of E.myWars()) { const o = w.a === S.me ? w.d : w.a, t = weakest(o)?.[0] ?? E.provs(o)[0]; if (E.bombNo(t)) continue; const eq = Object.fromEntries(E.bombKit(t).filter(x => x.ok && !x.one).map(x => [x.k, x.n])), r = E.bomb(t, eq, 'men'); if (!r.no) { shoot(r.from, t, 3, 1); aaLog(`${E.P(t)[0]} uzaqdan vuruldu, düşmən itirdi: ${hitLine({ men: r.men, eq: r.eqL, ind: r.ind, cash: r.cash })}`); return; } }
}
function autoWar(sl) {
  const a = S.aa; if (!a || S.over === 'lost' || S.ev || FB || inMod()) return; if (a.r && autoReb()) return; if (a.b) autoBomb(); if (!a.w || S.week < (a.at || 0)) return; a.at = S.week + 3; if (S.m.mor < 35) return void (a.no = 'Gözləyir: qoşunun ruhu 35%-dən aşağıdır.');
  const foes = E.myWars().map(w => w.a === S.me ? w.d : w.a), L = foes.length ? foes : a.w === 2 && S.agg < 50 ? E.neighbors(S.me).filter(o => !E.allied(o, S.me) && !S.trade.includes(o)) : []; if (!L.length) return void (a.no = a.w === 2 && !foes.length && S.agg >= 50 ? 'Gözləyir: aqressivlik 50-dən yuxarıdır.' : 'Gözləyir: müharibə yoxdur.'); let best = null;
  for (const o of L) for (const p of E.provs(o)) { if (E.canAttack(p) || (E.capOf(o) === p && E.nukeBlock(o))) continue; const G = E.garrisonOf(p), A = E.attPool(p), R = E.reach(p), men = Math.min(A.men, R.land ? 1e12 : R.lift); if (men < 100) continue; const r = strength(E.myForce(men, A.eq)) / Math.max(.001, strength(G)); if (!best || r > best.r) best = { r, p, o, G, A, R, men }; }
  if (!best || best.r < (foes.length ? 1.35 : 1.7)) return void (a.no = 'Gözləyir: üstünlük hələ sizdə deyil, ordunu gücləndirin.'); a.no = ''; const { p, o, G, A, R, men } = best; if (!foes.length) E.declare(S.me, o);
  const P = { p, foe: o, att: 1, G, pool: A.eq, home: A.men, men, rm: 0, eq: { ...A.eq }, re: {}, hp: [], land: R.land }, b = mk(P, p * 7 + S.week + 1); calc(b, () => S.own[p] === o && !E.canAttack(p) && !S.ev, () => {
  const w = b.win === 'A', l = Battle.losses(b, 'A'), r = E.settle({ p, foe: o, att: 1, win: w, lossMe: l, lossFoe: Battle.losses(b, 'B') }); ownDirty = dirty = true; if (w && r.end === 'fall') store.xp++; aaLog(`${E.P(p)[0]} (${E.nm(o)}) ${w ? r.end === 'fall' ? `alındı, ölkə təslim oldu. Sizə keçdi: ${num(r.sp.men)} əsgər, ${usd(r.sp.cash)}, texnika: ${spL(r.sp, 3)}` : r.end === 'nuke' ? 'üçün məcburi sülh oldu' : 'alındı' : 'alınmadı'}, itki ${num(l.men)}`); }, sl);
}

/* ---------- döyüş bölməsi (sərbəst, tarixi, onlayn) ---------- */
let fy = 2026, fmode = 'eq';
const equal = (y, name, k = 1) => { const n = 60000 * k; return { name, men: n, eq: E.arsenal(n * .07, 1, y, 1), q: 1, y, mod: {} }; };
const ownForce = () => { const e = {}; for (const k in S.m.inv) if (S.m.inv[k].n) e[k] = S.m.inv[k].n; return E.myForce(E.free(), e); };
function fightTab() {
  const top = Net.state === 'on' ? `<div class="seg ${Net.p2on() ? '' : 's3'}">${[['duel', 'Onlayn'], ...(Net.p2on() ? [] : [['klan', 'Klan']]), ['chat', 'Çat' + (chatNew() ? ' •' : '')]].map(([k, l]) => btn('oseg', l, k, oseg === k ? 'on' : '')).join('')}</div>` : ''; if (top && oseg === 'klan') return top + klanT(); if (top && oseg === 'chat') return top + chatT();
  const all = Net.peers(), L = all.filter(p => inMode(p.presence.pl)), oth = store.om === 'fr' ? 0 : all.filter(p => !okG(p.presence.pl?.g) && elOf(p) !== myEl()).length, me = Net.me(), inv = all.filter(p => p.presence.ch?.to === me && p.presence.ch.id !== declined), kn = p => { const c = okC(p.presence.pl?.c); return c ? `, klan: ${esc(c.n)}` : ''; };
  return `${top}<div>${Net.state === 'on' ? `<h2>${store.om === 'fr' ? 'Dostlarla oyun' : `Ümumi onlayn, əyalət ${myEl()}`}</h2><div class="row" style="margin:10px 0">${btn('fmode', 'Hamı ilə', 'all', 'gr' + (store.om === 'fr' ? '' : ' on'), Net.p2on() ? 'Burada yalnız dostlarla oynamaq olur' : '')}${btn('fmode', 'Yalnız dostlarla', 'fr', 'gr' + (store.om === 'fr' ? ' on' : ''))}</div>${store.om === 'fr' ? friendT() : ''}<label class="f" for="nick">Adınız<input type="text" id="nick" maxlength="20" value="${esc(store.nick || '')}" placeholder="Komandir"></label>
  ${inv.map(p => `<div class="quest" style="margin-top:10px"><h3>${esc(pn(p))} sizi döyüşə çağırır</h3><span>${p.presence.ch.m === 'own' ? 'Hər kəs öz ordusu ilə. Uduzan qalibin klanına qoşulur' : `Bərabər qüvvə, ${ys(+p.presence.ch.y || 2026)}`}</span><div class="row">${btn('accept', 'Qəbul et', p.peer, 'go')}${btn('decline', 'İmtina', p.presence.ch.id)}</div></div>`).join('')}
  ${L.length ? L.map(p => `<div class="item"><div><h3>${esc(pn(p))}</h3><small>${p.presence.pl.w ? `${esc(String(p.presence.pl.w).slice(0, 40))}, güc ${nf(+p.presence.pl.pw || 0)}` : 'Kampaniyasız'}${kn(p)}${p.presence.pl.b ? ', döyüşdədir' : ''}</small></div><div class="row">${btn('invite', 'Bərabər', p.peer + ' eq', '', p.presence.pl.b)}${btn('invite', 'Öz ordumla', p.peer + ' own', '', p.presence.pl.b || !S || !p.presence.pl.pw)}</div></div>`).join('') : `<p style="margin-top:10px">${store.om === 'fr' ? 'Dostunuz hələ qoşulmayıb. Eyni kodu yazıb oyunu açanda burada görünəcək.' : 'Bu əyalətdə hazırda oyunda başqa oyunçu yoxdur. Kimsə oyunu eyni vaxtda açanda burada görünəcək.'}</p>`}${oth ? `<small>Başqa əyalətlərdə ${oth} oyunçu var.</small>` : ''}${baseT()}<small>«Öz ordumla» döyüşündə uduzan oyunçu qalibin klanına qoşulur. Onlayn döyüşün itkiləri kampaniyanıza keçmir.</small>` : `<h2>Dostla onlayn döyüş</h2>${Net.canP() ? `<p class="dim">Otaq açın, kodu dostunuza göndərin. İkiniz də oyunda olanda döyüşə çağıra bilərsiniz.</p>${friendT()}` : Net.state === 'wait' ? '<p>Otağa qoşulur…</p>' : Net.state === 'login' ? `<p>Onlayn döyüş, klan və çat üçün Google hesabınızla daxil olun.</p><div class="row">${btn('gin', 'Google ilə daxil ol', '', 'go')}</div>` : '<p>Onlayn rejim hazırda qoşulmayıb.</p>'}`}</div>
  <div><h2>Kompüterə qarşı</h2><p class="dim">Kampaniyadan kənar məşq döyüşü. Hücumda düşmən bayrağını tutun, müdafiədə öz bayrağınızı qoruyun.</p><div class="two" style="margin:10px 0"><label>İl<input type="number" id="fyr" min="-500" max="2026" value="${fy}"></label><label>Yer<select id="fbi">${[['field', 'Düzənlik'], ['mount', 'Dağ'], ['snow', 'Qar'], ['desert', 'Səhra'], ['jungle', 'Cəngəllik'], ['steppe', 'Çöl']].map(([k, n]) => `<option value="${k}">${n}</option>`).join('')}</select></label></div><div class="row">${btn('free', 'Hücum edirəm', 'A', 'go gr')}${btn('free', 'Müdafiə edirəm', 'B', 'gr')}</div></div>
  <div><h2>Tarixi döyüşlər</h2><p class="dim">Tarixi təkrarlayın və ya məğlub tərəflə dəyişin. Qoşun sayları tarixçilərin təxminləridir.</p>${E.H.map(h => `<div class="item"><div><h3>${h.name}, ${ys(h.y)}</h3><small>${h.a} ${num(h.na)} — ${h.b} ${num(h.nb)}${store['h' + h.id + 'B'] ? '. Tarixi dəyişdiniz' : store['h' + h.id + 'A'] ? '. Qazanılıb' : ''}</small></div>${btn('hist', 'Döyüş', h.id)}</div>`).join('')}</div>`;
}
document.addEventListener('change', e => { if (e.target.id === 'fyr') fy = clamp(+e.target.value || 2026, -500, 2026); if (e.target.id === 'nick') { store.nick = e.target.value.trim().slice(0, 20); persist(); announce(); } });
act.free = v => { fy = clamp(+$('fyr').value || 2026, -500, 2026); spd = 0; FB = { b: Battle.create({ seed: Math.floor(Math.random() * 9999) + 1, bi: $('fbi').value, A: equal(fy, v === 'A' ? 'Siz' : 'Kompüter', 1), B: equal(fy, v === 'A' ? 'Kompüter' : 'Siz') , fort: v === 'B' ? defBase(fy) : .06 }), side: v, mode: 'free', tr: v === 'B' ? 3 : 0 }; enter(); };
act.hist = v => { const h = E.H.find(x => x.id === v); spd = 0; dialog(`<h2>${h.name}, ${ys(h.y)}</h2><p>Tarixdə qalib: ${h.a}. Hansı tərəflə vuruşursunuz?</p><div class="row">${btn('hgo', h.a, v + ' A', 'gr')}${btn('hgo', `${h.b} ilə tarixi dəyiş`, v + ' B', 'go gr')}</div>${btn('close', 'Geri')}`); };
act.hgo = v => { const [i, s] = v.split(' '), h = E.H.find(x => x.id === i); closeD(); FB = { b: Battle.create({ seed: Math.abs(h.y) + 1, bi: h.bi, A: E.histForce(h, 'a'), B: E.histForce(h, 'b'), duel: 1 }), side: s, mode: 'hist', h }; enter(); };

/* ---------- onlayn: hər şey presence ilə gedir, simulyasiyanı dəvət edən aparır ---------- */
let declined = null, sent = null, nr = null;
const pn = p => String(p.presence.pl.n || 'Komandir').slice(0, 20);
const myEl = () => S ? E.EL() : elP || elMax(), elOf = p => clamp(Math.round(+p.presence.pl?.e) || 1, 1, 99); // onlaynda yalnız eyni əyalətin oyunçuları görünür
const announce = () => Net.set({ pl: { n: store.nick || 'Komandir', w: S ? E.nm(S.me).slice(0, 40) : '', pw: S ? Math.round(E.power(S.me)) : 0, e: myEl(), g: store.om === 'fr' ? okG(store.fr) : '', c: myC(), b: FB && (FB.mode === 'host' || FB.mode === 'guest') ? 1 : 0, ...(Net.bases() ? { u: Net.bases().id } : {}) } });
const validF = f => { // qarşı tərəfdən gələn qüvvəni yoxla
  if (!f || typeof f !== 'object') return null; const o = { name: String(f.name || 'Rəqib').slice(0, 40), men: clamp(+f.men || 100, 100, 5e7), q: clamp(+f.q || 1, .1, 8), y: clamp(+f.y || 2026, -500, 2100), eq: {}, mod: {} }; for (const k in f.eq || {}) if (Object.hasOwn(TYPES, k)) o.eq[k] = clamp(+f.eq[k] || 0, 0, 1e7); for (const k in f.mod || {}) if (Object.hasOwn(CATS, k)) o.mod[k] = clamp(+f.mod[k] || 0, 0, 10); return o; };
act.invite = v => { const [to, m] = v.split(' '); sent = { to, id: 'b' + Math.random().toString(36).slice(2, 10), m, y: fy, f: m === 'own' ? ownForce() : null }; Net.set({ ch: sent, ac: null }); toast('Dəvət göndərildi'); };
act.decline = v => { declined = v; render(); };
act.accept = async peer => { const p = Net.peers().find(p => p.peer === peer), c = p?.presence.ch; if (!c) return toast('Dəvət artıq etibarsızdır', 1); if (c.m === 'own' && !S) return toast('Öz ordunuzla döyüşmək üçün əvvəl kampaniyanı açın', 1); declined = c.id; Net.set({ ch: null, ac: { to: peer, id: c.id, n: store.nick || 'Komandir', f: c.m === 'own' ? ownForce() : null } }); await joinRoom(String(c.id), 'guest', pn(p), uidOf(p), c.m === 'own'); };
async function joinRoom(id, mode, foe, pu0 = '', own = 0) { spd = 0; if (!/^b[a-z0-9]{1,20}$/.test(id)) return; try { nr = await Net.join(id); } catch { return toast('Otağa qoşulmaq alınmadı', 1); } FB = { mode, foe, side: mode === 'host' ? 'A' : 'B', b: null, seen: Date.now(), ord: {}, os: 0, done: 0, pu: pu0, own }; nr.onPeers(() => netRoom(), () => { if (FB && !FB.b?.win) lostPeer(); }); announce(); }
function netEvent() {
  if (!FB && sent) { const p = Net.peers().find(p => p.presence.ac?.id === sent.id && p.peer === sent.to); if (p) { const c = sent, a = p.presence.ac; sent = null; Net.set({ ch: null }); joinRoom(c.id, 'host', pn(p), uidOf(p), c.m === 'own').then(() => { if (!FB) return; const me = store.nick || 'Komandir', A = c.f || equal(c.y, me), B = validF(a.f) || equal(c.y, pn(p)); A.name = me; B.name = pn(p); FB.init = { seed: Math.floor(Math.random() * 9999) + 1, bi: ['field', 'mount', 'snow', 'steppe', 'jungle'][Math.floor(Math.random() * 5)], A, B, duel: 1 }; FB.b = Battle.create(FB.init); nr.presence({ init: FB.init }); enter(); }); } }
  if (tab === 'fight' && !FB) render(); chatR(); if (Net.bases() && !baseRd) baseSync(); if (!announced && Net.state === 'on') { announced = 1; announce(); }
}
let announced = 0;

/* ---------- dost otağı, klan, çat ----------
   Hər şey oyunçunun öz sənədindədir (bases/<id>): g dost kodu, c klan {i, n, at, x: bu vaxta qədər çıxmaq olmaz}, m son mesajlar [{i, t, x, r}].
   r: 'all' | 'k:<klan>' | 'g:<kod>'. Başqalarının məlumatına etibar yoxdur: hər dəfə yoxlanır, həmişə esc ilə göstərilir. */
let oseg = 'duel', chr = 'all', msAt = 0;
const okG = g => typeof g === 'string' && /^[a-z0-9]{4,10}$/.test(g) ? g : '', okC = c => c && okId(c.i) && typeof c.n === 'string' && c.n.trim() ? { i: c.i, n: c.n.trim().slice(0, 20), at: +c.at || 0, x: Math.min(+c.x || 0, Date.now() + 864e5) } : null;
const okM = m => m && okId(m.i) && typeof m.x === 'string' && m.x.trim() && typeof m.r === 'string' && /^(all|[kg]:[\w-]{1,40})$/.test(m.r) ? { i: m.i, t: Math.min(+m.t || 0, Date.now()), x: m.x.slice(0, 200), r: m.r } : null;
const inMode = b => !b ? false : store.om === 'fr' ? !!okG(store.fr) && b.g === store.fr : !okG(b.g) && (clamp(Math.round(+b.e) || 1, 1, 99)) === myEl();
const rid = p => p + Math.random().toString(36).slice(2, 10);
const mkCode = n => [...crypto.getRandomValues(new Uint8Array(n))].map(x => 'abcdefghjkmnpqrstuvwxyz23456789'[x % 31]).join(''); // oxşar hərflər (i, l, o, 0, 1) yoxdur
const frGo = () => { if (!Net.canP()) return; announced = 0; const g = store.om === 'fr' ? okG(store.fr) : ''; Net.lobby(g); }; // hesabsız dost döyüşü
const putB = () => (Net.bases() ? basePut() : Promise.resolve()).catch(() => toast('Yadda saxlanmadı, internetə baxın', 1));
function friendT() {
  const g = okG(store.fr); return `<div class="buy" style="margin-bottom:12px">${g ? `<div class="item"><div><h3>Dost kodu: ${g.toUpperCase()}</h3><small>Dostunuz oyunda bu kodu yazsın. Yalnız eyni kodu yazanlar bir-birini görür.</small></div>${btn('fcp', 'Kopyala', '', 'go')}</div>` : '<small>Yeni otaq açın və ya dostunuzun kodunu yazın.</small>'}<div class="row"><input type="text" id="fcd" maxlength="10" placeholder="Dostun kodu" aria-label="Dostun kodu" style="flex:1;width:auto" autocapitalize="characters" autocomplete="off">${btn('fjn', 'Qoşul')}</div>${btn('fmk', g ? 'Yeni kod yarat' : 'Otaq aç', '', g ? '' : 'go')}</div>`;
}
act.oseg = v => { oseg = v; if (v === 'chat') chatSeen(); render(1); baseSync(); };
act.fmode = v => { store.om = v; persist(); announce(); putB(); render(); };
act.fmk = () => { store.fr = mkCode(8); store.om = 'fr'; persist(); frGo(); announce(); putB(); render(); };
act.fjn = () => { const g = okG($('fcd').value.trim().toLowerCase()); if (!g) return toast('Kod 4–10 hərf və rəqəmdən ibarətdir', 1); store.fr = g; store.om = 'fr'; persist(); frGo(); announce(); putB(); render(1); baseSync(); toast('Dost otağına qoşuldunuz'); };
act.fcp = async () => { const t = window.claude ? store.fr.toUpperCase() : location.origin + location.pathname + '#D-' + store.fr; try { await navigator.clipboard.writeText(t); toast(window.claude ? 'Kod kopyalandı' : 'Link kopyalandı, dostunuza göndərin'); } catch { dialog(`<h2>Dostunuza göndərin</h2><textarea rows="3" readonly>${esc(t)}</textarea>${btn('close', 'Bağla')}`); } };

const myC = () => okC(mineB.c), people2 = () => { const id = Net.bases()?.id; return [...(id && baseRd ? [{ u: id, n: store.nick || 'Komandir', w: S ? E.nm(S.me) : mineB.w, pw: S ? E.power(S.me) : mineB.pw || 0, c: myC(), at: Date.now(), me: 1 }] : []), ...baseL]; };
function clans() { const K = {}; for (const b of people2()) if (b.c) { const k = K[b.c.i] ??= { i: b.c.i, n: b.c.n, a: 1e15, pw: 0, l: [] }; if (b.c.at < k.a) { k.a = b.c.at; k.n = b.c.n; } k.pw += b.pw; k.l.push(b); } return Object.values(K).sort((a, b) => b.pw - a.pw); }
const mates = () => { const c = myC(); return c ? people2().filter(b => b.c?.i === c.i).length : 0; }, klanK = () => 1 + Math.min(1, .1 * Math.max(0, mates() - 1)); // onlayn mükafata klan əlavəsi
function klanT() {
  if (!Net.bases()) return '<p>Klan üçün hesabınıza daxil olmalısınız.</p>'; if (!baseRd) return '<p>Yüklənir…</p>'; const c = myC(), K = clans(), k = c && K.find(x => x.i === c.i), live = new Set(Net.peers().map(uidOf)), lock = c && c.x > Date.now() ? Math.ceil((c.x - Date.now()) / 36e5) : 0;
  return `${c ? `<div><h2>${esc(k?.n || c.n)}</h2><p class="dim">${k?.l.length || 1} üzv, ümumi güc ${nf(k?.pw || 0)}. Onlayn mükafatınız +${nf((klanK() - 1) * 100)}%.</p>${(k?.l || []).sort((a, b) => b.pw - a.pw).slice(0, 40).map(b => `<div class="item"><div><h3>${esc(b.n)}${b.me ? ' (siz)' : ''}</h3><small>${b.w ? esc(b.w) + ', ' : ''}güc ${nf(b.pw)}</small></div><small class="${b.me || live.has(b.u) ? 'good' : ''}">${b.me || live.has(b.u) ? 'oyundadır' : 'oyunda deyil'}</small></div>`).join('')}<div class="row">${btn('kch', 'Klan çatı', '', 'go')}${btn('klv', lock ? `Çıxmaq: ${lock} saatdan sonra` : 'Klandan çıx', '', '', !!lock)}</div></div>` : `<div><h2>Klan</h2><p>Öz klanınızı qurun və ya birinə qoşulun. Üzvlər bir-birinə hücum etmir, hər üzv onlayn mükafatı 10% artırır.</p><div class="row" style="margin-top:10px"><input type="text" id="kn" maxlength="20" placeholder="Klanın adı" aria-label="Klanın adı" style="flex:1;width:auto">${btn('kmk', 'Yarat', '', 'go')}</div></div>`}
  <div><h3>Ən güclü klanlar</h3>${K.length ? K.slice(0, 20).map((x, i) => `<div class="item"><div><h3>${i + 1}. ${esc(x.n)}</h3><small>${x.l.length} üzv, güc ${nf(x.pw)}</small></div>${c ? c.i === x.i ? '<small class="good">sizin klan</small>' : '' : btn('kjn', 'Qoşul', x.i)}</div>`).join('') : '<small>Hələ klan yoxdur, birincisini siz qurun.</small>'}</div><small>Onlayn döyüşdə öz ordunuzla məğlub etdiyiniz oyunçu klanınıza qoşulur və 24 saat çıxa bilmir. Uduzsanız, siz qalibin klanına keçirsiniz.</small>`;
}
const setC = c => { mineB.c = c; announce(); return putB(); };
act.kmk = () => { const n = $('kn').value.trim().slice(0, 20); if (n.length < 2) return toast('Klana ən azı 2 hərfli ad verin', 1); setC({ i: rid('k'), n, at: Date.now(), x: 0 }); toast(`«${n}» klanı quruldu`); render(1); };
act.kjn = i => { const k = clans().find(x => x.i === i); if (!k) return; setC({ i, n: k.n, at: Date.now(), x: 0 }); toast(`«${k.n}» klanına qoşuldunuz`); render(1); };
act.klv = () => { const c = myC(); if (!c || c.x > Date.now()) return; setC(null); toast('Klandan çıxdınız'); render(1); };
act.kch = () => { chr = 'k'; act.oseg('chat'); };
const wonC = () => { if (!myC()) { mineB.c = { i: rid('k'), n: ((store.nick || 'Komandir') + ' klanı').slice(0, 20), at: Date.now(), x: 0 }; announce(); } return myC(); }; // qalibin klanı yoxdursa, özü yaranır

const chRoom = k => k === 'k' ? myC() ? 'k:' + myC().i : '' : k === 'g' ? okG(store.fr) ? 'g:' + store.fr : '' : 'all';
function chatL(r) { // sənədlərdən və oyunda olanlardan mesajları yığ
  const O = new Map(), add = (u, n, L, me) => { for (const q of Array.isArray(L) ? L.slice(-15) : []) { const m = okM(q); if (m && m.r === r && !(store.mut || []).includes(u)) O.set(u + m.i, { ...m, u, n, me }); } };
  add(Net.bases()?.id || 'me', store.nick || 'Komandir', mineB.m, 1); for (const b of baseL) add(b.u, b.n, b.m); for (const p of Net.peers()) add(uidOf(p) || p.peer, pn(p), p.presence.ms); return [...O.values()].sort((a, b) => a.t - b.t).slice(-60);
}
const chatNew = () => ['all', 'k', 'g'].some(k => { const r = chRoom(k); return r && chatL(r).some(m => !m.me && m.t > (store.cs?.[k] || 0)); }), chatSeen = () => { (store.cs ??= {})[chr] = Date.now(); persist(); };
const chT = t => { const d = new Date(t), n = new Date(); return (d.toDateString() === n.toDateString() ? '' : `${d.getDate()}.${String(d.getMonth() + 1).padStart(2, '0')} `) + `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`; };
const chatH = () => { const L = chatL(chRoom(chr)); return L.map(m => `<div class="msg${m.me ? ' me' : ''}"><b>${esc(m.n)}</b><small>${chT(m.t)}</small>${m.me ? '' : btn('cmu', 'Gizlət', m.u)}<p>${esc(m.x)}</p></div>`).join('') || '<small>Hələ mesaj yoxdur. Birincisini siz yazın.</small>'; };
function chatT() {
  if (chr !== 'all' && !chRoom(chr)) chr = 'all'; return `<div class="chips">${btn('chr', 'Hamı', 'all', chr === 'all' ? 'on' : '')}${btn('chr', 'Klan', 'k', chr === 'k' ? 'on' : '', !myC())}${btn('chr', 'Dostlar', 'g', chr === 'g' ? 'on' : '', !okG(store.fr))}</div><div id="chl" aria-live="polite">${chatH()}</div>
  <div class="row chw"><input type="text" id="chi" maxlength="200" placeholder="${chr === 'k' ? 'Klana yazın' : chr === 'g' ? 'Dostlara yazın' : 'Hamıya yazın'}" aria-label="Mesaj" enterkeyhint="send" autocomplete="off">${btn('chs', 'Göndər', '', 'go')}</div><small>Telefon nömrəsi, ünvan və şifrə yazmayın. Klan və dost çatı da tam gizli deyil.${store.mut?.length ? ` Gizlədilən: ${store.mut.length}.` : ''}</small>${store.mut?.length ? btn('cmu', 'Gizlədilənləri göstər', '') : ''}`;
}
function chatR() { const l = $('chl'); if (!l || oseg !== 'chat' || tab !== 'fight') return; const h = chatH(); if (l.dataset.h === h) return; const first = !l.dataset.h, p = $('panel'), end = p.scrollHeight - p.scrollTop - p.clientHeight < 160; l.dataset.h = h; l.innerHTML = h; if (first || end) p.scrollTop = p.scrollHeight; chatSeen(); }
act.chr = v => { chr = v; chatSeen(); render(1); chatR(); };
act.cmu = u => { store.mut = u ? [...new Set([...(store.mut || []), u])].slice(-50) : []; persist(); render(); toast(u ? 'Bu oyunçunun mesajları gizlədildi' : 'Hamısı yenidən görünür'); };
act.chs = () => { const t = $('chi'), x = t.value.replace(/\s+/g, ' ').trim().slice(0, 200), r = chRoom(chr); if (!x || !r) return; if (Date.now() - msAt < 1500) return toast('Bir az gözləyin', 1); msAt = Date.now(); mineB.m = [...(mineB.m || []), { i: rid('m'), t: msAt, x, r }].slice(-15); t.value = ''; Net.set({ ms: mineB.m.slice(-3) }); putB(); chatR(); $('panel').scrollTop = 1e9; };
document.addEventListener('keydown', e => { if (e.key !== 'Enter') return; if (e.target.id === 'chi') act.chs(); if (e.target.id === 'fcd') act.fjn(); });

/* ---------- oyunda olmayanda avtomatik müdafiə ----------
   Hər oyunçu yalnız öz sənədini yazır: bases/<id> = {n ad, w ölkə, pw güc, f qüvvə, h istehkam, at, r: hücum hesabatlarım, s: gördüyüm hesabatlar}.
   Hücum edənin hesabatı onun öz sənədində qalır, müdafiə olunan qayıdanda oradan oxuyur. */
let baseRd = 0, baseAt = 0, baseL = [], mineB = { r: [], s: [], m: [] }, baseJ = '', baseBusy = 0;
function baseOut() { baseRd = 0; baseL = []; baseJ = ''; mineB = { r: [], s: [], m: [] }; } // hesab dəyişəndə başqasının məlumatı qarışmasın
const uidOf = p => typeof p.presence.pl?.u === 'string' ? p.presence.pl.u.slice(0, 128) : '';
const okId = x => typeof x === 'string' && /^[\w-]{1,40}$/.test(x);
const baseParse = ([u, j]) => { try { const d = JSON.parse(j); if (!d || typeof d !== 'object') return null; return { u, n: String(d.n || 'Komandir').slice(0, 20), e: clamp(Math.round(+d.e) || 1, 1, 99), w: String(d.w || '').slice(0, 40), pw: Math.max(0, +d.pw || 0), h: clamp(+d.h || 0, 0, .2), at: +d.at || 0, f: d.f ? validF(d.f) : null, g: okG(d.g), c: okC(d.c), m: Array.isArray(d.m) ? d.m.slice(-15).map(okM).filter(Boolean) : [], r: Array.isArray(d.r) ? d.r.slice(-20).filter(x => x && okId(x.i)) : [], s: Array.isArray(d.s) ? d.s.filter(okId).slice(-80) : [] }; } catch { return null; } };
function baseForce() { const eq = {}; for (const k in S.m.inv) if (S.m.inv[k].n >= 1) eq[k] = Math.floor(S.m.inv[k].n); return E.myForce(S.m.men, eq); }
async function basePut() { // öz sənədimi yenilə: yalnız dəyişəndə
  const B = Net.bases(); if (!B || !baseRd) return; const on = store.ad !== 0, c = capF();
  if (S && on) mineB.f = baseForce(); if (!on) mineB.f = null;
  const d = { n: store.nick || 'Komandir', e: S ? E.EL() : mineB.e || 1, w: S ? E.nm(S.me).slice(0, 40) : mineB.w || '', pw: S ? Math.round(E.power(S.me)) : mineB.pw || 0, h: S ? c : mineB.h || 0, f: mineB.f || null, g: store.om === 'fr' ? okG(store.fr) : '', c: myC(), m: (mineB.m || []).slice(-15), r: mineB.r.slice(-20), s: mineB.s.slice(-80) }, j = JSON.stringify(d);
  Object.assign(mineB, d); if (j === baseJ) return; await B.put(JSON.stringify({ ...d, at: Date.now() })); baseJ = j;
}
const capF = () => S ? Math.min(.2, .01 * (S.forts[E.capOf(S.me)] || 0) + .03 * S.m.bl.qal) : 0; // paytaxtın istehkamı müdafiəyə kömək edir
async function baseSync() {
  const B = Net.bases(); if (!B || baseBusy) return; baseBusy = 1; baseAt = Date.now();
  try { const L = (await B.list()).map(baseParse).filter(Boolean), me = L.find(x => x.u === B.id); if (Net.bases() !== B) return;
    if (!baseRd) { const q = mineB; if (me) mineB = { ...me }; else mineB = { r: [], s: [], m: [] }; mineB.r = [...mineB.r, ...q.r]; mineB.m = [...(mineB.m || []), ...(q.m || [])].slice(-15); baseRd = 1; announce(); }
    baseL = L.filter(x => x.u !== B.id).sort((a, b) => b.at - a.at); baseNews(); await basePut(); if (tab === 'fight' && !FB && !['nick', 'chi', 'kn', 'fcd'].includes(document.activeElement?.id)) render(); chatR();
  } catch { } finally { baseBusy = 0; }
}
function report(u, k, win, me, fo) { // u: müdafiə olunan oyunçu, win: mən qazandım
  if (!u || !Net.bases()) return; mineB.r.push({ i: Math.random().toString(36).slice(2, 12), u, k, w: win ? 1 : 0, ...(win ? { c: wonC() } : {}), a: Math.round(me.men), d: Math.round(fo.men), t: Date.now() }); mineB.r = mineB.r.slice(-20); basePut().catch(() => { });
}
function baseNews() { // siz olmayanda nə olub
  const id = Net.bases()?.id; if (!id || !baseRd || !S || FB || !$('modal').hidden || prep) return; // kampaniya açılana qədər gözləyir ki, mükafat itməsin
  const N = baseL.flatMap(b => b.r.filter(r => r.u === id && !mineB.s.includes(r.i)).map(r => ({ ...r, n: b.n }))).sort((a, b) => (+a.t || 0) - (+b.t || 0)).slice(-10); if (!N.length) return;
  mineB.s.push(...N.map(r => r.i)); basePut().catch(() => { }); const good = N.filter(r => !r.w).length; let x = ''; if (good) { const g = E.SC.pol[S.me].val * .02 * Math.min(3, good); S.m.cash += g; x = `<p class="good">Müdafiə mükafatı: +${usd(g)}</p>`; save(1); }
  const cap = N.filter(r => r.w && okC(r.c) && okC(r.c).i !== myC()?.i).pop(); if (cap) { const c = okC(cap.c); setC({ i: c.i, n: c.n, at: Date.now(), x: Date.now() + 864e5 }); x += `<div class="quest"><h3>«${esc(c.n)}» klanına qoşuldunuz</h3><span>${esc(cap.n)} sizi məğlub etdi. 24 saatdan sonra klandan çıxa bilərsiniz.</span></div>`; }
  render(); dialog(`<h2>${N.every(r => r.k === 'duel') ? 'Onlayn döyüşün nəticəsi' : 'Siz olmayanda'}</h2>${N.map(r => `<div class="item"><div><h3>${esc(r.n)} ${r.k === 'duel' ? 'sizi məğlub etdi' : r.k === 'left' ? 'ilə döyüşünüz bitdi' : 'sizə hücum etdi'}</h3><small class="${r.w ? 'bad' : 'good'}">${r.w ? 'Ordunuz uduzdu' : r.k === 'left' ? 'Ordunuz özü qazandı' : 'Ordunuz özü müdafiə olundu və qazandı'}. İtkiniz ${num(clamp(+r.d || 0, 0, 5e7))}, rəqibin itkisi ${num(clamp(+r.a || 0, 0, 5e7))}.</small></div></div>`).join('')}${x}<small>Bu döyüşlərin itkiləri kampaniyanıza keçmir.</small>${btn('close', 'Aydındır', '', 'go')}`);
}
const hitWait = u => { const t = Math.max(0, ...mineB.r.filter(r => r.u === u && r.k === 'hit').map(r => +r.t || 0)), m = Math.ceil((t + 36e5 - Date.now()) / 6e4); return m > 0 ? `Bu oyunçuya ${m} dəqiqədən sonra yenidən hücum edə bilərsiniz` : ''; };
function baseT() {
  if (!Net.bases()) return ''; const on = store.ad !== 0, live = new Set(Net.peers().map(uidOf)), L = baseL.filter(b => b.f && inMode(b) && !live.has(b.u)).slice(0, 12);
  return `<div class="buy" style="margin:12px 0"><div class="item"><div><h3>Avtomatik müdafiə</h3><small>${on ? S ? 'Oyundan çıxanda sizə hücum edilsə, bütün ordunuzla kompüter sizi müdafiə edir. Qayıdanda nəticəni görürsünüz, hər qələbəyə mükafat alırsınız.' : 'Kampaniyanı açın ki, ordunuz müdafiəyə qalxsın.' : 'Bağlıdır: siz olmayanda sizə hücum etmək olmur, mükafat da yoxdur.'}</small></div>${btn('ad', on ? 'Açıqdır' : 'Bağlıdır', '', on ? 'on' : '')}</div></div>
  ${L.length ? `<div><h3>Oyunda olmayanlar</h3>${L.map(b => `<div class="item"><div><h3>${esc(b.n)}</h3><small>${b.w ? esc(b.w) + ', ' : ''}güc ${nf(b.pw)}, ${num(b.f.men)} əsgər${b.c ? `, klan: ${esc(b.c.n)}` : ''}. Ordusunu kompüter müdafiə edir</small></div>${btn('hitb', 'Hücum et', b.u, 'go', S ? b.c && b.c.i === myC()?.i ? 'Klan yoldaşınızdır' : hitWait(b.u) || 0 : 'Əvvəl kampaniyanı açın')}</div>`).join('')}</div>` : ''}`;
}
act.ad = () => { store.ad = store.ad === 0 ? 1 : 0; persist(1); render(); basePut().catch(() => toast('Yadda saxlanmadı, internetə baxın', 1)); };
act.hitb = u => { const t = baseL.find(b => b.u === u); if (!t?.f || !S || (t.c && t.c.i === myC()?.i)) return; const w = hitWait(u); if (w) return toast(w, 1); spd = 0; const G = { ...t.f, name: t.n }, A = baseForce(); A.name = store.nick || 'Komandir'; const y = Math.max(A.y, G.y), b = Battle.create({ seed: Math.floor(Math.random() * 9999) + 1, bi: ['field', 'mount', 'snow', 'steppe'][Math.floor(Math.random() * 4)], A, B: G.men >= 1000 ? cut(G, .8) : G, fort: defBase(y) + t.h }); if (G.men >= 1000) b.rs = { B: { f: cut(G, .2) } }; FB = { b, side: 'A', mode: 'base', tu: { u, n: t.n }, tr: 0 }; enter(); };
function netRoom() {
  if (!FB || !nr) return; const p = nr.peers().find(p => !p.sameTab && p.kind !== 'agent'); if (!p) { if (FB.met && FB.b && !FB.b.win && Date.now() - FB.seen > 6000) lostPeer(); return; } FB.met = 1; FB.seen = Date.now(); const d = p.presence;
  if (FB.mode === 'guest') { if (!FB.b && d.init) { const i = d.init, A = validF(i.A), B = validF(i.B); if (!A || !B) return; FB.b = Battle.create({ seed: clamp(+i.seed || 1, 1, 1e5), bi: ['field', 'mount', 'snow', 'steppe', 'jungle', 'desert'].includes(i.bi) ? i.bi : 'field', A, B, duel: 1 }); enter(); } if (FB.b && d.s) { FB.live = 1; FB.wait = +d.s.d || 0; Battle.unsnap(FB.b, d.s); if (FB.b.win && !FB.done) endFight(); } }
  else if (FB.b && !FB.b.win && d.q === 1) { FB.b.win = 'A'; FB.left = 1; if (!FB.done) endFight(); }
  else if (FB.b && d.o) for (const [id, o] of Object.entries(d.o)) if (Array.isArray(o) && FB.ord[id] !== o[0]) { FB.ord[id] = o[0]; const u = FB.b.u.find(u => u.id === +id && u.side === 'B'); if (!u || u.rt) continue; if (o[1] === 'm') { u.tg = 0; u.cr = null; u.tx = clamp(+o[2] || 0, 20, 1580); u.ty = clamp(+o[3] || 0, 25, 975); if (FB.wait > 0) { u.x = Math.max(u.tx, 1000); u.y = u.ty; u.tx = null; } } else if (o[1] === 't') { u.tg = +o[2] || 0; u.tx = null; } else if (o[1] === 's') { u.tg = 0; u.tx = null; } u.rs = o[1] === 's' ? null : u.st || u.rs; u.st = { a: 'att', f: 'fl', d: 'def' }[o[1]] || null; if (u.st) { u.tg = 0; u.tx = null; u.cr = null; } if (['line', 'wedge', 'sq'].includes(o[4])) u.fm = o[4]; }
}
/* rəqibin əlaqəsi kəsilsə, onun ordusunu kompüter idarə edir, döyüş bu cihazda davam edir */
function lostPeer() { if (!FB || FB.done || FB.solo) return; if (FB.b) { FB.solo = 1; FB.left = 1; if (FB.mode === 'guest') { FB.mode = 'host'; for (const u of FB.b.u) if (u.nx !== undefined) { u.x = u.nx; u.y = u.ny; } } FB.wait = Math.min(FB.wait || 0, 3); thinkAt = 0; facc = 0; nr?.leave().catch(() => { }); nr = null; bar(); toast('Rəqib çıxdı: ordusunu kompüter müdafiə edir', 1); } else { leave(); toast('Rəqib otaqdan çıxdı', 1); } }
function leave() { nr?.leave().catch(() => { }); nr = null; FB = null; Net.set({ ac: null, ch: null }); announce(); }

/* ---------- idarəetmə ---------- */
function enter() {
  const mineA = FB.side !== 'B'; Battle.COL.A = mineA ? '#d8392b' : '#2f6fa8'; Battle.COL.B = mineA ? '#2f6fa8' : '#d8392b'; // oyunçu həmişə qırmızıdır
  $('toasts').innerHTML = '';  fsel.clear(); FB.sp = FB.mode === 'host' || FB.mode === 'guest' ? .5 : fsp; FB.pause = false; FB.trM = false; more = false; if (FB.tr) FB.b.tr = []; { const net = FB.mode === 'host' || FB.mode === 'guest'; for (const u of FB.b.u) if (net || u.side === FB.side) u.st = net || FB.tr ? 'def' : 'att'; } FB.deploy = FB.mode !== 'host' && FB.mode !== 'guest'; if (FB.deploy) FB.b.man = FB.side; if (FB.mode === 'host') FB.wait = 20; $('fight').hidden = false; fsize(); const small = fw < 700; fv.k = small ? Math.max(fh / 1000, .55) : Math.min(fw / 1600, fh / 1000); fv.x = small ? (FB.side === 'A' ? 330 : 1250) : 800; fv.y = 500; ffit(); boxMode = false; flast = performance.now(); bar(); hud();
}
function fsize() { const r = $('fst').getBoundingClientRect(); fw = r.width; fh = r.height; fc.width = fw * dpr; fc.height = fh * dpr; ffit(); }
function ffit() { fv.k = clamp(fv.k, Math.min(fw / 1600, fh / 1000), 2.4); const hx = fw / 2 / fv.k, hy = fh / 2 / fv.k; fv.x = hx > 800 ? 800 : clamp(fv.x, hx, 1600 - hx); fv.y = hy > 500 ? 500 : clamp(fv.y, hy, 1000 - hy); }
const pickU = (L, x, y) => L.map(u => [u, Math.hypot(u.x - x, u.y - (TYPES[u.k].air ? 26 : 0) - y)]).filter(q => q[1] < Math.max(38, 30 / fv.k)).sort((p, q) => p[1] - q[1])[0]?.[0];
const wx = e => { const r = fc.getBoundingClientRect(); return [(e.clientX - r.left - fw / 2) / fv.k + fv.x, (e.clientY - r.top - fh / 2) / fv.k + fv.y]; };
const mine = () => FB.b.u.filter(u => u.side === FB.side && !u.out && !u.rt);
// səngərlər: avtomatik olaraq ən öndəki piyadanın yerində qazılır
function dig(b, side, n) { b.tr ??= []; for (const u of b.u.filter(u => u.side === side && u.k === 'inf').sort((p, q) => Math.abs(p.y - 500) - Math.abs(q.y - 500))) if (n > 0 && !b.tr.some(q => Math.hypot(q.x - u.x, q.y - u.y) < 60)) { b.tr.push({ x: u.x, y: u.y, s: side }); n--; } return n; }
function autoTr() { FB.tr = dig(FB.b, FB.side, FB.tr); }
let more = false;
const zone = x => FB.side === 'A' ? Math.min(x, 560) : Math.max(x, 1000);
function order(o) {
  const b = FB.b; if (!fsel.size) return; const guest = FB.mode === 'guest', early = FB.deploy || (FB.mode === 'host' && FB.wait > 0);
  if (early && o.x !== undefined) { Battle.cmd(b, fsel, o); for (const u of b.u) if (fsel.has(u.id) && u.tx !== null) { u.x = zone(u.tx); u.y = u.ty; u.tx = null; } return; }
  Battle.cmd(b, fsel, o); if (guest) { FB.os++; for (const u of b.u) if (fsel.has(u.id)) FB.ord[u.id] = [FB.os, u.st ? { att: 'a', fl: 'f', def: 'd' }[u.st] : u.tg ? 't' : u.tx !== null ? 'm' : 's', u.tg || Math.round(u.tx || 0), Math.round(u.ty || 0), u.fm]; nr?.presence({ o: { ...FB.ord } }).catch(() => { }); }
  FB.ping = o.x !== undefined ? [o.x, o.y, performance.now()] : FB.ping;
}
{ const pt = new Map(); let mv = 0, pin = 0, start = null, lt = 0, pan = false, drag = null;
  fc.addEventListener('contextmenu', e => e.preventDefault());
  fc.addEventListener('pointerdown', e => { if (!FB?.b) return; fc.setPointerCapture(e.pointerId); pt.set(e.pointerId, [e.clientX, e.clientY]); if (pt.size === 1) { mv = 0; start = wx(e); const u = e.button === 0 && !boxMode && !FB.trM && !FB.svM ? pickU(mine(), ...start) : null; drag = u; pan = !u && (e.button === 1 || (e.pointerType !== 'mouse' && !boxMode)); } else { fbox = null; drag = null; FB.arrow = null; } });
  fc.addEventListener('pointermove', e => { const p = pt.get(e.pointerId); if (!p || !FB?.b) return; const dx = e.clientX - p[0], dy = e.clientY - p[1]; pt.set(e.pointerId, [e.clientX, e.clientY]); mv += Math.abs(dx) + Math.abs(dy); if (pt.size === 2) { const [a, b] = [...pt.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pin) fv.k *= d / pin; pin = d; fv.x -= dx / 2 / fv.k; fv.y -= dy / 2 / fv.k; ffit(); } else if (drag) { if (mv > 14) { if (!fsel.has(drag.id)) { fsel.clear(); fsel.add(drag.id); bar(); } FB.arrow = [drag.x, drag.y, ...wx(e)]; } } else if (pan) { fv.x -= dx / fv.k; fv.y -= dy / fv.k; ffit(); } else if (mv > 10 && e.buttons !== 2) fbox = [...start, ...wx(e)]; });
  const end = e => {
    const h = pt.delete(e.pointerId); pin = 0; if (!h || !FB?.b || e.type === 'pointercancel') { fbox = null; drag = null; if (FB) FB.arrow = null; return; } const b = FB.b;
    if (FB.arrow) { const [, , x, y] = FB.arrow; FB.arrow = null; drag = null; const en = pickU(b.u.filter(u => u.side !== FB.side && !u.out && !u.rt), x, y); en && !FB.deploy ? order({ tg: en.id }) : order({ x, y }); return; } drag = null;
    if (FB.trM && FB.deploy) { const [x, y] = wx(e); if (mv < 14) { b.tr.push({ x: zone(x), y: clamp(y, 50, 950), s: FB.side }); if (--FB.tr <= 0) FB.trM = false; bar(); hud(); } return; }
    if (FB.svM && mv < 14) { const [x, y] = wx(e), n = Battle.salvo(b, FB.side, x, y); if (n) FB.svM = false; else toast('Toplar ora çatmır, daha yaxın yer seçin', 1); bar(); return; }
    if (fbox) { const [a, c, d, f] = fbox; fbox = null; if (!e.shiftKey) fsel.clear(); for (const u of mine()) if (u.x > Math.min(a, d) - 12 && u.x < Math.max(a, d) + 12 && u.y > Math.min(c, f) - 12 && u.y < Math.max(c, f) + 12) fsel.add(u.id); boxMode = false; bar(); return; }
    if (mv > 12 || pt.size) return; const [x, y] = wx(e), near = L => pickU(L, x, y);
    const m = e.button === 2 ? null : near(mine()), en = near(b.u.filter(u => u.side !== FB.side && !u.out && !u.rt)); const now = performance.now();
    if (m && !(en && fsel.size && Math.hypot(en.x - x, en.y - y) < Math.hypot(m.x - x, m.y - y))) { if (now - lt < 350) for (const u of mine()) { if (u.k === m.k) fsel.add(u.id); } else if (e.shiftKey) fsel.has(m.id) ? fsel.delete(m.id) : fsel.add(m.id); else { fsel.clear(); fsel.add(m.id); } lt = now; bar(); }
    else if (en && fsel.size && !FB.deploy) order({ tg: en.id }); else if (fsel.size) order({ x, y });
  };
  fc.addEventListener('pointerup', end); fc.addEventListener('pointercancel', end);
  fc.addEventListener('wheel', e => { e.preventDefault(); const [x, y] = wx(e), k = fv.k; fv.k *= Math.exp(-e.deltaY / 600); ffit(); fv.x += (x - fv.x) * (1 - k / fv.k); fv.y += (y - fv.y) * (1 - k / fv.k); ffit(); }, { passive: false }); }
function bar() {
  if (!FB?.b) return; const cats = [...new Set(mine().map(u => TYPES[u.k].cat))], on = FB.mode === 'host' || FB.mode === 'guest', SHORT = { inf: 'Piyada', arm: E && FB.b.f[FB.side].y < 1916 ? 'Süvari' : 'Zirehli', art: 'Artilleriya', aa: 'HHM', air: 'Aviasiya', uav: 'Dron' };
  const M = mine(), sl = M.filter(u => fsel.has(u.id)), L = sl.length ? sl : M, same = L.length && L.every(u => u.st === L[0].st) ? L[0].st : null, def = !!FB.b.tr;
  const O = [['att', def ? 'Əks-hücum' : 'Hücum et'], ['fl', 'Cinahdan vur'], ['def', 'Müdafiədə dur']];
  $('fplay').hidden = FB.deploy || on || !!FB.b.win; playB($('fplay'), !FB.pause);
  $('fbar').innerHTML = `<div class="ctl">${FB.deploy ? btn('fgo', 'Döyüşə başla', '', 'go') : on ? '' : btn('fspd', `Sürət ${FB.sp * 2}×`)}${FB.deploy && (FB.tr > 0 || FB.trM) ? btn('ftr', `Səngər qaz (${FB.tr})`, '', FB.trM ? 'on' : '') : ''}${!FB.deploy && !on && Battle.guns(FB.b, FB.side).length ? btn('fsv', 'Yaylım', '', FB.svM ? 'on' : '') : ''}${!FB.deploy && FB.b.rs?.[FB.side] ? btn('fres', `Yedəyi göndər<br><small>${num(FB.b.rs[FB.side].f.men)} əsgər</small>`, '', 'go') : ''}${!FB.deploy && FB.mode === 'war' ? btn('ftalk', 'Anlaşma') : ''}</div>
  <div class="ord">${O.map(([k, l]) => btn('fst', l, k, same === k ? 'on' : '')).join('')}${btn('fback', 'Geri çəkil')}</div>
  <div class="grp"><span>${sl.length ? `Əmr alan: ${sl.length} dəstə` : 'Əmr alan: hamı'}</span>${btn('fnone', 'Hamı', '', sl.length ? '' : 'on')}${cats.map(c => btn('fsel', SHORT[c], c, sl.length && sl.length < M.length && sl.every(u => TYPES[u.k].cat === c) ? 'on' : '')).join('')}${btn('fmore', more ? 'Bağla' : 'Digər', '', more ? 'on' : '')}</div>
  ${more ? `<div class="grp">${btn('fbox', 'Qutu ilə seç', '', boxMode ? 'on' : '')}${btn('fm', 'Xətt', 'line')}${btn('fm', 'Paz', 'wedge')}${btn('fm', 'Kare', 'sq')}${btn('fstop', 'Dayan')}${btn('fquit', on ? 'Təslim ol' : 'Döyüşü burax')}</div>` : ''}`;
}
/* döyüşün ortasında anlaşma */
function talks() { const b = FB.b, o = FB.side === 'A' ? 'B' : 'A', me = Battle.sum(b, FB.side), he = Battle.sum(b, o); return E.terms({ foe: FB.P.foe, p: FB.P.p, att: FB.P.att, r: me / Math.max(1, he), lost: 1 - he / b.s0[o] }); }
Object.assign(act, {
  ftalk() {
    const b = FB?.b; if (!b || b.win || FB.mode !== 'war') return; if (b.t < 8) return toast('Danışıq üçün bir az vuruşmaq lazımdır', 1); FB.pz = FB.pause; FB.pause = true; bar(); const L = talks();
    dialog(`<h2>Döyüşdə anlaşma</h2><p>${L[0].cash > 0 || L[0].k === 'prov' ? 'Üstünlük sizdədir, şərti siz qoyursunuz.' : L[0].k === 'stop' ? 'Düşmən danışığa razıdır. Beşdə birini itirsə və üstünlük sizdə olsa, pul da verəcək.' : 'Düşmən üstündür, dayanmaq üçün pul istəyir.'}</p>${L.map(x => `<div class="item"><div><h3>${esc(x.t)}</h3><small>${esc(x.d)}</small></div>${btn('fdeal', x.cash ? (x.cash > 0 ? '+' : '−') + usd(Math.abs(x.cash)) : 'Razılaş', x.k, x.cash < 0 ? '' : 'go', -x.cash > Math.max(0, S.m.cash))}</div>`).join('')}<small>İndiyə qədərki itkilər qalır.</small><div class="row">${btn('fback2', 'Döyüşə davam et')}</div>`);
  },
  fback2() { closeD(); if (FB) { FB.pause = !!FB.pz; bar(); } },
  fdeal(k) { const d = talks().find(x => x.k === k), b = FB?.b; if (!d || b.win || -d.cash > Math.max(0, S.m.cash)) return; closeD(); FB.deal = d; b.win = d.k === 'prov' || !FB.P.att ? FB.side : FB.side === 'A' ? 'B' : 'A'; endFight(); },
  fnone() { fsel.clear(); bar(); }, fgo() { if (FB.tr) autoTr(); FB.deploy = false; FB.trM = false; thinkAt = 0; bar(); hud(); }, fpause() { FB.pause = !FB.pause; bar(); }, fspd() { FB.sp = FB.sp >= 4 ? .5 : FB.sp * 2; fsp = store.fsp = FB.sp; bar(); }, fsel(v) { fsel.clear(); for (const u of mine()) if (v === 'all' || TYPES[u.k].cat === v) fsel.add(u.id); bar(); }, fbox() { boxMode = !boxMode; bar(); },
  fm(v) { if (!fsel.size) return toast('Əvvəl qoşun seçin', 1); order({ fm: v }); }, fstop: () => order({ stop: 1 }), fback() { if (!fsel.size && FB.b.rs) delete FB.b.rs[FB.side]; forAll({ back: 1 }); }, fres() { if (Battle.reinforce(FB.b, FB.side)) { Snd.play('horn'); toast('Yedək döyüşə girdi'); } bar(); hud(); }, fst: v => forAll({ st: v }), fmore() { more = !more; bar(); }, fsv() { if (Battle.svWait(FB.b, FB.side) > 0) return toast('Toplar doldurulur', 1); FB.svM = !FB.svM; bar(); hud(); }, ftr() { FB.trM = !FB.trM; bar(); hud(); },
  fquit() { FB.pause = true; dialog(`<h2>Döyüşü buraxırsınız?</h2><p>${FB.mode === 'war' || FB.mode === 'reb' ? 'Bu, məğlubiyyət sayılacaq. Sağ qalan qoşun geri çəkiləcək.' : 'Döyüş məğlubiyyətlə bitəcək.'}</p><div class="row">${btn('fquit2', 'Burax', '', 'go')}${btn('fstay', 'Davam et')}</div>`); }, fstay() { closeD(); FB.pause = false; bar(); }, fquit2() { closeD(); FB.b.win = FB.side === 'A' ? 'B' : 'A'; FB.quit = 1; if (FB.mode === 'host') sendSnap(); if (FB.mode === 'guest') nr?.presence({ q: 1 })?.catch(() => { }); endFight(); }
});
// heç nə seçilməyibsə, əmr hamıya gedir və seçim boş qalır
const forAll = o => { const none = !fsel.size; if (none) for (const u of mine()) fsel.add(u.id); order(o); if (none) fsel.clear(); bar(); };
const sendSnap = () => { const s = Battle.snap(FB.b); s.d = Math.max(0, Math.round(FB.wait || 0)); nr?.presence({ s }).catch(() => { }); };
function hud() {
  if (!FB?.b) return; { const e = FB.side === 'A' ? 'B' : 'A'; if (FB.b.ru?.[e] && !FB.er) { FB.er = 1; toast('Düşmən yedəyini döyüşə saldı', 1); } if (FB.b.ru?.[FB.side] && !FB.mr && !busy) { FB.mr = 1; bar(); } } const b = FB.b, o = FB.side === 'A' ? 'B' : 'A', f = s => Battle.sum(b, s) / b.s0[s] * 100, men = s => num(b.u.reduce((t, u) => t + (u.side === s && u.k === 'inf' && !u.out ? u.n0 * u.s / u.s0 : 0), 0)), col = s => `background:${Battle.COL[s]}`, T = Math.max(0, b.tl - b.t);
  $('ftop').innerHTML = `<div class="l"><b>${esc(b.f[FB.side].name)}</b> <small>${men(FB.side)} piyada</small><div class="bar"><i style="width:${f(FB.side)}%;${col(FB.side)}"></i></div></div><div style="text-align:center"><b>${FB.deploy ? 'Düzülüş' : FB.wait > 0 ? Math.ceil(FB.wait) : `${Math.floor(T / 60)}:${String(Math.floor(T % 60)).padStart(2, '0')}`}</b></div><div class="r"><b>${esc(b.f[o].name)}</b> <small>${men(o)} piyada</small><div class="bar"><i style="width:${f(o)}%;${col(o)}"></i></div></div>`;
  { const v = $('fbar').querySelector('[data-a=fsv]'), w = Math.ceil(Battle.svWait(b, FB.side)); if (v) { const t = w ? `Yaylım ${w}` : 'Yaylım'; if (v.textContent !== t) v.textContent = t; v.classList.toggle('go', !w && !FB.svM); } }
  $('ftip').textContent = FB.svM ? 'Topların vuracağı yerə toxunun' : FB.trM ? `Səngər üçün yerə toxunun. Qalıb: ${FB.tr}` : FB.deploy ? (FB.b.tr ? 'Qoşunu barmaqla sürükləyib düzün, səngər qazın, sonra «Döyüşə başla» basın.' : 'İstəsəniz, qoşunu sürükləyib düzün. Sonra «Döyüşə başla» basın.') : FB.wait > 0 ? `Döyüş ${Math.ceil(FB.wait)} saniyəyə başlayır: qoşunu düzün` : b.t < (fw > 700 ? 14 : 5) && !fsel.size ? 'Aşağıdan əmr verin və ya dəstəni barmaqla hədəfə sürükləyin' : b.t < 26 && fw > 700 ? (b.duel || FB.side === 'A' ? 'Cinahdan və təpədən zərbə daha güclüdür. Düşmən bayrağını 12 saniyə saxlayan qalib gəlir.' : 'Bayrağı qoruyun. Vaxt bitəndə müdafiəçi qalib gəlir.') : '';
}
function fightFrame(t) {
  if (!FB?.b) return; const b = FB.b, dt = Math.min(FB.mode === 'host' ? 1.2 : .15, (t - flast) / 1000); flast = t; const go = !b.win && !FB.deploy && (!FB.pause || FB.mode === 'host');
  if (FB.mode === 'guest') { for (const u of b.u) if (u.nx !== undefined) { u.x += (u.nx - u.x) * Math.min(1, dt * 9); u.y += (u.ny - u.y) * Math.min(1, dt * 9); } if (Date.now() - FB.seen > 12000 && !b.win) netRoom(); }
  else if (go) { if (FB.wait > 0) FB.wait -= dt; else { facc += dt * FB.sp; while (facc >= Battle.DT) { facc -= Battle.DT; if ((FB.mode !== 'host' || FB.solo) && b.t >= thinkAt) { thinkAt = b.t + 1.5; Battle.think(b, FB.side === 'A' ? 'B' : 'A', FB.side === 'B' || b.duel); } Battle.step(b); if (b.win) break; } } }
  if (FB.mode === 'host' && t - sentAt > 120) { sentAt = t; sendSnap(); }
  for (const i of fsel) { const u = b.u.find(u => u.id === i); if (!u || u.out || u.rt) fsel.delete(i); }
  if (go && !(FB.wait > 0)) Snd.battle(b, fv);
  Battle.draw(fx, b, fv, dpr, fw, fh, fsel, FB.side, { t: still ? 0 : t / 1000, k: fv.k, names: fv.k > 1.1, name: u => `${tname(u.k, b.f[u.side].y)} ${num(Math.max(1, u.n0 * u.s / u.s0))}` });
  if (FB.deploy || FB.wait > 0) { fx.fillStyle = '#ffffff1c'; FB.side === 'A' ? fx.fillRect(0, 0, 580, 1000) : fx.fillRect(980, 0, 620, 1000); }
  if (fbox) { fx.strokeStyle = '#fff'; fx.lineWidth = 2 / fv.k; fx.fillStyle = '#ffffff22'; const [a, c, d, f] = fbox; fx.fillRect(a, c, d - a, f - c); fx.strokeRect(a, c, d - a, f - c); }
  if (FB.arrow) { const [a, c, d, f] = FB.arrow, l = Math.atan2(f - c, d - a), z = 20 / Math.min(1, fv.k); fx.strokeStyle = fx.fillStyle = '#ffd98a'; fx.lineWidth = z / 3; fx.beginPath(); fx.moveTo(a, c); fx.lineTo(d, f); fx.stroke(); fx.beginPath(); fx.moveTo(d + Math.cos(l) * z, f + Math.sin(l) * z); fx.lineTo(d + Math.cos(l + 2.4) * z, f + Math.sin(l + 2.4) * z); fx.lineTo(d + Math.cos(l - 2.4) * z, f + Math.sin(l - 2.4) * z); fx.fill(); }
  if (FB.ping && t - FB.ping[2] < 500) { fx.strokeStyle = '#fff'; fx.lineWidth = 3; fx.beginPath(); fx.arc(FB.ping[0], FB.ping[1], 26 - (t - FB.ping[2]) / 25, 0, 7); fx.stroke(); }
  if (!FB.ht || t - FB.ht > 250) { FB.ht = t; hud(); }
  if (b.win && !FB.done && FB.mode !== 'guest') { if (FB.mode === 'host') sendSnap(); endFight(); }
}
function endFight() {
  const { b, side, mode, P, h } = FB, win = b.win === side, me = Battle.losses(b, side), fo = Battle.losses(b, side === 'A' ? 'B' : 'A'); FB.done = 1; fsel.clear(); Snd.play(FB.deal ? 'coin' : win ? 'win' : 'lose');
  const eqs = o => Object.entries(o.eq).filter(([, n]) => Math.round(n) > 0).map(([k, n]) => `${TYPES[k].name} ${nf(Math.round(n))}`).join(', ') || 'yoxdur'; let x = '', title = win ? 'Qələbə!' : 'Məğlubiyyət';
  let ax = '';
  if (mode === 'war') {
    if (b.ru?.[side]) { P.men += P.rm; for (const k in P.re) P.eq[k] = (P.eq[k] || 0) + P.re[k]; P.tot = full(P); }
    const T = P.tot, part = (L, g) => ({ men: Math.round(L.men * g.men / Math.max(1, T.men)), eq: Object.fromEntries(Object.entries(L.eq).map(([k, n]) => [k, n * (g.eq[k] || 0) / Math.max(1e-9, T.eq[k] || 0)])) }), all = { men: me.men, eq: { ...me.eq } };
    for (const h of P.hp) if (h.on) { const l = part(all, h.G); E.hurt(h.o, l, P.att ? 5 : 2); ax += `<p>${esc(E.nm(h.o))} sizinlə vuruşdu, itkisi ${num(l.men)}.</p>`; } Object.assign(me, part(all, P));
    const r = E.settle({ p: P.p, foe: P.foe, att: P.att, win, lossMe: me, lossFoe: fo, deal: FB.deal?.k === 'prov' ? null : FB.deal }), n = E.P(P.p)[0]; ownDirty = dirty = true; E.tick(); if (S.over !== 'lost') E.tick();
    title = r.end === 'fall' && win ? `${E.nm(P.foe)} təslim oldu!` : win ? (P.att ? (r.end === 'nuke' ? 'Məcburi sülh' : `${n} sizindir`) : `${n} qorundu`) : P.att ? 'Hücum alınmadı' : `${n} itirildi`; if (FB.deal && FB.deal.k !== 'prov' && r.end !== 'lostp') title = FB.deal.peace ? 'Sülh bağlandı' : 'Anlaşma əldə olundu'; const d = Object.entries(r.dm).filter(x => x[1][1] > 0);
    x = `<p>Yaralıların ${num(r.back)} nəfəri 6 həftəyə sıraya qayıdacaq.${d.length ? ` Təmir oluna bilən texnika: ${d.map(([k, v]) => `${TYPES[k].name} ${nf(v[1])}`).join(', ')}.` : ''}</p>`; if (r.took.length) x += `<p>Döyüşsüz təslim oldu: ${r.took.map(j => esc(E.P(j)[0])).join(', ')}.</p>`; if (FB.deal?.cash) x = `<p>${FB.deal.cash > 0 ? 'Düşmən sizə ödədi' : 'Siz ödədiniz'}: ${usd(Math.abs(FB.deal.cash))}</p>` + x; x += ax; { const Q = Object.entries(r.loot.eq); if (!(FB.deal && FB.deal.k !== 'prov') && (r.loot.cash > 0 || Q.length)) x = `<div class="quest"><h3>Qənimət: ${usd(r.loot.cash)}</h3><span>${Q.length ? Q.map(([k, [a, d]]) => `${TYPES[k].name} ${nf(a + d)}${d ? ` (${nf(d)} zədəli)` : ''}`).join(', ') : 'Texnika ələ keçmədi'}</span></div>` + x; } if (r.sp) x = spT(r.sp) + x; tab = 'war'; if (win && r.end === 'fall') store.xp++; save(1);
  } else if (mode === 'reb') { const r = E.rebEnd(FB.rp, win, me, fo.men); title = win ? 'Üsyan yatırıldı' : 'Üsyançılar dayandı'; x = `<p>Yaralıların ${num(r.back)} nəfəri 6 həftəyə sıraya qayıdacaq.${win ? ' Vilayət bir müddət sakit qalacaq.' : ' Daha çox qoşunla təkrar hücum edin və ya güzəşt edin.'}</p>`; ownDirty = dirty = true; save(1);
  } else if (mode === 'hist') { if (win) store['h' + h.id + side] = 1; title = win ? (side === 'B' ? 'Tarixi dəyişdiniz!' : 'Tarix təkrarlandı') : title; x = `<p>Əslində nə olub: ${h.txt}</p>`; persist(1); }
  else if (mode === 'host' || mode === 'guest') { if (FB.left) x = `<p>${FB.solo ? 'Rəqib çıxandan sonra ordusunu kompüter idarə etdi.' : 'Rəqib döyüşdən çıxdı.'}</p>`; if (FB.own && FB.solo && FB.pu) report(FB.pu, 'left', win, me, fo); else if (FB.own && win && FB.pu && !FB.left) report(FB.pu, 'duel', win, me, fo); if (FB.own && win && FB.pu) x += `<p class="good">${esc(String(FB.foe || 'Rəqib'))} «${esc(myC()?.n || '')}» klanına qoşulur.</p>`; if (!win) setTimeout(baseSync, 4000); if (win) { store.wins++; if (S) { const g = E.SC.pol[S.me].val * .02 * klanK(); S.m.cash += g; x += `<p>Mükafat: ${usd(g)}</p>`; save(1); } } }
  else if (mode === 'base') { report(FB.tu.u, 'hit', win, me, fo); title = win ? `${FB.tu.n} məğlub oldu!` : 'Hücum dəf edildi'; x = `<p>${esc(FB.tu.n)} oyunda deyildi, ordusunu kompüter müdafiə etdi. Qayıdanda nəticəni görəcək.</p>`; if (win) { x += `<p class="good">${esc(FB.tu.n)} «${esc(myC()?.n || '')}» klanına qoşulur.</p>`; store.wins++; if (S) { const g = E.SC.pol[S.me].val * .02 * klanK(); S.m.cash += g; x += `<p>Mükafat: ${usd(g)}</p>`; save(1); } } }
  dialog(`<h2>${esc(title)}</h2>${tbl([['Sizin itki', num(me.men)], ['Sizin texnika itkisi', eqs(me)], ['Rəqibin itkisi', num(fo.men)], ['Rəqibin texnika itkisi', eqs(fo)], ...(b.dm?.[side].art > 0 ? [['Artilleriyanızın vurduğu', `itkinin ${nf(b.dm[side].art / b.dm[side].all * 100)}%-i`]] : [])])}${x}<div class="row">${mode === 'war' && P.att && win && S.over !== 'lost' ? btn('next', 'Növbəti vilayətə keç', P.foe, 'go') : ''}${mode === 'war' && d0() ? btn('fend', 'Texnikanı təmir et', 'eq') : ''}${btn('fend', 'Bağla', '', mode === 'war' ? '' : 'go')}</div>`);
}
const d0 = () => S && Object.values(S.m.inv).some(v => v.d > 0);
act.fend = v => { const war = FB?.mode === 'war' || FB?.mode === 'reb'; const on = FB && (FB.mode === 'host' || FB.mode === 'guest'); if (on) setTimeout(() => leave(), 600); else FB = null; if (on) FB.done = 1; $('fight').hidden = true; closeD(); size(); if (S) { if (v) tab = v; if (finish()) return; if (S.ev && !holdOn()) return raid(); if (war && spd0) { spd = spd0; spd0 = 0; last = performance.now(); } } render(1); };
act.next = v => { act.fend(); const f = +v; if (!inMod()) { if (E.warWith(S.me, f)) { const L = E.provs(f).filter(p => !E.canAttack(p)); if (L.length) { sel = L.map(p => [p, strength(E.garrisonOf(p))]).sort((a, b) => a[1] - b[1])[0][0]; const s = shp[sel]; view.x = s.c[0]; view.y = s.c[1]; fit(); dirty = true; tab = 'prov'; pv = 'prov'; render(1); return; } } tab = 'war'; render(1); } };
function fightInit() { if ([.5, 1, 2, 4].includes(store.fsp)) fsp = store.fsp; setInterval(() => { const t = performance.now(); if (FB?.b && (FB.mode === 'host' || FB.mode === 'guest') && !$('fight').hidden && t - flast > 400) fightFrame(t); }, 200); new ResizeObserver(() => { if (!$('fight').hidden) fsize(); }).observe($('fst')); setInterval(() => { if (Net.state === 'on' && !FB) announce(); baseNews(); if (Net.bases() && !FB && Date.now() - baseAt > (tab === 'fight' ? 30000 : 120000)) baseSync(); if (FB && nr) netRoom(); }, 4000); }
