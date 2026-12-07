// "Hospital mein raat ko ek nurse ne papa ki jaan bachayi... par us ward mein raat ko koi nurse hoti hi nahi"  ·  Horror Cinema Toon 9:16
// Ward 7, 3:30 AM: an old-fashioned nurse in a blue dress and white cap fixes papa's oxygen tube. Morning: "Nobody is on night duty in
// ward 7 — and that blue uniform was retired forty years ago." In the corridor, a black-and-white photo: SISTER MARTHA · 1982. Same face.
// The monitor shows someone put the tube back at exactly 3:32. "She never left a patient alone."
const K = (a, b, p, q) => [[a, ...p], [b, ...q]];
// ---- cast (new looks for this story) ----
const SON = { fit: 'civil', top: '#6a7a3a', bottom: '#2a3040', skin: '#c88a5c', hair: '#1c1416', hs: 'short', seed: 21, shoe: '#2a2a30' };
const PAPA = { skin: '#b1764e', hair: '#a8a8ae', hs: 'bald', stache: 1, wr: 1, seed: 22 };
const MARTHA = { fit: 'scrubs', top: '#3a5a96', skin: '#ecdccc', hair: '#3a2a24', hs: 'bun', fem: 1, seed: 23, shoe: '#f2f2f2' };
const DOCT = { fit: 'coat', top: '#2f5d8a', skin: '#a8724c', hair: '#8a8a90', hs: 'neat', glasses: 1, stache: 1, steth: 1, seed: 24 };
// nurse cap on top of an actor's head (feet x,y, scale s, facing f, optional walk phase)
function nurseCap(c, x, y, s, f, w) { const bob = w != null ? (-Math.abs(Math.cos(w)) * 6 + 4) * s : 0; tf(c, x + f * 4 * s, y - 488 * s + bob, s, f * -0.06, (c) => { ink(c, SV('M-46 10L-38-22Q0-34 38-22L46 10Q0 2-46 10Z'), '#f6f6f2', 4); c.fillStyle = '#c0283a'; c.fillRect(-4, -20, 8, 22); c.fillRect(-11, -13, 22, 8); }); }
function martha(c, o) { const a = o.alpha == null ? 1 : o.alpha; if (a <= 0.01) return; c.save(); c.globalAlpha *= a; glow(c, o.x + 20 * (o.s || 1), o.y - 300 * (o.s || 1), 380 * (o.s || 1), 'rgba(140,180,255,0.32)'); actor(c, Object.assign({ ...MARTHA }, o, { alpha: undefined })); nurseCap(c, o.x + (o.hip ? o.hip[0] : 0) * (o.s || 1) * (o.f || 1), o.y + (o.hip ? o.hip[1] : 0) * (o.s || 1), o.s || 1, o.f || 1, o.walk); c.restore(); }
// the ward: ER wall, clock, monitor, IV pole, papa on the bed at x 1060, live(c) for people; returns nothing
function ward(c, t, cm, o = {}) { view(c, cm, [LAY('er', 1, erWall), { d: 1, live: (c) => { clock(c, 560, 240, 62, o.h == null ? 3 : o.h, o.m == null ? 30 : o.m, { sec: (t * 1) % 60 }); monitor(c, 1120, 250, 0.86, t, o.mon || { bpm: 72, o2n: 97 }); ink(c, RR(700, 120, 210, 74, 10), '#f2eee0', 4); txt(c, 'WARD 7', 805, 172, { f: T_F(44), a: 'center', c: '#8a2a2a' }); } },
    { d: 0.6, live: (c) => { ivPole(c, 1380, 872, t); if (o.back) o.back(c); gurney(c, 1060, 930, Object.assign({ t, s: 1.15, who: Object.assign({ ex: 'sleep', o2: o.o2 == null ? 1 : o.o2 }, PAPA), rail: 0 }, o.bed || {})); if (o.front) o.front(c); } }, { d: 0.3, live: (c) => LAMPS(c, 960, 10) }], t);
  const [lx, ly] = toScreen(cm, 0.6, 1040, 640); darkness(c, o.dark == null ? 0.72 : o.dark, [{ x: lx, y: ly, r: o.r || 620, k: 1 }].concat(o.lights || []), '4,8,26'); }
const meSit = (t, o = {}) => (c) => { chairS(c, 1290, 935, 1.15, -1); actor(c, Object.assign({ ...SON, x: 1290, y: 935, s: 1.15, f: -1, t, ...SIT.chair, hl: [118, -168], hr: [136, -166], ex: 'sleep', look: [1, 0], lean: 0.1 }, o)); };
// black-and-white portrait of Sister Martha in a frame (centre x,y, scale s); o.look moves her eyes
function portrait(c, x, y, s, t, o = {}) { tf(c, x, y, s, 0, (c) => { ink(c, RR(-170, -210, 340, 420, 10), '#6a4a2a', 8); ink(c, RR(-146, -186, 292, 336, 4), '#d8d2c2', 4); c.save(); c.clip(RR(-146, -186, 292, 336, 4)); c.filter = 'grayscale(1) sepia(0.25) contrast(1.05)'; c.fillStyle = '#9a968c'; c.fillRect(-150, -190, 300, 340); face(c, MARTHA, 0, -10, 1.05, t, { ex: o.ex || 'calm', look: o.look || [0.2, 0.1], blink: false, iris: o.iris || undefined }); nurseCap(c, 0, -10 + 425 * 1.05, 1.05, 1); c.filter = 'none'; c.restore(); ink(c, RR(-120, 160, 240, 40, 6), '#c9b98a', 3); txt(c, 'SISTER MARTHA · 1982', 0, 188, { f: T_F(20), a: 'center', c: '#3a2a1a' }); }); }

// =============================== SHOTS ===============================
// hook: 3:30 AM, a nurse in an old blue dress and a white cap bends over papa — then she is gone.
S.hook = (c, t, a, b) => { const g = 1 - span(t, at('par us ward') + 0.6, at('par us ward') + 1.8), cm = camAt(K(a, b, [-150, 10, 0.06], [-130, 40, 0.28]), t);
  ward(c, t, cm, { front: (c) => martha(c, { x: 560, y: 935, s: 1.15, f: 1, t, alpha: g, ex: 'calm', hl: [130, -322], hr: [150, -336], lean: 0.12, look: [1, 0.4] }) });
  big(c, 'NIGHT NURSE', 960, 40, 120, '#fff', t, a + 0.3, { max: V.w - 120, t1: at('par us ward') + 0.3 }); big(c, 'JO THI HI NAHI', 960, 180, 96, C.red, t, a + 0.6, { max: V.w - 120, t1: at('par us ward') + 0.3 });
  if (t > at('hoti hi nahi')) label(c, 'RAAT KO KOI NURSE NAHI', 960, 120, t, at('hoti hi nahi'), { a: 'center', px: 34, col: C.red }); };
// papa's operation; I stayed by his bed. Old ward, number 7.
S.stay = (c, t, a, b) => { const s7 = at('saat', a), cm = camAt(K(a, b, [120, 40, 0.1], [40, 0, 0.26]), t); ward(c, t, cm, { h: 11, m: 40, front: meSit(t, { ex: 'worry', look: [1, -0.1], hl: [150, -290], hr: [170, -300] }), dark: 0.6, r: 760 });
  if (t > s7) { const [x, y] = toScreen(cm, 1, 805, 157); c.save(); c.strokeStyle = C.red; c.lineWidth = 7; c.globalAlpha = ss(t, s7, 0.3); c.beginPath(); c.ellipse(x, y, 170, 70, 0, 0, TAU); c.stroke(); c.restore(); } };
// 3:30 AM: she walks in. Old blue dress. White cap.
S.enter = (c, t, a, b) => { const nd = at('neeli', a), tp = at('topi', a), k = ss(t, a + 0.1, 1.7), x = lerp(430, 560, k), cm = camAt(K(a, b, [0, 20, 0.08], [-210, -10, 0.34]), t);
  ward(c, t, cm, { front: (c) => { meSit(t)(c); martha(c, { x, y: 935, s: 1.15, f: 1, t, walk: k < 1 ? t * 5 : null, stride: 30, ex: 'calm', look: [1, 0.2], alpha: ss(t, a, 0.8) }); } });
  label(c, '3:30 AM', 960, -90, t, a + 0.2, { a: 'center', px: 40, col: C.red, t1: nd - 0.2 });
    if (t > nd) label(c, 'PURANI NEELI DRESS', 960, -20, t, nd, { a: 'center', px: 34, col: C.amber, t1: tp - 0.1 }); if (t > tp) label(c, 'SAFED TOPI', 960, -20, t, tp, { a: 'center', px: 36, col: '#fff' }); };
// she fixes papa's tube: "His breathing was stuck. He's fine now." — and leaves.
S.fix = (c, t, a, b) => { const bo = at('Boli', a), ab = at('Ab theek', a), go = at('Aur chali', a), lv = ss(t, go, 1.0), cm = camAt(K(a, b, [-220, -40, 0.3], [-200, -60, 0.46]), t), talking = t > at('Inki', a) && t < ab + 0.6;
  const mon = { bpm: t < ab ? 128 : 74, o2n: Math.round(t < ab ? lerp(76, 88, span(t, a, ab)) : lerp(88, 97, span(t, ab, ab + 1.2))) };
  ward(c, t, cm, { mon, front: (c) => { meSit(t)(c); martha(c, { x: lerp(560, 300, lv), y: 935, s: 1.15, f: lv > 0.05 ? -1 : 1, t, walk: lv > 0.05 && lv < 1 ? t * 5 : null, stride: 30, ex: talking ? 'calm' : 'smile', talk: talking, hl: lv > 0.05 ? null : [130, -322], hr: lv > 0.05 ? null : [156, -342], lean: lv > 0.05 ? 0 : 0.14, look: [1, 0.4], alpha: 1 - span(t, go + 0.3, go + 1.0) }); } });
  if (t > ab) big(c, 'O₂ 97%', 960, 70, 70, '#5be08a', t, ab + 0.3, { t1: go }); };
// morning: "Your night nurse is really good."
S.morning = (c, t, a, b) => { const cm = camAt(K(a, b, [-60, 30, 0.14], [-20, 10, 0.28]), t), sp = at('Aapki', a);
  ward(c, t, cm, { h: 9, m: 10, dark: 0.14, r: 1200, front: (c) => { actor(c, { ...SON, x: 640, y: 935, s: 1.15, t, ex: t > sp ? 'smile' : 'calm', talk: t > sp && t < b - 0.3, look: [1, 0], hr: [90, -260] }); actor(c, { ...DOCT, x: 1330, y: 935, s: 1.15, f: -1, t, ex: 'calm', look: [1, 0], hr: [70, -260], held: (c) => ink(c, RR(40, -320, 80, 104, 6), '#e8d8a8', 4) }); } });
  label(c, 'SUBAH', 960, 60, t, a + 0.2, { a: 'center', px: 40, col: C.amber, t1: b - 0.3 }); };
// the doctor shuts the file: "No nurse is on night duty in ward seven."
S.doctor = (c, t, a, b) => { const sh = at('band', a), sp = at('Saat number', a), cm = camAt(K(a, b, [200, -60, 0.32], [260, -90, 0.5]), t);
  ward(c, t, cm, { h: 9, m: 12, dark: 0.2, r: 1100, front: (c) => { actor(c, { ...SON, x: 640, y: 935, s: 1.15, t, ex: t > sp + 1.2 ? 'shock' : 'calm', look: [1, 0], sweat: t > sp + 1.5 }); actor(c, { ...DOCT, x: 1300, y: 935, s: 1.15, f: -1, t, ex: t > sh ? 'worry' : 'calm', talk: t > sp && t < b - 0.4, look: [1, 0], hr: [70, -270], held: (c) => ink(c, RR(40, -330, lerp(80, 40, ss(t, sh, 0.3)), 104, 6), '#e8d8a8', 4) }); } });
  if (t > sp + 0.4) label(c, 'KOI NIGHT NURSE NAHI', 960, 70, t, sp + 0.4, { a: 'center', px: 36, col: C.red }); };
// close on the doctor: "...that blue uniform was retired forty years ago."
S.forty = (c, t, a, b) => { const ch = at('chaalis', a); blurBG(c, 'erbg', erWall, { x: 1100, dim: 0.5 }); c.save(); cam(c, 960, 460, lerp(1, 1.08, ss(t, a, b - a))); face(c, DOCT, 1000, 470, 2.3, t, { f: -1, ex: 'worry', talk: t < b - 0.3 && Math.sin(t * 3) > -0.7, look: [1, 0.1] }); c.restore(); darkness(c, 0.35, [{ x: 960, y: 500, r: 820 }], '4,8,26');
  if (t > ch) stampT(c, '40 SAAL PEHLE', 960, 150, 70, C.red, t, ch + 0.1, -0.06); };
// leaving, down the corridor... an old black-and-white photo on the wall.
S.corr = (c, t, a, b) => { const k = ss(t, a, b - a - 0.4), off = lerp(0, 760, k), cm = camAt(K(a, b, [0, 0, 0.08], [0, -20, 0.2]), t);
  view(c, cm, [{ d: 1, live: (c) => { corridor(c, off); portrait(c, 1560 - off, 360, 0.42, t); } }, { d: 0.6, live: (c) => actor(c, { ...SON, x: 760, y: 935, s: 1.15, t, walk: k < 0.98 ? t * 5 : null, stride: 32, ex: k > 0.9 ? 'shock' : 'calm', look: k > 0.85 ? [0.6, -0.6] : [1, 0] }) }], t);
  darkness(c, 0.3, [{ x: 960, y: 500, r: 900 }], '4,8,26'); };
// the photo: SISTER MARTHA, 1982.
S.photo = (c, t, a, b) => { blurBG(c, 'corrbg', (c) => corridor(c, 300), { x: 900, dim: 0.55 }); c.save(); cam(c, 960, 480, lerp(1, 1.12, ss(t, a, b - a))); portrait(c, 960, 480, 1.55, t, { look: [0.2, 0.1] }); c.restore(); darkness(c, 0.3, [{ x: 960, y: 480, r: 700 }], '4,8,26'); };
// THE scare: same face, same cap — her eyes turn to me, she leans out of the photo.
S.same = (c, t, a, b) => { const tp = at('Wahi topi', a), u = ss(t, tp, 0.25); blurBG(c, 'corrbg', (c) => corridor(c, 300), { x: 900, dim: 0.7 }); c.save(); cam(c, 960, 480, lerp(1.25, 1.5, ss(t, a, b - a))); portrait(c, 960, 480, 1.55, t, { look: [lerp(0.2, 0, ss(t, a + 0.3, 0.4)), lerp(0.1, 0, ss(t, a + 0.3, 0.4))], iris: t > a + 0.5 ? '#e6f6ff' : null }); c.restore();
  if (t > tp) { c.save(); c.globalAlpha *= u; c.fillStyle = 'rgba(5,4,10,0.8)'; c.fillRect(V.x, V.y, V.w, V.h); glow(c, 960, 500, 800, 'rgba(120,160,255,0.45)'); c.filter = 'grayscale(0.8) contrast(1.35)'; face(c, MARTHA, 960 + Math.sin(t * 70) * 10 * (1 - u), 520, lerp(2.2, 3.4, u), t, { ex: 'calm', look: [0, 0], blink: false, iris: '#e6f6ff', bags: 1 }); c.filter = 'none'; nurseCap(c, 960, 520 + 425 * lerp(2.2, 3.4, u), lerp(2.2, 3.4, u), 1); c.restore(); redFlash(c, 0.45 * (1 - span(t, tp, tp + 0.25))); }
  else darkness(c, 0.45, [{ x: 960, y: 480, r: 520 }], '4,8,26'); };
// behind me, the doctor: "Last night the oxygen tube came off..."
S.behind = (c, t, a, b) => { const sp = at('Raat ko aapke', a), cm = camAt(K(a, b, [0, 0, 0.12], [40, -30, 0.3]), t);
  view(c, cm, [{ d: 1, live: (c) => { corridor(c, 760); portrait(c, 800, 360, 0.42, t); } }, { d: 0.6, live: (c) => { actor(c, { ...SON, x: 700, y: 935, s: 1.15, t, f: t > a + 0.6 ? 1 : -1, ex: 'shock', look: [1, 0], sweat: 1 }); actor(c, { ...DOCT, x: 1250, y: 935, s: 1.15, f: -1, t, ex: 'worry', talk: t > sp && t < b - 0.3, look: [1, 0], hr: [80, -270], held: (c) => ink(c, RR(50, -330, 90, 60, 4), '#f4f4ec', 4) }); } }], t);
  darkness(c, 0.32, [{ x: 960, y: 500, r: 900 }], '4,8,26'); };
// the monitor printout: O2 fell... and came back at exactly 3:32.
S.printout = (c, t, a, b) => { const tb = at('teen bajkar', a); c.fillStyle = '#1b2430'; c.fillRect(V.x, V.y, V.w, V.h); c.save(); cam(c, 960, 520, lerp(1, 1.1, ss(t, a, b - a)));
  ink(c, RR(560, 120, 800, 760, 12), '#f4f1e6', 6); txt(c, 'WARD 7 · BED 3 · SpO₂', 960, 200, { f: T_F(36), a: 'center', c: '#2a3040' }); c.strokeStyle = 'rgba(80,120,160,0.25)'; c.lineWidth = 2; for (let y = 260; y < 820; y += 56) { c.beginPath(); c.moveTo(600, y); c.lineTo(1320, y); c.stroke(); }
  const P = [[600, 330], [700, 336], [800, 330], [860, 340], [900, 600], [960, 740], [1000, 760], [1040, 420], [1080, 336], [1180, 330], [1320, 334]], n = Math.max(2, Math.floor(P.length * ss(t, a + 0.2, 2.0))); c.strokeStyle = '#1f8a5a'; c.lineWidth = 7; c.beginPath(); P.slice(0, n).forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke();
  ['03:00', '03:20', '03:32', '04:00'].forEach((s2, i) => txt(c, s2, [640, 880, 1040, 1280][i], 860, { f: MONO(26), a: 'center', c: i === 2 ? C.red : '#5a6070' })); if (t > tb) { c.save(); c.strokeStyle = C.red; c.lineWidth = 8; c.globalAlpha = ss(t, tb, 0.3); c.beginPath(); c.ellipse(1040, 600, 90, 300, 0, 0, TAU); c.stroke(); c.restore(); } c.restore();
  if (t > tb) big(c, '3:32 AM', 960, 980, 90, C.red, t, tb + 0.4); darkness(c, 0.25, [{ x: 960, y: 500, r: 700 }], '4,8,26'); };
// under the photo: "She never left a patient alone."
S.plaque = (c, t, a, b) => { const sp = at('Unhone', a); blurBG(c, 'corrbg', (c) => corridor(c, 300), { x: 900, dim: 0.55 }); c.save(); cam(c, 960, 520, lerp(1, 1.08, ss(t, a, b - a))); portrait(c, 960, 380, 1.2, t, { ex: 'smile', look: [0.6, 0.2] });
  ink(c, RR(640, 690, 640, 170, 10), '#c9b98a', 5); txt(c, 'UNHONE KABHI KISI MAREEZ', 960, 760, { f: T_F(30), a: 'center', c: '#3a2a1a' }); txt(c, 'KO AKELA NAHI CHHODA', 960, 812, { f: T_F(30), a: 'center', c: '#3a2a1a' }); c.restore(); glow(c, 960, 420, 600, 'rgba(255,220,160,0.25)', ss(t, sp, 1)); darkness(c, 0.3, [{ x: 960, y: 450, r: 700 }], '4,8,26'); };
// end card over the night ward: papa sleeps peacefully, a faint nurse at the far side of the bed.
S.end = (c, t, a, b) => { const cm = camAt(K(a, b, [-100, 0, 0.1], [-80, 20, 0.2]), t); ward(c, t, cm, { dark: 0.72, front: (c) => martha(c, { x: 560, y: 935, s: 1.15, f: 1, t, alpha: 0.35 + 0.1 * Math.sin(t * 2), ex: 'smile', look: [1, 0.4] }) });
  c.fillStyle = 'rgba(4,4,10,0.45)'; c.fillRect(V.x, V.y, V.w, V.h); smEnd(c, t, a, 'TUM SISTER MARTHA SE MILNA CHAHOGE?', at('Something Mysterious', a)); };
const VIG = 0.4;
const SHOTS = [['Hospital mein', 'hook'], ['Papa ka', 'stay', 'fade', 0.4], ['Raat saadhe', 'enter', 'fade', 0.3], ['Papa ki nali', 'fix'], ['Subah maine', 'morning', 'fade', 0.5], ['Doctor ne file', 'doctor'], ['Aur wo neeli', 'forty', 'push', 0.3],
  ['Jaate-jaate', 'corr', 'fade', 0.4], ['Sister Martha', 'photo'], ['Wahi chehra', 'same'], ['Peeche se', 'behind', 'whip', 0.25], ['Monitor bata', 'printout'], ['Photo ke neeche', 'plaque', 'fade', 0.4], ['Tum Sister', 'end', 'fade', 0.4]];
function scoreSound(k0) { const k = gainKit(k0, 1.6), D = VOW.D, sc = at('Wahi topi');
  // diegetic only, soft (the horror atmosphere comes from sound.json via sfxmix.py)
  for (let t = at('Papa ka') + 0.2; t < at('Subah maine') - 0.3; ) { const fast = t > at('Papa ki nali') && t < at('Ab theek'); SND.beep(k, t, 880, 0.06, fast ? 0.09 : 0.045); t += fast ? 0.47 : 0.95; }
  HS.crickets(k, 9.5, 16, 0.35); for (let i = 0; i < 5; i++) HS.step(k, at('Raat saadhe') + 0.8 + i * 0.6, 0.22); HS.whisper(k, at('Inki'), 2.0, 0.3); HS.creak(k, at('Aur chali') + 0.2, 1.0, 0.45);
  HS.heart(k, at('Saat number ward'), at('Jaate-jaate'), 0.22); for (let i = 0; i < 6; i++) HS.step(k, at('Jaate-jaate') + 0.3 + i * 0.6, 0.26); HS.heart(k, at('Sister Martha'), sc - 0.3, 0.32);
  HS.scare(k, sc); SND.chime(k, at('Unhone') + 0.2, 0, 0.45); HS.end(k, at('Tum Sister') + 0.2); }
