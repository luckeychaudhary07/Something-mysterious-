// =====================================================================================================
// Series L "Aakhri Naap" (APNA engine), Part 2. Horror Toon 2.5D, SM3. Night: sodium orange + sick tube-light green.
// times come from caps.json (voice 40.85 s). 0-0.2 s = cover frame. Opening (0-4.45) has 3 versions (N, A, B), all the same length.
// Scope short: opening, the question, "Part 3, kal".
// =====================================================================================================
const TL = { D: 43.5, cut: [0, 2.4, 4.45, 6.2, 7.9, 9.64, 11.75, 15.15, 17.45, 20.38, 21.5, 22.8, 25.05, 28.4, 31.2, 35.3, 40.9], scare: 21.5 };
const TITLE = { t: [0.32, 2.6], l1: 'PART 2', l2: 'AAKHRI NAAP' };
// @CAPS
const RULES = [];
const END = null;
// @OPEN
// @USE sm3-kit

SAMPLE_CUES.push([0.4, 'graveyard_wind', { gain: 0.11, from: 1.0, dur: 3.4, fadeIn: 0.8, fadeOut: 1.0 }]);
SAMPLE_CUES.push([11.74, 'horror_swish', { gain: 0.3, hitAt: 0.99 }]);
SAMPLE_CUES.push([TL.scare, 'hit_drum', { gain: 0.75, hitAt: 0.03 }]);
SAMPLE_CUES.push([28.0, 'graveyard_wind', { gain: 0.1, from: 5.0, dur: 4.0, fadeIn: 0.5, fadeOut: 1.2 }]);

// ---------- cast (same constants in every part of this series) ----------
const L_HERO = { jacket: '#6b7a3a', pants: '#4a3a2a', skin: '#8a5a3c', hair: '#9b9690', hairStyle: 'curly', shawl: '#d9a620', bag: false };   // woman of 50, heavy, olive cardigan over mustard kurta
const L_PATI = { jacket: '#e8e4d8', pants: '#d4cdbd', skin: '#c9b79a', hair: '#232022', hairStyle: 'spiky', mustache: true, bag: false };      // thin, waxy-pale husband
const L_BETI = { jacket: '#8a2f3a', pants: '#2a2a44', skin: '#b07a56', hair: '#120d10', hairStyle: 'long', bag: false };                     // daughter Tanvi, 16
const L_BABU = { jacket: '#e8e6dc', pants: '#e8e6dc', skin: '#a8794f', hair: '#d8d4cc', hairStyle: 'spiky', glasses: true, bag: false, shawl: '#cfc9b8' };   // old Babuji
const TAPE = '#e8d9a0', ORG = '#e8923a', SICK = '#5f8f5a';
const lDy = (o) => (o.pose === 'sit' || o.pose === 'laugh') ? 86 : 0;
function lWide(c, o, sx, fn) { c.save(); c.translate(o.x, o.y); c.scale(sx, 1); c.translate(-o.x, -o.y); fn(); c.restore(); }
function lHero(c, o) {
  lWide(c, o, 1.22, () => toon(c, Object.assign({}, L_HERO, o)));
  const s = o.s || 1, f = o.f || 1, dy = lDy(o); c.save(); c.translate(o.x, o.y); c.scale(1.22 * s * f, s); c.lineJoin = c.lineCap = 'round';
  [[16, -244 + dy], [43, -245 + dy]].forEach(([gx, gy]) => { c.beginPath(); c.arc(gx, gy, 14.5, 0, TAU); c.strokeStyle = '#b02a3c'; c.lineWidth = 4.5; c.stroke(); });
  c.beginPath(); c.moveTo(33, -245 + dy); c.lineTo(26, -245 + dy); c.strokeStyle = '#b02a3c'; c.lineWidth = 4; c.stroke();
  c.beginPath(); c.moveTo(-6, -203 + dy); c.quadraticCurveTo(-24, -150 + dy, -10, -96 + dy); stroke2(c, TAPE, 9); c.beginPath(); c.moveTo(22, -203 + dy); c.quadraticCurveTo(36, -150 + dy, 30, -116 + dy); stroke2(c, TAPE, 9);
  c.restore();
}
function lPati(c, o) { lWide(c, o, 0.88, () => toon(c, Object.assign({}, L_PATI, o))); }
function lBeti(c, o) { toon(c, Object.assign({}, L_BETI, o)); }
function lBabu(c, o) { lWide(c, o, 0.95, () => toon(c, Object.assign({}, L_BABU, o))); }
const lNight = (c, a = 0.34) => { c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = `rgba(118,152,100,${a})`; c.fillRect(0, 0, W, H); c.restore(); };
const patiMouth = (t, a, b) => talk(t, a, b, 13) === 'o' ? 'o' : 'smile';

// ---------- tape ----------
function tapeStrip(c, x0, y0, cx, cy, x1, y1, w = 24, o = {}) {
  c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo(cx, cy, x1, y1); stroke2(c, TAPE, w);
  c.save(); c.strokeStyle = 'rgba(40,25,10,0.55)'; c.lineWidth = 2.2;
  for (let u = 0.03; u < 1; u += 0.05) { const px = (1 - u) * (1 - u) * x0 + 2 * u * (1 - u) * cx + u * u * x1, py = (1 - u) * (1 - u) * y0 + 2 * u * (1 - u) * cy + u * u * y1, dx = 2 * (1 - u) * (cx - x0) + 2 * u * (x1 - cx), dy = 2 * (1 - u) * (cy - y0) + 2 * u * (y1 - cy), L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L, k = Math.round(u * 20) % 5 === 0 ? 0.42 : 0.24; c.beginPath(); c.moveTo(px + nx * w * 0.5, py + ny * w * 0.5); c.lineTo(px + nx * w * (0.5 - k), py + ny * w * (0.5 - k)); c.stroke(); }
  c.restore();
}
function redNum(c, s, x, y, px, a = 1, t = 0) { const p = 0.8 + 0.2 * Math.sin(t * 7); glow(c, x, y - px * 0.3, px * 1.6, 'rgba(255,40,50,0.8)', a * p); c.save(); c.globalAlpha *= a; txt(c, s, x, y, { f: TITLE_F(px), c: '#ff3347', a: 'center', st: '#2a0408', sw: Math.max(5, px * 0.12) }); c.restore(); }

// ---------- sets ----------
function plateArt(c, x, y, rx = 64) { c.beginPath(); c.ellipse(x, y, rx, rx * 0.2, 0, 0, TAU); inked(c, '#b8bcc0', 3); c.beginPath(); c.ellipse(x, y - 1, rx * 0.78, rx * 0.13, 0, 0, TAU); c.fillStyle = '#d8dce0'; c.fill(); c.beginPath(); c.ellipse(x - rx * 0.2, y - 2, rx * 0.22, rx * 0.05, 0, 0, TAU); c.fillStyle = 'rgba(255,255,255,0.7)'; c.fill(); }
function dineArt(c) {                                   // flat above the shop: tube-light green wall, garlanded photo, calendar
  c.fillStyle = '#4f6648'; c.fillRect(-900, -700, 2600, 1650); c.fillStyle = 'rgba(0,0,0,0.09)'; for (let x = -900; x < 1700; x += 96) c.fillRect(x, -700, 5, 1650);
  c.fillStyle = '#3d4f38'; c.fillRect(-900, 560, 2600, 390); c.fillStyle = INK; c.fillRect(-900, 556, 2600, 6);
  c.fillStyle = '#2f2420'; c.fillRect(-900, 950, 2600, 1350); c.fillStyle = INK; c.fillRect(-900, 946, 2600, 6);
  c.fillStyle = 'rgba(0,0,0,0.10)'; const R = rng('ldine'); for (let i = 0; i < 70; i++) { c.beginPath(); c.ellipse(-880 + R() * 2560, -600 + R() * 1150, 30 + R() * 70, 10 + R() * 20, 0, 0, TAU); c.fill(); }
  c.beginPath(); c.rect(150, 84, 420, 16); inked(c, '#e6f0d0', 3); glow(c, 360, 92, 560, 'rgba(150,210,140,0.30)');
  c.beginPath(); c.rect(70, 200, 150, 190); inked(c, '#5a3a22', 6); c.beginPath(); c.rect(84, 214, 122, 162); c.fillStyle = '#b8b098'; c.fill();  // framed photo of the husband, with a marigold garland
  c.beginPath(); c.arc(145, 290, 30, 0, TAU); inked(c, '#c9b79a', 3); c.beginPath(); c.ellipse(145, 312, 16, 5, 0, 0, TAU); inked(c, '#232022', 2); c.beginPath(); c.rect(118, 322, 54, 46); c.fillStyle = '#e8e4d8'; c.fill();
  for (let i = 0; i < 11; i++) { const a = 0.15 + i * 0.27, gx = 84 + (i / 10) * 122, gy = 214 + Math.sin(i / 10 * PI) * 70; c.beginPath(); c.arc(gx, gy, 9, 0, TAU); inked(c, i % 2 ? '#f0a020' : '#e8701a', 2); }
  c.beginPath(); c.rect(560, 230, 110, 150); inked(c, '#d8d0b0', 4); txt(c, 'DEC', 615, 270, { f: MONO(20), c: '#7a2a20', a: 'center' }); txt(c, '31', 615, 335, { f: TITLE_F(50), c: '#2a2a2a', a: 'center' });
  c.beginPath(); c.arc(420, 300, 46, 0, TAU); inked(c, '#e8e0c8', 4); c.beginPath(); c.moveTo(420, 300); c.lineTo(420, 266); c.moveTo(420, 300); c.lineTo(446, 310); c.strokeStyle = INK; c.lineWidth = 4; c.stroke();
}
const L_DINE = { d: 1.6, cache: ['l_dine', -900, -700, 1700, 2300, dineArt] };
function tapeCoil(c, x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); c.beginPath(); c.ellipse(0, 0, 40, 14, 0, 0, TAU); inked(c, '#c9b878', 3.5); c.beginPath(); c.ellipse(0, -4, 34, 11, 0, 0, TAU); inked(c, TAPE, 3); c.beginPath(); c.ellipse(0, -4, 12, 4, 0, 0, TAU); inked(c, '#4a3a2a', 2); c.restore(); }
function chairArt(c, x, base, f = 1) { c.beginPath(); c.roundRect(x - 52, base - 330, 104, 270, 12); inked(c, '#6a432c', 5); c.beginPath(); c.rect(x - 40, base - 310, 80, 200); c.fillStyle = 'rgba(0,0,0,0.18)'; c.fill(); }
function tableFront(c, t, o = {}) {                      // top, cloth, plates (and the tape by his hand)
  c.beginPath(); c.rect(-120, 902, 960, 24); inked(c, '#8a6a46', 4); c.beginPath(); c.rect(-100, 926, 920, 110); inked(c, '#7a2f2a', 4); c.strokeStyle = 'rgba(255,255,255,0.12)'; c.lineWidth = 4; for (let x = -90; x < 820; x += 46) { c.beginPath(); c.moveTo(x, 930); c.lineTo(x, 1034); c.stroke(); }
  [90, 255, 440, 600].forEach((x) => plateArt(c, x, 896, 58)); if (!o.noTape) tapeCoil(c, 520, 892, 0.9);
}
function lDiners(c, t, o = {}) {
  [90, 255, 440, 600].forEach((x) => chairArt(c, x, 1010));
  lHero(c, { x: 92, y: 1010, s: 1.25, f: 1, t, pose: 'sit', eyes: 'normal', look: [0.5, 0.6], mouth: 'line', arms: [0.5, 0.2, 0.3, 0.2] });
  lBabu(c, { x: 258, y: 1010, s: 1.2, f: 1, t, pose: 'sit', eyes: 'tired', look: [0.4, 0.9], mouth: 'line', arms: [0.4, 0.3, 0.2, 0.3] });
  lBeti(c, { x: 442, y: 1010, s: 1.2, f: -1, t, pose: 'sit', eyes: 'normal', look: [0.7, 0], mouth: 'smile', arms: [0.4, 0.3, 0.2, 0.3] });
  lPati(c, { x: 600, y: 1010, s: 1.25, f: -1, t, pose: 'sit', eyes: o.eyes || 'normal', blink: false, look: [0.9, 0], mouth: o.mouth || 'smile', arms: [0.45, 0.2, 0.3, 0.2] });
}
function lDineView(c, cam, t, extra, o = {}) { view(c, cam, [L_DINE, { d: 0.8, live: (c, t) => { lDiners(c, t, o); tableFront(c, t, o); } }].concat(extra || []), t); }

// the market lane: shop front with shutter
function shopArt(c) {
  c.fillStyle = '#3a3128'; c.fillRect(-900, -700, 2600, 1700); c.fillStyle = 'rgba(0,0,0,0.12)'; const R = rng('lshop'); for (let i = 0; i < 60; i++) { c.beginPath(); c.ellipse(-880 + R() * 2560, -650 + R() * 1500, 30 + R() * 60, 10 + R() * 20, 0, 0, TAU); c.fill(); }
  c.beginPath(); c.rect(80, 120, 560, 120); inked(c, '#25503a', 6); txt(c, 'KISHAN TAILORS', 360, 200, { f: TITLE_F(54), c: '#f2e8c0', a: 'center', st: INK, sw: 8 }); txt(c, 'SILAI  *  NAAP  *  ALTERATION', 360, 228, { f: MONO(16), c: '#d8caa0', a: 'center' });
  c.beginPath(); c.rect(110, 320, 500, 640); inked(c, '#17120e', 6);                                     // door opening (dark inside)
  c.beginPath(); c.rect(110, 320, 500, 640); c.clip(); c.fillStyle = '#0b0806'; c.fillRect(110, 320, 500, 640); glow(c, 190, 700, 220, 'rgba(120,200,110,0.18)'); c.fillStyle = '#3a2a1e'; c.beginPath(); c.ellipse(500, 640, 36, 90, 0, 0, TAU); c.fill(); c.fillRect(490, 700, 20, 260);   // a tailor's dummy inside
}
const L_SHOP = { d: 1.2, cache: ['l_shop', -900, -700, 1700, 1000, shopArt] };
const L_LANE = { d: 0.7, cache: ['l_lane', -900, 940, 1700, 1500, (c) => { c.fillStyle = '#241c18'; c.fillRect(-900, 960, 2600, 700); c.fillStyle = INK; c.fillRect(-900, 956, 2600, 6); c.fillStyle = 'rgba(232,146,58,0.10)'; for (let i = 0; i < 6; i++) { c.beginPath(); c.ellipse(120 + i * 150, 1100 + (i % 2) * 90, 90, 20, 0, 0, TAU); c.fill(); } }] };
function lampPole(c, x, base, t) { c.beginPath(); c.rect(x - 8, base - 560, 16, 560); inked(c, '#2a2420', 3); c.beginPath(); c.rect(x - 8, base - 560, 90, 12); inked(c, '#2a2420', 3); c.beginPath(); c.ellipse(x + 80, base - 540, 26, 14, 0, 0, TAU); inked(c, '#f6c880', 3); const f = FL(t * 6) > -0.5 ? 1 : 0.5; glow(c, x + 80, base - 520, 420, 'rgba(232,146,58,0.65)', f); }

// ---------- new in part 2 ----------
function steelPlate(c, cx, cy, rx, ry, draw) {             // a big steel plate seen from above with a reflection drawn inside
  c.save(); c.beginPath(); c.ellipse(cx, cy, rx + 16, ry + 12, 0, 0, TAU); inked(c, '#9aa0a4', 7);
  c.beginPath(); c.ellipse(cx, cy, rx, ry, 0, 0, TAU); c.clip();
  c.fillStyle = lg(c, cx - rx, cy - ry, cx + rx, cy + ry, [[0, '#cfd6d8'], [0.5, '#8d979a'], [1, '#c4cccf']]); c.fillRect(cx - rx, cy - ry, rx * 2, ry * 2);
  if (draw) draw(c);
  c.fillStyle = 'rgba(255,255,255,0.20)'; c.beginPath(); c.ellipse(cx - rx * 0.35, cy - ry * 0.55, rx * 0.4, ry * 0.12, -0.4, 0, TAU); c.fill();
  c.restore();
  c.beginPath(); c.ellipse(cx, cy, rx * 0.97, ry * 0.97, 0, 0, TAU); c.strokeStyle = 'rgba(40,45,50,0.55)'; c.lineWidth = 5; c.stroke();
}
function tapeScene(c, t, cam, o) {                          // the tape laid across the frame, with a name and a number
  view(c, cam, [{ d: 2, live: (c) => { c.fillStyle = '#3a2a1e'; c.fillRect(-900, -700, 2600, 2400); c.strokeStyle = 'rgba(0,0,0,0.25)'; c.lineWidth = 4; for (let y = -300; y < 1700; y += 90) { c.beginPath(); c.moveTo(-900, y); c.quadraticCurveTo(360, y + 20, 1700, y - 8); c.stroke(); } } },
    { d: 0, live: (c, t) => { tapeStrip(c, -300, 700, 360, 560, 1100, 700, 190); c.save(); c.strokeStyle = 'rgba(40,25,10,0.7)'; c.lineWidth = 4; for (let i = -6; i < 16; i++) { c.beginPath(); c.moveTo(-200 + i * 70, 640 + Math.abs(i - 4) * 4); c.lineTo(-200 + i * 70, 690 + Math.abs(i - 4) * 4); c.stroke(); } c.restore(); o.draw(c, t); } }], t);
}
function sHook1(c, t) {             // 0.2-2.4 you tear the tape away and it pulls back
  const cam = camAt([[0, 0, 0, 0.0], [2.2, 14, -10, 0.2]], t), pull = Math.sin(t * 11) * 22;
  view(c, cam, [{ d: 2, live: (c) => { c.fillStyle = '#425a3e'; c.fillRect(-900, -700, 2600, 2400); glow(c, 520, 700, 520, 'rgba(255,60,60,0.22)'); } },
    { d: 0, live: (c, t) => { lHero(c, { x: 200, y: 1480, s: 3.0, f: 1, t, eyes: 'scared', blink: false, look: [0.9, 0], mouth: 'grit', sweat: true, arms: [1.2, 0.5, 0.2, 0.3] }); tapeStrip(c, 420 + pull * 0.4, 1010, 640 + pull, 900, 900 + pull, 1040, 44); } }], t);
  lNight(c, 0.28); darkness(c, 0.36, [{ x: 330, y: 700, r: 470, k: 1 }]); vignette(c, 0.55, 0.16, 0.72);
  resultBar(c, t, { A: 'FEETA CHHEENO', B: 'CHUP RAHO' });
}
function sHook2(c, t) {             // 2.4-4.45 the tape beats like a heart in your hand
  const lt = t - TL.cut[1], cam = camAt([[0, 0, 0, 0.0], [2.0, 0, -8, 0.22]], lt), b = Math.max(0, Math.sin(t * 8.5)), k = 1 + 0.07 * b;
  view(c, cam, [{ d: 2, live: (c) => { c.fillStyle = '#3a2a1e'; c.fillRect(-900, -700, 2600, 2400); glow(c, 360, 700, 560, 'rgba(255,40,50,0.32)', 0.5 + 0.5 * b); } },
    { d: 0, live: (c, t) => { c.save(); c.translate(360, 760); c.scale(k, k); c.translate(-360, -760); tapeStrip(c, -300, 760, 360, 640, 1100, 760, 170);
      c.save(); c.translate(360, 880); c.beginPath(); c.roundRect(-150, -60, 300, 200, 70); inked(c, L_HERO.skin, 7); [[-105, -150, 0.12], [-35, -190, 0.04], [35, -190, -0.04], [105, -150, -0.12]].forEach(([fx, fy, r]) => { c.save(); c.translate(fx, fy + 90); c.rotate(r); c.beginPath(); c.roundRect(-28, -40, 56, 110, 26); inked(c, L_HERO.skin, 6); c.restore(); }); c.restore();
      c.restore(); redNum(c, '3', 360, 730, 120, 0.9, t); } }], t);
  lNight(c, 0.24); darkness(c, 0.4, [{ x: 360, y: 760, r: 520, k: 0.9 }]); vignette(c, 0.55, 0.16, 0.74);
}
function sNames0(c, t) {            // 4.45-6.2 three names on the tape
  const lt = t - TL.cut[2], cam = camAt([[0, 0, 0, 0.0], [1.75, -12, 0, 0.2]], lt);
  tapeScene(c, t, cam, { draw: (c, t) => { ['TANVI', 'BABUJI', '???'].forEach((s, i) => { txt(c, s, 130 + i * 230, 650, { f: TITLE_F(i === 1 ? 40 : 44), c: '#3a1a10', a: 'center' }); }); } });
  popWord(c, 'TEEN NAAM', 360, 330, t, 4.55, { px: 70, col: '#ff3347', hold: 1.0, r: -0.05 }); lNight(c, 0.22); darkness(c, 0.4, [{ x: 400, y: 700, r: 520, k: 0.9 }]); vignette(c, 0.55, 0.18, 0.74);
}
function sNameN(c, t, i0, nm, num, who) {        // one name + red number on the tape
  const lt = t - TL.cut[i0], cam = camAt([[0, 0, 0, 0.0], [1.8, 0, -8, 0.3]], lt);
  tapeScene(c, t, cam, { draw: (c, t) => { txt(c, nm, 360, 640, { f: TITLE_F(66), c: '#3a1a10', a: 'center' }); if (lt > 0.35) redNum(c, num, 360, 880, 170, 1, t); } });
  lNight(c, 0.22); darkness(c, 0.4, [{ x: 400, y: 760, r: 520, k: 0.9 }]); vignette(c, 0.55, 0.18, 0.74);
}
const sTanvi = (c, t) => sNameN(c, t, 3, 'TANVI', '3');
const sBabuji9 = (c, t) => sNameN(c, t, 4, 'BABUJI', '9');
function sBlank(c, t) {             // 9.64-11.75 yours: empty
  const lt = t - TL.cut[5], cam = camAt([[0, 0, 0, 0.0], [2.1, 0, -8, 0.3]], lt), on = Math.sin(t * 6) > -0.1;
  tapeScene(c, t, cam, { draw: (c, t) => { txt(c, 'TUMHARA', 360, 640, { f: TITLE_F(66), c: '#3a1a10', a: 'center' }); c.beginPath(); c.roundRect(240, 760, 240, 150, 16); c.strokeStyle = on ? '#ff3347' : 'rgba(255,51,71,0.25)'; c.lineWidth = 8; c.setLineDash([22, 14]); c.stroke(); c.setLineDash([]); } });
  popWord(c, 'KHAALI', 360, 330, t, 10.4, { px: 80, col: '#ffd23f', hold: 1.0, r: -0.06 }); lNight(c, 0.22); darkness(c, 0.42, [{ x: 360, y: 760, r: 500, k: 0.9 }]); vignette(c, 0.55, 0.18, 0.74);
}
function sPati(c, t) {              // 11.75-15.15 "Tumhara naap sabse aakhir mein hoga."
  const lt = t - TL.cut[6], cam = camAt([[0, ...aimAt(0.6, 340, 700, 0.02)], [3.3, ...aimAt(0.6, 360, 690, 0.22)]], lt), sw = Math.sin(t * 3) * 14;
  view(c, cam, [L_DINE, { d: 0.6, live: (c, t) => { lPati(c, { x: 270, y: 1380, s: 2.7, f: 1, t, eyes: 'normal', blink: false, look: [0.6, 0], mouth: patiMouth(t, 11.78, 15.0), arms: [1.0, 0.9, 0.1, 0.3] });
    const hx = 270 + 2.7 * 0.88 * 82.6, hy = 1380 + 2.7 * -166.7; tapeStrip(c, hx, hy, hx + 24 + sw, hy + 150, hx + 6 + sw * 1.4, hy + 330, 26); } }], t);
  lNight(c, 0.3); darkness(c, 0.36, [{ x: 330, y: 700, r: 500, k: 0.95 }]); vignette(c, 0.5, 0.2, 0.74);
}
function sPlate1(c, t) {            // 15.15-17.45 you look down into a steel plate
  const lt = t - TL.cut[7], cam = camAt([[0, 0, 0, 0.0], [2.3, 0, -10, 0.2]], lt);
  view(c, cam, [{ d: 2, live: (c) => { c.fillStyle = '#5a2a28'; c.fillRect(-900, -700, 2600, 2400); glow(c, 360, 300, 620, 'rgba(150,210,140,0.22)'); } },
    { d: 0, live: (c, t) => { steelPlate(c, 360, 760, 330, 250, (c) => { c.fillStyle = '#7a8488'; c.beginPath(); c.ellipse(360, 790, 210, 130, 0, 0, TAU); c.fill(); }); } }], t);
  hud(c, 'STEEL KI THAALI', 40, 250, { col: '#ffd23f', alpha: span(lt, 0.2, 0.4) }); lNight(c, 0.26); darkness(c, 0.38, [{ x: 360, y: 760, r: 520, k: 0.9 }]); vignette(c, 0.55, 0.18, 0.74);
}
function emptyChair(c, x, y, k = 1) {   // Papa's chair seen from the side: back, seat, legs
  c.save(); c.translate(x, y); c.scale(k, k);
  c.beginPath(); c.roundRect(-70, -300, 40, 300, 10); inked(c, '#6a432c', 6); c.beginPath(); c.roundRect(-70, -300, 150, 36, 10); inked(c, '#7a5238', 5);
  c.beginPath(); c.roundRect(-70, -10, 170, 34, 8); inked(c, '#7a5238', 6); [[-56, 24], [76, 24]].forEach(([lx, ly]) => { c.beginPath(); c.roundRect(lx, ly, 20, 170, 6); inked(c, '#5a3a24', 5); });
  c.restore();
}
function plateFolks(c, t) {         // what the plate shows: you, daughter, Babuji ... and Papa's empty chair
  emptyChair(c, 530, 800, 1.15);
  lHero(c, { x: 115, y: 1010, s: 1.45, f: 1, t, pose: 'sit', eyes: 'scared', blink: false, look: [0.5, 0.3], mouth: 'line', arms: [0.3, 0.3, 0.2, 0.3] });
  lBeti(c, { x: 270, y: 1010, s: 1.4, f: -1, t, pose: 'sit', eyes: 'normal', look: [0.5, 0.3], mouth: 'smile', arms: [0.3, 0.3, 0.2, 0.3] });
  lBabu(c, { x: 400, y: 1010, s: 1.4, f: -1, t, pose: 'sit', eyes: 'tired', look: [0.3, 0.6], mouth: 'line', arms: [0.3, 0.3, 0.2, 0.3] });
}
function sPlate2(c, t) {            // 17.45-20.38 in the plate: you, the girl, Babuji
  const lt = t - TL.cut[8], cam = camAt([[0, 0, 0, 0.0], [2.9, 0, -14, 0.34]], lt);
  view(c, cam, [{ d: 2, live: (c) => { c.fillStyle = '#3d2a24'; c.fillRect(-900, -700, 2600, 2400); } },
    { d: 0, live: (c, t) => steelPlate(c, 360, 720, 340, 330, (c) => { c.fillStyle = '#6f777a'; c.fillRect(0, 700, 720, 400); plateFolks(c, t); }) }], t);
  lNight(c, 0.26); darkness(c, 0.38, [{ x: 360, y: 720, r: 520, k: 0.9 }]); vignette(c, 0.55, 0.18, 0.74);
}
function sChairPlate(c, t) {        // 20.38-21.5 Papa's chair in the plate: empty
  const lt = t - TL.cut[9], cam = camAt([[0, 0, 0, 0.2], [1.1, -160, -6, 0.5]], lt);
  view(c, cam, [{ d: 2, live: (c) => { c.fillStyle = '#3d2a24'; c.fillRect(-900, -700, 2600, 2400); } },
    { d: 0, live: (c, t) => steelPlate(c, 360, 720, 340, 330, (c) => { c.fillStyle = '#6f777a'; c.fillRect(0, 700, 720, 400); plateFolks(c, t); glow(c, 590, 760, 220, 'rgba(255,50,60,0.5)', 0.4 + 0.5 * span(lt, 0.2, 1.0)); }) }], t);
  hud(c, 'PAPA KI KURSI', 40, 250, { col: '#ff6a6a', alpha: span(lt, 0.1, 0.3) }); lNight(c, 0.26); darkness(c, 0.4, [{ x: 400, y: 760, r: 480, k: 0.9 }]); vignette(c, 0.58, 0.16, 0.73);
}
function sScare(c, t) {             // 21.5-22.8 and in the room, he sits there and looks at you
  const S = TL.scare, lt = t - TL.cut[10], lk = lerp(-1, 0.9, ez.inout3(span(t, S - 0.05, S + 0.2))), cam = camAt([[0, 0, 0, 0.0], [0.15, 0, -20, 0.3], [1.3, 0, -24, 0.4]], lt);
  c.save(); shake(c, t, [S + 0.02, S + 0.14], 20, 0.5);
  view(c, cam, [{ d: 2, live: (c) => { c.fillStyle = '#243a28'; c.fillRect(-900, -700, 2600, 2400); glow(c, 360, 560, 520, 'rgba(110,200,110,0.30)'); } }, { d: 0, live: (c, t) => lPati(c, { x: 340, y: 1700, s: 4.1, f: 1, t, eyes: 'void', blink: false, look: [lk, 0], mouth: 'grin', arms: [0.3, 0.3, 0.2, 0.3] }) }], t);
  c.restore(); lNight(c, 0.28); darkness(c, 0.34, [{ x: 360, y: 640, r: 470, k: 1 }]); vignette(c, 0.6, 0.16, 0.72);
}
function sBeti(c, t) {              // 22.8-25.05 "Maa, Papa se darr kyun rahi ho?"
  const lt = t - TL.cut[11], cam = camAt([[0, 0, 0, 0.0], [2.2, 0, -10, 0.2]], lt);
  view(c, cam, [{ d: 2, live: (c) => { c.fillStyle = '#4a6044'; c.fillRect(-900, -700, 2600, 2400); } }, { d: 0, live: (c, t) => lBeti(c, { x: 330, y: 1470, s: 3.1, f: 1, t, eyes: lt > 0.9 ? 'wide' : 'normal', blink: false, look: [0.6, 0], mouth: talk(t, 22.9, 24.9, 14), arms: [0.4, 0.3, 0.2, 0.3] }) }], t);
  lNight(c, 0.3); darkness(c, 0.34, [{ x: 380, y: 680, r: 460, k: 1 }]); vignette(c, 0.5, 0.18, 0.74);
}
function sPati2(c, t) {             // 25.05-28.4 "Dikhta nahin hoon. Par naapta toh hoon." he fades, the tape stays
  const lt = t - TL.cut[12], cam = camAt([[0, 0, 0, 0.02], [3.3, 0, -8, 0.22]], lt), fade = 1 - 0.65 * ez.inout3(span(lt, 0.2, 1.4));
  view(c, cam, [{ d: 2, live: (c) => { c.fillStyle = '#425a3e'; c.fillRect(-900, -700, 2600, 2400); } }, { d: 0, live: (c, t) => { c.save(); c.globalAlpha = fade; lPati(c, { x: 340, y: 1520, s: 3.15, f: -1, t, eyes: 'normal', blink: false, look: [0.8, 0], mouth: patiMouth(t, 25.1, 28.2), arms: [0.4, 0.3, 0.2, 0.3] }); c.restore();
    tapeStrip(c, -40, 1330, 160, 1180 + Math.sin(t * 3) * 20, 400 + Math.sin(t * 3) * 14, 1230, 30); } }], t);
  lNight(c, 0.3); darkness(c, 0.36, [{ x: 330, y: 690, r: 470, k: 1 }]); vignette(c, 0.55, 0.18, 0.73);
}
function keyArt(c, x, y, s, a) {
  c.save(); c.translate(x, y); c.rotate(a); c.scale(s, s); c.beginPath(); c.arc(0, 0, 40, 0, TAU); inked(c, '#d0a441', 6); c.beginPath(); c.arc(0, 0, 16, 0, TAU); c.fillStyle = '#3a2a1e'; c.fill(); c.beginPath(); c.rect(36, -9, 170, 18); inked(c, '#d0a441', 5); c.beginPath(); c.rect(150, 8, 18, 36); inked(c, '#d0a441', 4); c.beginPath(); c.rect(182, 8, 18, 28); inked(c, '#d0a441', 4); c.restore();
}
function sFist(c, t) {              // 28.4-31.2 Babuji's fist shakes around the shop key
  const lt = t - TL.cut[13], cam = camAt([[0, 0, 0, 0.0], [2.8, 0, -6, 0.26]], lt), sh = Math.sin(t * 38) * 4;
  view(c, cam, [{ d: 2, live: (c) => { c.fillStyle = '#2f2a24'; c.fillRect(-900, -700, 2600, 2400); glow(c, 360, 640, 520, 'rgba(232,146,58,0.35)'); } },
    { d: 0, live: (c, t) => { c.save(); c.translate(sh, 0); keyArt(c, 350, 820, 1.0, -Math.PI / 2 - 0.12); c.translate(360, 830); c.beginPath(); c.roundRect(-190, -130, 380, 270, 90); inked(c, L_BABU.skin, 7); for (let i = 0; i < 4; i++) { c.beginPath(); c.roundRect(-176 + i * 92, -170, 84, 110, 40); inked(c, L_BABU.skin, 5); } c.beginPath(); c.moveTo(-340, 200); c.lineTo(-130, 120); stroke2(c, L_BABU.shawl, 120); c.restore(); } }], t);
  lNight(c, 0.26); darkness(c, 0.4, [{ x: 360, y: 760, r: 500, k: 0.9 }]); vignette(c, 0.55, 0.18, 0.74);
}
function sBabujiTalk(c, t) {        // 31.2-35.3 "Bahu, dukaan ki chaabi mere paas hai."
  const lt = t - TL.cut[14], cam = camAt([[0, 0, 0, 0.0], [4.0, 0, -10, 0.22]], lt);
  view(c, cam, [{ d: 2, live: (c) => { c.fillStyle = '#3a4a34'; c.fillRect(-900, -700, 2600, 2400); glow(c, 360, 500, 500, 'rgba(232,146,58,0.3)'); } }, { d: 0, live: (c, t) => lBabu(c, { x: 340, y: 1560, s: 3.2, f: 1, t, eyes: 'tired', blink: false, look: [0.5, 0.5], mouth: talk(t, 31.3, 35.1, 12), arms: [0.4, 0.3, 0.2, 0.3] }) }], t);
  lNight(c, 0.3); darkness(c, 0.4, [{ x: 350, y: 700, r: 460, k: 1 }]); vignette(c, 0.58, 0.18, 0.73);
}
function sQ(c, t) {                 // 35.3-40.9 the choice
  const lt = t - TL.cut[15], cam = camAt([[0, 0, 0, 0], [5.4, 0, -4, 0.06]], lt), half = (x0, fn) => { c.save(); c.beginPath(); c.rect(x0, 0, W / 2, H); c.clip(); fn(c); c.restore(); };
  half(0, (c) => { c.fillStyle = '#3a4a34'; c.fillRect(0, 0, W, H); view(c, cam, [{ d: 0, live: (c, t) => lBabu(c, { x: 170, y: 1300, s: 2.3, f: 1, t, eyes: 'tired', blink: false, look: [0.6, 0.4], mouth: 'line', arms: [0.4, 0.3, 0.2, 0.3] }) }], t); lNight(c, 0.26); });
  half(W / 2, (c) => { c.fillStyle = '#5a4430'; c.fillRect(0, 0, W, H); view(c, cam, [{ d: 0, live: (c, t) => { lHero(c, { x: 560, y: 1300, s: 2.3, f: -1, t, eyes: 'normal', blink: false, look: [-0.6, 0], mouth: 'grit', sweat: true, arms: [0.3, 0.4, 0.2, 0.3] }); keyArt(c, 520, 880, 0.55, 0.4); } }], t); });
  c.beginPath(); c.moveTo(W / 2, -20); c.lineTo(W / 2, H + 20); stroke2(c, '#fff', 8); txt(c, 'KYA KAROGI?', W / 2, 300, { f: TITLE_F(62), c: '#ffd23f', a: 'center', st: INK, sw: 14, s: pop(t, 35.45, 0.3, 2) || 0.001 });
  choiceCards(c, t, 'BABUJI SE|POOCHO', 'DUKAAN|KHOLO', 37.0, 37.65, 1010); vignette(c, 0.4, 0.25, 0.8);
}
function sEnd(c, t) { sm3End(c, t, { t0: TL.cut[16], kicker: 'COMMENT MEIN BATAO', lines: ['KYA KAROGI?', 'BABUJI SE POOCHO', 'YA DUKAAN KHOLO?'], btn: 'PART 3 KAL', bg: (c) => glow(c, W / 2, 640, 460, 'rgba(110,170,90,0.28)') }); }
const SCENES = [sHook1, sHook2, sNames0, sTanvi, sBabuji9, sBlank, sPati, sPlate1, sPlate2, sChairPlate, sScare, sBeti, sPati2, sFist, sBabujiTalk, sQ, sEnd];
const CUTS = TL.cut.slice(1).map((t, i) => (i === 5 ? { t, d: 0.2, type: 'whip', dir: 1 } : { t, d: 0.001 }));
const COVER = { a: 'THAALI MEIN', b: 'PAPA NAHI!', part: 2, series: 'Aakhri Naap', dy: 20, draw: (c) => { c.fillStyle = lg(c, 0, 0, 0, H, [[0, '#2a4a30'], [0.6, '#4f6a3c'], [1, '#c87a30']]); c.fillRect(0, -80, W, H + 160); glow(c, 360, 700, 560, 'rgba(232,146,58,0.5)'); steelPlate(c, 360, 740, 335, 335, (c) => { c.fillStyle = '#6f777a'; c.fillRect(0, 800, 720, 500); emptyChair(c, 590, 880, 1.1); lHero(c, { x: 190, y: 1240, s: 2.9, f: 1, t: 1, eyes: 'scared', blink: false, look: [0.7, 0.2], mouth: 'o', sweat: true, arms: [0.3, 0.3, 0.2, 0.3] }); glow(c, 600, 700, 240, 'rgba(255,50,60,0.45)'); }); } };

function explainer(ctx, t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none'; ctx.globalCompositeOperation = 'source-over';
  if (t < SM3_COVER_T - 0.001) { coverCard(ctx, COVER); return; }
  composite(ctx, t, SCENES, CUTS, (c) => { c.fillStyle = '#000'; c.fillRect(0, 0, W, H); });
  if (t >= TL.scare && t < TL.scare + 0.4) { const r = rng('gl' + Math.floor(t * 30)); for (let i = 0; i < 7; i++) { const y = r() * H, h = 10 + r() * 60; ctx.drawImage(ctx.canvas, 0, y, W, h, (r() - 0.5) * 80, y, W, h); } }
  ctx.setTransform(1, 0, 0, 1, 0, 0); if (t < TL.cut[16]) { ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = 'rgb(12,14,8)'; ctx.fillRect(0, 0, W, H); ctx.globalCompositeOperation = 'source-over'; } grain(ctx, t, 0.04);
  if (t >= TL.scare && t < TL.scare + 0.12) { ctx.fillStyle = '#fff'; ctx.globalAlpha = 0.65 * (1 - span(t, TL.scare, TL.scare + 0.12)); ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
  title(ctx, t); if (t < TL.cut[16]) captions(ctx, t);
}

// =================================== SOUND SCORE ===================================
function scoreSound(k) {
  k = gainKit(k, 1.7); const S = TL.scare;
  k.drone(0.3, 11.75, { note: 'A1', gain: 0.5 }); k.drone(11.75, 20.38, { note: 'E1', gain: 0.62 }); k.drone(20.38, S, { note: 'D1', gain: 0.65 }); k.drone(S + 0.3, TL.D, { note: 'F1', gain: 0.8 });
  k.hiss(0.3, { color: 'pink', dur: 41, filter: 'bandpass', ff: [[0, 300], [20, 460], [40, 340]], q: 0.6, gain: 0.02, a: 1.5, hold: 37, bus: 'amb' });
  k.voice(11.8, { type: 'sawtooth', f: 100, dur: 9.0, gain: 0.011, a: 0.4, filter: 'lowpass', ff: 260, soft: true });            // the tube light hums
  for (let t = 2.5; t < 4.4; t += 0.7) { k.voice(t, { f: [[0, 70], [0.2, 48]], dur: 0.3, gain: 0.3 }); k.voice(t + 0.2, { f: [[0, 64], [0.2, 46]], dur: 0.3, gain: 0.22 }); }   // the tape beats
  for (let t = 6.25; t < 11.5; t += 0.5) k.play('tick', t, { f: 2800, gain: 0.3 });
  k.voice(9.66, { f: [[0, 90], [0.4, 46]], dur: 0.6, gain: 0.26 });
  k.voice(17.5, { f: [[0, 110], [0.5, 60]], dur: 0.7, gain: 0.12, verb: 0.4 });
  k.play('riser', S - 1.5, { dur: 1.45, gain: 0.15 }); k.play('stamp', S, { gain: 0.9 }); k.play('boom', S, { gain: 0.85 }); k.play('glitch', S, { gain: 0.45 });
  k.voice(S, { type: 'sawtooth', f: [[0, 640], [0.1, 2000], [0.5, 1300]], dur: 0.6, gain: 0.1, a: 0.003, filter: 'bandpass', ff: 2100, q: 1.2, verb: 0.3 });
  for (let t = 28.5; t < 31.1; t += 0.3) k.hiss(t, { color: 'white', dur: 0.05, filter: 'highpass', ff: 5200, gain: 0.08 });   // the key rattles
  k.play('pop', 37.0, { f: 620, gain: 0.45 }); k.play('pop', 37.65, { f: 760, gain: 0.45 }); SND.chord(k, TL.cut[16], ['D3', 'F3', 'Ab3'], 0.6, 2.2);
}
