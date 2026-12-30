// =====================================================================================================
// Series L "Aakhri Naap" (APNA engine), Part 1. Horror Toon 2.5D, SM3. Night: sodium orange + sick tube-light green.
// 0-0.2 s = cover frame. The question and "Part 2, kal" are scope short (cut in the long video).
// =====================================================================================================
const TL = { D: 43.3, cut: [0, 3.9, 6.36, 9.4, 11.2, 13.1, 14.6, 16.45, 18.6, 21.6, 23.75, 25.6, 27.8, 31.4, 33.5, 36.5, 38.1, 40.74], scare: 36.55 };
const TITLE = { t: [0.32, 2.6], l1: 'PART 1', l2: 'AAKHRI NAAP' };
// @CAPS
const RULES = [];
const END = null;
// @USE sm3-kit

SAMPLE_CUES.push([0.4, 'graveyard_wind', { gain: 0.11, from: 1.0, dur: 3.4, fadeIn: 0.8, fadeOut: 1.0 }]);
SAMPLE_CUES.push([13.12, 'horror_swish', { gain: 0.3, hitAt: 0.99 }]);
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

// ---------- the pyre (memory, the hook) ----------
function pyreArt(c, t) {
  c.fillStyle = lg(c, 0, -700, 0, 1100, [[0, '#240c10'], [0.55, '#7a2a12'], [1, '#d0702a']]); c.fillRect(-900, -700, 2600, 1800);
  c.fillStyle = '#0e0708'; const R = rng('lpyre'); for (let i = 0; i < 16; i++) { const x = -860 + i * 170 + R() * 60, h = 90 + R() * 170; c.beginPath(); c.moveTo(x, 990); c.lineTo(x + 40, 990 - h); c.lineTo(x + 80, 990); c.fill(); }
  c.fillStyle = '#120a0a'; c.fillRect(-900, 980, 2600, 1300);
  for (let r = 0; r < 4; r++) for (let i = 0; i < 6 - r; i++) { c.beginPath(); c.roundRect(150 + r * 40 + i * 70 + (r % 2) * 20, 990 - r * 34 - 28, 150, 30, 8); inked(c, r % 2 ? '#4a2a18' : '#5a3320', 4); }
  [[0, 130, 330, '#c8301a'], [0, 90, 260, '#f07a1c'], [0, 50, 170, '#ffd23f']].forEach(([_, w, h, col], k) => { for (let j = -2; j <= 2; j++) { const bx = 360 + j * w * 0.8, sw = Math.sin(t * (6 + k * 1.3) + j * 1.7) * 26, hh = h * (1 - Math.abs(j) * 0.18) * (0.88 + 0.12 * Math.sin(t * 9 + j)); c.beginPath(); c.moveTo(bx - w, 900 - k * 18); c.bezierCurveTo(bx - w * 0.9, 900 - hh * 0.55, bx + sw * 0.5, 900 - hh * 0.8, bx + sw, 900 - hh); c.bezierCurveTo(bx + w * 0.3, 900 - hh * 0.6, bx + w * 0.9, 900 - hh * 0.4, bx + w, 900 - k * 18); c.closePath(); c.fillStyle = col; c.fill(); } });
  glow(c, 360, 800, 700, 'rgba(255,140,40,0.55)');
}

// ---------- scenes ----------
function sHook(c, t) {              // 0.2-3.9 the pyre, three years ago (the hero lights it)
  const lt = t - TL.cut[0], cam = camAt([[0, ...aimAt(0.4, 330, 700, 0.05)], [3.9, ...aimAt(0.4, 360, 700, 0.3)]], lt);
  view(c, cam, [{ d: 0.5, live: (c, t) => pyreArt(c, t) }, { d: 0.3, live: (c, t) => { silhouette(c, (x) => lHero(x, { x: 112, y: 1215, s: 2.0, f: 1, t, arms: [1.5, 0.12, 0.2, 0.3] }), '#0a0608', 0.97); glow(c, 300, 840, 120, 'rgba(255,170,60,0.7)'); } }], t);
  darkness(c, 0.28, [{ x: 360, y: 760, r: 560, k: 0.95 }]); vignette(c, 0.5, 0.2, 0.75);
  hud(c, 'TEEN SAAL PEHLE', 40, 250, { col: '#ffd23f', alpha: span(t, 0.5, 0.7) });
}
function sTable(c, t) {             // 3.9-6.36 he sits at the table
  const lt = t - TL.cut[1], cam = camAt([[0, ...aimAt(0.8, 300, 800, 0.1)], [2.46, ...aimAt(0.8, 520, 800, 0.62)]], lt);
  lDineView(c, cam, t, []); lNight(c, 0.3); darkness(c, 0.34, [{ x: toScreen(cam, 0.8, 560, 780)[0], y: toScreen(cam, 0.8, 560, 780)[1], r: 520, k: 0.9 }]); vignette(c, 0.5, 0.2, 0.75);
}
function sCall(c, t) {              // 6.36-9.4 "Tanvi, idhar aa. Tera naap le loon."
  const lt = t - TL.cut[2], cam = camAt([[0, ...aimAt(0.6, 340, 700, 0.02)], [3.0, ...aimAt(0.6, 360, 690, 0.22)]], lt), sw = Math.sin(t * 3) * 14;
  view(c, cam, [L_DINE, { d: 0.6, live: (c, t) => { lPati(c, { x: 270, y: 1380, s: 2.7, f: 1, t, eyes: 'normal', blink: false, look: [0.6, 0], mouth: patiMouth(t, 6.38, 9.2), arms: [1.0, 0.9, 0.1, 0.3] });
    const hx = 270 + 2.7 * 0.88 * 82.6, hy = 1380 + 2.7 * -166.7; tapeStrip(c, hx, hy, hx + 24 + sw, hy + 150, hx + 6 + sw * 1.4, hy + 330, 26); } }], t);
  lNight(c, 0.3); darkness(c, 0.36, [{ x: 330, y: 700, r: 500, k: 0.95 }]); vignette(c, 0.5, 0.2, 0.75);
}
function sBeti(c, t) {              // 9.4-11.2 the daughter laughs and stands
  const lt = t - TL.cut[3], u = ez.out3(span(lt, 0, 0.5)), cam = camAt([[0, ...aimAt(0.6, 330, 720, 0.05)], [1.8, ...aimAt(0.6, 340, 700, 0.2)]], lt);
  view(c, cam, [L_DINE, { d: 0.6, live: (c, t) => lBeti(c, { x: 330, y: 1380 + (1 - u) * 90, s: 2.9, f: 1, t, eyes: 'normal', look: [0.5, 0], mouth: Math.sin(t * 14) > -0.2 ? 'laugh' : 'smile', arms: [0.35, 0.3, 0.2, 0.3] }) }], t);
  lNight(c, 0.3); darkness(c, 0.34, [{ x: 360, y: 700, r: 480, k: 0.95 }]); vignette(c, 0.5, 0.2, 0.75);
}
function sBabuji(c, t) {            // 11.2-13.1 Babuji keeps looking at his plate
  const lt = t - TL.cut[4], cam = camAt([[0, ...aimAt(0.6, 340, 680, 0.0)], [1.9, ...aimAt(0.6, 345, 700, 0.18)]], lt);
  view(c, cam, [L_DINE, { d: 0.6, live: (c, t) => { lBabu(c, { x: 330, y: 1330, s: 2.8, f: 1, t, eyes: 'tired', look: [0.2, 0.9], mouth: 'line', arms: [0.3, 0.3, 0.2, 0.3] }); c.beginPath(); c.rect(-100, 1150, 900, 400); inked(c, '#7a2f2a', 5); plateArt(c, 330, 1170, 250); } }], t);
  lNight(c, 0.32); darkness(c, 0.4, [{ x: 330, y: 720, r: 440, k: 0.9 }]); vignette(c, 0.55, 0.2, 0.74);
}
function sShutter(c, t) {           // 13.1-14.6 the shutter comes down
  const lt = t - TL.cut[5], p = lt < 0.5 ? ez.in3(span(lt, 0, 0.5)) : 1, bounce = lt > 0.5 ? Math.sin((lt - 0.5) * 26) * 10 * Math.max(0, 1 - (lt - 0.5) * 2.2) : 0, cam = camAt([[0, 0, 0, 0.0], [1.5, 0, -6, 0.1]], lt);
  view(c, cam, [{ d: 3, live: (c) => { c.fillStyle = '#0c0a10'; c.fillRect(-900, -700, 2600, 2400); } }, L_SHOP, L_LANE, { d: 1.1, live: (c, t) => { lampPole(c, 600, 980, t);
    const sy = 320 + (640 + bounce) * p; c.save(); c.beginPath(); c.rect(110, 320, 500, 640); c.clip(); c.fillStyle = '#8a8d90'; c.fillRect(104, 320, 512, sy - 320); c.strokeStyle = '#4a4d52'; c.lineWidth = 4; for (let y = 320; y < sy; y += 24) { c.beginPath(); c.moveTo(104, y); c.lineTo(616, y); c.stroke(); } c.fillStyle = 'rgba(0,0,0,0.25)'; c.fillRect(104, sy - 30, 512, 30); c.restore(); c.beginPath(); c.rect(100, sy - 6, 520, 22); inked(c, '#5a5d62', 4); c.beginPath(); c.arc(360, sy + 5, 10, 0, TAU); inked(c, '#d0a441', 3); } }], t);
  if (lt > 0.5) popWord(c, 'DHADD!', 330, 420, t, TL.cut[5] + 0.5, { px: 76, col: '#ffd23f', hold: 0.5, r: -0.1 });
  lNight(c, 0.3); darkness(c, 0.32, [{ x: 640, y: 420, r: 520, k: 0.8 }, { x: 360, y: 660, r: 360, k: 0.5 }]); vignette(c, 0.5, 0.2, 0.76);
}
function sTapeNear(c, t) {          // 14.6-16.45 the rule: the tape creeps toward the girl's shoulder
  const lt = t - TL.cut[6], cam = camAt([[0, 0, 0, 0.0], [1.85, -10, 0, 0.16]], lt), cr = ez.inout3(span(lt, 0.1, 1.7));
  view(c, cam, [{ d: 2, live: (c) => { c.fillStyle = '#4a6044'; c.fillRect(-900, -700, 2600, 2400); glow(c, 360, 200, 520, 'rgba(150,210,140,0.18)'); } },
    { d: 0.5, live: (c, t) => { c.beginPath(); c.roundRect(340, 520, 560, 900, 120); inked(c, L_BETI.jacket, 6); c.beginPath(); c.roundRect(330, 360, 150, 200, 40); inked(c, L_BETI.skin, 5); c.strokeStyle = 'rgba(255,255,255,0.12)'; c.lineWidth = 4; c.beginPath(); c.moveTo(420, 600); c.quadraticCurveTo(480, 760, 470, 980); c.stroke();
      const hx = 40 + cr * 120, hy = 660; c.beginPath(); c.moveTo(-200, 820); c.lineTo(hx - 30, hy + 20); stroke2(c, L_PATI.jacket, 90); c.beginPath(); c.roundRect(hx - 56, hy - 54, 120, 130, 40); inked(c, L_PATI.skin, 6); for (let i = 0; i < 4; i++) { c.beginPath(); c.roundRect(hx + 40 + i * 4, hy - 46 + i * 28, 70, 26, 13); inked(c, L_PATI.skin, 4); }
      tapeStrip(c, hx + 100, hy + 10, hx + 150 + cr * 30, hy + 80 + Math.sin(t * 5) * 8, 330 + cr * 40, 560, 24); } }], t);
  glow(c, 360 + cr * 40, 560, 200, 'rgba(255,60,60,0.35)', cr); lNight(c, 0.3); darkness(c, 0.4, [{ x: 330, y: 650, r: 460, k: 0.9 }]); vignette(c, 0.55, 0.2, 0.74);
  hud(c, 'SHUTTER GIRA = NIYAM', 40, 250, { col: '#ff6a6a', alpha: span(lt, 0.3, 0.5) });
}
function sHeroRule(c, t) {          // 16.45-18.6 you hold your own tape and stare
  const lt = t - TL.cut[7], cam = camAt([[0, 0, 0, 0.02], [2.1, 0, -10, 0.2]], lt);
  view(c, cam, [{ d: 2, live: (c) => { c.fillStyle = '#425a3e'; c.fillRect(-900, -700, 2600, 2400); } }, { d: 0, live: (c, t) => lHero(c, { x: 300, y: 1500, s: 3.05, f: 1, t, eyes: 'scared', blink: false, look: [0.7, 0.2], mouth: 'line', sweat: true, arms: [0.3, 0.4, 0.2, 0.3] }) }], t);
  lNight(c, 0.3); darkness(c, 0.36, [{ x: 400, y: 680, r: 460, k: 1 }]); vignette(c, 0.55, 0.18, 0.73);
}
function sRed(c, t) {               // 18.6-21.6 red numbers: three
  const lt = t - TL.cut[8], cam = camAt([[0, 0, 0, 0.0], [3.0, 0, -8, 0.3]], lt), flick = lt < 0.4 ? 0 : 1;
  view(c, cam, [{ d: 2, live: (c) => { c.fillStyle = '#3a2a1e'; c.fillRect(-900, -700, 2600, 2400); c.strokeStyle = 'rgba(0,0,0,0.25)'; c.lineWidth = 4; for (let y = -300; y < 1700; y += 90) { c.beginPath(); c.moveTo(-900, y); c.quadraticCurveTo(360, y + 20, 1700, y - 8); c.stroke(); } } },
    { d: 0, live: (c, t) => { tapeStrip(c, -300, 700, 360, 560, 1100, 700, 190); c.save(); c.strokeStyle = 'rgba(40,25,10,0.7)'; c.lineWidth = 4; for (let i = -6; i < 16; i++) { c.beginPath(); c.moveTo(-200 + i * 70, 640 + Math.abs(i - 4) * 4); c.lineTo(-200 + i * 70, 690 + Math.abs(i - 4) * 4); c.stroke(); } c.restore();
      const n = ['1', '2', '3']; for (let i = 0; i < 3; i++) { const on = i === 2; if (flick && (on || t > 18.9 + i * 0.25)) redNum(c, n[i], 150 + i * 210, 770, on ? 150 : 86, on ? 1 : 0.6, t); } } }], t);
  popWord(c, 'TEEN', 360, 330, t, 20.97, { px: 92, col: '#ff3347', hold: 0.6, r: -0.06 }); lNight(c, 0.22); darkness(c, 0.36, [{ x: 400, y: 700, r: 520, k: 0.9 }]); vignette(c, 0.55, 0.18, 0.74);
}
function sBetiQ(c, t) {             // 21.6-23.75 "Papa, ye teen kya hai?"
  const lt = t - TL.cut[9], cam = camAt([[0, 0, 0, 0.0], [2.1, 0, -10, 0.2]], lt);
  view(c, cam, [{ d: 2, live: (c) => { c.fillStyle = '#4a6044'; c.fillRect(-900, -700, 2600, 2400); } }, { d: 0, live: (c, t) => lBeti(c, { x: 330, y: 1470, s: 3.1, f: 1, t, eyes: lt > 1 ? 'wide' : 'normal', blink: false, look: [0.6, 0], mouth: talk(t, 21.66, 23.5, 14), arms: [0.4, 0.3, 0.2, 0.3] }) }], t);
  lNight(c, 0.3); darkness(c, 0.34, [{ x: 380, y: 680, r: 460, k: 1 }]); vignette(c, 0.5, 0.18, 0.74);
}
function sPatiA(c, t) {             // 23.75-25.6 "Teen raatein, beta."
  const lt = t - TL.cut[10], cam = camAt([[0, 0, 0, 0.02], [1.85, 0, -8, 0.2]], lt);
  view(c, cam, [{ d: 2, live: (c) => { c.fillStyle = '#425a3e'; c.fillRect(-900, -700, 2600, 2400); } }, { d: 0, live: (c, t) => lPati(c, { x: 340, y: 1520, s: 3.15, f: -1, t, eyes: 'normal', blink: false, look: [0.8, 0], mouth: patiMouth(t, 23.8, 25.3), arms: [0.4, 0.3, 0.2, 0.3] }) }], t);
  lNight(c, 0.3); darkness(c, 0.36, [{ x: 330, y: 690, r: 470, k: 1 }]); vignette(c, 0.55, 0.18, 0.73);
}
function sPatiB(c, t) {             // 25.6-27.8 "Phir tera naap poora." he leans in with the tape
  const lt = t - TL.cut[11], cam = camAt([[0, 0, 0, 0.0], [2.2, 0, -16, 0.34]], lt);
  view(c, cam, [{ d: 2, live: (c) => { c.fillStyle = '#4a6044'; c.fillRect(-900, -700, 2600, 2400); } }, { d: 0, live: (c, t) => { lPati(c, { x: 400, y: 1500, s: 3.5, f: 1, t, eyes: 'normal', blink: false, look: [-0.9, 0], mouth: patiMouth(t, 25.65, 27.6), arms: [0.4, 0.3, 0.2, 0.3] }); tapeStrip(c, -40, 1330, 160, 1180, 360 + Math.sin(t * 3) * 14, 1260, 30); } }], t);
  lNight(c, 0.3); darkness(c, 0.4, [{ x: 400, y: 640, r: 440, k: 1 }]); vignette(c, 0.6, 0.16, 0.72);
}
function lPatiShadow(c, t, k) {     // his shadow on the wall, taller than he is, with scissors
  c.save(); c.translate(250, 1110); c.scale(k, k); silhouette(c, (x) => { lPati(x, { x: 0, y: 0, s: 1.3, f: 1, t, arms: [1.9, 0.5, 0.2, 0.3], eyes: 'normal' }); scissorsArt(x, 118, -300, 0.2 + 0.18 * Math.sin(t * 9), '#050308', 0.7); }, '#050308', 0.88); c.restore();
}
function scissorsArt(c, x, y, ang, open, col = '#050308', s = 1) {
  c.save(); c.translate(x, y); c.rotate(ang); c.scale(s, s); [-1, 1].forEach((sd) => { c.save(); c.rotate(sd * open); c.beginPath(); c.moveTo(-14, 0); c.lineTo(10, 0); c.lineTo(0, -360); c.closePath(); c.fillStyle = col; c.fill(); c.strokeStyle = '#8f9aa0'; c.lineWidth = 3; c.stroke(); c.beginPath(); c.ellipse(sd * -16, 62, 22, 42, 0, 0, TAU); c.strokeStyle = col; c.lineWidth = 15; c.stroke(); c.restore(); }); c.restore();
}
function sShadow(c, t) {            // 27.8-31.4 his shadow grows on the wall
  const lt = t - TL.cut[12], k = lerp(1.7, 2.9, ez.inout3(span(lt, 0.2, 3.2))), cam = camAt([[0, ...aimAt(0.8, 330, 700, 0.0)], [3.6, ...aimAt(0.8, 340, 600, 0.18)]], lt);
  view(c, cam, [{ d: 2.4, live: (c) => { c.fillStyle = '#5a6a44'; c.fillRect(-900, -700, 2600, 2400); glow(c, 600, 950, 760, 'rgba(232,146,58,0.55)'); c.fillStyle = '#2f2420'; c.fillRect(-900, 1010, 2600, 900); } },
    { d: 1.6, live: (c, t) => lPatiShadow(c, t, k) }, { d: 0.6, live: (c, t) => { c.beginPath(); c.rect(380, 1140, 520, 40); inked(c, '#7a2f2a', 5); lPati(c, { x: 640, y: 1320, s: 1.6, f: -1, t, pose: 'sit', eyes: 'normal', blink: false, look: [0.6, 0], mouth: 'smile', arms: [0.45, 0.2, 0.3, 0.2] }); c.beginPath(); c.rect(240, 1180, 700, 120); inked(c, '#7a2f2a', 5); } }], t);
  lNight(c, 0.3); darkness(c, 0.36, [{ x: 620, y: 1000, r: 600, k: 0.9 }, { x: 330, y: 500, r: 420, k: 0.4 }]); vignette(c, 0.55, 0.18, 0.74);
}
function sScissors(c, t) {          // 31.4-33.5 the shadow's scissors snip, his real hands are empty
  const lt = t - TL.cut[13], cam = camAt([[0, 0, 0, 0.02], [2.1, 0, -8, 0.22]], lt), op = 0.1 + 0.2 * Math.abs(Math.sin(t * 8));
  view(c, cam, [{ d: 2, live: (c) => { c.fillStyle = lg(c, 0, -300, 0, 1500, [[0, '#4a5a3c'], [1, '#b87a34']]); c.fillRect(-900, -700, 2600, 2400); } },
    { d: 1.0, live: (c, t) => scissorsArt(c, 350, 1080, 0.15, op, '#050308', 1.6) },
    { d: 0, live: (c, t) => { c.beginPath(); c.rect(-100, 1180, 920, 400); inked(c, '#7a2f2a', 5); [[170, 0.25], [420, -0.2]].forEach(([hx, a]) => { c.save(); c.translate(hx, 1210); c.rotate(a); c.beginPath(); c.roundRect(-70, -30, 140, 100, 36); inked(c, L_PATI.skin, 6); for (let i = 0; i < 4; i++) { c.beginPath(); c.roundRect(-62 + i * 33, -56, 30, 66, 14); inked(c, L_PATI.skin, 4); } c.restore(); }); } }], t);
  if (lt > 0.3) popWord(c, 'KHATAK', 300, 560, t, 31.9, { px: 62, col: '#fff', hold: 0.3, r: -0.1 }); lNight(c, 0.3); darkness(c, 0.4, [{ x: 360, y: 640, r: 520, k: 0.9 }]); vignette(c, 0.55, 0.18, 0.74);
}
function lHandArt(c, x, y, s, scar, a = 1) {   // his LEFT hand flat on the cloth
  c.save(); c.translate(x, y); c.scale(s, s); c.beginPath(); c.moveTo(-340, 80); c.lineTo(-120, 20); stroke2(c, L_PATI.jacket, 120); c.beginPath(); c.roundRect(-150, -80, 300, 190, 70); inked(c, L_PATI.skin, 7);
  [[-110, -150, 0.12], [-35, -190, 0.04], [40, -190, -0.04], [112, -150, -0.12]].forEach(([fx, fy, r]) => { c.save(); c.translate(fx, fy); c.rotate(r); c.beginPath(); c.roundRect(-30, 0, 60, 120, 28); inked(c, L_PATI.skin, 6); c.restore(); }); c.beginPath(); c.roundRect(120, -10, 150, 64, 30); inked(c, L_PATI.skin, 6);
  if (scar > 0) { c.save(); c.globalAlpha = a * scar; c.beginPath(); c.moveTo(-100, -40); c.bezierCurveTo(-40, -90, 40, -50, 90, -70); c.bezierCurveTo(110, -10, 70, 50, 20, 70); c.bezierCurveTo(-30, 90, -90, 40, -100, -40); c.fillStyle = '#9a3a28'; c.fill(); c.strokeStyle = '#6a1a14'; c.lineWidth = 6; c.stroke(); c.strokeStyle = '#d88a6a'; c.lineWidth = 4; c.beginPath(); c.moveTo(-60, -20); c.lineTo(40, -10); c.moveTo(-40, 20); c.lineTo(50, 30); c.stroke(); c.restore(); }
  c.restore();
}
function sHand(c, t) {              // 33.5-36.5 his left hand: where is the burn scar?
  const lt = t - TL.cut[14], cam = camAt([[0, 0, 0, 0.0], [3.0, 0, -6, 0.24]], lt), scar = lt < 1.0 ? 0 : lt < 1.9 ? span(lt, 1.0, 1.15) : 1 - span(lt, 1.9, 2.2);
  view(c, cam, [{ d: 2, live: (c) => { c.fillStyle = '#3a2a22'; c.fillRect(-900, -700, 2600, 2400); glow(c, 360, 640, 520, 'rgba(232,146,58,0.35)'); } }, { d: 0, live: (c, t) => { c.beginPath(); c.rect(-100, 900, 920, 700); inked(c, '#7a2f2a', 5); lHandArt(c, 360, 760, 1.5, scar, 1); } }], t);
  hud(c, lt > 1 && lt < 2.1 ? 'ASLI KISHAN: JALA HAATH' : 'BAAYAN HAATH', 40, 250, { col: lt > 1 && lt < 2.1 ? '#ff6a6a' : '#ffd23f', alpha: span(lt, 0.2, 0.4) });
  lNight(c, 0.28); darkness(c, 0.4, [{ x: 360, y: 700, r: 480, k: 0.9 }]); vignette(c, 0.55, 0.18, 0.74);
}
function sScare(c, t) {             // 36.5-38.1 his face turns to you
  const S = TL.scare, lt = t - TL.cut[15], lk = lerp(-1, 0.9, ez.inout3(span(t, S - 0.1, S + 0.2))), zoom = t < S ? 0 : 0.3, cam = camAt([[0, 0, 0, 0.0], [S - TL.cut[15], 0, -6, 0.1], [S - TL.cut[15] + 0.1, 0, -20, 0.3], [1.6, 0, -24, 0.38]], lt);
  c.save(); shake(c, t, [S + 0.02, S + 0.14], 20, 0.5);
  view(c, cam, [{ d: 2, live: (c) => { c.fillStyle = '#243a28'; c.fillRect(-900, -700, 2600, 2400); glow(c, 360, 560, 520, 'rgba(110,200,110,0.30)'); } }, { d: 0, live: (c, t) => lPati(c, { x: 340, y: 1700, s: 4.1, f: 1, t, eyes: t < S ? 'normal' : 'void', blink: false, look: [lk, 0], mouth: t < S ? 'smile' : 'grin', arms: [0.3, 0.3, 0.2, 0.3] }) }], t);
  c.restore(); lNight(c, 0.28); darkness(c, 0.34, [{ x: 360, y: 640, r: 470, k: 1 }]); vignette(c, 0.6, 0.16, 0.72);
}
function sQ(c, t) {                 // 38.1-40.74 the choice
  const lt = t - TL.cut[16], cam = camAt([[0, 0, 0, 0], [2.6, 0, -4, 0.06]], lt), half = (x0, fn) => { c.save(); c.beginPath(); c.rect(x0, 0, W / 2, H); c.clip(); fn(c); c.restore(); };
  half(0, (c) => { c.fillStyle = '#34503a'; c.fillRect(0, 0, W, H); view(c, cam, [{ d: 0, live: (c, t) => { lHero(c, { x: 150, y: 1260, s: 2.3, f: 1, t, eyes: 'normal', blink: false, look: [0.8, 0], mouth: 'grit', arms: [1.2, 0.5, 0.2, 0.3] }); tapeStrip(c, 250, 1030, 330, 900, 420, 830, 22); } }], t); lNight(c, 0.26); });
  half(W / 2, (c) => { c.fillStyle = '#5a4430'; c.fillRect(0, 0, W, H); view(c, cam, [{ d: 0, live: (c, t) => { lHero(c, { x: 580, y: 1260, s: 2.3, f: -1, t, eyes: 'scared', blink: false, look: [0.6, 0], mouth: 'none', sweat: true, arms: [0.3, 0.4, 0.2, 0.3] }); c.save(); c.translate(580 - 2.3 * 1.22 * 30, 1260 - 2.3 * 216); c.beginPath(); c.roundRect(-34, -24, 84, 70, 30); inked(c, L_HERO.skin, 6); for (let i = 0; i < 3; i++) { c.beginPath(); c.roundRect(-30 + i * 28, -48, 26, 52, 12); inked(c, L_HERO.skin, 4); } c.restore(); } }], t); });
  c.beginPath(); c.moveTo(W / 2, -20); c.lineTo(W / 2, H + 20); stroke2(c, '#fff', 8); txt(c, 'KYA KAROGI?', W / 2, 300, { f: TITLE_F(62), c: '#ffd23f', a: 'center', st: INK, sw: 14, s: pop(t, 38.2, 0.3, 2) || 0.001 });
  choiceCards(c, t, 'FEETA|CHHEENO', 'CHUP|RAHO', 39.1, 39.75, 1010); vignette(c, 0.4, 0.25, 0.8);
}
function sEnd(c, t) { sm3End(c, t, { t0: TL.cut[17], kicker: 'COMMENT MEIN BATAO', lines: ['KYA KAROGI?', 'FEETA CHHEENO', 'YA CHUP?'], btn: 'PART 2 KAL', bg: (c) => glow(c, W / 2, 640, 460, 'rgba(110,170,90,0.28)') }); }
const SCENES = [sHook, sTable, sCall, sBeti, sBabuji, sShutter, sTapeNear, sHeroRule, sRed, sBetiQ, sPatiA, sPatiB, sShadow, sScissors, sHand, sScare, sQ, sEnd];
const CUTS = TL.cut.slice(1).map((t, i) => (i === 4 ? { t, d: 0.2, type: 'whip', dir: 1 } : { t, d: 0.001 }));
const COVER = { a: 'PAPA NAAP', b: 'LE RAHE HAIN!', part: 1, series: 'Aakhri Naap', dy: 20, draw: (c) => { c.fillStyle = lg(c, 0, 0, 0, H, [[0, '#2a4a30'], [0.6, '#4f6a3c'], [1, '#c87a30']]); c.fillRect(0, -80, W, H + 160); glow(c, 360, 700, 560, 'rgba(232,146,58,0.5)'); lPati(c, { x: 330, y: 1700, s: 4.0, f: 1, t: 1, eyes: 'void', blink: false, look: [0.2, 0], mouth: 'grin', arms: [0.3, 0.3, 0.2, 0.3] }); c.save(); c.translate(360, 930); c.rotate(-0.1); tapeStrip(c, -460, 0, 0, 40, 460, 0, 74); redNum(c, '3', 40, 40, 150, 1, 0); c.restore(); } };

function explainer(ctx, t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none'; ctx.globalCompositeOperation = 'source-over';
  if (t < SM3_COVER_T - 0.001) { coverCard(ctx, COVER); return; }
  composite(ctx, t, SCENES, CUTS, (c) => { c.fillStyle = '#000'; c.fillRect(0, 0, W, H); });
  if (t >= TL.scare && t < TL.scare + 0.4) { const r = rng('gl' + Math.floor(t * 30)); for (let i = 0; i < 7; i++) { const y = r() * H, h = 10 + r() * 60; ctx.drawImage(ctx.canvas, 0, y, W, h, (r() - 0.5) * 80, y, W, h); } }
  ctx.setTransform(1, 0, 0, 1, 0, 0); if (t < TL.cut[17]) { ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = 'rgb(12,14,8)'; ctx.fillRect(0, 0, W, H); ctx.globalCompositeOperation = 'source-over'; } grain(ctx, t, 0.04);
  if (t >= TL.scare && t < TL.scare + 0.12) { ctx.fillStyle = '#fff'; ctx.globalAlpha = 0.65 * (1 - span(t, TL.scare, TL.scare + 0.12)); ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
  title(ctx, t); if (t < TL.cut[17]) captions(ctx, t);
}

// =================================== SOUND SCORE ===================================
function scoreSound(k) {
  k = gainKit(k, 1.7); const S = TL.scare;
  k.drone(0.3, 13.1, { note: 'A1', gain: 0.5 }); k.drone(13.1, 27.8, { note: 'E1', gain: 0.62 }); k.drone(27.8, S, { note: 'D1', gain: 0.65 }); k.drone(S + 0.3, TL.D, { note: 'F1', gain: 0.8 });
  k.hiss(0.3, { color: 'pink', dur: 41, filter: 'bandpass', ff: [[0, 300], [20, 460], [40, 340]], q: 0.6, gain: 0.02, a: 1.5, hold: 37, bus: 'amb' });
  k.voice(3.95, { type: 'sawtooth', f: 100, dur: 9.0, gain: 0.011, a: 0.4, filter: 'lowpass', ff: 260, soft: true });            // the tube light hums
  for (let t = 1.2; t < 3.8; t += 0.16) k.hiss(t, { color: 'brown', dur: 0.1, filter: 'lowpass', ff: 1400, gain: 0.05, soft: true });   // the pyre crackles
  k.voice(13.2, { f: [[0, 120], [0.3, 40]], dur: 0.5, gain: 0.34 }); k.hiss(13.15, { color: 'white', dur: 0.4, filter: 'bandpass', ff: 3200, q: 0.8, gain: 0.12 });
  for (let t = 15.2; t < 16.3; t += 0.2) k.play('tick', t, { f: 2600, gain: 0.3 });
  for (let t = 18.65; t < 21.0; t += 0.5) k.play('tick', t, { f: 3000, gain: 0.35 });
  k.voice(20.97, { f: [[0, 90], [0.4, 46]], dur: 0.6, gain: 0.26 });
  for (let t = 31.6; t < 33.4; t += 0.24) { k.hiss(t, { color: 'white', dur: 0.06, filter: 'highpass', ff: 5200, gain: 0.14 }); k.voice(t + 0.02, { type: 'triangle', f: 3200, dur: 0.04, gain: 0.04 }); }
  k.voice(34.5, { f: [[0, 110], [0.5, 60]], dur: 0.7, gain: 0.12, verb: 0.4 });
  k.play('riser', S - 1.5, { dur: 1.45, gain: 0.15 }); k.play('stamp', S, { gain: 0.9 }); k.play('boom', S, { gain: 0.85 }); k.play('glitch', S, { gain: 0.45 });
  k.voice(S, { type: 'sawtooth', f: [[0, 640], [0.1, 2000], [0.5, 1300]], dur: 0.6, gain: 0.1, a: 0.003, filter: 'bandpass', ff: 2100, q: 1.2, verb: 0.3 });
  k.play('pop', 39.1, { f: 620, gain: 0.45 }); k.play('pop', 39.75, { f: 760, gain: 0.45 }); SND.chord(k, TL.cut[17], ['D3', 'F3', 'Ab3'], 0.6, 2.2);
}
