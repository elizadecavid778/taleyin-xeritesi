// Səslər: hamısı brauzerdə yaradılır, fayl yüklənmir.
const Snd = (() => {
  let ac = null, out = null, fx = null, mu = null, nb = null, an = null, on = 1, ms = 1, next = 0, beat = 0, mood = '', lastB = 0, deg = 4; const seen = new Set();
  try { on = localStorage.getItem('taley-ses') !== '0' ? 1 : 0; ms = localStorage.getItem('taley-mus') !== '0' ? 1 : 0; } catch { }
  function init() {
    if (ac) { if (ac.state === 'suspended') ac.resume().catch(() => { }); return; } const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
    ac = new C(); const c = ac.createDynamicsCompressor(); c.threshold.value = -18; c.ratio.value = 6; out = ac.createGain(); out.gain.value = on ? .8 : 0; an = ac.createAnalyser(); out.connect(c).connect(an).connect(ac.destination); fx = ac.createGain(); fx.connect(out); mu = ac.createGain(); mu.gain.value = ms ? .5 : 0; mu.connect(out);
    nb = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate); const d = nb.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  const env = (v, t, a, d, to) => { const g = ac.createGain(); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(Math.max(.0002, v), t + a); g.gain.exponentialRampToValueAtTime(.0001, t + a + d); g.connect(to || fx); return g; };
  function noise(v, t, d, type, f0, f1, q = .8, a = .002, to) { const s = ac.createBufferSource(), f = ac.createBiquadFilter(); s.buffer = nb; f.type = type; f.Q.value = q; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1 || f0, t + d); s.connect(f).connect(env(v, t, a, d, to)); s.start(t, Math.random() * 1.2, d + a + .05); }
  function tone(v, t, d, w, f0, f1, a = .004, to) { const o = ac.createOscillator(); o.type = w; o.frequency.setValueAtTime(f0, t); if (f1) o.frequency.exponentialRampToValueAtTime(f1, t + d); o.connect(env(v, t, a, d, to)); o.start(t); o.stop(t + a + d + .05); }
  const R = (a, b) => a + Math.random() * (b - a);
  const P = {
    click: (v, t) => { tone(.12 * v, t, .05, 'triangle', 520, 380); }, err: (v, t) => { tone(.16 * v, t, .12, 'square', 170, 120); tone(.14 * v, t + .13, .16, 'square', 130, 95); },
    coin: (v, t) => { tone(.14 * v, t, .12, 'triangle', 1320); tone(.16 * v, t + .07, .3, 'triangle', 1760); }, build: (v, t) => { for (const k of [0, .17, .34]) { noise(.3 * v, t + k, .05, 'bandpass', 1500, 900, 3); tone(.25 * v, t + k, .08, 'triangle', 240, 160); } },
    musket: (v, t) => { noise(.5 * v, t, .16, 'bandpass', R(1100, 1500), 380, .6); tone(.35 * v, t, .09, 'sine', 170, 60); }, rifle: (v, t) => { noise(.45 * v, t, .08, 'highpass', R(1100, 1600), 700, .6); tone(.22 * v, t, .06, 'sine', 210, 80); },
    mg: (v, t) => { for (let i = 0; i < 4; i++) P.rifle(v * .7, t + i * .075); }, arrow: (v, t) => { noise(.22 * v, t, .22, 'bandpass', R(2600, 3400), 1100, 2.5, .02); tone(.12 * v, t, .06, 'triangle', 300, 190); },
    sword: (v, t) => { const f = R(1700, 2300); for (const k of [1, 1.47, 2.18, 2.9]) tone(.07 * v, t, .2, 'triangle', f * k); noise(.12 * v, t, .04, 'highpass', 4000, 3000); }, gallop: (v, t) => { for (const k of [0, .1, .19]) { tone(.3 * v, t + k, .06, 'sine', 120, 60); noise(.1 * v, t + k, .04, 'lowpass', 700, 300); } },
    cannon: (v, t) => { tone(.9 * v, t, .45, 'sine', 110, 32); noise(.6 * v, t, .5, 'lowpass', 1400, 90); }, boom: (v, t) => { tone(.8 * v, t, .7, 'sine', 80, 26); noise(.75 * v, t, .9, 'lowpass', 900, 60); noise(.2 * v, t + .05, .5, 'bandpass', 2400, 500); },
    whistle: (v, t) => { tone(.09 * v, t, 1.15, 'sine', 1500, 480, .1); }, engine: (v, t) => { tone(.13 * v, t, .5, 'sawtooth', 58, 50, .1); noise(.14 * v, t, .5, 'lowpass', 260, 180, 1, .1); }, jet: (v, t) => { noise(.3 * v, t, 1.1, 'bandpass', 500, 1700, 1.2, .4); }, rotor: (v, t) => { for (let i = 0; i < 6; i++) noise(.22 * v, t + i * .09, .05, 'lowpass', 300, 120); },
    horn: (v, t) => { for (const [k, f, d] of [[0, 220, .35], [.4, 220, .2], [.65, 330, .8]]) { tone(.13 * v, t + k, d, 'sawtooth', f, 0, .04); tone(.1 * v, t + k, d, 'square', f / 2, 0, .05); } },
    win: (v, t) => { [[0, 392], [.16, 523], [.32, 659], [.5, 784], [.78, 659], [.94, 1047]].forEach(([k, f]) => { tone(.15 * v, t + k, k > .9 ? .9 : .28, 'sawtooth', f, 0, .02); tone(.12 * v, t + k, k > .9 ? 1 : .3, 'triangle', f / 2); }); for (const k of [0, .5, .94]) P.drum(1.4 * v, t + k); }, lose: (v, t) => { [[0, 330], [.35, 294], [.7, 262], [1.1, 196]].forEach(([k, f]) => { tone(.13 * v, t + k, .6, 'sawtooth', f, f * .98, .05); tone(.14 * v, t + k, .7, 'sine', f / 2); }); },
    drum: (v, t, to) => { tone(.6 * v, t, .22, 'sine', 130, 55, .003, to); noise(.12 * v, t, .05, 'lowpass', 900, 300, .8, .002, to); }, tek: (v, t, to) => { noise(.2 * v, t, .05, 'bandpass', 2300, 1700, 3, .002, to); tone(.1 * v, t, .04, 'triangle', 620, 480, .002, to); },
    pluck: (v, t, to, f) => { tone(.2 * v, t, .9, 'triangle', f, 0, .004, to); tone(.07 * v, t, .4, 'sawtooth', f * 2.003, 0, .003, to); }
  };
  function play(n, v = 1, dt = 0) { if (!on || !ac || ac.state !== 'running' || !P[n]) return; P[n](v, ac.currentTime + .005 + dt); }
  /* musiqi: döyüşdə nağara, xəritədə sakit simli alət */
  const SC = [0, 1, 4, 5, 7, 8, 10, 12, 13, 16], PAT = [2, 0, 1, 2, 1, 0, 2, 0, 1, 1, 2, 1];
  function music(m) {
    if (!on || !ms || !ac || ac.state !== 'running') { mood = ''; return; } const t = ac.currentTime; if (m !== mood || next < t - .5) { mood = m; next = t + .15; beat = 0; } if (!m) return;
    while (next < t + .35) { if (m === 'war') { const k = PAT[beat % 12]; if (k === 2) P.drum(.75, next, mu); else if (k) P.tek(.7, next, mu); if (beat % 24 === 0) { tone(.1, next, 3.6, 'sawtooth', 73.4, 0, .5, mu); tone(.07, next, 3.6, 'sine', 110, 0, .5, mu); } next += .165; } else { if (Math.random() < .72) { deg = Math.min(9, Math.max(0, deg + Math.round(R(-2.3, 2.3)))); P.pluck(.55, next, mu, 146.8 * 2 ** (SC[deg] / 12)); } if (beat % 8 === 0) P.pluck(.6, next, mu, 73.4); next += beat % 4 === 3 ? .8 : .4; } beat++; }
  }
  // döyüş meydanı: kim atırsa, onun səsi; görünən yerə yaxın olan daha bərkdir
  function battle(b, v) {
    if (!on || !ac || ac.state !== 'running') return; const near = (x, y) => Math.min(1, Math.max(.25, 1.15 - Math.hypot(x - v.x, y - v.y) / 1100));
    for (const s of b.sv || []) { const k = s.t + ':' + s.s, z = k + 'z'; if (!seen.has(k)) { seen.add(k); for (let i = 0; i < Math.min(4, s.g.length); i++) play('cannon', .9, i * .08); play('whistle', 1, .15); } if (s.z && !seen.has(z)) { seen.add(z); for (let i = 0; i < 4; i++) play('boom', near(s.x, s.y), i * .13); } } if (seen.size > 60) seen.clear();
    const n = performance.now(); if (n - lastB < 95) return; lastB = n; const L = b.u.filter(u => !u.out && u.fr), M = b.u.filter(u => !u.out && u.mv), pk = A => A[Math.floor(Math.random() * A.length)];
    if (L.length && Math.random() < .3 + L.length * .04) { const u = pk(L), t = TYPES[u.k], y = b.f[u.side].y, w = near(u.x, u.y) * .7; if (u.k === 'inf') play(y < 1500 ? 'sword' : y < 1890 ? 'musket' : 'rifle', w, Math.random() * .05); else if (u.k === 'arc') play('arrow', w); else if (t.r < 60 && !t.air) play('sword', w); else if (u.k === 'mg' || u.k === 'aca' || u.k === 'ifv' || u.k === 'pl1' || u.k === 'pl2') play('mg', w); else if (u.k === 'cat') play('arrow', w * 1.6); else if (Math.random() < .5) play('cannon', w * .75); }
    if (M.length && Math.random() < .16) { const u = pk(M), t = TYPES[u.k], w = near(u.x, u.y) * .5; if (t.g === 'cav' || t.g === 'ele') play('gallop', w); else if (t.g === 'hel') play('rotor', w); else if (t.air) play('jet', w * .7); else if (t.hard) play('engine', w); }
  }
  const put = (k, v) => { try { localStorage.setItem(k, v); } catch { } };
  addEventListener('pointerdown', init, true); addEventListener('keydown', init, true); document.addEventListener('visibilitychange', () => { if (ac) document.hidden ? ac.suspend().catch(() => { }) : ac.resume().catch(() => { }); });
  return { play, music, battle, get on() { return on; }, get mus() { return ms; }, toggle() { on = on ? 0 : 1; put('taley-ses', on); init(); if (out) out.gain.value = on ? .8 : 0; }, toggleMus() { ms = ms ? 0 : 1; put('taley-mus', ms); init(); if (mu) mu.gain.value = ms ? .5 : 0; }, peak() { if (!an) return -1; const d = new Float32Array(an.fftSize); an.getFloatTimeDomainData(d); return Math.max(...d.map(Math.abs)); }, names: Object.keys(P) };
})();
