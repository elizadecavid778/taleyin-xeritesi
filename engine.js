// Strateji mühərrik: dövrlər, vilayətlər, ordu, pul, oflayn artım.
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const NOW = 2026;
/* Texnika: from–to illəri. price — müasir miqyasda mln $ (dövrə görə əmsala vurulur).
   h dözüm, ds piyadaya, dh zirehə, da havaya zərbə, r mənzil, v sürət. */
const TYPES = {
  inf: { name: 'Piyada', cat: 'inf', h: 1, ds: 1, dh: .4, da: .04, r: 120, v: 34 },
  arc: { name: 'Oxatan dəstəsi', cat: 'art', to: 1550, price: 1, weeks: 3, h: .5, ds: 1.6, dh: .7, da: 0, r: 170, v: 34, g: 'arc' },
  cav: { name: 'Süvari dəstəsi', cat: 'arm', to: 1930, price: 1.5, weeks: 4, h: 1.1, ds: 1.4, dh: .7, da: 0, r: 26, v: 84, g: 'cav' },
  ele: { name: 'Döyüş fili', cat: 'arm', to: 1500, price: 3, weeks: 8, h: 2, ds: 1.1, dh: 1.2, da: 0, r: 28, v: 42, g: 'ele' },
  cat: { name: 'Katapult', cat: 'art', to: 1450, price: 3, weeks: 5, h: .3, ds: 1.1, dh: .8, da: 0, r: 430, v: 28, g: 'cat' },
  can: { name: 'Top', cat: 'art', from: 1400, to: 1890, price: 4, weeks: 6, h: .35, ds: 1.2, dh: 1, da: 0, r: 500, v: 32, g: 'can' },
  // sp: rəqiblərin standart ordusuna düşmür, zavoddan və ya xaricdən seçib alınır
  chr: { name: 'Döyüş arabası', cat: 'arm', to: 1, price: 2, weeks: 4, h: 1, ds: 1.5, dh: .6, da: 0, r: 60, v: 78, g: 'chr', sp: 1 },
  kni: { name: 'Zirehli cəngavər', cat: 'arm', from: 900, to: 1550, price: 4, weeks: 7, h: 1.7, ds: 1.5, dh: 1, da: 0, r: 26, v: 70, g: 'cav', sp: 1 },
  tre: { name: 'Mancanaq (trebuşet)', cat: 'art', from: 1100, to: 1480, price: 5, weeks: 6, h: .3, ds: 1.3, dh: .9, da: 0, r: 520, v: 24, g: 'cat', sp: 1 },
  bmb: { name: 'Nəhəng mühasirə topu', cat: 'art', from: 1420, to: 1650, price: 12, weeks: 10, h: .4, ds: 1.4, dh: 1.2, da: 0, r: 580, v: 22, g: 'can', sp: 1 },
  krk: { name: 'Konqriv raketi', cat: 'art', x: 'rk', from: 1805, to: 1870, price: 3, weeks: 4, h: .3, ds: 1.5, dh: .5, da: 0, r: 640, v: 36, g: 'rkt', sp: 1 },
  mor: { name: 'Minaatan', cat: 'art', from: 1915, price: 1, weeks: 2, h: .5, ds: 1.4, dh: .4, da: 0, r: 380, v: 34, g: 'mor', sp: 1 },
  spg: { name: 'Özüyeriyən haubitsa', cat: 'art', from: 1942, price: 9, weeks: 8, h: .8, ds: 1.4, dh: 1, da: 0, r: 640, v: 56, g: 'spg', sp: 1 },
  bal: { name: 'Ballistik raket', cat: 'art', x: 'rk', from: 1944, price: 20, weeks: 8, h: .3, ds: 1.6, dh: 1.2, da: 0, r: 900, v: 40, g: 'rkt' },
  crm: { name: 'Qanadlı raket', cat: 'art', x: 'rk', from: 1980, price: 25, weeks: 9, h: .3, ds: 1.3, dh: 1.9, da: 0, r: 860, v: 44, g: 'rkt', sp: 1 },
  hyp: { name: 'Hipersəs raketi', cat: 'art', x: 'rk', by: 'RUS CHN', from: 2019, price: 60, weeks: 14, h: .4, ds: 1.8, dh: 2.2, da: 0, r: 1000, v: 44, g: 'rkt', sp: 1 },
  mg: { name: 'Pulemyot', cat: 'art', from: 1885, price: 1, weeks: 2, h: .6, ds: 2, dh: .3, da: .5, r: 175, v: 30, g: 'mg' },
  how: { name: 'Haubitsa', cat: 'art', from: 1890, price: 5, weeks: 6, h: .35, ds: 1.25, dh: .8, da: 0, r: 620, v: 38, g: 'can' },
  mlr: { name: 'Reaktiv yaylım sistemi', cat: 'art', from: 1941, price: 6, weeks: 7, h: .3, ds: 1.6, dh: .6, da: 0, r: 680, v: 48, g: 'mlr' },
  atg: { name: 'Tank əleyhinə kompleks', cat: 'art', from: 1936, price: 2, weeks: 3, h: .6, ds: .4, dh: 3.6, da: 0, r: 260, v: 34, g: 'can' },
  tk1: { name: 'İlk tank', cat: 'arm', from: 1916, to: 1934, price: 4, weeks: 8, h: 1.6, ds: 1, dh: 1, da: 0, r: 125, v: 28, g: 'tank', hard: 1 },
  aca: { name: 'Zirehli avtomobil', cat: 'arm', from: 1915, to: 1964, price: 2, weeks: 4, h: 1, ds: 1.4, dh: .5, da: .1, r: 140, v: 78, g: 'ifv', hard: 1 },
  tk2: { name: 'Orta tank', cat: 'arm', from: 1935, to: 1959, price: 6, weeks: 8, h: 1.5, ds: 1, dh: 1.3, da: 0, r: 155, v: 58, g: 'tank', hard: 1 },
  tk3: { name: 'Əsas döyüş tankı', cat: 'arm', from: 1960, price: 8, weeks: 8, h: 1.5, ds: 1, dh: 1.5, da: 0, r: 175, v: 64, g: 'tank', hard: 1 },
  ifv: { name: 'Piyadanın döyüş maşını', cat: 'arm', from: 1965, price: 3, weeks: 5, h: 1.1, ds: 1.4, dh: .7, da: .2, r: 150, v: 74, g: 'ifv', hard: 1 },
  aag: { name: 'Zenit topu', cat: 'aa', from: 1915, to: 1970, price: 4, weeks: 5, h: .6, ds: .7, dh: .6, da: 3, r: 260, v: 26, g: 'aag' },
  sam: { name: 'HHM sistemi', cat: 'aa', from: 1965, price: 60, weeks: 10, h: .5, ds: 0, dh: 0, da: 3.5, r: 440, v: 26, g: 'sam' },
  mpd: { name: 'Portativ zenit raketi', cat: 'aa', from: 1968, price: 2, weeks: 3, h: .5, ds: .1, dh: .1, da: 3, r: 240, v: 34, g: 'mpd', sp: 1 },
  pl1: { name: 'Biplan', cat: 'air', from: 1915, to: 1934, price: 5, weeks: 6, h: .6, ds: 1.4, dh: .8, da: 1.2, r: 90, v: 150, g: 'plane', air: 1 },
  pl2: { name: 'Vintli qırıcı', cat: 'air', from: 1935, to: 1954, price: 12, weeks: 7, h: .6, ds: 1.3, dh: 1.2, da: 1.6, r: 100, v: 190, g: 'plane', air: 1 },
  bom: { name: 'Bombardmançı təyyarə', cat: 'air', from: 1936, price: 60, weeks: 12, h: .8, ds: 2, dh: 1.6, da: .2, r: 70, v: 150, g: 'plane', air: 1 },
  jet: { name: 'Reaktiv qırıcı', cat: 'air', from: 1950, price: 45, weeks: 12, h: .6, ds: 1.3, dh: 1.6, da: 1.8, r: 150, v: 230, g: 'jet', air: 1 },
  stl: { name: 'Görünməz qırıcı', cat: 'air', by: 'USA CHN RUS', from: 2005, price: 110, weeks: 16, h: .9, ds: 1.4, dh: 1.9, da: 2.4, r: 190, v: 250, g: 'jet', air: 1, sp: 1 },
  hel: { name: 'Döyüş helikopteri', cat: 'air', from: 1965, price: 25, weeks: 9, h: .7, ds: 1.2, dh: 1.9, da: .3, r: 170, v: 120, g: 'hel', air: 1 },
  uav: { name: 'Zərbə PUA', cat: 'uav', from: 2005, price: 5, weeks: 3, h: .4, ds: 1.4, dh: 2, da: 0, r: 200, v: 100, g: 'uav', air: 1 },
  kam: { name: 'Kamikadze dron', cat: 'uav', by: 'IRN TUR ISR USA CHN POL UKR', from: 2015, price: 1, weeks: 2, h: .3, ds: 1.3, dh: 2.4, da: 0, r: 130, v: 130, g: 'uav', air: 1, sp: 1 },
  gal: { name: 'Qalera', cat: 'sea', to: 1600, price: 15, weeks: 10, lift: 150 }, sai: { name: 'Yelkənli hərbi gəmi', cat: 'sea', from: 1450, to: 1870, price: 30, weeks: 16, lift: 350 },
  iro: { name: 'Zirehli gəmi', cat: 'sea', from: 1865, to: 1920, price: 60, weeks: 24, lift: 600 }, des: { name: 'Esmines', cat: 'sea', from: 1905, price: 300, weeks: 30, lift: 400 },
  sub: { name: 'Sualtı qayıq', cat: 'sea', from: 1905, price: 250, weeks: 28, sp: 1 }, car: { name: 'Təyyarədaşıyan', cat: 'sea', from: 1922, price: 3000, weeks: 60, lift: 5000, sp: 1 },
  lst: { name: 'Desant gəmisi', cat: 'sea', from: 1938, price: 120, weeks: 20, lift: 1500 }
};
const CATS = { inf: 'Piyada', arm: 'Zirehli və süvari', art: 'Artilleriya', aa: 'Hava hücumundan müdafiə', air: 'Aviasiya', uav: 'Dronlar', sea: 'Donanma' };
const avail = (t, y) => t.price && (t.from ?? -9999) <= y && (t.to ?? 9999) >= y;
// köhnəlmiş silah: ucuzdur, amma müasir döyüşdə zəifdir
const age = (k, y) => { const to = TYPES[k].to; return to === undefined || y <= to ? 1 : clamp(.8 - (y - to) / 200, .2, .8); };
const grpOf = k => TYPES[k].x || TYPES[k].cat;
const infName = y => y < 1500 ? 'Nizəçilər' : y < 1850 ? 'Muşketyorlar' : 'Piyada';
const infRange = y => y < 1500 ? 24 : y < 1850 ? 85 : 120;

// Yaxın qonşuların vilayət adları azərbaycanca
const PN = Object.fromEntries(Object.entries({
  IRN: 'Gilan=Gilan|Kohgiluyeh and Buyer Ahmad=Kohgiluyə|Qazvin=Qəzvin|Chahar Mahall and Bakhtiari=Bəxtiyari|Ardebil=Ərdəbil|Ilam=İlam|Golestan=Gülüstan|Hamadan=Həmədan|Zanjan=Zəncan|Kermanshah=Kirmanşah|North Khorasan=Şimali Xorasan|Mazandaran=Mazandaran|Bushehr=Buşehr|Markazi=Mərkəzi|Kordestan=Kürdüstan|Lorestan=Luristan|Tehran=Tehran|West Azarbaijan=Qərbi Azərbaycan|East Azarbaijan=Şərqi Azərbaycan (Təbriz)|Khuzestan=Xuzistan|Hormozgan=Hörmüzgan|South Khorasan=Cənubi Xorasan|Semnan=Simnan|Esfahan=İsfahan|Yazd=Yəzd|Razavi Khorasan=Xorasan (Məşhəd)|Fars=Fars|Sistan and Baluchestan=Sistan və Bəlucistan|Kerman=Kirman',
  TUR: 'Elazig=Elazığ|Sanliurfa=Şanlıurfa|Kirklareli=Kırklareli|Aydin=Aydın|Nigde=Niğde|Izmir=İzmir|Eskisehir=Eskişehir|Agri=Ağrı|Diyarbakir=Diyarbakır|Kinkkale=Kırıkkale|Istanbul=İstanbul|Erzurum=Ərzurum',
  GEO: 'Guria=Quriya|Ajaria=Acarıstan|Racha-Lechkhumi-Kvemo Svaneti=Raça|Shida Kartli=Şida Kartli|Imereti=İmereti|Tbilisi=Tiflis|Samtskhe-Javakheti=Axalsix|Mtskheta-Mtianeti=Mtsxeta|Samegrelo-Zemo Svaneti=Meqreliya|Abkhazia=Abxaziya|Kakheti=Kaxeti',
  ARM: 'Erevan=İrəvan|Shirak=Şirak|Syunik=Sünik|Aragatsotn=Araqatsotn|Gegharkunik=Geğarkunik|Tavush=Tavuş',
  RUS: 'Dagestan=Dağıstan|North Ossetia=Şimali Osetiya|Moskovskaya=Moskva vilayəti|City of St. Petersburg=Sankt-Peterburq|Kalmyk=Kalmıkiya|Maga Buryatdan=Maqadan|Astrakhan\'=Həştərxan|Bashkortostan=Başqırdıstan|Stavropol\'=Stavropol|Krasnodar=Krasnodar|Tyumen\'=Tümen|Perm\'=Perm|Yaroslavl\'=Yaroslavl|Ul\'yanovsk=Ulyanovsk|Arkhangel\'sk=Arxangelsk|Khabarovsk=Xabarovsk|Sakha (Yakutia)=Yakutiya|Chelyabinsk=Çelyabinsk|Rostov=Rostov',
  IRQ: 'Baghdad=Bağdad|Arbil=Ərbil|At-Ta\'mim=Kərkük|Karbala\'=Kərbəla|Al-Basrah=Bəsrə|Ninawa=Mosul|An-Najaf=Nəcəf|Dihok=Dəhok|As-Sulaymaniyah=Süleymaniyyə', UZB: 'Samarkand=Səmərqənd|Tashkent=Daşkənd|Bukhoro=Buxara|Khorezm=Xarəzm|Ferghana=Fərqanə'
}).map(([c, t]) => [c, Object.fromEntries(t.split('|').map(x => x.split('=')))]));

const Engine = (() => {
  let WD = null, ER = null, S = null, SC = null, log = () => { };
  const BYI = Object.fromEntries(DATA.map(r => [r[1], r]));
  const NUKE = { USA: 5042, RUS: 5420, GBR: 225, FRA: 370, CHN: 620, IND: 190, PAK: 170, PRK: 60, ISR: 90 }; // SIPRI 2026
  const BLOCS = [['NATO', 'USA CAN GBR FRA DEU ITA ESP PRT NLD BEL LUX DNK NOR ISL TUR GRC POL CZE SVK HUN ROU BGR HRV SVN ALB MNE MKD EST LVA LTU FIN SWE'], ['KTMT', 'RUS BLR KAZ KGZ TJK'], ['Körfəz Şurası', 'SAU ARE KWT QAT BHR OMN'],
    ['Şuşa Bəyannaməsi', 'AZE TUR'], ['ABŞ–Yaponiya', 'USA JPN'], ['ABŞ–Koreya', 'USA KOR'], ['ABŞ–Filippin', 'USA PHL'], ['ANZUS', 'USA AUS'], ['Çin–KXDR', 'CHN PRK'], ['Rusiya–KXDR', 'RUS PRK'], ['Səudiyyə–Pakistan', 'SAU PAK']].map(([n, s]) => [n, s.split(' ')]);
  const TENSE = [['AZE', 'ARM', -55], ['RUS', 'UKR', -80], ['IND', 'PAK', -65], ['PRK', 'KOR', -70], ['IRN', 'ISR', -80], ['IRN', 'USA', -65], ['DZA', 'MAR', -45], ['RUS', 'GEO', -45], ['ETH', 'ERI', -45], ['CHN', 'TWN', -55], ['SRB', 'XKX', -50], ['PRK', 'USA', -60]];
  const MOUNT = new Set('NPL BTN CHE AFG TJK KGZ AND ARM GEO IRN TUR AZE LBN YEM ETH PER BOL ECU CHL COL AUT MNE ALB BIH XKX MKD GRC NOR LSO TWN SVN PRK'.split(' '));
  const CAPS = { TUR: y => y < 1923 ? 'Istanbul' : 'Ankara', IRN: y => y < 0 ? 'Fars' : y < 1600 ? 'East Azarbaijan' : y < 1780 ? 'Esfahan' : 'Tehran', RUS: y => y > 1712 && y < 1918 ? 'St. Petersburg' : 'Moskva', UZB: () => 'Samarkand', IND: () => 'Delhi', ITA: () => 'Roma' };
  const STATE = { 'Xivə xanlığı': 'Khorezm', 'Buxara xanlığı': 'Bukhoro', 'Kazan xanlığı': 'Kazan' };
  const T = i => S.p[i];
  function init(w, e, tw) {
    TD = Array.isArray(tw) ? tw : null; if (typeof enFix === 'function') enFix(w, e, tw); // ingilis versiyasında adlar
    WD = w; ER = e; for (const p of w.prov) { const z = PN[p[1]]?.[p[0]]; if (z) { p.en = p[0]; p[0] = z; } }
    e.dec = e.eras.map(x => { const a = []; for (const t of x.o.split(' ')) { const [v, n] = t.split('*'); for (let k = n ? parseInt(n, 36) : 1; k--;) a.push(parseInt(v, 36)); } return a; });
  }
  const era = y => { let i = 0; while (i < ER.years.length - 1 && ER.years[i + 1] <= y) i++; return i; };
  // Verilmiş ilin dünyası (sabit hissə): kim harada, əhali, ÜDM, ordu
  const cache = {};
  // bir rayonla başlanğıc: həmin vilayət ana ölkədən ayrılıb yeni dövlət olur. reg: {p: vilayət, t: 1 = qəsəbə}
  /* qəsəbə rayonun içindədir: rayon 5 yerə bölünür, biri sizindir. S.tw = {p, k: rayonun sizdə olan payı, s: ilk qəsəbə, w: növbəti birləşdirmə həftəsi} */
  const TOWN = .35, TWS = (1 - TOWN) / 4, TWG = ['mərkəz', 'şimal', 'cənub', 'şərq', 'qərb'], TWA = { 'Bakı': 'Sabunçu,Binəqədi,Lökbatan,Mərdəkan,Buzovna', 'Quba': 'Qırmızı Qəsəbə,Qonaqkənd,Xınalıq,Rustov,Zərdabi', 'Şəki': 'Kiş,Baş Göynük,Oxud,Böyük Dəhnə,Baş Küngüt', 'Lənkəran': 'Liman,Haftoni,Gərmətük,Aşağı Nüvədi,Vel', 'Naxçıvan': 'Babək,Cəhri,Nehrəm,Şıxmahmud,Qaraçuq', 'Tovuz': 'Qovlar,Aşağı Quşçu,Düz Qırıqlı,Bozalqanlı,Əsrik Cırdaxan', 'Cəlilabad': 'Göytəpə,Uzuntəpə,Privolnoye,Alar,Üçtəpə' };
  // real qəsəbələr towns.json-dan gəlir: [ad, uzunluq, en, əhali]; siyahı 5-dən azdırsa, tərəf adı ilə tamamlanır
  let TD = null; const townOf = (p, i) => TD?.[p]?.[i];
  const towns = p => { const h = P(p)[1] === 'AZE' && TWA[P(p)[0]] ? TWA[P(p)[0]].split(',') : [], u = new Set(); return TWG.map((d, i) => { const n = townOf(p, i)?.[0] || h[i], r = n && !u.has(n) ? n : `${P(p)[0]} ${d} qəsəbəsi`; u.add(r); return r; }); };
  const twnN = (k = S.tw?.k) => k >= .9999 ? 5 : clamp(1 + Math.floor((k - TOWN) / TWS + 1e-6), 1, 5), twnL = s => [s, ...[0, 1, 2, 3, 4].filter(i => i !== s)];
  function twnInfo() { const t = S.tw; if (!t || S.own[t.p] !== S.me) return null; const N = towns(t.p), O = twnL(t.s || 0), n = twnN(), cost = SC.pol[S.me].val * .12 * n, wait = Math.max(0, (t.w || 0) - S.week); return { p: t.p, n, have: O.slice(0, n).map(i => N[i]), ix: O.slice(0, n), next: N[O[n]], cost, wait, no: wait ? `Növbəti qəsəbə üçün ${wait} həftə gözləyin` : S.m.cash < cost ? NO : '' }; }
  function twnTake() { const x = twnInfo(); if (!x) return 'Rayon onsuz da tam sizindir'; if (x.no) return x.no; if (!pay(x.cost)) return NO; const lost = Math.floor(S.m.men * .02); S.m.men -= lost; trim(); S.tw.w = S.week + 4; twnUp(TOWN + TWS * x.n); return ''; }
  function twnUp(k) { const t = S.tw, a = twnN(), N = towns(t.p), O = twnL(t.s || 0); t.k = k; for (let i = a; i < twnN(); i++) news(`${N[O[i]]} sizə qoşuldu`, 1); if (t.k >= .9999) { news(`${P(t.p)[0]} rayonu tam sizindir: bütün qəsəbələr birləşdi`, 1); S.tw = null; } }
  function scenario(y, reg) {
    if (!reg) return scenario0(y); const key = `${y}:${reg.p}:${reg.t}:${reg.s}`; if (cache[key]) return cache[key];
    const B = scenario0(y), pol = B.pol.slice(), own = B.own.slice(), n = pol.length, o = own[reg.p], a = pol[o], k = reg.t ? TOWN : 1, sm = clamp(B.pp[reg.p] / a.pr.reduce((s, i) => s + B.pp[i], 0), 0, 1), sv = clamp(B.pg[reg.p] / a.pr.reduce((s, i) => s + B.pg[i], 0), 0, 1), up = a.pr.length > 1 ? 1.5 : 1;
    const q = { name: reg.t ? reg.s === undefined ? P(reg.p)[0] + ' qəsəbəsi' : towns(reg.p)[reg.s] : P(reg.p)[0], par: o, iso: 'xxx', reg: 1, tribe: false, est: 'gms', pr: [reg.p], cap: reg.p, i: n, pop: B.pp[reg.p] * k, core: B.pp[reg.p], gdp: B.pg[reg.p] * k, mil: Math.max(150, a.mil * sm * up * k), val: Math.max(.003, a.val * sv * up * k), q: a.q };
    const pr = a.pr.filter(i => i !== reg.p); pol[o] = { ...a, pr, pop: a.pop - B.pp[reg.p], gdp: a.gdp - B.pg[reg.p], mil: Math.max(60, a.mil * (1 - sm)), val: Math.max(.003, a.val * (1 - sv)), cap: a.cap === reg.p && pr.length ? pr.slice().sort((x, z) => B.pp[z] - B.pp[x])[0] : a.cap };
    own[reg.p] = n; pol.push(q); return cache[key] = { ...B, pol, own };
  }
  function scenario0(y) {
    if (cache[y]) return cache[y];
    const P = WD.prov, n = P.length, mod = y >= 2020, k = era(y), pol = [], own = [], pp = new Float64Array(n), pg = new Float64Array(n);
    if (mod) { const ix = {}; for (const p of P) { if (!(p[1] in ix)) { ix[p[1]] = pol.length; const r = BYI[p[1]]; pol.push({ name: r ? r[3] : 'Qərbi Sahara', iso: p[1], r }); } own.push(ix[p[1]]); } }
    else { ER.eras[k].l.forEach(l => pol.push({ name: l[0], iso: l[1], mil: l[2] || 0, tribe: l[0].startsWith('Tayfalar') })); own.push(...ER.dec[k]); }
    const Y = ER.years, stat = (c, j) => { // illər arası interpolyasiya
      const s = ER.stat[c], r = BYI[c], cur = r ? r[4] / 1e3 : 600, cg = r ? r[5] * 1e6 / r[4] : 2000;
      if (mod) return j ? cg : cur; const a = s[k][j], last = k === Y.length - 1, b = last ? (j ? a * 1.6 : cur) : s[k + 1][j], y1 = last ? NOW : Y[k + 1]; return a + (b - a) * clamp((y - Y[k]) / (y1 - Y[k]), 0, 1);
    };
    const memo = {}; P.forEach((p, i) => { const m = memo[p[1]] ??= [stat(p[1], 0), stat(p[1], 1)]; pp[i] = Math.max(300, m[0] * 1e3 * p[5]); pg[i] = pp[i] * m[1] / 1e6; });
    pol.forEach(q => Object.assign(q, { pr: [], pop: 0, gdp: 0, core: 0 }));
    own.forEach((o, i) => { const q = pol[o]; q.pr.push(i); q.pop += pp[i]; q.gdp += pg[i]; q.core += pp[i] * (P[i][1] === q.iso ? 1 : .4); });
    const mr = y < 0 ? .012 : y < 500 ? .01 : y < 1900 ? .0085 : y < 1939 ? .008 : y < 1947 ? .03 : .007, sr = y < 1500 ? .035 : y < 1900 ? .03 : y < 1939 ? .045 : y < 1947 ? .25 : .035;
    let ts = 0, tm = 0;
    pol.forEach((q, i) => {
      if (mod) { q.mil = q.r?.[6] >= 300 && !q.r[11].includes('m') ? q.r[6] : q.r?.[6] > 300 ? q.r[6] : Math.max(60, q.pop * .003); q.val = Math.max(1, q.r ? q.r[7] : 60); q.est = q.r ? q.r[11] : 'gms'; }
      else { q.est = q.mil ? 'gs' : 'gms'; if (!q.mil) { const v = q.core * mr * (q.tribe ? 1.1 : 1); q.mil = v > 200 ? v : 90 + v * .55; } q.val = Math.max(.02, q.gdp * sr * (q.tribe ? .35 : 1)); }
      ts += q.val; tm += q.mil;
      const nm = STATE[q.name] || CAPS[q.iso]?.(y), own1 = q.pr.filter(p => P[p][1] === q.iso);
      q.cap = q.pr.find(p => nm && (STATE[q.name] || P[p][1] === q.iso) && cityName(P[p]).includes(nm)) ?? own1.find(p => P[p][7]) ?? (own1.length ? own1 : q.pr).slice().sort((a, b) => pp[b] - pp[a])[0];
      q.i = i;
    });
    const ref = mod ? .06 : ts / tm * .56, ps = ref / .06;
    for (const q of pol) q.q = clamp(Math.sqrt(q.val / q.mil / ref), .45, 3) * (q.tribe ? .8 : 1);
    return cache[y] = { y, pol, own, pp, pg, ps, ref, mod, src: mod ? NOW : Y[k] };
  }
  const cityName = p => p.en ?? p[0];
  const types = y => Object.keys(TYPES).filter(k => k !== 'inf' && avail(TYPES[k], y));
  const SHARE = { arm: .36, art: .26, air: .2, aa: .1, uav: .08, rk: .08 };
  function arsenal(val, q, y, ps) { // pul dəyərindən texnika sayı
    const by = {}, o = {}; for (const k of types(y)) if (TYPES[k].cat !== 'sea' && !TYPES[k].sp) (by[grpOf(k)] ??= []).push(k);
    const tot = Object.keys(by).reduce((s, c) => s + SHARE[c], 0) || 1;
    for (const c in by) for (const k of by[c]) { const n = Math.floor(val * SHARE[c] / tot / by[c].length / (TYPES[k].price * ps * q * q)); if (n > 0) o[k] = n; }
    return o;
  }
  const year = () => { const y = S.y + Math.floor(S.week / 52); return y; };
  const eqOf = inv => { let s = 0; for (const k in inv) if (TYPES[k].cat !== 'sea') s += (inv[k].n ?? inv[k]) * TYPES[k].price * 10 * (S ? age(k, year()) : 1); return s; };

  const newM = q => ({ cash: q.val * .6, share: clamp(q.val / q.gdp * 100, .5, 30), g: 1, q: q.q, men: Math.round(q.mil), ql: 1, mor: 80, inv: {}, wnd: [], ord: [], auto: {}, bl: { fab: 0, kaz: 0, aka: 0, hos: 0, tur: 0, sen: 0, qal: 0 }, loan: 0, ad: 0, mod: { inf: 0, arm: 0, art: 0, aa: 0, air: 0, uav: 0 }, coh: [], quest: 0, bx: 0 });
  // məğlubiyyətdən sonra eyni dünyada bir rayonla davam etmək
  function reborn(p, t, s = 0) {
    const old = S.me, reg = t ? { p, t: 1, s } : { p, t: 0 }; if (S.over !== 'lost') return 'Ölkəniz hələ məğlub olmayıb'; const wasReg = !!S.reg; SC = scenario(S.y, reg); const me = SC.pol.length - 1, q = SC.pol[me], z = { men: q.mil, val: q.val, q: q.q, rel: 0, mor: 80, alive: 1 }; if (wasReg) S.p[me] = z; else { S.p.push(z); T(old).alive = 0; }
    delete S.nm; S.cp = {}; S.hs = []; S.wc = {}; S.gd = {}; S.nof = {}; S.me = me; S.reg = reg; S.tw = t ? { p, k: TOWN, s } : null; S.w0 = S.week; S.own[p] = me; delete S.integ[p]; delete S.forts[p]; S.fc = {}; S.lk = {}; S.lkn = 0; S.city = {}; cv++; S.brk = {}; S.lf = []; S.pw = {}; S.bm = {}; S.dep = S.dmv = null; S.bun = {}; S.hits = {}; S.sh = null; S.tx = {}; S.au = {}; S.rb = {}; S.rc = {}; S.st = {}; S.mv = []; S.ev = null; S.pacts = []; S.vas = []; S.env = {}; S.lord = S.dm = S.of = null; S.trade = []; S.drain = {}; S.im = {}; S.agg = 0; S.over = ''; S.seen = 0; S.wars = S.wars.filter(w => w.a !== old && w.d !== old && w.a !== me && w.d !== me); for (const k in S.truce) if (k.split('_').includes(String(me))) delete S.truce[k]; S.p.forEach(x => x.rel = 0);
    delete S.cap; delete S.caps; S.m = newM(q); S.m.bx = S.week; const a = arsenal(q.val, q.q, year(), SC.ps); for (const k in a) S.m.inv[k] = { n: a[k], d: 0 }; news(`${q.name} müstəqilliyini elan etdi`, 1); return '';
  }
  function start(y, me, reg, el = 1) {
    SC = scenario(y, reg); if (reg) me = SC.pol.length - 1; const q = SC.pol[me];
    S = { v: 2, y, me, week: 0, rb: {}, rc: {}, seed: 7919 * (me + 1) + Math.abs(y), own: SC.own.slice(), integ: {}, forts: {}, site: {}, sn: {}, st: {}, mv: [], dev: {}, drain: {}, p: SC.pol.map((q, i) => { const k = i === me ? 1 : 1 + .25 * (el - 1); return { men: q.mil * k, val: q.val * k, ai: k, q: q.q, rel: 0, mor: 80, alive: 1 }; }), wars: [], news: [], pacts: [], trade: [], truce: {}, agg: 0, won: 0, ev: null, over: '', at: Date.now(), im: {}, vas: [], env: {}, lord: null, dm: null, of: null, av: {}, ap: [], w0: 0, el, gr: 0, ...(reg ? { reg, tw: reg.t ? { p: reg.p, k: TOWN, s: reg.s || 0 } : null } : {}),
      m: newM(q) };
    const a = arsenal(q.val, q.q, y, SC.ps); for (const k in a) S.m.inv[k] = { n: a[k], d: 0 };
    const sea = seaK(y); if (sea && !reg && q.pr.some(p => WD.prov[p][6])) S.m.inv[sea] = { n: Math.max(1, Math.round(q.val * .06 / (TYPES[sea].price * SC.ps * q.q * q.q))), d: 0 };
    if (SC.mod) { SC.pol.forEach((o, i) => { if (i !== me && treaty(i, me)) T(i).rel = 70; }); for (const [a, b, r] of TENSE) { if (q.iso === a) T(SC.pol.findIndex(x => x.iso === b)).rel = r; if (q.iso === b) T(SC.pol.findIndex(x => x.iso === a)).rel = r; } }
    return S;
  }
  // yadda saxlama: yalnız dəyişənlər
  const pack = () => { const { own, p, ...r } = S; return { ...r, p: p.map(x => [Math.round(x.men), +x.val.toPrecision(5), +x.q.toFixed(3), Math.round(x.rel), Math.round(x.mor), x.alive]), od: own.reduce((o, v, i) => (v !== SC.own[i] && o.push([i, v]), o), []) }; };
  const load = d => { SC = scenario(d.y, d.reg); const { od, ...r } = JSON.parse(JSON.stringify(d)); S = r; S.forts ??= {}; S.site ??= {}; S.sn ??= {}; S.st ??= {}; S.mv ??= []; S.im ??= {}; S.vas ??= []; S.env ??= {}; S.lord ??= null; S.dm ??= null; S.of ??= null; S.av ??= {}; S.ap ??= []; S.m.bx ??= S.week; S.rb ??= {}; S.rc ??= {}; S.own = SC.own.slice(); for (const [i, v] of od) S.own[i] = v; S.p = d.p.map(a => ({ men: a[0], val: a[1], q: a[2], rel: a[3], mor: a[4], alive: a[5] })); return S; };

  const nm = i => S && i === S.me && S.nm || SC.pol[i].name, P = i => WD.prov[i];
  // paytaxt: oyunçu köçürə bilər; itəndə müvəqqəti ən böyük vilayətə keçir
  const capOf = o => { if (o !== S.me) { const c = SC.pol[o].cap; return S.cp?.[o] === undefined || S.own[c] === o ? c : S.cp[o]; } const c = S.cap ?? SC.pol[o].cap; if (S.own[c] === o) return c; const e = (S.caps || []).find(p => S.own[p] === o); if (e !== undefined) return e; let b = -1; for (let i = 0; i < S.own.length; i++) if (S.own[i] === o && (b < 0 || SC.pp[i] > SC.pp[b])) b = i; return b < 0 ? c : b; };
  const capCost = () => SC.pol[S.me].val * .1, capOrd = () => S.m.ord.find(o => o.cp !== undefined && !o.add);
  /* əlavə paytaxtlar: S.caps. Əsas paytaxtla birlikdə ən çoxu CAPN olur */
  const CAPN = 6, caps = () => { const c = capOf(S.me); return [...new Set([c, ...(S.caps || [])])].filter(p => S.own[p] === S.me); };
  const capAdds = () => S.m.ord.filter(o => o.cp !== undefined && o.add), capAddCost = () => capCost() * (caps().length + capAdds().length);
  function addCap(p) { if (S.own[p] !== S.me) return 'Bu vilayət sizin deyil'; if (caps().includes(p)) return 'Bura onsuz da paytaxtdır'; if (S.m.ord.some(o => o.cp === p)) return 'Bura paytaxta çevrilir'; if (caps().length + capAdds().length >= CAPN) return `Ən çoxu ${CAPN} paytaxt ola bilər: birini ləğv edin`; if (S.ev?.p === p) return 'Bu vilayətə hücum var'; if (!pay(capAddCost())) return NO; S.m.ord.push({ cp: p, add: 1, w: 4, t: 4 }); return ''; }
  function mainCap(p) { const o = capOf(S.me); if (!caps().includes(p) || p === o) return 'Bura paytaxt deyil'; S.caps = [o, ...(S.caps || []).filter(x => x !== p && x !== o)]; S.cap = p; news(`Əsas paytaxt: ${P(p)[0]}`, 1); return ''; }
  function dropCap(p) { if (p === capOf(S.me)) return 'Əsas paytaxtı ləğv etmək olmur'; S.caps = (S.caps || []).filter(x => x !== p); return ''; }
  function moveCap(p) { if (S.own[p] !== S.me) return 'Bu vilayət sizin deyil'; if (capOf(S.me) === p) return 'Paytaxt onsuz da buradadır'; if ((S.caps || []).includes(p)) return mainCap(p); if (capOrd()) return 'Paytaxt artıq köçürülür'; if (S.m.ord.some(o => o.cp === p)) return 'Bura paytaxta çevrilir'; if (S.ev?.p === p) return 'Bu vilayətə hücum var'; if (!pay(capCost())) return NO; S.m.ord.push({ cp: p, w: 4, t: 4 }); return ''; }
  const provs = o => { const a = []; for (let i = 0; i < S.own.length; i++) if (S.own[i] === o) a.push(i); return a; };
  const pk2 = (a, b) => a < b ? a + '_' + b : b + '_' + a; // S.brk[cüt] = ittifaqın pozulduğu müddətin sonu (həftə)
  let trC = null, trM = null; const bloc = (a, b) => { if (trC !== SC) { trC = SC; trM = new Map(); } const k = a * 4096 + b; let f = trM.get(k); if (f === undefined) { f = BLOCS.find(([, m]) => m.includes(SC.pol[a].iso) && m.includes(SC.pol[b].iso)) || null; trM.set(k, f); } return f; }; // müqavilələr dəyişmir: bir dəfə axtarılır
  const treaty = (a, b) => { if (!SC.mod) return null; const f = bloc(a, b); return f && !((S?.brk?.[pk2(a, b)] || 0) > S?.week) ? f[0] : null; };
  const allied = (a, b) => { if (a === b) return true; const o = a === S.me ? b : b === S.me ? a : -1; return o >= 0 ? S.pacts.includes(o) || !!vas(o) || (!!treaty(a, b) && T(o).rel >= 20) : !!treaty(a, b) || S.av[a] === b || S.av[b] === a || S.ap.some(([x, y]) => (x === a && y === b) || (x === b && y === a)); };
  const isLord = o => S.lord?.o === o;
  const twn = i => S.tw?.p === i && S.own[i] === S.me ? S.tw.k : 1;
  const pgdp = i => SC.pg[i] * twn(i) * (1 + .06 * (S.dev[i] || 0) + .1 * (S.site[i]?.seh || 0)) * (SC.own[i] === S.own[i] ? 1 : S.integ[i] ?? .3) * (S.rb?.[i] ? .3 : 1) * (S.tx?.[i] > S.week ? .5 : 1) * (S.au?.[i] ? .6 : 1) * Math.pow(S.hp?.[i] || 1, .7) * (1 + giB(i));
  /* ÜDM-ə yatırım: S.gi = {vilayət: qoyulan pul}. Qalıcıdır, amma eyni yerə qoyduqca hər dolların faydası azalır */
  const giB = i => S.gi?.[i] > 0 ? (Math.sqrt(1 + 12 * S.gi[i] / Math.max(1e-9, SC.pg[i])) - 1) / 2 : 0;
  const gdp = () => { let s = 0; for (let i = 0; i < S.own.length; i++) if (S.own[i] === S.me) s += pgdp(i); for (const c of caps()) s += pgdp(c) * .1; return s * S.m.g * (1 + .03 * S.m.bl.sen); };
  /* əhali: S.wp dünya üzrə artım əmsalı, S.hp vilayətə görə sizin təsiriniz. Həftədə illik artımın 1/52-i */
  const popP = i => SC.pp[i] * twn(i) * (S.wp || 1) * (S.hp?.[i] || 1);
  const popOf = o => { let s = 0; for (let i = 0; i < S.own.length; i++) if (S.own[i] === o) s += popP(i); return s; };
  const baseGrow = () => { const y = year(); return y < 1700 ? .003 : y < 1850 ? .005 : .009; }; // tarixi orta illik artım
  const myGrow = () => .013 * fdE('ins') - (myWars().length ? .002 : 0);
  function people() { S.wp = (S.wp || 1) * (1 + baseGrow() / 52); S.hp ??= {}; const g = 1 + myGrow() / 52; for (let i = 0; i < S.own.length; i++) if (S.own[i] === S.me) S.hp[i] = clamp((S.hp[i] || 1) * g, .5, 4); }
  /* sahələrə yatırım: S.m.fd = {sahə: fond}, S.m.iv = {sahə: həftəlik gəlirin faizi}. Fond həftədə 0,7% azalır */
  const FD = { ordu: 'Ordu', ins: 'İnsanlar', teh: 'Təhsil', iqt: 'İqtisadiyyat', yer: 'Yeni torpaqlar' };
  const fdK = () => { const q = SC.pol[S.me]; return Math.max(1e-6, gdp() * clamp(q.val / Math.max(1e-9, q.gdp), .005, .2) * 12 / 52); };
  const fdE = k => { const x = S.m.fd?.[k]; return x > 0 ? 1 - Math.exp(-x / fdK()) : 0; };
  function gdpPut(p, c) { const L = p >= 0 ? [p] : provs(S.me), W = L.map(i => SC.pg[i]), s = W.reduce((a, b) => a + b, 0) || 1; S.gi ??= {}; L.forEach((i, n) => S.gi[i] = (S.gi[i] || 0) + c * W[n] / s); }
  const gdpTo = () => S.m.gp >= 0 && S.own[S.m.gp] === S.me ? S.m.gp : -1; // -1: bütün ölkə
  function gdpGain(p, c) { const o = S.gi, a = gdp(); S.gi = { ...o }; gdpPut(p, c); const g = gdp() - a; S.gi = o; return g; }
  function gdpInvest(p, c) { if (p >= 0 && S.own[p] !== S.me) return 'Bu vilayət sizin deyil'; if (!(c > 0)) return 'Xəzinədə pul yoxdur'; if (!pay(c)) return NO; gdpPut(p, c); return ''; }
  function invest(k, c) { if (!FD[k]) return 'Belə sahə yoxdur'; if (!(c > 0)) return 'Xəzinədə pul yoxdur'; if (fdE(k) > .97) return 'Bu sahə doludur: başqa sahəyə yatırın'; if (!pay(c)) return NO; (S.m.fd ??= {})[k] = (S.m.fd[k] || 0) + c; return ''; }
  function investAuto(k, p) { const v = S.m.iv ??= {}; let o = 0; for (const j in v) if (j !== k) o += v[j]; v[k] = clamp(p, 0, 100 - o); return ''; }
  function funds(net) { const m = S.m; m.fd ??= {}; for (const k in m.fd) m.fd[k] *= .993; if (net > 0 && m.cash > 0) for (const k in m.iv) if (m.iv[k] > 0 && (k === 'udm' || FD[k] && fdE(k) < .97)) { const c = Math.min(m.cash, net * m.iv[k] / 100); m.cash -= c; if (k === 'udm') gdpPut(gdpTo(), c); else m.fd[k] = (m.fd[k] || 0) + c; } }
  const garrison = () => { let s = 0; for (let i = 0; i < S.own.length; i++) if (S.own[i] === S.me && SC.own[i] !== S.me) s += SC.pp[i] * .003 * (1 - (S.integ[i] ?? .3)); s *= 1 - .4 * fdE('yer'); return Math.min(s, S.m.men * .5); };
  const quality = () => S.m.q * (.7 + .3 * S.m.ql) * (1 + .03 * S.m.bl.aka) * (1 + .005 * Math.min(30, citySum().kis + citySum().mek)) * (1 + .12 * fdE('ordu')) * (.7 + .35 * S.m.mor / 100);
  function power(o) { // 1000 əsgər ekvivalenti × keyfiyyət
    if (o === S.me) { let e = 0; for (const k in S.m.inv) { const t = TYPES[k]; if (t.cat !== 'sea') e += S.m.inv[k].n * t.price * 10 * age(k, year()) * (1 + .08 * S.m.mod[t.cat]); } return (Math.max(0, S.m.men - garrison()) * (1 + .08 * S.m.mod.inf) + e) * quality() / 1e3; }
    const t = T(o); return t.alive ? (t.men + t.val * 10 / (SC.ps * t.q * t.q)) * t.q * (.7 + .35 * t.mor / 100) / 1e3 : 0;
  }
  const scPower = (sc, i) => { const q = sc.pol[i]; return (q.mil + q.val * 10 / (sc.ps * q.q * q.q)) * q.q * .98 / 1e3; };
  // bir ölkənin bütün ordusu: öz ordunuz dəqiq, qalanları əsgər sayı və hərbi xərcdən hesablanır
  const seaK = y => types(y).filter(k => TYPES[k].cat === 'sea' && !TYPES[k].sp).pop();
  function fleet(o, sc, val, q, y) { const k = seaK(y); return k && sc.pol[o].pr.some(p => WD.prov[p][6]) ? { [k]: Math.max(1, Math.round(val * .06 / (TYPES[k].price * sc.ps * q * q))) } : {}; }
  function army(o, sc) {
    if (sc) { const q = sc.pol[o]; return { men: q.mil, eq: { ...arsenal(q.val, q.q, sc.y, sc.ps), ...fleet(o, sc, q.val, q.q, sc.y) }, y: sc.y }; }
    if (o === S.me) { const eq = {}; for (const k in S.m.inv) if (S.m.inv[k].n > 0) eq[k] = S.m.inv[k].n; return { men: S.m.men, eq, y: year(), q: quality(), mor: S.m.mor, gdp: gdp(), pop: popOf(o) }; }
    const t = T(o); let g = 0; for (let i = 0; i < S.own.length; i++) if (S.own[i] === o) g += SC.pg[i];
    return { men: t.men, eq: { ...arsenal(t.val, t.q, year(), SC.ps), ...fleet(o, SC, t.val, t.q, year()) }, y: year(), q: t.q * (.7 + .35 * t.mor / 100), mor: t.mor, gdp: g, pop: popOf(o) };
  }
  // döyüşə qoşun göndərən müttəfiqlər: ən güclü üçü, hər biri sizin gücünüzün yarısına qədər
  const aides = foe => S.p.map((t, i) => i).filter(i => i !== S.me && i !== foe && T(i).alive && allied(i, S.me) && !allied(i, foe) && !warWith(i, S.me)).sort((a, b) => power(b) - power(a)).slice(0, 3).map(o => ({ o, on: 1, G: force(o, clamp(.5 * power(S.me) / Math.max(.01, power(o)), .01, .3), null) }));
  function join(m, L) { // müttəfiqlərin qüvvəsini birləşdir
    if (!L.length) return m; const r = { ...m, eq: { ...m.eq } }; let w = m.men + eqOf(m.eq), q = m.q * w; for (const g of L) { r.men += g.men; for (const k in g.eq) r.eq[k] = (r.eq[k] || 0) + g.eq[k]; const x = g.men + eqOf(g.eq); w += x; q += g.q * x; } r.q = +(q / Math.max(1, w)).toFixed(3); return r;
  }
  function hurt(o, l, rel) { const t = T(o); t.men = Math.max(50, t.men - l.men); let v = 0; for (const k in l.eq) v += l.eq[k] * TYPES[k].price * SC.ps * t.q * t.q; t.val = Math.max(t.val * .05, t.val - v); t.rel = clamp(t.rel - rel, -100, 100); }
  // düşmənlə sərhəddə olan ittifaqçılar onun qüvvəsinin bir hissəsini özünə çəkir
  const diverters = e => neighbors(e).filter(j => j !== S.me && T(j).alive && allied(j, S.me) && !allied(j, e));
  const price = k => TYPES[k].price * age(k, year()) * SC.ps * S.m.q * S.m.q;
  const warWith = (a, b) => S.wars.find(w => (w.a === a && w.d === b) || (w.a === b && w.d === a));
  const myWars = () => S.wars.filter(w => w.a === S.me || w.d === S.me);
  function rename(t) { // dövlətin öz adı; boş yazılsa, əvvəlki ad qayıdır
    t = String(t ?? '').replace(/[<>&"`\u0000-\u001f]/g, '').replace(/\s+/g, ' ').trim().slice(0, 24); if (!t) { delete S.nm; return ''; } if (t.length < 2) return 'Ad ən azı 2 hərf olmalıdır'; const k = t.toLocaleLowerCase('az'); if (SC.pol.some((q, i) => i !== S.me && T(i).alive && q.name.toLocaleLowerCase('az') === k)) return 'Bu adda ölkə var: başqa ad yazın'; S.nm = t; return ''; }
  /* zəifləyəndə xəbər: son 8 həftənin ən yaxşı halı ilə müqayisə. Hər növ ən tez 16 həftədən bir */
  function weaken() {
    const m = S.m, p = power(S.me), H = S.hs = (S.hs || []).filter(x => S.week - x[0] <= 8 && S.week >= x[0]), W = S.wc ??= {}, can = k => !(W[k] > S.week), hit = (k, o) => { W[k] = S.week + 40; return { k, ...o }; }, b = H.reduce((a, x) => x[1] > (a?.[1] || 0) ? x : a, null), r0 = Math.max(0, ...H.map(x => x[2])), net = budget().net; H.push([S.week, p, m.mor, m.men]);
    if (b && p < b[1] * .8 && can('pw')) { S.hs = []; return hit('pw', { d: 1 - p / b[1], men: Math.max(0, b[3] - m.men), w: Math.max(1, S.week - b[0]) }); }
    if (m.cash <= 0 && can('cash')) return hit('cash', { w: 0, net }); if (net < 0 && m.cash < -net * 8 && can('cash')) return hit('cash', { w: Math.max(1, Math.floor(m.cash / -net)), net });
    if (m.mor < 45 && r0 > m.mor + 2 && can('mor')) return hit('mor', { v: m.mor }); return null;
  }
  function news(t, big) { S.news.unshift([S.week, t]); S.news.length = Math.min(S.news.length, 60); log(t, big); }

  /* ---- pul ---- */
  const B = { fab: ['Hərbi zavod', 'istehsal müddəti qısalır, qiymət −3%'], kaz: ['Kazarma', 'çağırış həddi +12%'], aka: ['Hərbi akademiya', 'ordunun keyfiyyəti +3%'], hos: ['Hospital', 'yaralıların daha çoxu qayıdır'], sen: ['Sənaye rayonu', 'ÜDM +3%'], tur: ['Otel və kurortlar', 'turizm gəliri +35%'], qal: ['Qala və istehkam', 'müdafiədə dözüm +5%'] };
  const buildCost = k => SC.pol[S.me].val * .05 * (S.m.bl[k] + 1) ** 1.4;
  const spendPer = () => Math.max(20, gdp() / popOf(S.me) * 1e6 * .12);
  function budget() {
    const m = S.m, G = gdp(), sanc = 1 - S.agg / 250, iq = 1 + .18 * fdE('iqt'), war = myWars().length, y = year();
    const tax = G * m.share / 100 / 52 * sanc * iq, tur = iq * G * (y >= 1950 ? .0035 : .002) * (1 + .35 * m.bl.tur) * (m.ad ? 1.7 : 1) * (1 + Math.min(.2, .005 * citySum().d) + .01 * citySum().abi) * (war ? .25 : 1) * sanc / 52;
    const trd = S.trade.reduce((s, o) => s + Math.min(G, SC.pol[o].gdp) * .0025 / 52, 0) * sanc;
    let up = 0; for (const k in m.inv) up += (m.inv[k].n + m.inv[k].d * .4) * price(k) * .38; const CS = citySum(); up = up * (1 - .02 * m.bl.fab) * (1 - Math.min(.3, .01 * CS.anb)) / 52;
    const wage = m.men * .28 * SC.pol[S.me].val / SC.pol[S.me].mil / 52, int = m.loan * .1 / 52;
    const site = (siteAll() + CS.inc) * sanc * iq, xr = S.vas.reduce((s, v) => s + vasPay(v), 0), lp = S.lord ? tax * S.lord.r : 0; return { G, tax, tur, trd, site, xr, lp, up, wage, int, tourists: tur * 1e6 / spendPer(), net: tax + tur + trd + xr + site - up - wage - int - lp, sanc };
  }
  /* ---- vilayətlərdəki tikililər: hər səviyyə həftəlik gəlir verir ---- */
  const SITE = { baz: ['Bazar', .022, 3], far: ['Ferma', .018, 3], med: ['Mədən', .026, 4], zav: ['Zavod', .03, 5], lim: ['Liman', .034, 5], seh: ['Yeni şəhər', .03, 8] };
  const siteName = k => k === 'zav' && year() < 1800 ? 'Emalatxana' : SITE[k][0], siteLv = (p, k) => S.site[p]?.[k] || 0;
  const sitesFor = p => Object.keys(SITE).filter(k => k === 'lim' ? P(p)[6] : k === 'med' ? biome(p) !== 'field' && biome(p) !== 'jungle' : 1);
  const siteBase = p => Math.max(SC.pg[p], SC.pol[S.me].gdp / SC.pol[S.me].pr.length * .4), hold = p => SC.own[p] === S.me ? 1 : S.integ[p] ?? .3;
  const siteInc = (p, k) => siteBase(p) * SITE[k][1] * hold(p) / 52; // bir səviyyənin həftəlik gəliri
  const siteCost = (p, k) => siteBase(p) * SITE[k][1] * (siteLv(p, k) + 1) * (k === 'seh' ? 2 : 1.3);
  function siteAll() { let s = 0; for (const p in S.site) if (S.own[p] === S.me) for (const k in S.site[p]) s += siteInc(+p, k) * S.site[p][k]; return s; }
  const siteOrd = (p, k) => S.m.ord.find(o => o.s && (p === undefined || (o.p === p && (!k || o.s === k)))), SITEQ = 10;
  function siteNo(p, k) { if (S.own[p] !== S.me) return 'Bu vilayət sizin deyil'; if (!sitesFor(p).includes(k)) return 'Burada tikmək olmaz'; if (siteLv(p, k) >= 3) return 'Ən yüksək səviyyədir'; if (siteOrd(p, k)) return 'Artıq tikilir'; if (S.m.ord.filter(o => o.s).length >= SITEQ) return `Eyni vaxtda ən çoxu ${SITEQ} yer tikilir`; return ''; }
  function site(p, k, name) { const e = siteNo(p, k); if (e) return e; if (!pay(siteCost(p, k))) return NO; const w = SITE[k][2] + 2 * siteLv(p, k); S.m.ord.push({ s: k, p, w, t: w }); if (k === 'seh' && !S.sn[p]) S.sn[p] = String(name || '').trim().slice(0, 24) || 'Yeni ' + P(p)[0]; return ''; }
  function siteBest(n) { const L = []; for (const p of provs(S.me)) for (const k of sitesFor(p)) if (k !== 'seh' && !siteNo(p, k)) L.push({ p, k, c: siteCost(p, k), i: siteInc(p, k) }); return L.sort((a, b) => Math.round(a.c / a.i) - Math.round(b.c / b.i) || b.i - a.i).slice(0, n); }
  function siteBulk() { let left = S.m.cash * .5, n = 0, c = 0; for (const x of siteBest(SITEQ * 6)) { if (x.c > left || siteNo(x.p, x.k)) continue; left -= x.c; c += x.c; n++; site(x.p, x.k); } return { n, c }; }
  /* paytaxtın içi: S.city[p] = {c: {xana: [bina, səviyyə]}, q: [{i: xana, w, t, c: qiymət}], d: {xana: bəzək}, st: üslub, rf: dam, gr: yer, nm: ad, em: gerb şəkli}. 9×9 xana, saray ortada (40).
     CB: [ad, köhnə ad, nə verir, qiymət payı, ən çox sayı, həftəlik gəlir payı] */
  const CB = { sar: ['Prezident sarayı', 'Saray', 'başqa binaların səviyyə həddini qaldırır', .03, 1, .004], ev: ['Yaşayış evləri', 'Evlər', 'vergi gətirir', .008, 8, .008], baz: ['Ticarət mərkəzi', 'Bazar', 'pul gətirir', .014, 3, .014], kis: ['Hərbi hissə', 'Kazarma', 'ordunun keyfiyyəti +0,5%', .016, 2, 0], anb: ['Hərbi anbar', 'Silah anbarı', 'texnika saxlama xərci −1%', .014, 2, 0], xes: ['Xəstəxana', 'Şəfaxana', 'yaralıların 1%-i artıq qayıdır', .012, 1, 0], div: ['Şəhər müdafiəsi', 'Qala divarı', 'paytaxtın müdafiəsi güclənir', .018, 1, 0], mek: ['Universitet', 'Mədrəsə', 'pul gətirir və ordunu öyrədir', .014, 1, .005], mey: ['Park', 'Meydan', 'xalqın ruhunu hər həftə qaldırır', .01, 2, 0], abi: ['Paytaxtın simvolu', 'Paytaxtın simvolu', 'turizmi 1% artırır, xalqın ruhunu qaldırır', .02, 1, .003] };
  const CD = { yol: 'Yol', agac: 'Ağac', gul: 'Gül bağı', fev: 'Fəvvarə', hey: 'Heykəl', fen: 'Fənər', bay: 'Bayraq', gol: 'Göl', ska: 'Skamya', kos: 'Köşk', saa: 'Saat qülləsi', bos: 'Bostan', tag: 'Zəfər tağı' }, CN = 9, CMAX = 10; let cv = 0, ck = '', cc = null;
  const ctName = k => CB[k][year() < 1850 ? 1 : 0], cityBase = () => SC.pol[S.me].val * .9 * clamp(gdp() / SC.pol[S.me].gdp, .5, 6), /* zəngin paytaxt oyunu pozmasın: baza ölkənin hərbi büdcəsidir */ cityLv = (p, k) => S.own[p] === S.me && S.city?.[p] ? Object.values(S.city[p].c).reduce((s, x) => s + (x[0] === k ? x[1] : 0), 0) : 0;
  function city(p) { if (!caps().includes(p) || S.own[p] !== S.me) return null; S.city ??= {}; if (!S.city[p]) { S.city[p] = { c: { 40: ['sar', 1], 30: ['ev', 1], 50: ['baz', 1] }, q: [], d: { 31: 'yol', 39: 'yol', 41: 'yol', 49: 'yol', 32: 'agac', 48: 'agac' }, st: 4, rf: 0, gr: 4, nm: '', em: '', ab: 0 }; cv++; }
    const C = S.city[p]; if (!C.ab) { C.ab = 1; if (!Object.values(C.c).some(x => x[0] === 'abi')) { const i = [22, 32, 48, 58, 20, 60, 21, 23, 57, 59].find(i => !C.c[i]); if (i !== undefined) { delete C.d[i]; C.c[i] = ['abi', 1]; } } if (C.gr === 0) C.gr = 4; if (C.st === (year() < 1850 ? 0 : 2)) C.st = 4; cv++; } return C; } // ab: köhnə yaddaşdakı şəhərə paytaxtın simvolu bir dəfə pulsuz verilir
  function citySum() { const key = S.me + '_' + S.y + '_' + S.week + '_' + cv; if (ck === key && cc?.S === S) return cc; const r = { S, inc: 0, d: 0 }; for (const k in CB) r[k] = 0; if (S.city) for (const p of caps()) { const C = S.city[p]; if (!C || S.own[p] !== S.me) continue; for (const i in C.c) { const [k, l] = C.c[i]; r[k] += l; r.inc += cityBase(p) * CB[k][5] * l / 52; } r.d += Object.values(C.d).filter(x => x !== 'yol').length; } ck = key; return cc = r; }
  const cityCost = (p, k, l) => cityBase(p) * CB[k][3] * (l + 1) * 1.3, cityW = (k, l) => 1 + Math.ceil(l / 2) + (k === 'sar' ? l : 0), cityQ = p => 2 + (S.city[p].c[40][1] >= 5 ? 1 : 0), decCost = p => cityBase(p) * .0004;
  function cityNo(p, i, k) { // k verilsə yeni bina, verilməsə yüksəltmə
    const C = city(p); if (!C) return 'Bura paytaxt deyil'; const b = C.c[i], sl = C.c[40][1]; if (C.q.some(x => x.i === i)) return 'Burada artıq iş gedir'; if (C.q.length >= cityQ(p)) return `Eyni vaxtda ${cityQ(p)} tikinti gedir: birini gözləyin və ya tezləşdirin`;
    if (k) { if (b) return 'Bu yer tutulub'; if (!CB[k] || k === 'sar' || !(i >= 0 && i < CN * CN)) return 'Burada tikmək olmaz'; if (Object.values(C.c).filter(x => x[0] === k).length >= CB[k][4]) return `Ən çoxu ${CB[k][4]} ədəd ola bilər`; return ''; }
    if (!b) return 'Burada bina yoxdur'; if (b[1] >= CMAX) return 'Ən yüksək səviyyədir'; if (b[0] !== 'sar' && b[1] >= sl) return `Əvvəl sarayı ${sl + 1}-ci səviyyəyə qaldırın`; if (b[0] === 'sar') { const n = Object.entries(C.c).reduce((s, [j, x]) => s + (+j === 40 ? 0 : x[0] === 'abi' ? x[1] - 1 : x[1]), 0), need = 3 * sl; if (n < need) return `Əvvəl başqa binaların cəmi səviyyəsi ${need} olmalıdır (indi ${n})`; } return '';
  }
  function cityUp(p, i, k) { const e = cityNo(p, i, k); if (e) return e; const C = S.city[p], b = C.c[i] || [k, 0], c = cityCost(p, b[0], b[1]); if (!pay(c)) return NO; delete C.d[i]; C.c[i] = b; const w = cityW(b[0], b[1]); C.q.push({ i, w, t: w, c }); cv++; return ''; }
  const cityFast = (p, i) => { const q = city(p)?.q.find(x => x.i === i); return q ? q.c * .8 * q.w / q.t : 0; };
  function cityDone(p, q) { const b = S.city[p].c[q.i]; if (b) { b[1]++; news(`${P(p)[0]}: ${ctName(b[0])} ${b[1]}-ci səviyyə hazırdır`, 1); } S.city[p].q = S.city[p].q.filter(x => x !== q); cv++; }
  function cityRush(p, i) { const q = city(p)?.q.find(x => x.i === i); if (!q) return 'Burada iş getmir'; if (!pay(cityFast(p, i))) return NO; cityDone(p, q); return ''; }
  function cityMove(p, a, b) { const C = city(p); if (!C?.c[a] || a === 40) return 'Bu binanı köçürmək olmur'; if (C.c[b] || !(b >= 0 && b < CN * CN)) return 'Bu yer tutulub'; delete C.d[b]; C.c[b] = C.c[a]; delete C.c[a]; for (const q of C.q) if (q.i === a) q.i = b; cv++; return ''; }
  function cityDel(p, i) { const C = city(p); if (!C?.c[i] || i === 40) return 'Bu binanı sökmək olmur'; delete C.c[i]; C.q = C.q.filter(q => q.i !== i); cv++; return ''; }
  function cityDec(p, i, k) { const C = city(p); if (!C || !(i >= 0 && i < CN * CN)) return 'Olmaz'; if (!k) { if (!C.d[i]) return 'Burada bəzək yoxdur'; delete C.d[i]; cv++; return ''; } if (C.c[i]) return 'Bu yer tutulub'; if (!CD[k]) return 'Olmaz'; if (C.d[i] === k) return ''; if (!pay(decCost(p))) return NO; C.d[i] = k; cv++; return ''; }
  function cityTick() { if (!S.city) return; for (const p of caps()) if (S.city[p]) for (const q of [...S.city[p].q]) if (--q.w <= 0) cityDone(p, q); const m = citySum().mey + .5 * citySum().abi; if (m && S.m.mor < 90) S.m.mor = Math.min(90, S.m.mor + .04 * m); }
  // fövqəladə vergi: 10 həftəlik büdcə dərhal, əvəzində xalqın ruhu düşür
  /* xəzinə sandığı: həftələr keçdikcə dolur, 6 həftədən sonra götürmək olur, 26 həftədə tam dolur */
  const box = () => { const w = Math.min(26, S.week - (S.m.bx ?? S.week)); return { ok: w >= 6, wait: Math.max(0, 6 - w), cash: budget().tax * .2 * w }; };
  function boxTake() { const x = box(); if (!x.ok) return `Sandıq ${x.wait} həftəyə hazır olacaq`; S.m.cash += x.cash; S.m.bx = S.week; return ''; }
  const levyGain = () => budget().tax * 10, levyWait = () => Math.max(0, (S.m.lv ?? -99) + 20 - S.week);
  function levy() { if (levyWait()) return `Yenidən yığmaq üçün ${levyWait()} həftə gözləyin`; if (S.m.mor < 35) return 'Xalqın ruhu çox aşağıdır'; S.m.cash += levyGain(); S.m.mor -= 12; S.m.lv = S.week; return ''; }
  const pay = c => { if (S.m.cash < c) return false; S.m.cash -= c; return true; };
  const NO = 'Pul çatmır';
  function build(k) { const m = S.m; if (m.bl[k] >= 10) return 'Ən yüksək səviyyədir'; if (m.ord.some(o => o.b)) return 'Eyni vaxtda bir tikinti aparmaq olar'; if (!pay(buildCost(k))) return NO; const w = 5 + 3 * m.bl[k]; m.ord.push({ b: k, w, t: w }); return ''; }
  function advert() { if (S.m.ad) return 'Kampaniya artıq gedir'; if (!pay(adCost())) return NO; S.m.ad = 12; count('adv'); return ''; }
  const adCost = () => gdp() * .00012;
  function trade(o) { if (S.trade.includes(o)) { S.trade = S.trade.filter(x => x !== o); return ''; } if (S.trade.length >= 8) return 'Ən çoxu 8 ticarət müqaviləsi ola bilər'; if (T(o).rel < 10) return 'Münasibət ən azı 10 olmalıdır: əvvəl yardım göndərin'; S.trade.push(o); news(`${nm(o)} ilə ticarət müqaviləsi bağlandı`, 1); return ''; }
  const loanMax = () => SC.pol[S.me].val * 1.2;
  function loan(x) { const m = S.m; if (x > 0) { x = Math.min(x, loanMax() - m.loan); if (x <= 0) return 'Kredit həddinə çatmısınız'; m.loan += x; m.cash += x; } else { x = Math.min(-x, m.loan, Math.max(0, m.cash)); m.loan -= x; m.cash -= x; } return ''; }
  const devCost = p => Math.max(SC.pg[p] * .012, SC.pol[S.me].val * .002) * (1 + (S.dev[p] || 0));
  function develop(p) { if ((S.dev[p] || 0) >= 8) return 'Vilayət tam inkişaf edib'; if (!pay(devCost(p))) return NO; S.dev[p] = (S.dev[p] || 0) + 1; return ''; }

  const fortCost = p => SC.pol[S.me].val * .008 * ((S.forts[p] || 0) + 1);
  function fortify(p) { if ((S.forts[p] || 0) >= 5) return 'İstehkam tam möhkəmdir'; if (!pay(fortCost(p))) return NO; S.forts[p] = (S.forts[p] || 0) + 1; return ''; }
  // müharibədə düşmənlə, sülhdə ittifaqda olmadığınız ölkələrlə sərhəd vilayətləri
  function frontier() { const w = myWars().map(w => w.a === S.me ? w.d : w.a); return provs(S.me).filter(p => P(p)[8].some(j => S.own[j] !== S.me && (w.length ? w.includes(S.own[j]) : !allied(S.own[j], S.me)))); }

  /* ---- əsgər ---- */
  const AGE = a => a < 35 ? .0165 : .0145;
  const fit = a => 1.08 - ((a - 26) / (a < 26 ? 16 : 32)) ** 2 * .75;
  function recruitInfo(f) { // f: {a0,a1,reg,vol,wk}
    let sh = 0, q = 0; for (let a = f.a0; a <= f.a1; a++) { sh += AGE(a); q += AGE(a) * fit(a); }
    const L = f.reg >= 0 ? [f.reg] : provs(S.me), rate = (f.vol ? .05 : .16) * (1 + .12 * S.m.bl.kaz) * (1 + .3 * fdE('ins'));
    let pool = 0; for (const i of L) pool += Math.max(0, popP(i) * (1 + .15 * (S.site[i]?.seh || 0)) * sh * .5 * rate * (SC.own[i] === S.me ? 1 : (S.integ[i] ?? .3) * .6) - (S.drain[i] || 0));
    const ql = q / sh * (.62 + .55 * (1 - Math.exp(-f.wk / 9))) * (f.vol ? 1.1 : 1) * (1 + .06 * fdE('teh')), kit = .1 * SC.pol[S.me].val / SC.pol[S.me].mil;
    return { pool: Math.floor(pool), ql, cost: kit * (1 + f.wk * .06) * (f.vol ? 1.5 : 1), L };
  }
  function recruit(f, n) {
    const r = recruitInfo(f); n = Math.floor(Math.min(n, r.pool)); if (n < 1) return 'Bu şərtlərlə uyğun adam qalmayıb: yaşı və ya vilayəti genişləndirin'; if (!pay(n * r.cost)) return NO;
    for (const i of r.L) S.drain[i] = (S.drain[i] || 0) + n * popP(i) / r.L.reduce((s, j) => s + popP(j), 0);
    S.m.ord.push({ m: n, q: +r.ql.toFixed(3), w: f.wk, t: f.wk, a: [f.a0, f.a1], r: f.reg }); if (!f.vol) S.m.mor = Math.max(20, S.m.mor - Math.min(6, n / S.m.men * 8)); return '';
  }
  // muzdlu əsgər: hazır təlimlidir, 1 həftəyə gəlir, sayı məhduddur və tədricən yenilənir
  function mercInfo() { const q = SC.pol[S.me]; return { left: Math.max(0, Math.floor(Math.max(200, q.mil * .3, S.m.men * .15) - (S.m.mz || 0))), cost: .1 * q.val / q.mil * 3.5, ql: .95, wage: .28 * q.val / q.mil / 52 }; }
  function merc(n) { const r = mercInfo(); n = Math.floor(Math.min(n, r.left)); if (n < 1) return 'Muzdlu əsgər qalmayıb, bir neçə həftə gözləyin'; if (!pay(n * r.cost)) return NO; S.m.mz = (S.m.mz || 0) + n; S.m.ord.push({ m: n, q: r.ql, w: 1, t: 1, a: [22, 45], r: -1, mz: 1 }); return ''; }
  const dismiss = n => { S.m.men -= Math.min(n, S.m.men - 100); };
  const addMen = (n, q) => { const m = S.m; m.ql = (m.ql * m.men + q * n) / (m.men + n || 1); m.men += n; };

  /* ---- texnika ---- */
  const slot = k => S.m.inv[k] ??= { n: 0, d: 0 };
  /* xaricdən alış: real satıcı ölkə, onun ehtiyatı, münasibətə görə qiymət, məsafəyə görə müddət */
  const EXP = { USA: 'arm art air aa uav sea rk', RUS: 'arm art air aa sea rk', CHN: 'arm art air aa uav sea rk', FRA: 'arm art air aa sea rk', DEU: 'arm art aa sea', ITA: 'arm art air aa sea', GBR: 'art air aa sea', KOR: 'arm art air aa sea rk', ISR: 'arm art aa uav rk', TUR: 'arm art uav sea rk', IRN: 'art aa uav rk', PRK: 'art rk', ESP: 'arm air sea', SWE: 'arm art air aa sea', UKR: 'arm art uav rk', POL: 'arm art aa', CZE: 'arm art', SRB: 'art arm', IND: 'art air aa rk', PAK: 'arm air', BRA: 'arm air art', NLD: 'sea', NOR: 'aa', ZAF: 'arm art uav' };
  const sells = (o, k) => { const t = TYPES[k], i = SC.pol[o].iso; return !SC.mod || (EXP[i].split(' ').includes(grpOf(k)) || !!t.by) && (!t.by || t.by.includes(i)); };
  const stockOf = (o, k) => { const t = T(o); if (TYPES[k].sp) return TYPES[k].cat === 'sea' && !SC.pol[o].pr.some(p => WD.prov[p][6]) ? 0 : Math.max(0, Math.max(1, Math.floor(t.val * .008 / (TYPES[k].price * SC.ps * t.q * t.q))) - (S.im[o + ' ' + k] || 0)); const a = TYPES[k].cat === 'sea' ? fleet(o, SC, t.val, t.q, year()) : arsenal(t.val, t.q, year(), SC.ps); return Math.max(0, Math.floor(Math.max(a[k] ? 1 : 0, (a[k] || 0) * .12) - (S.im[o + ' ' + k] || 0))); };
  const canSell = o => o !== S.me && T(o).alive && !SC.pol[o].tribe && !warWith(o, S.me) && T(o).rel >= -20;
  function offer(o, k) { const t = T(o); return { o, k, n: stockOf(o, k), c: price(k) * (clamp(1.4 - t.rel * .004, 1.1, 1.5) - (allied(o, S.me) ? .08 : 0) + S.agg * .002), w: clamp(Math.ceil(moveTime(capOf(o), -1).km / (year() < 1850 ? 400 : year() < 1945 ? 1200 : 2500)), 1, 8) }; }
  let mk = '', mc = null;
  function market() { // hər silah üçün satıcılar, ucuzdan bahaya
    const key = [S.me, S.y, S.week, S.wars.length, Math.round(S.agg), Object.values(S.im).join(), S.p.reduce((s, t) => s + Math.round(t.rel), 0), S.at].join('|'); if (key === mk) return mc; const r = {}, ks = types(year()); let L = SC.pol.map((q, i) => i).filter(canSell);
    if (SC.mod) L = L.filter(o => EXP[SC.pol[o].iso]); else L = L.sort((a, b) => T(b).val - T(a).val).slice(0, 25);
    for (const k of ks) r[k] = L.filter(o => sells(o, k)).map(o => offer(o, k)).filter(x => x.n > 0).sort((a, b) => a.c - b.c || a.w - b.w); mk = key; return mc = r;
  }
  const seller = (k, o) => { const L = market()[k] || []; return o >= 0 ? L.find(x => x.o === o) : L[0]; };
  function importEq(k, n, o) { keep(k);
    const x = seller(k, o); if (!x) return 'Bu texnikanı satan ölkə yoxdur'; if (n > x.n) return `${nm(x.o)} hazırda ən çoxu ${x.n} ədəd sata bilər`; const c = n * x.c; if (!pay(c)) return NO; const t = T(x.o), id = x.o + ' ' + k;
    S.im[id] = (S.im[id] || 0) + n; t.rel = clamp(t.rel + Math.min(5, 60 * c / SC.pol[x.o].val), -100, 100); S.m.ord.push({ k, n, w: x.w, t: x.w, o: x.o }); return '';
  }
  const cost = (k, how) => how === 'buy' ? seller(k)?.c ?? price(k) * 1.4 : price(k) * (1 - .03 * S.m.bl.fab);
  const known = y => Object.keys(TYPES).filter(k => TYPES[k].price && (TYPES[k].from ?? -9999) <= y); // zavod köhnə silahları da düzəldə bilir
  const makeW = k => Math.max(1, Math.round(TYPES[k].weeks / (1 + .15 * S.m.bl.fab)));
  // hərbi gəmilər sahildəki döyüşdə qoşunu gücləndirir (desant gəmisi yalnız daşıyır)
  const navy = () => { let v = 0; for (const k in S.m.inv) if (TYPES[k].cat === 'sea' && k !== 'lst') v += S.m.inv[k].n * TYPES[k].price * 10 * age(k, year()); return Math.min(.3, .5 * v / Math.max(1, S.m.men + eqOf(S.m.inv))); };
  const keep = k => { if (age(k, year()) < 1) (S.m.kp ??= {})[k] = 1; }; // özü seçib aldığı köhnə silah avtomatik dəyişdirilmir
  function order(k, n, how) { if (how === 'buy') return importEq(k, n); keep(k); if ((TYPES[k].from ?? -9999) > year()) return 'Bu silah hələ icad olunmayıb'; if (!pay(n * cost(k, how))) return NO; const w = makeW(k); S.m.ord.push({ k, n, w, t: w }); return ''; }
  const repairCost = k => price(k) * .25;
  function repair(k) { const s = slot(k); let n = Math.min(s.d, Math.floor(S.m.cash / repairCost(k))); if (n < 1) return s.d ? NO : 'Zədəli texnika yoxdur'; pay(n * repairCost(k)); s.d -= n; S.m.ord.push({ k, n, w: 2, t: 2, fix: 1 }); return ''; }
  function sell(k, n) { const s = slot(k); n = Math.min(n, s.n); s.n -= n; S.m.cash += n * price(k) * .55; trim(); }
  const modCost = c => SC.pol[S.me].val * .08 * (S.m.mod[c] + 1) ** 1.3;
  function modern(c) { if (S.m.mod[c] >= 10) return 'Ən yüksək səviyyədir'; if (!pay(modCost(c))) return NO; S.m.mod[c]++; return ''; }

  /* ---- qoşunun yerləşməsi: S.st[vilayət] = {men, eq}; qalanı ehtiyat ordudur (-1) ---- */
  const land1 = k => TYPES[k].cat !== 'sea', parts = () => [...Object.values(S.st), ...S.mv];
  function trim() { // itki və satışdan sonra bölgü ümumi saydan çox olmasın
    for (const p in S.st) { const u = S.st[p]; for (const k in u.eq) if (!(u.eq[k] >= 1)) delete u.eq[k]; if (S.own[p] !== S.me || (u.men < 1 && !Object.keys(u.eq).length)) delete S.st[p]; }
    const L = parts(), f = free(), s = L.reduce((a, u) => a + u.men, 0); if (s > f) for (const u of L) u.men = Math.floor(u.men * f / s);
    const K = new Set(L.flatMap(u => Object.keys(u.eq))); for (const k of K) { const n = S.m.inv[k]?.n || 0, t = L.reduce((a, u) => a + (u.eq[k] || 0), 0); if (t > n) for (const u of L) if (u.eq[k]) u.eq[k] = Math.floor(u.eq[k] * n / t); }
  }
  function pool(p) {
    if (p >= 0) return S.st[p] || { men: 0, eq: {} }; const L = parts(), eq = {}; for (const k in S.m.inv) if (land1(k)) { const n = Math.floor(S.m.inv[k].n - L.reduce((a, u) => a + (u.eq[k] || 0), 0)); if (n > 0) eq[k] = n; }
    return { men: Math.max(0, Math.floor(free() - L.reduce((a, u) => a + u.men, 0))), eq };
  }
  const add = (a, b, r = 1) => { const eq = { ...a.eq }; for (const k in b.eq) eq[k] = (eq[k] || 0) + Math.floor(b.eq[k] * r); return { men: a.men + Math.floor(b.men * r), eq }; };
  const joinP = () => Object.keys(S.st).map(Number).filter(j => S.own[j] === S.me); // döyüşə bütün rayonlardakı qoşun çağırıla bilər
  const attPool = p => joinP(p).reduce((a, j) => add(a, S.st[j]), pool(-1)); // ehtiyat + bütün rayonlardakı qoşun
  const defPool = attPool;
  function moveTime(f, t) { if ((f < 0) !== (t < 0) && S.caps?.length) { const L = caps(); if (L.length > 1) return L.map(c => moveTime(f < 0 ? c : f, t < 0 ? c : t)).sort((x, y) => x.km - y.km)[0]; } // ehtiyat ən yaxın paytaxtdan çıxır
    const a = P(f < 0 ? capOf(S.me) : f), b = P(t < 0 ? capOf(S.me) : t), r = Math.PI / 180, h = Math.sin((b[3] - a[3]) * r / 2) ** 2 + Math.cos(a[3] * r) * Math.cos(b[3] * r) * Math.sin((b[2] - a[2]) * r / 2) ** 2, km = 12742 * Math.asin(Math.sqrt(Math.min(1, h))), y = year(); return { km, w: clamp(Math.ceil(km / (y < 1850 ? 180 : y < 1945 ? 600 : 1500)), 1, 10) }; }
  function move(f, t, men, eq) {
    if (f === t) return 'Haradan və hara eyni ola bilməz'; for (const p of [f, t]) if (p >= 0 && S.own[p] !== S.me) return 'Bu vilayət sizin deyil'; const src = pool(f), e = {}; men = clamp(Math.floor(+men || 0), 0, src.men); let c = 0;
    for (const k in eq) { const n = clamp(Math.floor(+eq[k] || 0), 0, src.eq[k] || 0); if (n) { e[k] = n; c++; } } if (!men && !c) return 'Göndərmək üçün say seçin';
    if (f >= 0) { src.men -= men; for (const k in e) src.eq[k] -= e[k]; } const { w } = moveTime(f, t); S.mv.push({ f, t, men, eq: e, w, T: w }); trim(); return '';
  }
  function march() { for (const o of S.mv) if (--o.w <= 0 && o.t >= 0 && S.own[o.t] === S.me) { const u = S.st[o.t] ??= { men: 0, eq: {} }; S.st[o.t] = add(u, o); news(`Qoşun ${P(o.t)[0]} vilayətinə çatdı`, 1); } S.mv = S.mv.filter(o => o.w > 0); trim(); }

  /* ---- bir həftə ---- */
  const rnd = () => { S.seed = (S.seed * 1664525 + 1013904223) >>> 0; return S.seed / 4294967296; };
  /* illər keçdikcə texnika artır: dövlət zavodları hər rüb pulsuz texnika verir, köhnəlmiş silahlar yeni nəslə dəyişdirilir, icad olunan silahdan ilk dəstə gəlir */
  const std = y => types(y).filter(k => !TYPES[k].sp && TYPES[k].cat !== 'sea' && TYPES[k].price), heir = k => std(year()).filter(j => TYPES[j].cat === TYPES[k].cat && j !== k).sort((a, b) => (TYPES[b].from ?? -9999) - (TYPES[a].from ?? -9999))[0];
  const growRate = () => Math.min(.12, .05 + .01 * S.m.bl.fab); // ildə
  const growVal = () => { let v = 0; for (const k in S.m.inv) if (TYPES[k].cat !== 'sea') v += S.m.inv[k].n * price(k); return Math.max(v * growRate(), SC.pol[S.me].val * .03); };
  const nextType = () => Object.keys(TYPES).filter(k => TYPES[k].price && TYPES[k].from > year() && (!TYPES[k].by || TYPES[k].by.includes(SC.pol[S.me].iso))).sort((a, b) => TYPES[a].from - TYPES[b].from)[0];
  function supply() {
    const m = S.m, y = year(), c = m.yc ??= {}, got = m.yg ??= {}, put = (k, n) => { c[k] = (c[k] || 0) + n; const f = Math.floor(c[k]); if (f > 0) { c[k] -= f; slot(k).n += f; got[k] = (got[k] || 0) + f; } };
    if (S.week % 52 === 0) for (const k of types(y)) if (TYPES[k].from === y && (!TYPES[k].by || TYPES[k].by.includes(SC.pol[S.me].iso))) { const n = Math.max(1, Math.round(SC.pol[S.me].val * .01 / price(k))); if (TYPES[k].cat !== 'sea') { slot(k).n += n; got[k] = (got[k] || 0) + n; } news(`Yeni silah: ${TYPES[k].name}${TYPES[k].cat !== 'sea' ? `. İlk ${n} ədəd ordunuza verildi` : ' artıq tikilə bilər'}`, 1); }
    for (const k of Object.keys(m.inv)) if (TYPES[k].cat !== 'sea' && age(k, y) < 1 && m.inv[k].n > 0 && !m.kp?.[k]) { const j = heir(k); if (!j) continue; const n = Math.min(m.inv[k].n, Math.ceil(m.inv[k].n * .1)); m.inv[k].n -= n; put(j, n * TYPES[k].price / TYPES[j].price); }
    if (m.cash > 0 && budget().net > 0) { const v = growVal() / 4, L = std(y), w = L.map(k => (m.inv[k]?.n || 0) * price(k) + SC.pol[S.me].val * .02), s = w.reduce((a, b) => a + b, 0); L.forEach((k, i) => put(k, v * w[i] / s / price(k))); } else m.ys = 1;
    trim(); if (S.week % 52 === 0) { const L = Object.entries(got).sort((a, b) => b[1] * TYPES[b[0]].price - a[1] * TYPES[a[0]].price).slice(0, 3); if (L.length) news(`${y < 0 ? 'e.ə. ' + -y : y}-ci il: ordunuza ${L.map(([k, n]) => `${n} ${TYPES[k].name.toLocaleLowerCase('az')}`).join(', ')} əlavə olundu`, 1); else if (m.ys) news('Pul çatmadığı üçün bu il texnika artmadı', 1); m.yg = {}; m.ys = 0; }
  }
  function economy() {
    if (S.week % 13 === 0) supply();
    const m = S.m, b = budget(), war = myWars().length; m.cash += b.net; funds(b.net); people(); if (S.caps?.some(p => S.own[p] !== S.me)) S.caps = S.caps.filter(p => S.own[p] === S.me); if (m.ad) m.ad--;
    m.g *= 1 + (2.5 - Math.max(0, m.share - 4) * .3 - (war ? 1 : 0) + 1.2 * fdE('teh')) / 5200;
    m.mor += (clamp(82 - Math.max(0, m.share - Math.max(8, SC.pol[S.me].val / SC.pol[S.me].gdp * 100)) * 2 + 6 * fdE('ordu'), 20, 95) - m.mor) * .025;
    if (m.cash < 0) { m.men *= .99; m.mor = Math.max(10, m.mor - .8); }
    delete m.auto.men; // sizdə əsgər özü artmır: yalnız çağırışla. Rəqiblər rise() ilə artır
    for (const k in m.auto) { const n = m.auto[k]; if (n && m.cash > n * cost(k)) order(k, n); }
    for (const o of m.ord) if (--o.w <= 0) { if (o.cp !== undefined) { if (S.own[o.cp] === S.me && o.add) { (S.caps ??= []).push(o.cp); news(`${P(o.cp)[0]} də paytaxt oldu`, 1); } else if (S.own[o.cp] === S.me) { S.cap = o.cp; S.caps = (S.caps || []).filter(x => x !== o.cp); m.mor = Math.max(10, m.mor - 3); news(`Paytaxt ${P(o.cp)[0]} vilayətinə köçdü`, 1); } else news(o.add ? `${P(o.cp)[0]} itirildi, paytaxt ola bilmədi` : 'Köçürülən vilayət itirildi, paytaxt yerində qaldı', 1); } else if (o.b) { m.bl[o.b]++; news(`${B[o.b][0]}: ${m.bl[o.b]}-ci səviyyə hazırdır`, 1); } else if (o.s) { if (S.own[o.p] === S.me) { const z = S.site[o.p] ??= {}; z[o.s] = (z[o.s] || 0) + 1; news(`${P(o.p)[0]}: ${o.s === 'seh' ? S.sn[o.p] + ' şəhəri' : siteName(o.s)} hazırdır${z[o.s] > 1 ? `, səviyyə ${z[o.s]}` : ''}`, 1); } } else if (o.m) { addMen(o.m, o.q); m.coh.unshift([S.week, Math.round(o.m), o.a, o.r, o.q]); m.coh.length = Math.min(m.coh.length, 8); } else slot(o.k).n += o.n; }
    m.ord = m.ord.filter(o => o.w > 0); if (m.ar !== 0) for (const k in m.inv) if (m.inv[k].d >= 1 && m.cash > 0) { const n = Math.min(Math.floor(m.inv[k].d), Math.floor(m.cash * .3 / repairCost(k))); if (n > 0) { m.cash -= n * repairCost(k); m.inv[k].d -= n; m.ord.push({ k, n, w: 2, t: 2, fix: 1 }); } }
    for (const w of m.wnd) if (--w[1] <= 0) addMen(w[0], m.ql); m.wnd = m.wnd.filter(w => w[1] > 0);
    for (const i in S.drain) if ((S.drain[i] *= .985) < 1) delete S.drain[i];
    for (const i in S.integ) S.integ[i] = Math.min(.95, S.integ[i] + .005 * (1 + 2 * fdE('yer')));
    envoys(); S.vas = S.vas.filter(v => T(v.o).alive); for (const v of S.vas) v.l = clamp(v.l + vasDrift(v), 0, 100); for (const o of S.trade) T(o).rel = Math.min(60, Math.max(T(o).rel, T(o).rel + .2)); { const F = foesOf(S.me); if (F.length) for (let i = 0; i < S.p.length; i++) if (i !== S.me && T(i).alive && T(i).rel < 40 && F.some(f => warWith(f, i))) T(i).rel += .4; }
    S.agg = Math.max(0, S.agg - .2); m.mz = (m.mz || 0) * .93; for (const i in S.im) if ((S.im[i] *= .93) < .5) delete S.im[i];
    if (S.tw && S.own[S.tw.p] === S.me) twnUp(S.tw.k + .006);
  }
  const border = (a, d) => { const o = []; for (let i = 0; i < S.own.length; i++) if (S.own[i] === d && P(i)[8].some(j => S.own[j] === a)) o.push(i); return o; };
  const neighbors = a => { const s = new Set(); for (let i = 0; i < S.own.length; i++) if (S.own[i] === a) for (const j of P(i)[8]) if (S.own[j] !== a) s.add(S.own[j]); return [...s]; };
  function helpers(d, foe) { let men = 0, val = 0, l = []; if (d !== S.me && (SC.mod || S.ap.some(x => x.includes(d)) || S.av[d] !== undefined)) SC.pol.forEach((q, i) => { if (i !== d && i !== foe && T(i).alive && i !== S.me && allied(i, d) && !allied(i, foe)) { men += T(i).men * .04 * T(i).q / T(d).q; val += T(i).val * .04 * T(d).q / T(i).q; l.push(i); } }); else if (d !== S.me) for (const i of S.pacts) if (i === d) l.push(i); return { men, val, l }; }
  /* ölkə içi üsyanlar. S.rb[p] = {n: silahlı üsyançı, w: həftə}; ilk 4 həftə etiraz (n = 0), sonra silahlı üsyan.
     Tutulmuş vilayət 14-cü həftədə qopur, öz vilayətiniz xəzinəni talayır. S.rc[p]: bu həftəyə qədər sakitdir */
  const RB1 = 4, RB2 = 14, rr = () => { S.rs = ((S.rs ?? S.seed) * 1664525 + 1013904223) >>> 0; return S.rs / 4294967296; };
  function risk(p) { // narazılıq 0–100 və səbəbləri
    const m = S.m, L = [], add = (t, v) => { v = Math.round(v); if (v) L.push([t, v]); }, n = S.st[p]?.men || 0;
    add('Tutulmuş torpaqdır', SC.own[p] === S.me ? 0 : 50 * (1 - (S.integ[p] ?? .3))); add('Xalqın ruhu aşağıdır', Math.max(0, 70 - m.mor) * .9); add('Hərbi vergi yüksəkdir', Math.max(0, m.share - 12) * 1.2); add('Müharibə yorğunluğu', Math.min(12, myWars().reduce((s, w) => s + w.w, 0) * .3)); add('Xəzinə boşdur', m.cash < 0 ? 15 : 0);
    add('Burada qoşun durur', -45 * Math.min(1, n / Math.max(1, rebN(p)))); add('İstehkam', -3 * (S.forts[p] || 0)); add('Yerlərə yatırım', -20 * fdE('yer')); add('Paytaxtdır', caps().includes(p) ? -20 : 0); add('Bu yaxınlarda sakitləşib', (S.rc[p] || 0) > S.week ? -40 : 0); add('Muxtariyyəti var', S.au?.[p] ? -70 : 0); add('Vergisi azaldılıb', S.tx?.[p] > S.week ? -25 : 0);
    return { v: clamp(L.reduce((s, x) => s + x[1], 0), 0, 100), L };
  }
  const rebN = p => Math.round(clamp(popP(p) * .005, 100, Math.max(150, S.m.men * .3)));
  const rebs = () => Object.keys(S.rb).map(Number).filter(p => S.own[p] === S.me), rebSt = p => { const r = S.rb[p]; return r && { n: Math.round(r.n), w: r.w, arm: r.n > 0, left: Math.max(0, (r.n > 0 ? RB2 : RB1) - r.w), core: SC.own[p] === S.me }; };
  const rebCost = p => SC.pol[S.me].val * (.012 + .02 * clamp(SC.pp[p] / Math.max(1, SC.pol[S.me].pop), 0, 1)) * (S.rb[p]?.n ? 2 : 1);
  const calmP = (p, w) => { delete S.rb[p]; S.rc[p] = S.week + w; };
  const rebForce = p => { const q = SC.pol[S.me], n = S.rb[p].n, v = Math.min(.35 * n * q.val / Math.max(1, q.mil), S.m.men > 0 ? eqOf(S.m.inv) * SC.ps * S.m.q * S.m.q / 10 * .25 * n / Math.max(n, S.m.men) : 0); return { name: 'Üsyançılar', men: Math.max(80, Math.round(n)), eq: arsenal(v, S.m.q, year(), SC.ps), q: +(quality() * .8).toFixed(3), y: year(), mod: {} }; };
  function rebPay(p) { if (!S.rb[p]) return 'Burada üsyan yoxdur'; if (!pay(rebCost(p))) return NO; count('reb'); calmP(p, 40); S.m.mor = Math.min(100, S.m.mor + 1); news(`${P(p)[0]}: güzəşt edildi, xalq sakitləşdi`, 1); return ''; }
  function rebPolice(p) { const r = S.rb[p]; if (!r) return 'Burada üsyan yoxdur'; if (r.n) return 'Artıq silahlı üsyandır: döyüş lazımdır'; if (free() < rebN(p)) return `Ən azı ${rebN(p)} boş əsgər lazımdır`; count('reb'); calmP(p, 16); S.m.mor = Math.max(10, S.m.mor - 3); news(`${P(p)[0]}: etiraz qoşunla dağıdıldı`, 1); return ''; }
  /* döyüşsüz yollar: hər birinin qiyməti və riski var. S.tx[p]: vergi güzəştinin son həftəsi, S.au[p]: muxtariyyət */
  const pct = x => Math.round(x * 100) + '%', rebAlly = () => S.p.map((_, i) => i).filter(j => j !== S.me && allied(j, S.me) && T(j).alive && T(j).rel >= 0 && !warWith(j, S.me) && T(j).men > 500).sort((a, b) => power(b) - power(a))[0];
  function rebWays(p) {
    const r = S.rb[p]; if (!r) return []; const a = r.n > 0, talk = clamp(.45 + (S.m.mor - 50) * .006 - risk(p).v * .003 - (a ? .15 : 0) + .2 * fdE('ins'), .1, .85), spy = a ? .5 : .65, sc = rebCost(p) * .35, j = rebAlly(), w = (r.tk || 0) - S.week;
    return [{ k: 'talk', t: `Başçı ilə danış: şans ${pct(talk)}`, d: a ? 'Pulsuzdur. Alınmasa, üsyançılar 15% artır' : 'Pulsuzdur. Alınmasa, silahlı üsyan yaxınlaşır', no: w > 0 ? `Yenidən ${w} həftədən sonra` : '', ch: talk },
    { k: 'tax', t: 'Vergini azalt', d: `26 həftə bu vilayət yarı gəlir verir. ${a ? 'Üsyançıların 40%-i evə qayıdır, vaxt qazanırsınız' : 'Etiraz dərhal bitir'}`, no: S.tx?.[p] > S.week ? 'Vergi artıq azaldılıb' : '' },
    { k: 'auto', t: 'Muxtariyyət ver', d: 'Üsyan dərhal bitir, demək olar ki, bir də olmur. Gəliri həmişəlik 40% azalır', no: caps().includes(p) || capOf(S.me) === p ? 'Paytaxta muxtariyyət vermək olmaz' : S.au?.[p] ? 'Muxtariyyəti var' : '' },
    { k: 'spy', t: `Başçıları həbs et: şans ${pct(spy)}`, d: `${a ? 'Alınsa, üsyançıların yarısı dağılır' : 'Alınsa, etiraz bitir'}. Alınmasa, xalqın ruhu 4% düşür`, c: sc, no: r.sp ? 'Bu üsyanda artıq cəhd etmisiniz' : S.m.cash < sc ? 'Pul çatmır' : '', ch: spy },
    ...(a ? [{ k: 'ally', t: j === undefined ? 'Müttəfiqdən kömək istə' : `Kömək istə: ${nm(j)}`, d: 'Üsyançıların 60%-ni dağıdır. Müttəfiqlə münasibət 15 azalır', no: r.al ? 'Müttəfiq artıq kömək edib' : j === undefined ? 'Kömək edə bilən müttəfiqiniz yoxdur' : '' }] : [])];
  }
  function rebWay(p, k) { // {no} və ya {ok: alındı, end: üsyan bitdi, m: mətn}
    const x = rebWays(p).find(x => x.k === k), r = S.rb[p]; if (!x) return { no: 'Burada üsyan yoxdur' }; if (x.no) return { no: x.no }; if (x.c && !pay(x.c)) return { no: NO }; const a = r.n > 0, N = P(p)[0], mor = v => S.m.mor = clamp(S.m.mor + v, 10, 100);
    const end = (w, m) => { calmP(p, w); count('reb'); news(`${N}: ${m}`, 1); return { ok: 1, end: 1, m: `${N}: ${m}` }; }, cut = (f, m) => { r.n *= f; if (r.n < Math.max(60, rebN(p) * .25)) return end(20, `${m}, üsyan bitdi`); news(`${N}: ${m}`, 1); return { ok: 1, m: `${N}: ${m}. ${Math.round(r.n)} üsyançı qaldı` }; }, fail = m => { news(`${N}: ${m}`, 1); return { ok: 0, m: `${N}: ${m}` }; };
    if (k === 'talk') { if (rr() < x.ch) return end(24, 'üsyan başçısı ilə razılıq əldə olundu'); r.tk = S.week + 3; if (a) r.n *= 1.15; else r.w++; return fail(a ? 'danışıqlar alınmadı, üsyançılar artdı' : 'danışıqlar alınmadı'); }
    if (k === 'tax') { (S.tx ??= {})[p] = S.week + 26; mor(1); if (!a) return end(26, 'vergi azaldıldı, etiraz bitdi'); r.w = Math.max(0, r.w - 4); return cut(.6, 'vergi azaldıldı, üsyançıların bir hissəsi evə qayıtdı'); }
    if (k === 'auto') { (S.au ??= {})[p] = 1; return end(30, 'muxtariyyət verildi, üsyan bitdi'); }
    if (k === 'spy') { r.sp = 1; if (rr() < x.ch) return a ? cut(.5, 'üsyan başçıları həbs olundu') : end(16, 'etiraz başçıları həbs olundu'); mor(-4); return fail('başçılar qaçdı, xalq qəzəbləndi'); }
    const j = rebAlly(); r.al = 1; T(j).rel = Math.max(-100, T(j).rel - 15); T(j).men -= Math.min(T(j).men * .02, r.n * .1); return cut(.4, `${nm(j)} qoşunu üsyançıları dağıtdı`);
  }
  function auOff(p) { if (!S.au?.[p]) return 'Muxtariyyəti yoxdur'; delete S.au[p]; S.m.mor = Math.max(10, S.m.mor - 3); if (!S.rb[p]) { delete S.rc[p]; if (rr() < .5) { S.rb[p] = { n: 0, w: 0 }; news(`${P(p)[0]}: muxtariyyət ləğv olundu, xalq etiraza qalxdı`, 1); return ''; } } news(`${P(p)[0]}: muxtariyyət ləğv olundu`, 1); return ''; }
  function rebEnd(p, win, l, kill) { // üsyançılarla döyüşün nəticəsi
    if (win) count('reb');
    const m = S.m, back = Math.round(l.men * (.5 + .04 * m.bl.hos)), all = attPool(p); for (const j of joinP()) { const u = S.st[j]; u.men = Math.max(0, Math.floor(u.men - l.men * u.men / Math.max(1, all.men))); }
    m.men = Math.max(100, m.men - l.men); if (back) m.wnd.push([back, 6]); for (const k in l.eq) { const n = Math.min(slot(k).n, Math.round(l.eq[k])); slot(k).n -= n; slot(k).d += Math.round(n * .55); } trim();
    if (win) { calmP(p, 30); m.mor = clamp(m.mor + 2, 10, 100); news(`${P(p)[0]}: üsyan yatırıldı`, 1); } else { S.rb[p].n = Math.max(80, S.rb[p].n - kill); m.mor = clamp(m.mor - 5, 10, 100); news(`${P(p)[0]}: üsyançılar hücumu dəf etdi`, 1); } return { back };
  }
  function revive(o, p, men) { const t = T(o), q = SC.pol[o]; if (!t.alive) { t.alive = 1; t.men = Math.max(200, men); t.val = q.val * .05; t.ai = .3; t.mor = 80; t.rel = 0; S.vas = S.vas.filter(v => v.o !== o); } else t.men += men * .5; }
  function unrest(calm, busy) {
    for (const p in S.rb) if (S.own[p] !== S.me) delete S.rb[p]; for (const p in S.rc) if (S.rc[p] <= S.week) delete S.rc[p]; const mine = provs(S.me);
    if (!calm && S.week > 14 && rebs().length < 4) {
      const L = mine.filter(p => !S.rb[p] && !((S.rc[p] || 0) > S.week)).map(p => [p, risk(p).v]), H = L.filter(x => x[1] > 35), avg = H.reduce((s, x) => s + x[1], 0) / (H.length || 1), hit = H.length ? rr() < Math.min(.12, .015 + .0006 * (avg - 35) * Math.sqrt(H.length)) : 0, C = hit ? H : S.week > 26 && L.length > 1 && rr() < .008 ? L : [];
      if (C.length) { let s = C.reduce((a, x) => a + x[1] + 3, 0) * rr(), i = 0; while (i < C.length - 1 && (s -= C[i][1] + 3) > 0) i++; S.rb[C[i][0]] = { n: 0, w: 0 }; news(`${P(C[i][0])[0]} vilayətində xalq etiraza qalxdı`, 1); }
    }
    for (const p of rebs()) {
      const r = S.rb[p]; r.w++; if (!r.n) { if (r.w >= RB1) { const v = risk(p).v; if (v < 25 && rr() < .6) { calmP(p, 20); news(`${P(p)[0]}: etiraz öz-özünə səngidi`, 1); } else { r.n = Math.round(rebN(p) * (.5 + v / 100)); news(`${P(p)[0]} vilayətində silahlı üsyan başladı!`, 1); } } continue; }
      S.m.mor = Math.max(10, S.m.mor - .3); r.n = Math.min(r.n * 1.05, Math.max(150, S.m.men * .5)); if (r.w < RB2) continue; const o = SC.own[p];
      if (o !== S.me && pcount(S.me) > 1) { const n = r.n; revive(o, p, n); delete S.rb[p]; capture(o, p); T(o).rel = Math.min(T(o).rel, -40); news(`${P(p)[0]} üsyan nəticəsində sizdən ayrıldı: ${nm(o)}`, 1); }
      else { const c = Math.max(0, S.m.cash) * .08; S.m.cash -= c; S.m.mor = Math.max(10, S.m.mor - 8); calmP(p, 20); news(`${P(p)[0]}: üsyançılar xəzinənin 8%-ni talayıb dağıldı`, 1); }
    }
    // rəqib ölkələrdə də üsyan olur
    if (S.week > 8 && rr() < .06) { const L = []; for (let i = 0; i < S.own.length; i++) { const a = S.own[i], b = SC.own[i]; if (a !== b && a !== S.me && b !== S.me && SC.pol[a].cap !== i && !allied(a, b) && pcount(a) > 1) L.push(i); } if (L.length) { const p = L[Math.floor(rr() * L.length)], a = S.own[p], b = SC.own[p]; revive(b, p, rebN(p)); capture(b, p); news(`${nm(a)}: ${P(p)[0]} üsyan edib ayrıldı (${nm(b)})`, !!warWith(a, S.me)); } }
    if (S.week > 8 && rr() < .035) { const L = S.p.map((_, i) => i).filter(i => i !== S.me && T(i).alive && !SC.pol[i].tribe && pcount(i) > 2), E1 = L.filter(i => warWith(i, S.me) || T(i).mor < 50 || busy[i]), C = E1.length && rr() < .7 ? E1 : L; if (C.length) { const o = C[Math.floor(rr() * C.length)], t = T(o); t.men *= .94; t.val *= .95; t.mor = Math.max(10, t.mor - 6); news(`${nm(o)}: daxili üsyan ordunun bir hissəsini bağladı`, !!warWith(o, S.me)); } }
  }
  /* düşmən də oyunçunun etdiklərini edir: xərac tələb edir, ittifaq bağlayır, zəifləri tabe edir, muzdlu alır */
  const dmPay = () => budget().tax * (S.dm ? S.dm.r : 0);
  function dmAsk(o) { const x = power(o) / Math.max(.01, power(S.me)); S.dm = { o, r: +clamp(.08 + .06 * (x - 1) + rnd() * .08, .1, .3).toFixed(2), t: S.week + 4 }; news(`${nm(o)} sizdən xərac tələb edir`, 1); }
  function dmYes() { const d = S.dm; if (!d) return 'Tələb artıq yoxdur'; S.dm = null; stop(d.o); S.lord = { o: d.o, r: d.r, w: 0, miss: 0 }; S.env = Object.fromEntries(Object.entries(S.env).filter(([k]) => +k !== d.o)); T(d.o).rel = Math.max(T(d.o).rel, 0); news(`${nm(d.o)} ölkəsinə xərac verməyə başladınız`, 1); return ''; }
  function conquer(o) { S.lord = null; S.dm = null; delete S.truce[o + '_' + S.me]; if (!warWith(o, S.me)) declare(o, S.me); const w = warWith(o, S.me); w.cq = 1; w.nx = w.w + 1; news(`${nm(o)} sizi fəth etmək üçün hücuma keçir`, 1); }
  function dmNo() { const d = S.dm; if (!d) return 'Tələb artıq yoxdur'; conquer(d.o); return ''; }
  const lordFree = () => !!S.lord && power(S.me) >= power(S.lord.o) * 1.1; // güclənmisinizsə, müharibəsiz qurtulursunuz
  const lordCost = () => S.lord ? budget().lp * 26 : 0; // yarım illik xəracla azadlığı satın almaq: müharibəsiz
  function lordBuy() { const l = S.lord; if (!l) return 'Heç kimə xərac vermirsiniz'; if (!pay(lordCost())) return NO; S.lord = null; if (S.dm?.o === l.o) S.dm = null; S.truce[l.o + '_' + S.me] = S.week + 40; news(`${nm(l.o)} ilə razılaşdınız: birdəfəlik ödəniş etdiniz, xərac ləğv olundu`, 1); return ''; }
  function lordStop() { const l = S.lord; if (!l) return 'Heç kimə xərac vermirsiniz'; if (lordFree()) { S.lord = null; if (S.dm?.o === l.o) S.dm = null; S.truce[l.o + '_' + S.me] = S.week + 40; news(`Müstəqil oldunuz: ${nm(l.o)} sizinlə vuruşmağa cəsarət etmədi`, 1); } else conquer(l.o); return ''; }
  function ofYes() { const f = S.of; if (!f) return 'Təklif artıq yoxdur'; S.of = null; if (f.k === 'pact' && f.g > 0 && !pactInfo(f.o).no) S.m.cash += f.g; if (f.k === 'vas') { if (!warWith(f.o, S.me)) return 'Təklif artıq yoxdur'; bind(f.o, 50); return ''; } const x = pactInfo(f.o); if (x.no) return x.no; ally(f.o, x.need); return ''; }
  function ofNo() { const f = S.of; if (f?.k === 'pact') { (S.nof ??= {})[f.o] = S.week + 40; T(f.o).rel = Math.max(-100, T(f.o).rel - 6); } S.of = null; return ''; }
  // niyə ittifaq istəyir: ortaq düşmən, güclü qonşunun təhlükəsi, münasibət. Çətin vəziyyətdədirsə, üstəlik pul da verir
  function offerWhy(o) { const F = S.wars.filter(w => w.a === o || w.d === o).map(w => w.a === o ? w.d : w.a), M = foesOf(S.me), c = F.find(f => M.includes(f)); if (c !== undefined) return [4, `${nm(c)} hər ikinizin düşmənidir`, .4]; if (F.length) return [3, `${nm(F[0])} ilə müharibədədir, dayaq axtarır`, 1]; const b = neighbors(o).find(j => j !== S.me && !allied(j, o) && power(j) > power(o) * 1.8); if (b !== undefined) return [2, `güclü qonşusu ${nm(b)} onu qorxudur`, .6]; return T(o).rel > 5 ? [1.5, 'sizinlə yaxşı münasibəti var', 0] : [power(S.me) > power(o) ? 1 : .4, 'sizin gücünüzə arxalanmaq istəyir', 0]; }
  /* rəqiblər öz aralarında: zəif qonşunu döyüşsüz xəraca bağlayır, müttəfiqlə birgə hücum edir, təhlükədə səfərbərlik elan edir */
  const vasOf = o => Object.keys(S.av).filter(v => S.av[v] === o).map(Number), alliesOf = o => { const L = new Set(); for (const [a, b] of S.ap) { if (a === o) L.add(b); if (b === o) L.add(a); } return [...L]; };
  function schemes(calm, busy) {
    const me = S.me, np = i => i !== me && T(i).alive && !SC.pol[i].tribe, all = S.p.map((_, i) => i).filter(np); if (all.length < 3) return; const any = L => L[Math.floor(rnd() * L.length)], tr = (a, b) => S.truce[a + '_' + b] > S.week;
    if (S.week > 10 && rnd() < .12) { // xərac tələbi
      const a = any(all), C = vasOf(a).length < 4 && S.av[a] === undefined ? neighbors(a).filter(j => np(j) && S.av[j] === undefined && !vasOf(j).length && !S.pacts.includes(j) && !vas(j) && !isLord(j) && !allied(a, j) && !warWith(a, j) && !busy[j] && power(a) > power(j) * 3) : [], j = C.length ? any(C) : -1;
      if (j >= 0) { if (rnd() < .7) { S.av[j] = a; news(`${nm(j)} qorxub ${nm(a)} ölkəsinə xərac verməyə başladı`); } else if (!S.calm && S.wars.length < 11 && !tr(a, j) && !busy[a]) { news(`${nm(j)} ${nm(a)} ölkəsinə xərac verməkdən imtina etdi`); declare(a, j); busy[a] = busy[j] = 1; } }
    }
    for (const v in S.av) { const a = S.av[v]; if (np(+v) && np(a) && power(a) < power(+v) * 1.5 && rnd() < .05) { delete S.av[v]; news(`${nm(+v)} ${nm(a)} ölkəsinə xərac verməyi dayandırdı`); } }
    if (!S.calm && S.week > 8 && S.wars.length < 10 && S.ap.length && rnd() < .07) { // iki müttəfiq birlikdə bir ölkəyə girir
      const [a, b] = any(S.ap); if (np(a) && np(b) && !busy[a] && !busy[b]) { const nb = new Set(neighbors(b)), C = neighbors(a).filter(c => np(c) && nb.has(c) && !busy[c] && !allied(a, c) && !allied(b, c) && !S.pacts.includes(c) && !vas(c) && !tr(a, c) && !tr(b, c) && power(a) + power(b) > power(c) * 1.4);
        if (C.length) { const c = any(C); news(`${nm(a)} və ${nm(b)} birgə hücum etdi: hədəf ${nm(c)}`); declare(a, c); declare(b, c); const x = warWith(a, c), y = warWith(b, c); if (x) x.j = b; if (y) y.j = a; busy[a] = busy[b] = busy[c] = 1; } }
    }
    if (!calm && rnd() < .1) { // səfərbərlik: daha çox sizin düşmənləriniz və qonşularınız
      const F = foesOf(me).filter(np), N = neighbors(me).filter(j => np(j) && !allied(j, me)), i = F.length && rnd() < .5 ? any(F) : N.length && rnd() < .5 ? any(N) : any(all), q = SC.pol[i];
      if (!((S.mob ??= {})[i] > S.week) && !(power(i) > power(me) * ceil())) { const m0 = T(i).men, m1 = Math.min(m0 * 1.08, Math.max(m0, popOf(i) * .08)); if (m1 - m0 >= 100) { S.mob[i] = S.week + 26; T(i).men = m1; T(i).val *= 1.03; T(i).ai = Math.min(120, (T(i).ai || 1) * 1.03); news(`${nm(i)} səfərbərlik elan etdi: +${Math.round(m1 - m0).toLocaleString('de-DE')} əsgər`, neighbors(me).includes(i)); } }
    }
  }
  function rivals(calm, busy) {
    const me = S.me, L = S.lord;
    if (L) { if (!T(L.o).alive) S.lord = null; else { L.w++; if (S.m.cash < 0) { L.miss++; if (L.miss >= 4) { news(`Xəracı ödəyə bilmədiniz`, 1); conquer(L.o); } else news(`Xərac ödənmir: ${4 - L.miss} həftəyə ${nm(L.o)} hücum edəcək`, 1); } else L.miss = 0; if (S.lord && L.w % 52 === 0 && L.r < .35 && !lordFree()) { S.dm = { o: L.o, r: +Math.min(.35, L.r + .03).toFixed(2), t: S.week + 4, up: 1 }; news(`${nm(L.o)} xəracı artırmaq istəyir`, 1); } } }
    if (S.dm) { if (!T(S.dm.o).alive || allied(S.dm.o, me)) S.dm = null; else if (S.week > S.dm.t) dmNo(); }
    else if (!S.lord && !calm && S.week > 10 && !S.ev) {
      const w = myWars().find(w => { const e = w.a === me ? w.d : w.a; return w.w > 6 && !w.cq && power(e) > power(me) * 1.5; });
      if (w) { if (rnd() < .06) dmAsk(w.a === me ? w.d : w.a); }
      else if (!myWars().length && rnd() < .02) { const C = neighbors(me).filter(j => T(j).alive && !busy[j] && !SC.pol[j].tribe && !allied(j, me) && !S.trade.includes(j) && T(j).rel < 25 && !(S.truce[j + '_' + me] > S.week) && power(j) > power(me) * 1.25); if (C.length) dmAsk(C[Math.floor(rnd() * C.length)]); }
    }
    if (S.of) { if (S.week > S.of.t || !T(S.of.o).alive || (S.of.k === 'vas' ? !warWith(S.of.o, me) : warWith(S.of.o, me) || allied(S.of.o, me))) S.of = null; }
    else if (S.week > 5 && rnd() < .1) {
      const w = myWars().find(w => w.w > 16 && !vasInfo(w.a === me ? w.d : w.a).no && power(w.a === me ? w.d : w.a) < power(me) * .3);
      if (w) S.of = { k: 'vas', o: w.a === me ? w.d : w.a, t: S.week + 8 }; else { const N1 = neighbors(me), C = [...new Set([...N1, ...N1.flatMap(j => neighbors(j))])].filter(j => j !== me && T(j).alive && !SC.pol[j].tribe && !pactInfo(j).no && !allied(j, me) && !leftBy(j) && !((S.nof?.[j] || 0) > S.week) && T(j).rel > -30 && power(j) < power(me) * 4).map(j => [j, offerWhy(j)]); let z = rnd() * C.reduce((s, x) => s + x[1][0], 0); const c = C.find(x => (z -= x[1][0]) <= 0); if (c && S.pacts.length < 10) S.of = { k: 'pact', o: c[0], t: S.week + 8, y: c[1][1], g: Math.min(T(c[0]).val * .03, SC.pol[me].val * .06) * c[1][2] }; }
      if (S.of) news(S.of.k === 'vas' ? `${nm(S.of.o)} sülh üçün xərac təklif edir` : `${nm(S.of.o)} sizə ittifaq təklif edir: ${S.of.y}`, 1);
    }
    S.ap = S.ap.filter(([a, b]) => T(a).alive && T(b).alive && a !== me && b !== me && !warWith(a, b)); for (const v in S.av) if (!T(+v).alive || !T(S.av[v]).alive || +v === me || S.av[v] === me || vas(+v)) delete S.av[v];
    schemes(calm, busy); if (S.ap.length < 36 && rnd() < .18) { const W = S.wars.flatMap(w => [w.a, w.d]).filter(i => i !== me && !SC.pol[i].tribe), Z = W.length && rnd() < .6 ? W : SC.pol.map((q, i) => i).filter(i => i !== me && T(i).alive && !SC.pol[i].tribe), a = Z.length ? Z[Math.floor(rnd() * Z.length)] : me; // müharibədə olan daha çox müttəfiq axtarır
      if (a !== me && T(a).alive && !SC.pol[a].tribe) { const C = neighbors(a).filter(b => b !== me && T(b).alive && !SC.pol[b].tribe && !allied(a, b) && !warWith(a, b)); if (C.length) { const E2 = foesOf(a), b = C.find(j => E2.some(f => warWith(f, j))) ?? (rnd() < .4 ? C.find(j => alliesOf(a).some(k => allied(k, j))) : undefined) ?? C[Math.floor(rnd() * C.length)]; S.ap.push([a, b]); news(`${nm(a)} və ${nm(b)} ittifaq bağladı`); } } } quits(calm || S.calm);
    for (const w of myWars()) { const e = w.a === me ? w.d : w.a; if (T(e).men < SC.pol[e].mil * .6 && rnd() < .05) { T(e).men += SC.pol[e].mil * .04; T(e).val *= .985; news(`${nm(e)} muzdlu əsgər aldı`); } }
  }
  /* rəqiblərin inkişafı. S.gr: sizin həftəlik artımınızın (döyüşsüz) hamar ortası.
     Güclü rəqib (indi və ya başlanğıcda gücü sizinkinin yarısından çox) sizdən 2,2 dəfə sürətlə pul və əsgər yığır, zəif olan 0,8 dəfə.
     Sizdən ceil() dəfə (səviyyə ilə 1,8-dən 2,8-ə qədər) güclü olan yalnız əsas templə böyüyür. Əyalət nömrəsi artdıqca əsas temp də artır. */
  const EL = () => S.el || 1, baseUp = () => .002 + .0006 * Math.min(10, EL());
  function rise(busy) {
    const me = power(S.me), sc0 = scPower(SC, S.me), gr = Math.max(0, S.gr || 0), pw = S.p.map((_, i) => power(i)), top = Math.max(...pw.filter((_, i) => i !== S.me && T(i).alive)), chase = me > top * 1.2 ? .007 * Math.log(me / top) : 0, pc = S.p.map(() => 0), pp = S.p.map(() => 0); for (let i = 0; i < S.own.length; i++) { pc[S.own[i]]++; pp[S.own[i]] += popP(i); }
    const tribute = {}; for (const v in S.av) if (T(+v).alive) tribute[S.av[v]] = (tribute[S.av[v]] || 0) + SC.pol[v].val;
    S.p.forEach((t, i) => {
      if (!t.alive || i === S.me) return; const q = SC.pol[i], b = busy[i] ? 1.25 : 1, r = pw[i] / Math.max(.01, me), str = r > .5 || scPower(SC, i) > .5 * sc0, k = r > ceil() ? 0 : str ? 2.2 : .8, big = str || (pw[i] > top * .4 && !q.tribe);
      const g = clamp(Math.max(baseUp(), gr * k) + (big ? chase : 0), 0, .024) * (t.ht > S.week ? .3 : 1), men0 = t.men, val0 = t.val; t.ai = Math.min(120, (t.ai || 1) * Math.exp(g));
      const f = b * (1 - (vas(i)?.r || 0) * .3) * (S.av[i] !== undefined ? .92 : 1) * (1 + Math.min(.25, (tribute[i] || 0) / q.val * .15)) * (.35 + .65 * Math.min(1, pc[i] / Math.max(1, q.pr.length))), lim = Math.max(q.mil * f, pp[i] * .08), tm = Math.min(q.mil * t.ai * f, lim), tv = q.val * t.ai * f, s = (busy[i] ? .009 : .006) * (t.ht > S.week ? .3 : 1); if (t.tl) t.tl = t.tl < .01 ? 0 : t.tl * .99; // əsgər əhalinin 8%-ni keçmir
      if (t.men < tm) t.men = Math.min(tm, t.men * Math.exp(g)); if (t.val < tv) t.val = Math.min(tv, t.val * Math.exp(g)); t.men += (tm - t.men) * s; t.val += (tv - t.val) * s;
      t.up = [t.men - men0, t.val - val0]; t.mor += (80 - t.mor) * .02; const base = treaty(i, S.me) ? 70 : 0; if (t.rel < base && t.rel > -40) t.rel += .1;
    });
  }
  /* görevlər: eyni anda üç dənə. S.m.gv = {lv səviyyə, x bu səviyyədə bitən, L: [{k, a: başlanğıc, g: hədəf}], n: bitənlərin sayı, b: rəqiblərə verilən cəmi güc, w: dəyişmək üçün həftə}, S.m.ct: hadisə sayğacları */
  const sumV = o => Object.values(o || {}).reduce((a, b) => a + (+b || 0), 0), cnt = k => S.m.ct?.[k] || 0, count = k => { (S.m.ct ??= {})[k] = cnt(k) + 1; };
  const GV = { // v: indiki qiymət, g: hədəf (başlanğıcdan), ok: bu görev indi mümkündürmü, r: mükafat çəkisi
    win: { v: () => cnt('win'), g: (a, l) => a + 1 + Math.floor(Math.min(l, 9) / 3), r: 1.6 }, bmb: { v: () => cnt('bmb'), g: a => a + 2, ok: () => year() >= 1936 && Object.keys(BM).some(k => S.m.inv[k]?.n >= 1), r: 1.1 }, reb: { v: () => cnt('reb'), g: a => a + 1, ok: () => rebs().length > 0, r: 1 },
    men: { v: () => S.m.men, g: a => Math.ceil(a * 1.08), r: 1 }, eq: { v: () => eqOf(S.m.inv) / 10, g: a => Math.ceil(a * 1.1 + 20), r: 1.2 }, sit: { v: () => Object.values(S.site || {}).reduce((s, x) => s + sumV(x), 0), g: (a, l) => a + 2 + Math.min(3, Math.floor(l / 2)), r: 1 },
    dev: { v: () => sumV(S.dev), g: a => a + 2, ok: () => provs(S.me).some(p => (S.dev[p] || 0) < 7), r: .9 }, frt: { v: () => provs(S.me).reduce((s, p) => s + (S.forts[p] || 0), 0), g: a => a + 2, ok: () => provs(S.me).some(p => (S.forts[p] || 0) < 4), r: .8 },
    gdp: { v: () => gdp(), g: a => a * 1.02, r: 1 }, pct: { v: () => S.pacts.length, g: a => a + 1, ok: () => S.pacts.length < 5 && neighbors(S.me).some(j => !SC.pol[j].tribe && !pactInfo(j).no && !allied(j, S.me)), r: .9 }, mor: { v: () => S.m.mor, g: () => 85, ok: () => S.m.mor < 80, r: .7 },
    prv: { v: () => provs(S.me).length, g: (a, l) => a + 2 + Math.min(3, Math.floor(l / 3)), r: 1.5 }, vas: { v: () => S.vas.length, g: a => a + 1, ok: () => neighbors(S.me).some(j => !SC.pol[j].tribe && !vasInfo(j).no), r: 1.2 }, csh: { v: () => S.m.cash, g: a => Math.max(0, a) + SC.pol[S.me].val * .15, r: .8 },
    adv: { v: () => cnt('adv'), g: a => a + 1, ok: () => !S.m.ad, r: .7 }, cty: { v: () => caps().reduce((s, p) => s + Object.keys(CB).reduce((n, k) => n + cityLv(p, k), 0), 0), g: a => a + 2, r: 1 }, sts: { v: () => Object.keys(S.st).length, g: a => a + 1, ok: () => Object.keys(S.st).length < provs(S.me).length, r: .7 }, aut: { v: () => Object.values(S.m.auto).filter(x => x).length, g: a => a + 1, ok: () => Object.values(S.m.auto).filter(x => x).length < 4, r: .8 } };
  const lvl = () => S.m.gv?.lv || 1, lvNeed = l => Math.min(7, 2 + l), GMAX = .5; // rəqiblərə səviyyələrdən düşən əlavə güc 50%-i keçmir
  function gvNew(no) { const G = S.m.gv, C = Object.keys(GV).filter(k => k !== no && !G.L.some(x => x.k === k) && (!GV[k].ok || GV[k].ok())), k = C[Math.floor(Math.random() * C.length)] ?? 'men', a = GV[k].v(); return { k, a, g: GV[k].g(a, G.lv) }; }
  function gvs() { const G = S.m.gv ??= { lv: 1, x: 0, L: [], n: 0, b: 0, w: 0 }; while (G.L.length < 3) G.L.push(gvNew()); return G.L.map((x, i) => { const v = GV[x.k].v(), d = Math.max(1e-9, x.g - x.a); return { ...x, i, v, p: clamp((v - x.a) / d, 0, 1), done: v >= x.g, cash: gvCash(x.k) }; }); }
  const gvCash = k => SC.pol[S.me].val * .035 * GV[k].r * (1 + .08 * Math.min(10, lvl()));
  function gvTake(i) { // mükafat; səviyyə qalxanda rəqiblər də güclənir
    const x = gvs()[i], G = S.m.gv; if (!x?.done) return { no: 'Görev hələ bitməyib' }; S.m.cash += x.cash; G.n++; G.x++; G.L[i] = gvNew(x.k); const r = { cash: x.cash, up: 0 }; if (G.x < lvNeed(G.lv)) return r;
    G.x = 0; G.lv++; const c = SC.pol[S.me].val * .1; S.m.cash += c; S.m.mor = Math.min(100, S.m.mor + 5); r.up = G.lv; r.cash += c; const me = power(S.me), s = Math.min(.05, GMAX - G.b); r.b = Math.max(0, s); if (s > 0) { G.b += s; S.p.forEach((t, j) => { if (j === S.me || !t.alive || SC.pol[j].tribe || vas(j) || power(j) > me * ceil()) return; t.men *= 1 + s; t.val *= 1 + s; t.ai = Math.min(120, (t.ai || 1) * (1 + s)); }); }
    news(`Səviyyə ${G.lv}: rəqiblər də gücləndi`, 1); return r;
  }
  function gvSwap(i) { const G = S.m.gv; if (S.week < G.w) return `Görevi ${G.w - S.week} həftədən sonra dəyişə bilərsiniz`; G.L[i] = gvNew(G.L[i].k); G.w = S.week + 4; return ''; }
  // rəqib sizin artımınıza uyğun böyüyərək sizdən ən çoxu bu qədər dəfə güclü ola bilər
  const ceil = () => Math.min(2.8, 1.6 + .1 * lvl() + .1 * EL());
  // əyaləti bitirmək: dünya gücünün və ya vilayətlərin yarısı
  const goal = () => Math.max(share(), pcount(S.me) / S.own.length);
  /* rəqibin qərarı: ümumi güc, əsgər sayı və texnika ayrıca müqayisə olunur, üstəlik düşmənin zəif anı (müharibə, üsyan, düşkün ruh) nəzərə alınır. 1 = bərabər */
  const milOf = o => { if (o === S.me) return { men: Math.max(1, S.m.men - garrison()), eq: eqOf(S.m.inv) * 10 }; const t = T(o); return { men: Math.max(1, t.men), eq: t.val * 10 / (SC.ps * t.q * t.q) }; };
  function odds(a, d) {
    const x = milOf(a), y = milOf(d), L = v => Math.log(clamp(v, .05, 20)); let s = .6 * L(power(a) / Math.max(.01, power(d) + (vas(d) ? power(S.me) * .7 : 0))) + .2 * L(x.men / y.men) + .2 * L((x.eq + 1) / (y.eq + 1));
    s += .12 * Math.min(3, S.wars.filter(w => w.a === d || w.d === d).length) - .25 * S.wars.filter(w => w.a === a || w.d === a).length; if (d === S.me) s += (S.m.mor < 45 ? .15 : 0) + .05 * Math.min(4, rebs().length) - .1 * Math.min(3, S.pacts.length); return Math.exp(s);
  }
  const whyA = e => { const x = milOf(e), y = milOf(S.me); return myWars().length ? 'başqa cəbhədə vuruşduğunuzu gördü' : rebs().length > 1 ? 'ölkənizdəki üsyanları gördü' : S.m.mor < 45 ? 'ordunuzun ruhdan düşdüyünü gördü' : x.eq > y.eq * 1.3 ? 'texnikada üstün olduğunu hesabladı' : x.men > y.men * 1.3 ? 'əsgər sayında üstün olduğunu hesabladı' : 'sizi zəif hesab etdi'; };

  /* uzaqdan zərbə: qoşun göndərmədən raket, təyyarə və dronla vurmaq. km: mənzil, f: bir zərbədə silahın qiymətinə nisbətən dəyən ziyan, i: ələ keçmə payı.
     Raket və kamikadze dron işlənib bitir, təyyarə qayıdır (vurulanlar istisna). S.bm[p]: vilayətin müdafiəsi nə qədər zəifləyib, hər həftə bərpa olunur. */
  const BM = { krk: [150, 1.3, .1], bal: [y => y < 1960 ? 320 : y < 1980 ? 2500 : 6000, 1.6, .7], crm: [2500, 1.5, .9], hyp: [3000, 1.7, .25], mlr: [80, .1, .1], pl1: [250, .05, .6], pl2: [900, .05, .8], bom: [y => y < 1950 ? 2500 : 9000, .1, 1.1], jet: [1800, .06, .9], stl: [2400, .08, .25], hel: [350, .05, 1.2], uav: [1500, .12, 1], kam: [1500, 1.5, .8] };
  const one = k => TYPES[k].x === 'rk' || k === 'kam', bkm = k => typeof BM[k][0] === 'function' ? BM[k][0](year()) : BM[k][0];
  const kmPP = (a, b) => { const r = Math.PI / 180, A = P(a), C = P(b), h = Math.sin((C[3] - A[3]) * r / 2) ** 2 + Math.cos(A[3] * r) * Math.cos(C[3] * r) * Math.sin((C[2] - A[2]) * r / 2) ** 2; return 12742 * Math.asin(Math.sqrt(h)); };
  function bombFrom(p) { if (P(p)[8].some(j => S.own[j] === S.me)) return { p: P(p)[8].find(j => S.own[j] === S.me), km: 0 }; let b = null; for (const i of provs(S.me)) { const km = kmPP(i, p); if (!b || km < b.km) b = { p: i, km }; } return b; }
  function bombKit(p) { const f = bombFrom(p); return Object.keys(BM).map(k => ({ k, n: Math.floor(S.m.inv[k]?.n || 0), km: bkm(k), one: one(k) })).filter(x => x.n > 0).map(x => ({ ...x, ok: !!f && f.km <= x.km })); }
  function bombNo(p) {
    const o = S.own[p]; if (o === S.me) return 'Bu vilayət sizindir'; if (year() < 1805) return 'Uzaqdan zərbə 1805-ci ildən, ilk raketlərlə mümkündür'; if (!warWith(o, S.me)) return 'Əvvəl bu ölkəyə müharibə elan edin';
    if (S.sw === S.week) return 'Bu həftə zərbə vurmusunuz: vaxtı işə salın, gələn həftə yenidən vurun'; const K = bombKit(p); return !K.length ? 'Raket, təyyarə və ya dronunuz yoxdur: «Texnika» bölməsindən alın' : K.some(x => x.ok) ? '' : 'Silahlarınızın mənzili bura çatmır'; }
  function bombPlan(p, eq) { // gözlənilən nəticə, təsadüfsüz
    const o = S.own[p], G = garrisonOf(p), y = year(), aa = Object.entries(G.eq).reduce((s, [k, n]) => s + (TYPES[k].cat === 'aa' ? n * TYPES[k].price : 0), 0); let v = 0; const h = {}; for (const k in eq) if (BM[k] && eq[k] > 0) v += h[k] = eq[k] * TYPES[k].price * BM[k][1] * age(k, y) * (1 + .08 * (S.m.mod[TYPES[k].cat] || 0));
    const a = .75 * aa / (aa + v * 1.5 + 1); let hit = 0; const lost = {}; for (const k in h) { const i = Math.min(.8, a * BM[k][2]); hit += h[k] * (1 - i); lost[k] = one(k) ? eq[k] : Math.min(eq[k], eq[k] * i * .2); }
    hit *= Math.sqrt(quality()); const t = T(o), all = t.val / (SC.ps * t.q * t.q); return { o, hit, stop: v ? 1 - hit / Math.sqrt(quality()) / v : 0, lost, men: Math.min(G.men * .3, hit * 11), val: Math.min(all * .1, hit * 1.1), ind: Math.min(.06, .5 * hit / Math.max(1, all)), soft: Math.min(.5, Math.max(.8 * hit * 10 / Math.max(1, G.men + eqOf(G.eq) * 10), .6 * Math.min(.3, hit * 11 / Math.max(1, G.men)))), all };
  }
  /* hər zərbədə rəqib əsgər, texnika, zavod gücü və xəzinə itirir: seçilən hədəf tam, qalanları qismən. t.tl: xəzinənin itən payı, t.ht: bu həftəyə qədər ordusunu çətin bərpa edir */
  const HT = { men: [1, .35, .2, .3], val: [.35, 1, .25, .4], ind: [.2, .3, 1, 1] };
  function bombHit(x, tg, u = 1) { const [a, b, c, d] = HT[tg] || HT.men; return { men: x.men * a * u, val: Math.min(.12, x.val / Math.max(1, x.all) * b * u), ind: x.ind * c * u, cash: treas(x.o) * Math.min(.1, x.ind * 1.4 * d * u) }; }
  /* zərbə izləri: S.hits[p] = {w son həftə, n zərbə sayı, me: 1 siz vurmusunuz | 0 sizi vurublar, o qarşı tərəf, men, eq, cash, ind, own: sizin sərf etdiyiniz silahlar}. 26 həftə saxlanır */
  const addEq = (a, b) => { for (const k in b) if (b[k] > 0) a[k] = (a[k] || 0) + b[k]; return a; };
  function mark(p, me, o, x) { const H = S.hits ??= {}; let h = H[p]; if (!h || h.me !== me || h.o !== o) h = H[p] = { n: 0, me, o, men: 0, eq: {}, cash: 0, ind: 0, own: {} }; h.w = S.week; h.n++; h.men += x.men || 0; h.cash += x.cash || 0; h.ind += x.ind || 0; addEq(h.eq, x.eq); addEq(h.own, x.own); }
  function bomb(p, eq0, tg) {
    const no = bombNo(p); if (no) return { no }; const eq = {}; for (const x of bombKit(p)) { const n = clamp(Math.floor(+eq0[x.k] || 0), 0, x.n); if (x.ok && n) eq[x.k] = n; } if (!Object.keys(eq).length) return { no: 'Ən azı bir silah seçin' };
    const x = bombPlan(p, eq), t = T(x.o), u = .8 + rnd() * .4, eqs = () => arsenal(t.val, t.q, year(), SC.ps), e0 = eqs(), r = { p, tg, o: x.o, from: bombFrom(p).p, stop: x.stop, men: 0, val: 0, ind: 0, lost: {}, eq }; S.sw = S.week;
    for (const k in eq) { const n = one(k) ? eq[k] : Math.min(eq[k], Math.floor(x.lost[k] * u + rnd())); if (n) { S.m.inv[k].n -= n; r.lost[k] = n; } } trim();
    if (tg === 'ind') S.agg = clamp(S.agg + 2, 0, 100); const m0 = t.men, L = bombHit(x, tg, u); r.men = Math.min(Math.max(0, Math.floor(m0) - 50), Math.max(1, Math.round(L.men))); r.val = L.val; r.ind = L.ind; r.cash = L.cash; t.tl = Math.min(.9, (t.tl || 0) + L.cash / Math.max(1e-9, SC.pol[x.o].val * .5 + SC.pol[x.o].gdp * .008)); t.val *= 1 - r.val;
    t.ai = Math.max(.4, (t.ai || 1) * (1 - r.ind) * (1 - .5 * Math.min(.1, (r.men / Math.max(1, m0) + r.val) / 2))); t.ht = S.week + 4; // itkinin yarısı qalıcıdır, bərpa 4 həftə ləngiyir
    { const lost = () => { const e1 = eqs(); return Object.keys(e0).some(k => e0[k] > (e1[k] || 0)); }; for (let i = 0; i < 300 && !lost(); i++) t.val *= .9999; } // ən azı bir texnika
    t.men = Math.max(50, t.men - r.men); { const e1 = eqs(); r.eqL = {}; for (const k in e0) if (e0[k] > (e1[k] || 0)) r.eqL[k] = e0[k] - (e1[k] || 0); } mark(p, 1, x.o, { men: r.men, eq: r.eqL, ind: r.ind, cash: r.cash, own: r.lost });
    r.soft = x.soft * (tg === 'ind' ? .3 : 1) * u; (S.bm ??= {})[p] = Math.min(.6, (S.bm[p] || 0) + r.soft); r.bm = S.bm[p]; t.mor = clamp(t.mor - 1 - 6 * Math.min(1, r.soft * 2 + r.val * 5 + r.ind * 8), 10, 100); count('bmb'); const w = warWith(x.o, S.me); w[w.a === S.me ? 'ld' : 'la'] += r.men;
    if (!S.of && !vasInfo(x.o).no && (t.mor < 20 || power(x.o) < power(S.me) * .15) && rnd() < .35) { S.of = { k: 'vas', o: x.o, t: S.week + 8 }; r.of = 1; news(`${nm(x.o)} bombalara dözmür: sülh üçün xərac təklif edir`, 1); }
    news(`${P(p)[0]} uzaqdan vuruldu${r.men ? `, düşmən itkisi ${r.men}` : ''}`, 1); return r;
  }
  /* texnika bazası: rayonlara göndərilməyən bütün texnika bir vilayətdə saxlanır. S.dep: baza, S.dmv = {p, w}: köçürülür, S.bun[p]: sığınacaq səviyyəsi (0–5, hər biri zərbə itkisini 15% azaldır) */
  const depot = () => S.dep !== undefined && S.dep !== null && S.own[S.dep] === S.me ? S.dep : capOf(S.me), bunk = p => S.bun?.[p] || 0, bunkCost = p => SC.pol[S.me].val * .012 * (bunk(p) + 1);
  const eqAt = p => { const o = { ...(S.st[p]?.eq || {}) }; if (p === depot()) { const q = pool(-1).eq; for (const k in q) o[k] = (o[k] || 0) + q[k]; } return o; };
  let hopK = '', hopV = {}; function hops() { // hər vilayət düşmən ola biləcək sərhəddən neçə vilayət içəridədir
    const key = S.me + '_' + S.y + '_' + S.week + '_' + S.wars.length + '_' + S.pacts.length + '_' + pcount(S.me); if (hopK === key) return hopV; const L = provs(S.me), d = {}, q = []; for (const p of L) if (P(p)[8].some(j => S.own[j] !== S.me && !allied(S.own[j], S.me) && !vas(S.own[j]))) { d[p] = 0; q.push(p); }
    for (let i = 0; i < q.length; i++) for (const j of P(q[i])[8]) if (S.own[j] === S.me && d[j] === undefined) { d[j] = d[q[i]] + 1; q.push(j); } hopK = key; return hopV = d;
  }
  function safety(p) { // 0–100 və səbəbləri
    const L = [], add = (t, v) => { v = Math.round(v); if (v) L.push([t, v]); }, h = hops()[p], war = P(p)[8].some(j => S.own[j] !== S.me && warWith(S.own[j], S.me));
    add(war ? 'Düşmənlə həmsərhəddir' : h === 0 ? 'Yad ölkə ilə sərhəddədir' : h === 1 ? 'Sərhədə yaxındır' : 'Sərhəddən uzaqdır', war ? -40 : h === 0 ? -25 : h === 1 ? -8 : Math.min(20, h === undefined ? 20 : 4 * h));
    if (year() >= 1915) { let km = 1e9; for (const w of myWars()) for (const b of provs(w.a === S.me ? w.d : w.a).slice(0, 40)) km = Math.min(km, kmPP(b, p)); if (km < 1e9) add('Düşmənə olan məsafə', km < 300 ? -15 : km < 1000 ? -8 : km > 4000 ? 15 : 0); }
    add('Paytaxt düşmənin əsas hədəfidir', capOf(S.me) === p ? -15 : 0); add('Tutulmuş torpaqdır', SC.own[p] !== S.me ? -12 : 0); { const v = S.rb[p] ? 30 : risk(p).v > 35 ? 12 : 0; add(S.rb[p] ? 'Burada üsyan var' : 'Üsyan təhlükəsi var', -v); } add('Dəniz sahilidir', P(p)[6] ? -8 : 0);
    add('Dağlıq yerdir', biome(p) === 'mount' ? 8 : 0); add('İstehkam', 3 * (S.forts[p] || 0)); add('Sığınacaq', 6 * bunk(p)); add('Burada qoşun durur', Math.min(10, 40 * (S.st[p]?.men || 0) / Math.max(1, S.m.men))); return { v: clamp(60 + L.reduce((s, x) => s + x[1], 0), 3, 98), L, h };
  }
  const safest = n => provs(S.me).map(p => [p, safety(p).v]).sort((a, b) => b[1] - a[1] || SC.pp[b[0]] - SC.pp[a[0]]).slice(0, n);
  function depMove(p) { if (S.own[p] !== S.me) return 'Bu vilayət sizin deyil'; if (p === depot() && !S.dmv) return 'Texnika artıq buradadır'; if (S.dmv?.p === p) return 'Texnika artıq bura yoldadır'; if (p === depot()) { S.dmv = null; return ''; } S.dmv = { p, w: moveTime(depot(), p).w || 1 }; return ''; }
  function shelter(p) { if (S.own[p] !== S.me) return 'Bu vilayət sizin deyil'; if (bunk(p) >= 5) return 'Sığınacaq ən yüksək səviyyədədir'; if (!pay(bunkCost(p))) return NO; (S.bun ??= {})[p] = bunk(p) + 1; return ''; }
  function depTick() { if (S.dep !== undefined && S.dep !== null && S.own[S.dep] !== S.me) S.dep = null; const d = S.dmv; if (!d) return; if (S.own[d.p] !== S.me) { S.dmv = null; news('Texnikanın köçürüldüyü vilayət itirildi', 1); return; } if (--d.w <= 0) { S.dep = d.p; S.dmv = null; news(`Texnika bazası ${P(d.p)[0]} vilayətinə köçdü`, 1); } }
  function depLost(p) { const q = pool(-1).eq, l = {}; for (const k in q) { const n = Math.floor(q[k] * .1); if (n) { S.m.inv[k].n -= n; l[k] = n; } } S.dep = null; trim(); const n = Object.values(l).reduce((a, b) => a + b, 0); if (n) news(`Texnika bazası ${P(p)[0]} itirildi: ${n} ədəd texnika düşməndə qaldı`, 1); }
  function bombed(e, w) { // düşmənin uzaqdan zərbəsi
    if (year() < 1936 || w.w < 3 || SC.pol[e].tribe || rnd() > .09 || power(e) < power(S.me) * .2) return; const t = T(e), B = provs(e), L = provs(S.me).map(p => [p, Math.min(...B.slice(0, 40).map(b => kmPP(b, p)))]).filter(x => x[1] < (year() < 1960 ? 1200 : 4000)); if (!L.length) return;
    const dp = depot(), p = L.some(x => x[0] === dp) && rnd() < .12 + .4 * (1 - safety(dp).v / 100) ? dp : rnd() < .2 && L.some(x => x[0] === capOf(S.me)) ? capOf(S.me) : L[Math.floor(rnd() * L.length)][0], v = .006 * t.val / (SC.ps * t.q * t.q) * (.6 + rnd() * .8); t.val *= .996; let aa = 0; for (const k in S.m.inv) if (TYPES[k].cat === 'aa') aa += S.m.inv[k].n * TYPES[k].price * age(k, year());
    const i = .85 * aa / (aa + v * 4 + 1), hit = v * (1 - i) * Math.sqrt(t.q), men = Math.round(Math.min(S.m.men * .01, hit * 8)), cash = Math.min(Math.max(0, S.m.cash) * .02, SC.pol[S.me].val * .004); S.m.men = Math.max(100, S.m.men - men); S.m.cash -= cash * (1 - i); S.m.mor = Math.max(10, S.m.mor - 1.5 * (1 - i));
    const lost = {}, here = eqAt(p), sh = 1 - .15 * bunk(p), K = Object.keys(here).filter(k => TYPES[k].cat !== 'sea' && here[k] >= 1), K3 = K.sort((a, b) => here[b] * TYPES[b].price - here[a] * TYPES[a].price).slice(0, 4); for (const k of K3) { const n = Math.min(Math.ceil(here[k] * .03), S.m.inv[k].n, Math.floor(hit * 1.2 * sh / K3.length / TYPES[k].price + rnd())); if (n > 0) { S.m.inv[k].n -= n; S.m.inv[k].d += Math.round(n * .4); lost[k] = n; } } trim(); mark(p, 0, e, { men, eq: lost, cash: cash * (1 - i) });
    S.sh = { p, dep: p === dp ? 1 : 0, from: B[0], w: S.week, men, eq: lost, cash: cash * (1 - i), stop: i, o: e }; news(`${nm(e)} ${P(p)[0]} vilayətini uzaqdan vurdu: ${men} əsgər itkisi, ${Math.round(i * 100)}%-ni müdafiəniz dayandırdı`, 1);
  }
  /* gücü çatmayan düşmən tək hücum etmir: 3 həftə qüvvə yığır, müttəfiqlərini və başqa düşmənlərinizi çağırır */
  function gather(e, w) {
    if (S.week < (w.gt || 0) || SC.pol[e].tribe && S.reg || rnd() > .8) return false; const N = [...new Set([...neighbors(e), ...neighbors(S.me)])].filter(j => j !== S.me && j !== e && T(j).alive && power(j) > power(S.me) * .02), at = N.filter(j => warWith(j, S.me) && !warWith(j, e) && !warWith(j, S.me).ga);
    const fr = N.filter(j => !warWith(j, S.me) && !warWith(j, e) && !allied(j, S.me) && !vas(j) && !isLord(j) && !S.trade.includes(j) && !SC.pol[j].tribe && !(S.truce[j + '_' + S.me] > S.week) && (allied(j, e) || T(j).rel < -25)).sort((a, b) => power(b) - power(a)).slice(0, myWars().length > 2 ? 0 : 2), H = [...at.sort((a, b) => power(b) - power(a)), ...fr].slice(0, 4);
    if (power(e) + H.reduce((s, j) => s + power(j), 0) < power(S.me) * .12) return false; w.gt = S.week + 16; w.ga = { h: H }; w.nx = w.w + 3; for (const j of H) if (!warWith(j, S.me)) { declare(j, S.me); warWith(j, S.me).nx = 5; }
    S.gn = { e, h: H, w: S.week }; news(H.length ? `Düşmənlər birləşir: ${[e, ...H].map(nm).join(', ')} 3 həftəyə birgə hücum edəcək` : `${nm(e)} bütün qüvvəsini bir yerə yığır: 3 həftəyə hücum edəcək`, 1); return true;
  }
  function evForce(v) { // hücum edən ordu, qoşulanlarla birgə
    const H = (v.h || []).filter(j => T(j).alive), t = T(v.e), h = { men: 0, val: 0, l: H }; for (const j of H) { h.men += T(j).men * T(j).q / t.q; h.val += T(j).val * t.q / T(j).q; } const g = force(v.e, v.f, H.length ? h : undefined); if (H.length) g.name += ' və müttəfiqləri'; return g;
  }
  /* hər ölkə ona hücum edənə cavab verir: S.gd = {itirən_alan: həftə}, w.rv = müharibədə gözləyən cavab hücumu */
  const grudge = (a, b) => { (S.gd ??= {})[a + '_' + b] = S.week + 90; }, warsOf = i => S.wars.filter(w => w.a === i || w.d === i).length;
  function revenge(w) {
    const { o, p, t } = w.rv, e = w.a === o ? w.d : w.a; delete w.rv; if (!T(o).alive || !T(e).alive) return; const back = S.own[p] === e, b = border(o, e), q = back ? p : b[Math.floor(rnd() * b.length)]; if (q === undefined) return;
    const k = clamp(.15 + .4 * power(o) / Math.max(.01, power(e)) * (warsOf(e) > 1 ? 1.5 : 1), .1, .85), win = rnd() < k; T(o).men *= win ? .985 : .97; T(e).men *= win ? .97 : .985; // rəqib başqa cəbhədə də vuruşursa, cavab daha tez alınır
    if (win) { capture(o, q); news(`${nm(o)} cavab hücumu etdi: ${P(q)[0]} vilayətini ${nm(e)} ölkəsindən ${back ? 'geri ' : ''}aldı`); w.pr = 0; w.w = Math.min(w.w, 40); grudge(e, o); if (T(e).alive && S.wars.includes(w) && rnd() < .5) w.rv = { o: e, p: q, t: S.week + 3 + Math.floor(rnd() * 3) }; }
    else news(`${nm(o)} ${nm(e)} ölkəsinə cavab hücumu etdi, amma dəf edildi`);
  }
  function avenge(busy) { // torpağını itirən ölkə, düşməni başqası ilə vuruşanda qisas alır
    for (const k in S.gd) { if (S.gd[k] <= S.week) { delete S.gd[k]; continue; } const [a, b] = k.split('_').map(Number); if (!T(a)?.alive || !T(b)?.alive || a === S.me || b === S.me) { delete S.gd[k]; continue; }
      if (S.calm || S.wars.length >= 12 || busy[a] || warWith(a, b) || allied(a, b) || !warsOf(b) || rnd() > .06 || !border(a, b).length || odds(a, b) < .7) continue; delete S.gd[k]; delete S.truce[a + '_' + b]; delete S.truce[b + '_' + a]; news(`${nm(a)} qisas alır: ${nm(b)} başqa cəbhədə vuruşarkən ona hücum etdi`); declare(a, b); busy[a] = busy[b] = 1; }
  }
  function world() {
    depTick(); for (const p in S.hits) if (S.week - S.hits[p].w > 26) delete S.hits[p];
    for (const p in S.bm) { S.bm[p] *= .9; if (S.bm[p] < .03 || S.own[p] === S.me) delete S.bm[p]; }
    for (const v of [...S.vas]) if (v.l < 15 && rnd() < .06) { S.vas = S.vas.filter(x => x !== v); delete S.truce[v.o + '_' + S.me]; news(`${nm(v.o)} üsyan etdi və xərac verməkdən imtina etdi`, 1); if (!warWith(v.o, S.me)) { declare(v.o, S.me); warWith(v.o, S.me).nx = 3; } }
    const busy = {}; for (const w of S.wars) busy[w.a] = busy[w.d] = 1;
    rise(busy);
    for (const w of [...S.wars]) {
      w.w++; const mine = w.a === S.me || w.d === S.me;
      if (mine) { // düşmən əks-hücumu
        const e = w.a === S.me ? w.d : w.a; 
        const al = diverters(e); if (al.length && rnd() < .07) { const j = al[Math.floor(rnd() * al.length)], L = border(j, e).filter(p => p !== capOf(e)); if (L.length && pcount(e) > SC.pol[e].pr.length * .6) { const p = L[Math.floor(rnd() * L.length)]; capture(j, p); news(`Müttəfiqiniz ${nm(j)} sizinlə birgə hücum edib ${P(p)[0]} vilayətini tutdu`, 1); } }
        bombed(e, w); if (S.ev || w.w < w.nx) continue;
        if (w.ga) { // yığılıb birləşdilər: birgə hücum
          const H = w.ga.h.filter(j => T(j).alive && warWith(j, S.me)), b = border(e, S.me), U = power(e) + H.reduce((s, j) => s + power(j), 0); delete w.ga; w.nx = w.w + 5; if (!b.length || U < power(S.me) * .08) continue;
          const f = clamp(Math.min(1.35, 1 + .04 * EL() + .01 * lvl()) * power(S.me) * (.9 + rnd() * .25) / U, S.reg ? .001 : .1, .9), g = x => (S.forts[x] || 0) + 4 * (S.st[x]?.men || 0) / Math.max(1, free()); b.sort((x, y) => g(x) - g(y)); for (const j of H) { const u = warWith(j, S.me); u.nx = Math.max(u.nx, u.w + 4); }
          S.ev = { p: b[Math.floor(rnd() * rnd() * b.length)], e, f, h: H }; news(`${nm(e)}${H.length ? ` və müttəfiqləri (${H.map(nm).join(', ')})` : ' bütün qüvvəsi ilə'} ${P(S.ev.p)[0]} vilayətinə hücum edir`, 1); continue;
        }
        const od = odds(e, S.me); if (od < 1 && gather(e, w)) continue; w.nx = w.w + 2 + Math.floor(rnd() * (w.cq || od > 1 ? 2 : 4));
        const b = border(e, S.me); if (!b.length) continue; if (power(e) < power(S.me) * .2 || (od < .45 && rnd() < .5)) continue; // zəif olanda qüvvə toplayır, güclü olanda tələsir
        const f = clamp(Math.min(1.2, .93 + .04 * EL() + .01 * lvl()) * power(S.me) * (.7 + rnd() * .45) / power(e), S.reg ? .001 : .1, .7) * Math.max(.6, 1 - .12 * diverters(e).length); { const g = x => (S.forts[x] || 0) + 4 * (S.st[x]?.men || 0) / Math.max(1, free()); b.sort((x, y) => g(x) - g(y)); } S.ev = { p: b[Math.floor(rnd() * rnd() * b.length)], e, f }; news(`${nm(e)} ${P(S.ev.p)[0]} vilayətinə hücum edir`, 1); continue;
      }
      const mate = w.j !== undefined && T(w.j).alive && warWith(w.j, w.d) ? power(w.j) * .6 : 0, r = (power(w.a) + mate) / Math.max(.01, power(w.d) * 1.15); w.pr += clamp(9 * Math.log(r), -12, 12);
      for (const x of [w.a, w.d]) { T(x).men *= .994; T(x).val *= .995; }
      if (Math.abs(w.pr) > 26) { const [win, los] = w.pr > 0 ? [w.a, w.d] : [w.d, w.a], b = border(win, los); w.pr = 0; if (S.av[los] === undefined && power(win) > power(los) * 3 && rnd() < .2) { S.av[los] = win; S.wars = S.wars.filter(x => x !== w); news(`${nm(los)} ${nm(win)} ölkəsinə xərac verməyə başladı`); } else if (b.length) { const p = b[Math.floor(rnd() * b.length)]; capture(win, p); grudge(los, win); if (T(los).alive) w.rv = { o: los, p, t: S.week + 2 + Math.floor(rnd() * 3) }; } else S.wars = S.wars.filter(x => x !== w); }
      if (w.rv && S.week >= w.rv.t && S.wars.includes(w)) revenge(w);
      if (S.wars.includes(w) && S.wars.length < 12 && !S.calm && w.w > 2 && rnd() < .09) { // müttəfiqi müharibəyə qoşulur
        const [me1, foe] = rnd() < .65 ? [w.d, w.a] : [w.a, w.d], j = [...new Set([...neighbors(foe), ...neighbors(me1)])].find(i => i !== S.me && i !== me1 && i !== foe && T(i).alive && !busy[i] && !SC.pol[i].tribe && allied(i, me1) && !allied(i, foe) && !warWith(i, foe) && !(S.truce[i + '_' + foe] > S.week) && power(i) > power(foe) * .15); if (j !== undefined && foe !== S.me) { news(`${nm(j)} müttəfiqi ${nm(me1)} üçün müharibəyə qoşuldu`); declare(j, foe); busy[j] = 1; }
      }
      if (w.w > 60) S.wars = S.wars.filter(x => x !== w);
      if (!S.wars.includes(w) && T(w.a).alive && T(w.d).alive) { S.truce[w.a + '_' + w.d] = S.truce[w.d + '_' + w.a] = S.week + 30; if (S.av[w.a] !== w.d && S.av[w.d] !== w.a) news(`${nm(w.a)} və ${nm(w.d)} sülh bağladı`); }
    }
    const calm = S.reg && S.week < (S.w0 || 0) + 20; // yeni rayona ilk 20 həftə toxunmurlar
    avenge(busy); foresight(calm); unrest(calm, busy); rivals(calm, busy); const safe = j => allied(j, S.me) || isLord(j) || S.dm?.o === j, guard = S.lord && rnd() < .5; // xərac alan sizə toxunmur, başqalarını da çəkindirir
    for (let z = 0; z < 5 && S.week > 10; z++) { // hər həftə 5 ölkə vəziyyəti hesablayır
      const i = Math.floor(rnd() * S.p.length); if (rnd() > .11) continue;
      if (T(i).alive && i !== S.me && !busy[i] && !SC.pol[i].tribe) { const c = neighbors(i).filter(j => !allied(i, j) && T(j).alive && !(S.truce[i + '_' + j] > S.week) && (j === S.me ? T(i).rel < -20 && !S.ev && !calm && !safe(i) && !guard : S.wars.length < 9 && !S.calm)).map(j => [j, odds(i, j)]).filter(x => x[1] > (x[0] === S.me ? 1.4 : 1.6)).sort((a, b) => SC.pol[b[0]].gdp * Math.min(3, b[1]) - SC.pol[a[0]].gdp * Math.min(3, a[1])); if (c.length) { declare(i, c[0][0]); busy[i] = busy[c[0][0]] = 1; } }
    }
    if (S.week > 6 && !calm && !guard && !S.ev && S.wars.filter(w => w.a === S.me || w.d === S.me).length < 2) { // qonşular özləri də hücuma gəlir
      const L = neighbors(S.me).filter(j => T(j).alive && !busy[j] && !safe(j) && !S.trade.includes(j) && T(j).rel < 25 && !(S.truce[j + '_' + S.me] > S.week) && power(j) > power(S.me) * .35).map(j => [j, odds(j, S.me)]).sort((a, b) => b[1] - a[1]), M = L.filter(x => !SC.pol[x[0]].tribe), D = M.length ? M : L, C = D[0], two = C && C[1] < .9 && D[1] && C[1] + D[1][1] > .8 && !allied(D[1][0], S.me) ? D[1] : null; // tək gücü çatmayan rəqib ikinci qonşu ilə birləşir
      if (C && (C[1] > .55 || two) && rnd() < (myWars().length ? .4 : 1) * clamp(.02 + .05 * C[1], .03, .12)) { const e = C[0], y = whyA(e); declare(e, S.me); warWith(e, S.me).nx = 1; if (two && !warWith(two[0], S.me)) { declare(two[0], S.me); warWith(two[0], S.me).nx = 3; news(`${nm(e)} və ${nm(two[0])} birləşib sizə qarşı çıxdı: 1–2 həftəyə hücum edəcəklər`, 1); } else news(`${nm(e)} ${y} və sərhəddə qoşun yığır: 1–2 həftəyə hücum edəcək`, 1); }
    }
    if (S.agg > 55 && !calm && rnd() < .03) { const e = neighbors(S.me).find(j => !busy[j] && !safe(j) && power(j) > power(S.me) * .9 && !(S.truce[j + '_' + S.me] > S.week)); if (e !== undefined) declare(e, S.me); }
  }
  function tick(off) { if (S.over === 'lost') return; S.week++; cityTick(); { const a = power(S.me); economy(); const b = power(S.me); S.gr = (S.gr || 0) * .96 + .04 * clamp(a > 0 ? Math.log(Math.max(.01, b) / a) : 0, -.05, .1); } march(); if (!off) { world(); if (!S.over && goal() >= .5) { S.over = 'won'; news(`Əyalət ${EL()} bitdi: dünyanın yarısı sizdədir`, 1); } } }
  const share = () => { let s = 0; for (let i = 0; i < S.p.length; i++) s += power(i); return (power(S.me) + .5 * S.vas.reduce((a, v) => a + power(v.o), 0)) / s; };
  function offline(ms) { // oyunda olmayanda: 20 real dəqiqə = 1 həftə, ən çoxu 72 həftə
    const w = Math.min(72, Math.floor(ms / 12e5)); if (w < 1 || S.over === 'lost') return null; const m = S.m, a = { cash: m.cash, men: m.men, inv: Object.fromEntries(Object.entries(m.inv).map(([k, v]) => [k, v.n])) };
    for (let i = 0; i < w; i++) tick(1); return { w, cash: m.cash - a.cash, men: m.men - a.men, eq: Object.entries(m.inv).map(([k, v]) => [k, v.n - (a.inv[k] || 0)]).filter(x => x[1] > 0) };
  }

  /* ---- müharibə ---- */
  function declare(a, d) {
    S.wars.push({ a, d, w: 0, pr: 0, nx: 6, la: 0, ld: 0 });
    if (a === S.me) { S.agg = clamp(S.agg + 10, 0, 100); T(d).rel = -100; S.trade = S.trade.filter(x => x !== d); S.pacts = S.pacts.filter(x => x !== d); S.p.forEach((t, i) => { if (i !== a && i !== d) t.rel = clamp(t.rel - (allied(i, d) ? 35 : 3), -100, 100); });
      const P2 = S.ap.filter(x => x.includes(d)).map(([x, y]) => x === d ? y : x).find(j => !allied(j, S.me) && !warWith(j, S.me) && border(j, S.me).length); if (P2 !== undefined && rnd() < .5) { news(`${nm(P2)} müttəfiqi ${nm(d)} üçün müharibəyə qoşuldu`, 1); declare(P2, S.me); } }
    if (d === S.me) { T(a).rel = -100; S.trade = S.trade.filter(x => x !== a); }
    if (a === S.me || d === S.me) news(`${nm(a)} — ${nm(d)}: müharibə başladı`, 1); else news(`${nm(a)} — ${nm(d)}: müharibə başladı`);
  }
  function reach(p) { // hücum yolu: quru və ya dəniz
    if (P(p)[8].some(j => S.own[j] === S.me)) return { land: 1 };
    // Xəzər qapalı dənizdir; uzaqlıq həddi dövrdən asılıdır
    const cas = i => P(i)[2] > 46.4 && P(i)[2] < 55.6 && P(i)[3] > 36.2 && P(i)[3] < 48, km = (a, b) => { const r = Math.PI / 180, A = P(a), C = P(b), h = Math.sin((C[3] - A[3]) * r / 2) ** 2 + Math.cos(A[3] * r) * Math.cos(C[3] * r) * Math.sin((C[2] - A[2]) * r / 2) ** 2; return 12742 * Math.asin(Math.sqrt(h)); };
    const far = year() < 1500 ? 1500 : year() < 1900 ? 6000 : 12000;
    if (!P(p)[6] || !provs(S.me).some(i => P(i)[6] && cas(i) === cas(p) && km(i, p) < far)) return null;
    let lift = 0; for (const k in S.m.inv) if (TYPES[k].lift) lift += S.m.inv[k].n * TYPES[k].lift; return { land: 0, lift };
  }
  /* hücumsuz müharibə elanı: '' mümkündür, yoxsa səbəb */
  function warNo(o) {
    if (o === S.me || !T(o)?.alive) return 'Bu ölkə yoxdur'; if (warWith(S.me, o)) return 'Artıq müharibədəsiniz'; if (isLord(o)) return 'Bu ölkəyə xərac verirsiniz: əvvəl xəracı dayandırın'; if (vas(o)) return 'Bu ölkə sizə xərac verir: əvvəl onu azad edin'; if (allied(S.me, o)) return 'İttifaqçınızdır: əvvəl ittifaqı pozun';
    const t = Math.max(S.truce[o + '_' + S.me] || 0, S.truce[S.me + '_' + o] || 0) - S.week; return t > 0 ? `Atəşkəs hələ ${t} həftə davam edir` : '';
  }
  function warGo(o) { const e = warNo(o); if (e) return e; declare(S.me, o); return ''; }
  function canAttack(p) {
    const d = S.own[p]; if (d === S.me) return 'Bu vilayət sizindir'; if (isLord(d)) return 'Bu ölkəyə xərac verirsiniz: əvvəl xəracı dayandırın'; if (vas(d)) return 'Bu ölkə sizə xərac verir: əvvəl onu azad edin'; if (allied(S.me, d)) return 'Müttəfiqdir: əvvəl ittifaqı pozun'; if (S.truce[d + '_' + S.me] > S.week) return `Atəşkəs hələ ${S.truce[d + '_' + S.me] - S.week} həftə davam edir`;
    const r = reach(p); if (!r) return 'Bu vilayətlə sərhədiniz yoxdur və dənizdən də çatmaq olmur'; if (!r.land && r.lift < 100) return 'Dənizdən hücum üçün gəmi lazımdır'; return '';
  }
  const nukes = o => { let s = 0; if (SC.mod) for (const c in NUKE) { const i = SC.pol.findIndex(q => q.iso === c); if (S.own[capOf(i)] === o) s += NUKE[c]; } return s; };
  function nukeBlock(o) { const w = nukes(o); if (!w || nukes(S.me) * 3 >= w) return 0; const need = Math.ceil(w / 4), have = S.m.inv.sam?.n || 0; return have >= need ? 0 : need; }
  const pcount = o => { let n = 0; for (let i = 0; i < S.own.length; i++) if (S.own[i] === o) n++; return n; };
  // ordunun 60%-i vilayətlərdə durur: əhaliyə, sərhədə, paytaxta və relyefə görə; qalanı səyyar ordudur, paytaxta yaxın yerə daha çox çatır
  let gk = '', gw = {}; const hash = p => ((p * 2654435761) >>> 0) / 4294967296;
  function spread(o) {
    const key = S.me + '_' + S.y + '_' + S.week + '_' + S.wars.length; if (gk !== key) { gk = key; gw = {}; } const L = provs(o); if (gw[o]?.n === L.length) return gw[o]; const w = {}; let s = 0;
    for (const p of L) { const nb = P(p)[8], war = nb.some(j => S.own[j] !== o && warWith(S.own[j], o)), bor = nb.some(j => S.own[j] !== o); w[p] = Math.pow(SC.pp[p], .6) * (war ? 3 : bor ? 1.8 : 1) * (capOf(o) === p ? 3 : 1) * (.7 + .6 * hash(p)); s += w[p]; } return gw[o] = { n: L.length, w, s };
  }
  const posted = p => { const g = spread(S.own[p]); return .6 * g.w[p] / g.s; };
  /* rəqib hücum yerini duyur: S.fc[o] = {p: qoşun yığılan vilayət, g: 0–1 hazırlıq, f: orada olacaq ordu payı, t: başladığı həftə}; S.lk[p]: hücum pəncərəsini açdığınız həftə.
     Yığılan qoşun başqa vilayətlərdən gəlir, ona görə oralar zəifləyir. Son .3 pay yerli könüllülərdir. */
  const fstr = G => { let e = 0; for (const k in G.eq) if (TYPES[k].cat !== 'sea') e += G.eq[k] * TYPES[k].price * 10 * age(k, year()); return (G.men + e) * G.q; };
  const myStr = (p, o) => { const a = attPool(p); return fstr(myForce(a.men, a.eq)) + aides(o).reduce((s, h) => s + fstr(h.G), 0); };
  const nWar = o => Math.max(1, S.wars.filter(w => w.a === o || w.d === o).length * .8);
  function foresee(o) {
    const L = provs(o).filter(p => !canAttack(p)); S.fc ??= {}; if (!L.length) { delete S.fc[o]; return; }
    const lk = p => S.lk?.[p] !== undefined && S.week - S.lk[p] <= 6, W = L.map(p => [p, baseF(p).f * (1 - (S.bm?.[p] || 0))]), mn = Math.min(...W.map(x => x[1])), all = Math.max(1, S.m.men), c = S.fc[o], trust = Math.max(.4, 1.5 - .15 * (S.lkn || 0));
    const sc = ([p, f]) => mn / f + (lk(p) ? trust : 0) + (S.hits?.[p]?.me && S.week - S.hits[p].w <= 4 ? .6 : 0) + (capOf(o) === p ? .35 : 0) + Math.min(.6, P(p)[8].reduce((s, j) => s + (S.own[j] === S.me ? S.st[j]?.men || 0 : 0), 0) / all) + (c?.p === p ? .25 : 0) + rnd() * .08;
    const best = W.map(x => [x[0], sc(x)]).sort((a, b) => b[1] - a[1])[0][0]; let d = c;
    if (!d || S.own[d.p] !== o || (d.p !== best && (S.week - d.t >= 5 || (lk(best) && !lk(d.p))))) { d = S.fc[o] = { p: best, g: 0, t: S.week }; news(`${nm(o)} hücum yerinizi duydu: ${P(best)[0]} vilayətinə qoşun yığır`, 1); } else d.g = Math.min(1, d.g + .34);
    const f0 = baseF(d.p).f, u = fstr(force(o, 1, helpers(o, S.me))) * (1 - (S.bm?.[d.p] || 0)); d.f = clamp(1.4 * myStr(d.p, o) / Math.max(1, u), f0 * 1.15, Math.max(f0 * 1.15, 1.2 / nWar(o)));
  }
  function foresight(calm) {
    for (const p in S.lk) if (S.own[p] === S.me || S.week - S.lk[p] > 10) delete S.lk[p]; const E = new Set(calm ? [] : [...myWars().map(w => w.a === S.me ? w.d : w.a), ...Object.keys(S.lk || {}).map(p => S.own[p])]);
    for (const o in S.fc) if (!E.has(+o)) delete S.fc[o]; for (const o of E) if (o !== S.me && T(o).alive && !vas(o) && !allied(o, S.me)) foresee(o);
  }
  const look = p => { if (S.lk?.[p] !== S.week) S.lkn = (S.lkn || 0) + 1; (S.lk ??= {})[p] = S.week; };
  const massed = p => { const c = S.fc?.[S.own[p]]; return c && c.p === p ? { g: c.g, w: Math.ceil((1 - c.g) / .34 - .01) } : null; }; // UI üçün
  function baseF(p) {
    const o = S.own[p], n = pcount(o), c = P(capOf(o)), km = Math.hypot((P(p)[2] - c[2]) * Math.cos(c[3] * Math.PI / 180), P(p)[3] - c[3]) * 111, near = .45 + .55 * Math.exp(-km / 900), st = posted(p), mob = Math.min(S.reg ? .5 * power(S.me) / Math.max(.01, power(o)) : 9, clamp(1.5 / Math.sqrt(n), .14, .75) * near * (.85 + .3 * hash(p + 7)) * (capOf(o) === p ? 1.4 : 1)); return { st, mob, f: Math.min(.9, (st + mob) / nWar(o)) };
  }
  function garrisonOf(p) { // müdafiəçinin bu vilayətdəki qüvvəsi
    const o = S.own[p], { st, mob, f: f0 } = baseF(p), c = S.fc?.[o], f = !c?.f ? f0 : c.p === p ? f0 + Math.max(0, c.f - f0) * c.g : f0 * (1 - .45 * c.g * Math.min(1, c.f / .9)), g = force(o, f * (1 - (S.bm?.[p] || 0)), helpers(o, S.me)); g.here = Math.round(g.men * Math.min(1, (st + (c?.p === p ? mob * c.g : 0)) / (st + mob))); return g;
  }
  function force(o, f, h) { const t = T(o), men = t.men * f + (h?.men || 0) * f, val = t.val * f + (h?.val || 0) * f; return { name: nm(o), men: Math.max(80, Math.round(men)), eq: arsenal(val, t.q, year(), SC.ps), q: +(t.q * (.7 + .35 * t.mor / 100)).toFixed(3), y: year(), h: h?.l?.length || 0, mod: {} }; }
  const myForce = (men, eq) => ({ name: nm(S.me), men: Math.round(men), eq, q: +quality().toFixed(3), y: year(), mod: { ...S.m.mod } });
  const free = () => Math.max(0, Math.floor(S.m.men - garrison()));
  const biome = p => { const [, c, x, y] = P(p), a = Math.abs(y), d = (x > -17 && x < 60 && y > 15 && y < 33) || (x > 60 && x < 75 && y > 24 && y < 30) || (x > 118 && x < 142 && y < -20 && y > -31); return d ? 'desert' : a > 57 ? 'snow' : MOUNT.has(c) ? 'mount' : a < 14 ? 'jungle' : (x > 45 && x < 110 && y > 40 && y < 52) || (x > -105 && x < -95) ? 'steppe' : 'field'; };
  /* ölkə tam məğlub olanda qalan ordusu, texnikası və xəzinəsi sizə keçir (texnikanın dörddə biri zədəli) */
  const treas = o => (SC.pol[o].val * .5 + SC.pol[o].gdp * .008) * (1 - (T(o).tl || 0));
  function spoilOf(o) { const A = army(o), eq = {}; for (const k in A.eq) { const n = Math.floor(A.eq[k]), d = Math.round(n * .25); if (n > 0) eq[k] = [n - d, d]; } return { o, men: Math.round(Math.max(0, T(o).men)), eq, cash: treas(o) }; }
  function spoil(o) {
    const s = spoilOf(o), m = S.m; m.men += s.men; m.cash += s.cash; for (const k in s.eq) { const x = slot(k); x.n += s.eq[k][0]; x.d += s.eq[k][1]; }
    const n = Object.values(s.eq).reduce((a, x) => a + x[0] + x[1], 0); news(`${nm(o)} ordusu sizə keçdi: ${s.men.toLocaleString('de-DE')} əsgər, ${n.toLocaleString('de-DE')} texnika və xəzinəsi`, 1); return S.sp = s;
  }
  function capture(win, p) {
    const los = S.own[p], wasCap = los !== S.me && capOf(los) === p; if (los === S.me && win !== los && S.dep === p) depLost(p); if (S.bun) delete S.bun[p]; if (S.fc?.[los]?.p === p) delete S.fc[los]; if (S.city?.[p] && los === S.me && win !== los) { delete S.city[p]; cv++; } S.own[p] = win; delete S.forts[p]; if (S.au) delete S.au[p]; if (S.tx) delete S.tx[p]; if (SC.own[p] === win) delete S.integ[p]; else S.integ[p] = .3;
    if (win !== S.me) delete S.integ[p];
    const left = pcount(los), all = SC.pol[los].pr.length, q = SC.pol[los], capLost = S.own[q.cap] !== los, m0 = los === S.me ? 1 : T(los).men / q.mil;
    if (win === S.me || los === S.me) news(`${P(p)[0]} vilayəti: ${nm(win)} nəzarətindədir`, 1);
    if (!left || (los !== S.me && capLost && (left <= all * .2 || (m0 < .08 && left <= all * .5)))) { // təslim: paytaxt düşsə də, torpağı və ordusu qalan ölkə vuruşmağa davam edir
      for (const i of provs(los)) { S.own[i] = win; if (win === S.me && SC.own[i] !== win) S.integ[i] = .3; }
      if (win === S.me) spoil(los); T(los).alive = 0; T(los).men = 0; S.wars = S.wars.filter(w => w.a !== los && w.d !== los); S.trade = S.trade.filter(x => x !== los); S.pacts = S.pacts.filter(x => x !== los);
      news(`${nm(los)} təslim oldu. Qalib: ${nm(win)}`, win === S.me || los === S.me); if (los === S.me) S.over = 'lost'; if (win === S.me) S.won++; return 'fall';
    }
    if (wasCap) { const c = provs(los).sort((a, b) => SC.pg[b] - SC.pg[a])[0]; (S.cp ??= {})[los] = c; const t = T(los); t.men = Math.min(Math.max(t.men, q.mil * 1.2), t.men + q.mil * .1); t.mor = Math.max(t.mor, 55); news(`${nm(los)} təslim olmur: paytaxtı ${P(c)[0]} vilayətinə köçürdü və yeni qoşun yığdı`, win === S.me); }
    return '';
  }
  // döyüş nəticəsi. lossMe/lossFoe: {men, eq:{k:n}}, itən hissənin bir qismi yaralı və zədəli olaraq qayıdır
  function settle({ p, foe, att, win, lossMe, lossFoe, deal }) {
    const m = S.m, t = T(foe), hos = Math.min(.95, .5 + .04 * m.bl.hos + .01 * citySum().xes), back = Math.round(lossMe.men * hos), w = warWith(S.me, foe);
    { const L = joinP(), all = attPool(p); for (const j of L) { const u = S.st[j]; u.men = Math.max(0, Math.floor(u.men - lossMe.men * u.men / Math.max(1, all.men))); for (const k in u.eq) u.eq[k] = Math.max(0, Math.floor(u.eq[k] - (lossMe.eq[k] || 0) * u.eq[k] / Math.max(1, all.eq[k]))); } }
    m.men = Math.max(100, m.men - lossMe.men); if (back) m.wnd.push([back, 6]); const dm = {};
    for (const k in lossMe.eq) { const n = Math.min(slot(k).n, Math.round(lossMe.eq[k])), d = Math.round(n * .55); slot(k).n -= n; slot(k).d += d; dm[k] = [n, d]; }
    const Z = !att && S.ev?.e === foe ? (S.ev.h || []).filter(j => T(j).alive) : [], zs = j => T(j).men * T(j).q, zt = zs(foe) + Z.reduce((s, j) => s + zs(j), 0), z0 = Z.length ? zs(foe) / zt : 1; for (const j of Z) T(j).men = Math.max(50, T(j).men - lossFoe.men * .8 * t.q / T(j).q * zs(j) / zt); t.men = Math.max(50, t.men - lossFoe.men * .8 * z0); let v = 0; for (const k in lossFoe.eq) v += lossFoe.eq[k] * TYPES[k].price * SC.ps * t.q * t.q; for (const j of Z) T(j).val = Math.max(T(j).val * .05, T(j).val - v * .8 * (1 - z0) / Z.length); t.val = Math.max(t.val * .05, t.val - v * .8 * z0);
    if (!deal) { m.mor = clamp(m.mor + (win ? 6 : -9), 10, 100); t.mor = clamp(t.mor + (win ? -9 : 6), 10, 100); } m.ql = Math.min(1.5, m.ql + (win ? .015 : .005));
    if (w) { const mine = w.a === S.me; w[mine ? 'la' : 'ld'] += lossMe.men; w[mine ? 'ld' : 'la'] += lossFoe.men; w.nx = Math.max(w.nx, w.w + 3); }
    // qənimət: məğlub ordunun texnikasının bir hissəsi və vilayətin xəzinəsi
    const took = [], loot = { cash: 0, eq: {} }, c0 = m.cash;
    if (win && !deal) { for (const k in lossFoe.eq) { if (TYPES[k].cat === 'sea') continue; const n = lossFoe.eq[k] * (TYPES[k].air ? .06 : .2), a = Math.floor(n * .4 + rnd()), d = Math.round(n * .6); m.cash += lossFoe.eq[k] * TYPES[k].price * SC.ps * t.q * t.q * .03; if (a + d) { slot(k).n += a; slot(k).d += d; loot.eq[k] = [a, d]; } } if (att) m.cash += SC.pg[p] * .025 + (SC.pol[foe].cap === p ? SC.pol[foe].val * .2 : 0); }
    m.cash = Math.min(m.cash, c0 + SC.pol[S.me].val * .15 + (att && win && SC.pol[foe].cap === p ? SC.pol[foe].val * .2 : 0));
    let end = '';
    if (win) count(att ? 'win' : 'def');
    if (att && win) { const nb = capOf(foe) === p ? nukeBlock(foe) : 0; if (nb) { end = 'nuke'; S.m.cash += SC.pol[foe].gdp * .03; stop(foe); news(`${nm(foe)} nüvə silahı ilə hədələdi: məcburi sülh, təzminat aldınız`, 1); } else { S.agg = clamp(S.agg + 3, 0, 100); end = capture(S.me, p); if (!end) { const more = P(p)[8].filter(j => S.own[j] === foe && capOf(foe) !== j).sort((x, y) => SC.pp[x] - SC.pp[y]).slice(0, Math.min(4, Math.floor(pcount(foe) / 80))); for (const j of more) { S.own[j] = S.me; delete S.forts[j]; if (SC.own[j] === S.me) delete S.integ[j]; else S.integ[j] = .3; took.push(j); } if (took.length) news(`Döyüşsüz təslim oldu: ${took.map(j => P(j)[0]).join(', ')}`, 1); } } }
    if (!att && !win) end = capture(foe, p) || 'lostp';
    if (!att) S.ev = null; if (deal) { m.cash += deal.cash || 0; if (deal.cash > 0) { t.val = Math.max(t.val * .5, t.val - deal.cash); if (w) w.gx = S.week + 12; } if (deal.peace) { stop(foe); news(`${nm(foe)} ilə döyüş meydanında sülh bağlandı`, 1); if (deal.vas) bind(foe, 50); } } trim(); const sp = end === 'fall' && att ? S.sp : null; loot.cash = m.cash - c0 - (sp ? sp.cash : 0); return { back, dm, end, loot, took, sp };
  }
  const stop = o => { S.wars = S.wars.filter(w => !((w.a === S.me && w.d === o) || (w.d === S.me && w.a === o))); S.truce[o + '_' + S.me] = S.week + 40; if (S.ev?.e === o) S.ev = null; };
  function peaceInfo(o) { const w = warWith(S.me, o); if (!w) return { ok: false, pay: 0, no: 1 }; const mine = w.a === S.me ? w.la : w.ld, th = w.a === S.me ? w.ld : w.la, adv = (th - mine) / (th + mine + 1), r = power(S.me) / Math.max(.01, power(o)); return { ok: (r > .35 && w.w > 3) || w.w > 8, pay: adv > 0 || r > 1.3 ? 0 : SC.pol[S.me].val * .15 * (1 - adv) }; }
  function peace(o) { const x = peaceInfo(o); if (x.no) return 'Bu müharibə artıq bitib'; if (!x.ok) return 'Düşmən indi sülhə razı deyil'; if (!pay(x.pay)) return NO; stop(o); news(`${nm(o)} ilə sülh bağlandı`, 1); return ''; }
  // döyüşün ortasında anlaşma. r: meydandakı qüvvə nisbəti (siz / düşmən), lost: düşmənin itirdiyi hissə
  function terms({ foe, p, att, r, lost }) {
    const L = [], me = SC.pol[S.me].val, his = SC.pol[foe].val, add = (k, t, d, o) => L.push({ k, t, d, cash: 0, ...o });
    const w = warWith(S.me, foe), paid = w?.gx > S.week; // düşmən yalnız ciddi itkidən sonra və 12 həftədə bir dəfə pul verir
    if (r >= 1.25 && lost >= .2 && !paid) { const g = Math.min(his * .06, me * .1) * Math.min(1.6, r - .4); if (att && r >= 2 && lost >= .4 && !(capOf(foe) === p)) add('prov', `${P(p)[0]} təslim olsun`, 'Vilayət döyüşsüz sizə keçir, müharibə davam edir', {}); add('gain', 'Pul versinlər, döyüş dayansın', 'Hər iki ordu geri çəkilir, müharibə davam edir', { cash: g }); add('gpeace', 'Pul versinlər, sülh olsun', 'Müharibə 40 həftəlik atəşkəslə bitir', { cash: g * .5, peace: 1 }); if (lost >= .35 && power(foe) < power(S.me) * .5) add('vas', 'Xərac versinlər, sülh olsun', 'Hər həftə hərbi büdcəsinin 40%-ni sizə ödəyəcək', { peace: 1, vas: 1 }); }
    else if (r >= .75) { add('stop', 'Döyüşü dayandıraq', 'Hər iki ordu geri çəkilir, müharibə davam edir', {}); add('peace', 'Sülh bağlayaq', 'Müharibə 40 həftəlik atəşkəslə bitir', { cash: r >= 1.25 ? 0 : -me * .04, peace: 1 }); }
    else { const c = me * .05 * Math.min(2, .75 / Math.max(.2, r)); add('pay', 'Pul verək, döyüş dayansın', att ? 'Ordunuz təhlükəsiz geri çəkilir' : 'Düşmən geri çəkilir, vilayət sizdə qalır', { cash: -c }); add('peace', 'Pul verək, sülh olsun', 'Müharibə 40 həftəlik atəşkəslə bitir', { cash: -c * 1.8, peace: 1 }); }
    return L;
  }
  // üstün olanda düşmən sülh üçün torpaq verir: sərhəddən başlayaraq
  function cede(o) {
    const w = warWith(S.me, o), r = power(o) / Math.max(.01, power(S.me)); if (!w || w.w < 10 || r > .45) return []; const n = pcount(o), k = r < .05 ? n : Math.min(n - 1, Math.max(1, Math.round(n * .4 * (1 - r / .5)))), out = [], seen = new Set(border(S.me, o)), q = [...seen], cap = capOf(o);
    while (q.length && out.length < k) { const p = q.shift(); if (p !== cap || k === n) out.push(p); for (const j of P(p)[8]) if (S.own[j] === o && !seen.has(j)) { seen.add(j); q.push(j); } } return out;
  }
  function demand(o) {
    const L = cede(o); if (!L.length) return 'Düşmən hələ torpaq verməyə razı deyil'; const all = L.length >= pcount(o) || power(o) < power(S.me) * .05; S.agg = clamp(S.agg + 8, 0, 100);
    if (all) { const m0 = T(o).men; capture(S.me, capOf(o)); if (T(o).alive) T(o).men = m0; for (const i of provs(o)) { S.own[i] = S.me; S.integ[i] = .3; } if (T(o).alive) { spoil(o); T(o).alive = 0; T(o).men = 0; S.won++; S.wars = S.wars.filter(w => w.a !== o && w.d !== o); news(`${nm(o)} təslim oldu`, 1); } return ''; }
    for (const p of L) { S.own[p] = S.me; delete S.forts[p]; if (SC.own[p] === S.me) delete S.integ[p]; else S.integ[p] = .3; } stop(o); news(`${nm(o)} ilə sülh: ${L.length} vilayət sizə keçdi`, 1); return '';
  }
  /* ittifaq: ortaq düşmən, ticarət və güc şərti yüngülləşdirir; çatmayan münasibət hədiyyə ilə alınır */
  const AID = 18, foesOf = o => S.wars.filter(w => w.a === o || w.d === o).map(w => w.a === o ? w.d : w.a);
  const aidCost = o => Math.min(SC.pol[o].gdp * .0004, SC.pol[S.me].val * .03) + SC.pol[S.me].val * .003;
  function aid(o) { if (!pay(aidCost(o))) return NO; T(o).rel = clamp(T(o).rel + AID, -100, 100); const v = vas(o); if (v) v.l = Math.min(100, v.l + 15); if (S.rj?.[o]) S.rj[o].w -= 4; return ''; }
  /* ölkə təklifi rədd edə bilər: S.rj[ölkə] = {w: bu həftəyədək qəti yox, y: səbəb}. Ticarət, ortaq düşmən və yaxşı münasibət ehtimalı azaldır */
  const rjOf = o => S.rj?.[o] ? Math.max(0, S.rj[o].w - S.week) : 0;
  function noWhy(o) {
    const F = foesOf(S.me), R = [[.12, 'hələ kimsə ilə ittifaq istəmir']], big = F.find(f => power(f) > power(S.me) * 1.3), fr = F.find(f => allied(o, f)), rel = T(o).rel;
    if (rel < 10) R.push([Math.min(.3, .1 + (10 - rel) / 400), 'münasibətiniz pisdir']); if (power(S.me) < power(o) * .4) R.push([.15, 'sizi zəif sayır']); if (fr !== undefined) R.push([.2, `düşməniniz ${nm(fr)} ilə dostdur`]); else if (big !== undefined) R.push([.13, `${nm(big)} ilə müharibəyə qarışmaq istəmir`]); if (S.agg > 60) R.push([.12, 'aqressiv siyasətinizdən qorxur']);
    const p = R.reduce((a, x) => a + x[0], 0) - (S.trade.includes(o) ? .1 : 0) - (F.some(f => warWith(f, o)) ? .15 : 0) - (rel > 60 ? .1 : 0); return { p: clamp(p, .04, .65), y: R.sort((a, b) => b[0] - a[0])[0][1] };
  }
  function refuse(o) { const { p, y } = noWhy(o); if (rnd() >= p) return ''; (S.rj ??= {})[o] = { w: S.week + 8, y }; delete S.env[o]; return `${nm(o)} ittifaqdan imtina etdi: ${y}`; }
  function pactInfo(o) {
    const F = foesOf(S.me), nb = neighbors(o), rs = []; let need = 25; if (F.some(f => warWith(f, o) || nb.includes(f))) { need -= 15; rs.push('ortaq düşmən'); } if (S.trade.includes(o)) { need -= 10; rs.push('ticarət'); } if (power(S.me) > power(o)) { need -= 5; rs.push('gücünüz'); } if (S.agg > 60) { need += 10; rs.push('aqressivliyiniz (bahalaşdırır)'); }
    if (F.some(f => allied(o, f))) { need += 15; rs.push('düşməninizlə müqaviləsi (bahalaşdırır)'); } if (leftBy(o)) { need += 15; rs.push('sizi yenicə tərk edib (bahalaşdırır)'); }
    const no = warWith(o, S.me) ? 'Onunla müharibədəsiniz: əvvəl sülh bağlayın' : isLord(o) ? 'Ona xərac verirsiniz: əvvəl xəracı dayandırın' : vas(o) ? 'Onsuz da sizə xərac verir' : S.pacts.length >= 15 ? 'Ən çoxu 15 ittifaq ola bilər: birini pozun' : rjOf(o) ? `İmtina edib: ${S.rj[o].y}. ${rjOf(o)} həftədən sonra yenidən təklif edin` : '', gap = Math.max(0, need - T(o).rel);
    return { need, no, rs, cost: Math.min(5, Math.ceil(gap / AID)) * aidCost(o), w: clamp(2 + Math.ceil(gap / 15), 3, 10), env: S.env[o] || 0, yes: 1 - noWhy(o).p };
  }
  /* müttəfiq birdən ittifaqdan çıxa bilər. leftBy: sizi tərk edib və hələ qayıtmayıb. Səbəb nə qədər çoxdursa, ehtimal o qədər böyükdür */
  const leftBy = o => (S.brk?.[pk2(o, S.me)] || 0) > S.week, breakP = (a, b, w) => { (S.brk ??= {})[pk2(a, b)] = S.week + w; S.ap = S.ap.filter(([x, y]) => pk2(x, y) !== pk2(a, b)); };
  function quitWhy(o) {
    const F = foesOf(S.me), R = [[.25, 'öz marağını üstün tutdu']], big = F.find(f => power(f) > power(S.me) * 1.3); if (big !== undefined) R.push([.8, `${nm(big)} ilə müharibəyə qarışmaq istəmir`]); const fr = F.find(f => allied(o, f)); if (fr !== undefined) R.push([.8, `düşməniniz ${nm(fr)} ilə dostdur`]);
    if (S.agg > 60) R.push([.5, 'aqressiv siyasətinizdən qorxur']); if (S.m.mor < 40) R.push([.4, 'ölkənizi zəif sayır']); if (T(o).rel < 30) R.push([.4, 'münasibətiniz soyuqdur']); const s = R.reduce((a, x) => a + x[0], 0) * (S.trade.includes(o) ? .5 : 1) * (T(o).rel > 80 ? .6 : 1); return { s, why: R.sort((a, b) => b[0] - a[0])[0][1] };
  }
  function quit(o) { // müttəfiq sizi tərk edir
    const { why } = quitWhy(o); S.pacts = S.pacts.filter(x => x !== o); breakP(o, S.me, 52); T(o).rel = Math.min(T(o).rel, 10) - (rnd() < .3 ? 35 : 0); (S.lf ??= []).unshift({ o, w: S.week, why }); S.lf.length = Math.min(S.lf.length, 6); hopK = ''; news(`${nm(o)} birdən ittifaqdan çıxdı: ${why}`, 1);
  }
  function quits(calm) {
    for (const k in S.brk) if (S.brk[k] <= S.week) delete S.brk[k];
    if (!calm && S.week > 12) { const L = SC.pol.map((q, i) => i).filter(i => i !== S.me && T(i).alive && !vas(i) && !isLord(i) && allied(i, S.me) && S.week - (S.pw?.[i] ?? -99) > 12).map(i => [i, quitWhy(i).s]); const s = L.reduce((a, x) => a + x[1], 0); if (s && !(S.lf?.[0] && S.week - S.lf[0].w < 10) && rnd() < Math.min(.045, .012 * s)) { let r = rnd() * s; quit((L.find(x => (r -= x[1]) <= 0) || L[0])[0]); } }
    // rəqiblərin öz ittifaqları da dağılır, ən çox da müharibə vaxtı
    let c = S.ap.length && rnd() < .03 ? S.ap[Math.floor(rnd() * S.ap.length)] : null; if (!c && SC.mod && rnd() < .04) { const W = S.wars.flatMap(w => [w.a, w.d]).filter(i => i !== S.me && T(i).alive), a = W.length && rnd() < .6 ? W[Math.floor(rnd() * W.length)] : Math.floor(rnd() * S.p.length); if (a !== S.me && T(a).alive) { const C = SC.pol.map((q, i) => i).filter(b => b !== a && b !== S.me && T(b).alive && treaty(a, b)); if (C.length) c = [C[Math.floor(rnd() * C.length)], a]; } }
    if (c) { breakP(c[0], c[1], 52); news(`${nm(c[0])} birdən ${nm(c[1])} ilə ittifaqdan çıxdı`, foesOf(S.me).includes(c[1]) || foesOf(S.me).includes(c[0]) ? 1 : 0); }
  }
  function ally(o, need) { if (S.brk) delete S.brk[pk2(o, S.me)]; (S.pw ??= {})[o] = S.week; T(o).rel = Math.max(T(o).rel, need); S.pacts.push(o); delete S.env[o]; news(`${nm(o)} ilə hərbi ittifaq bağlandı`, 1); }
  function pact(o) {
    if (S.pacts.includes(o)) { S.pacts = S.pacts.filter(x => x !== o); T(o).rel = Math.min(T(o).rel, -10); return ''; }
    const x = pactInfo(o); if (x.no) return x.no; if (S.m.cash < x.cost) return NO; const r = refuse(o); if (r) { news(r, 1); return x.cost ? r + '. Pulunuz sizdə qaldı' : r; } if (!pay(x.cost)) return NO; ally(o, x.need); return '';
  }
  /* pulsuz yol: elçi göndər, bir neçə həftəyə ittifaq bağlanır. S.env = {ölkə: qalan həftə} */
  function envoy(o) { const x = pactInfo(o); if (x.no) return x.no; if (S.env[o]) return `Elçi yoldadır, ${S.env[o]} həftə qalıb`; if (Object.keys(S.env).length >= 3) return 'Eyni vaxtda 3 elçi göndərmək olar: birinin qayıtmasını gözləyin'; S.env[o] = x.w; return ''; }
  function envoys() { for (const k of Object.keys(S.env)) { const o = +k; if (!T(o).alive || S.pacts.includes(o)) { delete S.env[k]; continue; } if (--S.env[k] > 0) continue; delete S.env[k]; const x = pactInfo(o); if (x.no) news(`${nm(o)}: elçi əliboş qayıtdı. ${x.no}`, 1); else { const r = refuse(o); r ? news(r, 1) : ally(o, x.need); } } }
  /* xərac: S.vas = [{o, r: hərbi büdcəsinin payı, l: sədaqət 0–100}] */
  const vas = o => S.vas.find(v => v.o === o && T(o).alive), RATE = [.2, .4, .6];
  const vasPay = v => T(v.o).alive ? SC.pol[v.o].val * Math.min(1.5, pcount(v.o) / SC.pol[v.o].pr.length) * v.r / 52 : 0;
  function vasInfo(o) {
    const w = warWith(o, S.me), r = power(o) / Math.max(.01, power(S.me)), lim = w ? .5 : .3; let prot = 0; if (SC.mod) SC.pol.forEach((q, j) => { if (j !== o && j !== S.me && T(j).alive && treaty(o, j) && !allied(j, S.me)) prot += power(j) * .3; });
    const no = isLord(o) ? 'Siz ona xərac verirsiniz' : vas(o) ? 'Artıq sizə xərac verir' : S.pacts.includes(o) || allied(o, S.me) ? 'Müttəfiqinizdir' : S.ev?.e === o ? 'Əvvəl hücumu dəf edin' : w && w.w < 8 ? `Hələ təslim olmaq fikrində deyil: ${8 - w.w} həftə də vuruşacaq` : r > lim ? `Güclüdür: gücü sizinkinin ${Math.round(lim * 100)}%-dən az olmalıdır (indi ${Math.round(r * 100)}%)` : prot > power(S.me) ? 'Güclü ittifaq onu qoruyur' : !w && !provs(o).some(p => reach(p)) ? 'Çox uzaqdadır, sizdən qorxmur' : '';
    return { no, pay: vasPay({ o, r: RATE[1] }) };
  }
  function bind(o, l) { S.vas = S.vas.filter(v => v.o !== o); stop(o); S.vas.push({ o, r: RATE[1], l }); delete S.av[o]; if (S.dm?.o === o) S.dm = null; if (isLord(o)) S.lord = null; T(o).rel = Math.max(T(o).rel, -20); S.agg = clamp(S.agg + Math.min(5, 12 * power(o) / Math.max(.01, power(S.me))), 0, 100); news(`${nm(o)} sizə xərac verməyə başladı`, 1); }
  function vassal(o) { const x = vasInfo(o); if (x.no) return x.no; bind(o, warWith(o, S.me) ? 50 : 60); return ''; }
  function vasRate(o, i) { const v = vas(o); if (!v || !RATE[i]) return 'Bu ölkə xərac vermir'; v.r = RATE[i]; return ''; }
  function vasFree(o) { S.vas = S.vas.filter(v => v.o !== o); T(o).rel = clamp(T(o).rel + 30, -100, 100); news(`${nm(o)} xəracdan azad edildi`, 1); return ''; }
  const vasDrift = v => (v.r <= .2 ? .4 : v.r <= .4 ? -.12 : -.7) - (power(v.o) > power(S.me) * .6 ? .8 : 0) - (S.agg > 60 ? .2 : 0);

  /* Tarixi döyüşlər: qoşun sayları müasir təxminlərin ortasıdır */
  const H = [
    ['gau', -331, 'Qavqamela', 'Makedoniya', 'Əhəmənilər', 47000, 90000, 'desert', 'İskəndər III Daranın qat-qat böyük ordusuna qarşı. Makedon süvarisi mərkəzdəki boşluğa girdi və Dara qaçdı.'],
    ['can', -216, 'Kanny', 'Karfagen', 'Roma', 50000, 86000, 'field', 'Hannibal mərkəzi geri çəkib Roma legionlarını iki cinahdan mühasirəyə aldı.'],
    ['mal', 1071, 'Malazgirt', 'Səlcuqlular', 'Bizans', 25000, 40000, 'mount', 'Alp Arslan yalançı geri çəkilmə ilə imperator IV Romanı tələyə saldı.'],
    ['ank', 1402, 'Ankara', 'Teymurilər', 'Osmanlı', 140000, 85000, 'steppe', 'Əmir Teymur suyun yolunu kəsdi, İldırım Bəyazid əsir düşdü.'],
    ['ist', 1453, 'Konstantinopol', 'Osmanlı', 'Bizans', 80000, 8000, 'field', 'II Mehmed gəmiləri qurudan Haliçə keçirdi. 53 günlük mühasirədən sonra divarlar düşdü.'],
    ['cal', 1514, 'Çaldıran', 'Osmanlı', 'Səfəvilər', 80000, 50000, 'mount', 'I Səlimin topları Şah İsmayılın qızılbaş süvarisini dayandırdı.'],
    ['aus', 1805, 'Austerlitz', 'Fransa', 'Rusiya və Avstriya', 70000, 85000, 'snow', 'Napoleon sağ cinahını qəsdən zəif göstərdi, sonra Pratzen yüksəkliyini tutdu.'],
    ['wat', 1815, 'Vaterloo', 'Britaniya və Prussiya', 'Fransa', 118000, 73000, 'field', 'Vellinqton yüksəkliyi saxladı, axşam Prussiya ordusu çatdı.'],
    ['sta', 1942, 'Stalinqrad, «Uran»', 'SSRİ', 'Almaniya və müttəfiqləri', 1143000, 1040000, 'snow', 'Sovet qoşunları iki tərəfdən zərbə endirib 6-cı ordunu mühasirəyə aldı.']
  ].map(a => ({ id: a[0], y: a[1], name: a[2], a: a[3], b: a[4], na: a[5], nb: a[6], bi: a[7], txt: a[8] }));
  const MIX = { cal: [{ can: 1.5, cav: .6 }, { cav: 1.8 }] };
  function histForce(h, s) { const n = s === 'a' ? h.na : h.nb, o = s === 'a' ? h.nb : h.na, by = {}, eq = {}, ks = types(h.y).filter(k => !TYPES[k].sp); for (const k of ks) if (TYPES[k].cat !== 'sea') by[k] = .5 / ks.length; const mx = MIX[h.id]?.[s === 'a' ? 0 : 1] || by; for (const k in mx) eq[k] = Math.round(n * mx[k] * .4 / (TYPES[k].price * 10)) || 1; const base = h.na / h.nb < 1.08 ? 1.35 * h.nb / h.na : 1; return { name: h[s], men: n, eq, q: s === 'a' ? +Math.min(2, base).toFixed(2) : 1, y: h.y, mod: {} }; }

  return { init, scenario, era, types, arsenal, start, pack, load, get S() { return S; }, get SC() { return SC; }, set log(f) { log = f; }, close() { S = null; }, year, nm, P, provs, treaty, allied, gdp, pgdp, popOf, popP, FD, fdE, fdK, invest, investAuto, gdpInvest, gdpGain, rename, weaken, evForce, gdpTo, giB, grow: () => baseGrow() + myGrow(), garrison, quality, power, army, aides, join, hurt, diverters, pool, attPool, defPool, joinP, moveTime, move, trim, scPower, price, warWith, myWars, B, buildCost, budget, build, advert, adCost, trade, loan, loanMax, devCost, develop, fortCost, fortify, frontier, SITE, SITEQ, siteName, siteLv, sitesFor, siteInc, siteCost, siteAll, siteOrd, siteNo, site, siteBest, siteBulk, box, boxTake, levy, levyGain, levyWait, recruitInfo, recruit, mercInfo, merc, capOf, capCost, capOrd, moveCap, CAPN, caps, capAdds, capAddCost, addCap, mainCap, dropCap, risk, rebs, rebSt, rebCost, rebForce, rebPay, rebPolice, rebWays, rebWay, auOff, rebEnd, odds, milOf, bombNo, bombKit, bombPlan, bomb, bombFrom, foresight, look, massed, fstr, CB, CD, CN, cityBase, ctName, cityLv, city, citySum, cityCost, cityW, cityQ, decCost, cityNo, cityUp, cityFast, cityRush, cityMove, cityDel, cityDec, leftBy, quitWhy, quit, depot, bunk, bunkCost, eqAt, safety, safest, depMove, shelter, growRate, growVal, nextType, gvs, gvTake, gvSwap, lvl, lvNeed, ceil, count, market, known, makeW, navy, seller, importEq, reborn, dismiss, cost, order, repairCost, repair, sell, modCost, modern, tick, share, goal, EL, offline, declare, warNo, warGo, spoilOf, bombHit, towns, townOf, twnInfo, twnTake, lordCost, lordBuy, vasOf, alliesOf, reach, canAttack, nukeBlock, nukes, garrisonOf, force, myForce, free, biome, settle, peaceInfo, peace, cede, demand, terms, aidCost, aid, pact, pactInfo, envoy, isLord, dmPay, dmYes, dmNo, lordFree, lordStop, ofYes, ofNo, vas, vasPay, vasInfo, vassal, vasRate, vasFree, vasDrift, RATE, foesOf, neighbors, eqOf, capture, H, histForce, news };
})();
