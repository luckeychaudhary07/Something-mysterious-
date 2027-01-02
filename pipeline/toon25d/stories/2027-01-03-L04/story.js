// =====================================================================================================
// Series L "Aakhri Naap" (APNA engine), Part 4: twenty years on credit. Horror Toon 2.5D, SM3. Night: sodium orange + sick tube-light green.
// times come from caps.json (voice 40.12 s). 0-0.2 s = cover frame. Opening (0-5.6) has 3 versions (N, A, B), all the same length.
// Scope short: opening, the question, "Part 5, kal".
// =====================================================================================================
const TL = { D: 42.8, cut: [0, 2.9, 5.6, 9.4, 11.45, 14.3, 18.2, 22.5, 25.5, 28.45, 31.05, 36.1, 40.15], scare: 28.45 };
const TITLE = { t: [0.32, 2.6], l1: 'PART 4', l2: 'AAKHRI NAAP' };
// @CAPS
const RULES = [];
const END = null;
// @OPEN
// @USE sm3-kit

SAMPLE_CUES.push([0.4, 'graveyard_wind', { gain: 0.11, from: 1.0, dur: 3.4, fadeIn: 0.8, fadeOut: 1.0 }]);
SAMPLE_CUES.push([5.61, 'horror_swish', { gain: 0.3, hitAt: 0.99 }]);
SAMPLE_CUES.push([TL.scare, 'hit_drum', { gain: 0.75, hitAt: 0.03 }]);
SAMPLE_CUES.push([31.0, 'graveyard_wind', { gain: 0.1, from: 5.0, dur: 4.0, fadeIn: 0.5, fadeOut: 1.2 }]);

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
function keyArt(c, x, y, s, a) {
  c.save(); c.translate(x, y); c.rotate(a); c.scale(s, s); c.beginPath(); c.arc(0, 0, 40, 0, TAU); inked(c, '#d0a441', 6); c.beginPath(); c.arc(0, 0, 16, 0, TAU); c.fillStyle = '#3a2a1e'; c.fill(); c.beginPath(); c.rect(36, -9, 170, 18); inked(c, '#d0a441', 5); c.beginPath(); c.rect(150, 8, 18, 36); inked(c, '#d0a441', 4); c.beginPath(); c.rect(182, 8, 18, 28); inked(c, '#d0a441', 4); c.restore();
}

// ---------- new in part 3: stairwell, shop inside with three white kurtas, sewing machine ----------
function stairArt(c) {                                    // stairwell wall (green) with a flight of stairs going up to the right, bare orange bulb
  c.fillStyle = '#3b4c38'; c.fillRect(-900, -700, 2600, 2400); c.fillStyle = 'rgba(0,0,0,0.10)'; for (let x = -900; x < 1700; x += 110) c.fillRect(x, -700, 6, 2400);
  c.fillStyle = '#2a2a24'; c.beginPath(); c.moveTo(-900, 1500); c.lineTo(-900, 2300); c.lineTo(1700, 2300); c.lineTo(1700, 200); c.lineTo(1500, 200); c.closePath(); c.fill();
  for (let i = 0; i < 9; i++) { const x0 = -200 + i * 150, y0 = 1400 - i * 120; c.beginPath(); c.rect(x0, y0, 160, 40); inked(c, i % 2 ? '#6a6a60' : '#5a5a52', 4); c.beginPath(); c.rect(x0, y0 + 40, 160, 90); c.fillStyle = '#3a3a34'; c.fill(); }
  c.beginPath(); c.moveTo(-200, 1170); c.lineTo(1300, 90); c.lineTo(1300, 150); c.lineTo(-200, 1240); c.closePath(); c.fillStyle = '#7a4a2a'; c.fill(); c.strokeStyle = INK; c.lineWidth = 6; c.stroke();   // banister
}
const L_STAIR = { d: 1.5, cache: ['l_stair', -900, -700, 1700, 2300, stairArt] };
function kurtaArt(c, x, y, s, o = {}) {                   // white kurta on a hanger; (x,y) = hook
  c.save(); c.translate(x, y); c.scale(s, s); const sw = o.sway || 0; c.rotate(sw);
  c.beginPath(); c.moveTo(0, 0); c.lineTo(0, 26); stroke2(c, '#8a8a80', 6);
  c.beginPath(); c.moveTo(-90, 70); c.lineTo(0, 26); c.lineTo(90, 70); stroke2(c, '#9a8a6a', 8);
  c.beginPath(); c.moveTo(-36, 70); c.lineTo(-100, 96); c.lineTo(-210, 236); c.lineTo(-170, 270); c.lineTo(-92, 190); c.lineTo(-86, 620); c.lineTo(86, 620); c.lineTo(92, 190); c.lineTo(170, 270); c.lineTo(210, 236); c.lineTo(100, 96); c.lineTo(36, 70); c.quadraticCurveTo(0, 104, -36, 70); c.closePath(); inked(c, o.col || '#ecebe0', 5);
  c.beginPath(); c.moveTo(-36, 70); c.quadraticCurveTo(0, 104, 36, 70); c.lineTo(0, 290); c.closePath(); c.fillStyle = 'rgba(0,0,0,0.06)'; c.fill();
  c.strokeStyle = 'rgba(60,60,40,0.35)'; c.lineWidth = 3; for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(-70 + i * 28, 300 + (i % 2) * 20); c.lineTo(-64 + i * 28, 600); c.stroke(); }
  if (o.tag) { c.save(); c.translate(48, 120); c.rotate(0.15 + Math.sin((o.t || 0) * 3 + x) * 0.08); c.beginPath(); c.moveTo(-48, -44); c.lineTo(-4, 0); c.strokeStyle = '#d8d0b0'; c.lineWidth = 3; c.stroke(); c.beginPath(); c.rect(-4, 0, 72, 96); inked(c, '#efe4b8', 4); txt(c, o.tag, 32, 40, { f: MONO(17), c: '#3a1a10', a: 'center' }); if (o.tag2) txt(c, o.tag2, 32, 72, { f: MONO(15), c: '#b02a3c', a: 'center' }); c.restore(); }
  c.restore();
}
function machineArt(c, x, y, s, t, run) {                 // old Singer-style machine with a green lamp
  c.save(); c.translate(x, y); c.scale(s, s); const n = run ? Math.sin(t * 46) : 0;
  c.beginPath(); c.roundRect(-230, 120, 560, 70, 14); inked(c, '#5a3a22', 6);                         // table
  c.beginPath(); c.moveTo(-200, 120); c.lineTo(-200, -40); c.quadraticCurveTo(-200, -140, -100, -140); c.lineTo(230, -140); c.quadraticCurveTo(300, -140, 300, -60); c.lineTo(300, 120); c.closePath(); inked(c, '#1e1e1e', 6);
  c.beginPath(); c.rect(-60, -60, 230, 16); c.fillStyle = '#d0a441'; c.fill();
  c.beginPath(); c.rect(240, -40, 40, 150); inked(c, '#1a1a1a', 5); c.beginPath(); c.arc(-120, 30, 56, 0, TAU); inked(c, '#2a2a2a', 5); c.save(); c.translate(-120, 30); c.rotate(run ? t * 14 : 0); c.beginPath(); c.moveTo(-50, 0); c.lineTo(50, 0); c.moveTo(0, -50); c.lineTo(0, 50); c.strokeStyle = '#8a8a80'; c.lineWidth = 6; c.stroke(); c.restore();
  c.beginPath(); c.rect(246, -20, 28, 90); c.fillStyle = '#d0a441'; c.fill();
  c.beginPath(); c.rect(250, 70, 20, 50 + n * 22); inked(c, '#b8bcc0', 3);                              // needle bar
  c.beginPath(); c.moveTo(260, 120 + n * 22); c.lineTo(260, 150 + n * 22); stroke2(c, '#e8e8e8', 3);      // needle
  c.beginPath(); c.moveTo(-40, -140); c.lineTo(-40, -230); c.quadraticCurveTo(-40, -290, 40, -290); stroke2(c, '#2a2a2a', 12);   // lamp arm
  c.beginPath(); c.ellipse(60, -280, 56, 26, 0.1, 0, TAU); inked(c, '#3a7a4a', 5); glow(c, 70, -240, 340, 'rgba(110,220,130,0.55)', 0.8 + 0.2 * Math.sin(t * 9)); c.restore();
}
function shopInArt(c) {                                    // inside of the shop: back wall, pegboard, rail, floor
  c.fillStyle = '#4a4a38'; c.fillRect(-900, -700, 2600, 1700); c.fillStyle = 'rgba(0,0,0,0.10)'; const R = rng('lshopin'); for (let i = 0; i < 70; i++) { c.beginPath(); c.ellipse(-880 + R() * 2560, -650 + R() * 1500, 30 + R() * 60, 10 + R() * 20, 0, 0, TAU); c.fill(); }
  c.fillStyle = '#6a5a3a'; c.fillRect(-900, 60, 2600, 24); c.fillStyle = INK; c.fillRect(-900, 56, 2600, 5); c.fillStyle = '#1e1a16'; c.fillRect(-900, 1000, 2600, 1400); c.fillStyle = INK; c.fillRect(-900, 996, 2600, 6);
  c.fillStyle = '#7a5a36'; for (let x = -900; x < 1700; x += 95) c.fillRect(x, 1002, 5, 1400);
  c.beginPath(); c.rect(560, 150, 130, 190); inked(c, '#d8d0b0', 4); txt(c, 'KISHAN', 625, 200, { f: MONO(22), c: '#7a2a20', a: 'center' }); txt(c, 'TAILORS', 625, 230, { f: MONO(22), c: '#7a2a20', a: 'center' });
  c.beginPath(); c.rect(-40, 130, 200, 16); inked(c, '#e6f0d0', 3); glow(c, 60, 140, 520, 'rgba(150,210,140,0.32)');
}
const L_SHOPIN = { d: 1.6, cache: ['l_shopin', -900, -700, 1700, 2300, shopInArt] };
function tagCard(c, cx, cy, s, name, sub, o = {}) {        // big paper tag
  c.save(); c.translate(cx, cy); c.rotate(o.rot || 0); c.scale(s, s);
  c.beginPath(); c.moveTo(0, -330); c.quadraticCurveTo(-30, -250, 0, -190); stroke2(c, '#d8d0b0', 6);
  c.beginPath(); c.roundRect(-150, -190, 300, 400, 10); inked(c, '#efe4b8', 7); c.beginPath(); c.arc(0, -160, 14, 0, TAU); c.fillStyle = '#2a2a24'; c.fill();
  txt(c, name, 0, -30, { f: TITLE_F(o.px || 62), c: '#3a1a10', a: 'center' }); if (sub) txt(c, sub, 0, 80, { f: MONO(o.spx || 40), c: o.subc || '#b02a3c', a: 'center' });
  c.restore();
}
function clothBack(c, col = '#b9bcab') { c.fillStyle = col; c.fillRect(-900, -700, 2600, 2400); c.strokeStyle = 'rgba(60,60,40,0.22)'; c.lineWidth = 3; for (let x = -900; x < 1700; x += 34) { c.beginPath(); c.moveTo(x, -700); c.lineTo(x + 6, 1700); c.stroke(); } }


// ---------- new in part 4: match, flames, fire flashback, kneeling silhouette, scissors ----------
function flameArt(c, x, y, h, w, t, o = {}) {              // layered teardrop flame, base at (x,y)
  const hue = o.blue ? [['#2a7a6a', 1], ['#8fe0c8', 0.7], ['#eafff6', 0.4]] : [['#e8501a', 1], ['#f6a020', 0.75], ['#fff2a0', 0.42]];
  hue.forEach(([col, k], i) => { const fl = 1 + 0.12 * Math.sin(t * 17 + i * 2 + (o.seed || 0)) + 0.06 * Math.sin(t * 31 + i), sw = Math.sin(t * 11 + i + (o.seed || 0)) * w * 0.18;
    c.beginPath(); c.moveTo(x - w * k, y); c.quadraticCurveTo(x - w * k * 0.9, y - h * k * 0.5 * fl, x + sw, y - h * k * fl); c.quadraticCurveTo(x + w * k * 0.9, y - h * k * 0.5 * fl, x + w * k, y); c.closePath(); c.fillStyle = col; c.fill(); });
}
function matchArt(c, x, y, t, o = {}) {                    // hand + match, the match head at (x,y)
  c.save(); c.translate(x, y); c.rotate(-0.5);
  c.beginPath(); c.roundRect(0, -7, 260, 14, 5); inked(c, '#d8b070', 4); c.beginPath(); c.arc(0, 0, 14, 0, TAU); inked(c, '#8a1a10', 3); c.restore();
  c.save(); c.translate(x + 230, y + 120); c.beginPath(); c.roundRect(0, -60, 340, 150, 60); inked(c, L_HERO.skin, 7); [[-10, -60, -0.5], [20, -30, -0.6]].forEach(([fx, fy, r]) => { c.save(); c.translate(fx, fy); c.rotate(r); c.beginPath(); c.roundRect(-20, -36, 40, 86, 20); inked(c, L_HERO.skin, 6); c.restore(); }); c.restore();
  if (!o.noFlame) { flameArt(c, x - 6, y - 4, (o.h || 120), (o.w || 34), t, { blue: o.blue }); glow(c, x - 6, y - (o.h || 120) * 0.4, (o.h || 120) * 2.4, 'rgba(255,170,60,0.55)', o.ga == null ? 1 : o.ga); }
}
function fireBack(c, t) {                                   // burning shop interior
  c.fillStyle = '#2a0f08'; c.fillRect(-900, -700, 2600, 2400); glow(c, 360, 900, 900, 'rgba(255,90,20,0.55)', 0.8 + 0.2 * Math.sin(t * 13));
  for (let i = -6; i < 14; i++) flameArt(c, -200 + i * 90, 1250 + Math.sin(i * 3) * 40, 420 + 120 * Math.sin(i * 1.7 + t * 4), 80, t, { seed: i });
}
function jamShutter(c, t, drop) {                           // shutter stuck half way
  const y0 = 200 + 0 * drop; c.fillStyle = '#7a7a76'; c.fillRect(-100, -100, 940, y0 + 560); c.strokeStyle = 'rgba(0,0,0,0.45)'; c.lineWidth = 5; for (let y = -100; y < y0 + 460; y += 38) { c.beginPath(); c.moveTo(-100, y); c.lineTo(840, y); c.stroke(); }
  c.fillStyle = INK; c.fillRect(-100, y0 + 452, 940, 16); c.beginPath(); c.moveTo(160, y0 + 452); c.lineTo(300, y0 + 330); c.lineTo(420, y0 + 452); c.fillStyle = '#4a4a46'; c.fill();
}
function kneelSil(c, x, y, s, t) {                          // kneeling dark figure, hands up to the tape
  c.save(); c.translate(x, y); c.scale(s, s); const up = Math.sin(t * 3) * 6; c.fillStyle = '#0d0907';
  c.beginPath(); c.ellipse(0, -90, 70, 100, 0, 0, TAU); c.fill(); c.beginPath(); c.ellipse(-50, -10, 90, 36, 0, 0, TAU); c.fill(); c.beginPath(); c.arc(10, -230 + up, 46, 0, TAU); c.fill();
  c.lineWidth = 34; c.lineCap = 'round'; c.strokeStyle = '#0d0907'; c.beginPath(); c.moveTo(30, -160); c.lineTo(120, -180 + up); c.lineTo(190, -250 + up); c.stroke(); c.beginPath(); c.moveTo(-10, -150); c.lineTo(90, -200 + up); c.lineTo(160, -280 + up); c.stroke(); c.restore();
}
function scissorsArt(c, x, y, s, open) {
  c.save(); c.translate(x, y); c.rotate(Math.PI); c.scale(s, s); [[-1, '#c8ccd0'], [1, '#aeb2b8']].forEach(([d, col]) => { c.save(); c.rotate(d * open); c.beginPath(); c.moveTo(0, 0); c.lineTo(d * 16, -240); c.lineTo(-d * 10, -240); c.closePath(); inked(c, col, 5); c.beginPath(); c.ellipse(-d * 30, 90, 36, 52, d * 0.2, 0, TAU); inked(c, '#b02a3c', 6); c.restore(); }); c.restore();
}
const ferr = (c) => { c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = 'rgba(255,150,80,0.32)'; c.fillRect(0, 0, W, H); c.restore(); };

function sMatch(c, t) {               // 0-2.9 you strike a match next to Tanvi's white kurta
  const lt = t - TL.cut[0], cam = camAt([[0, 0, 0, 0.0], [2.9, -10, -12, 0.2]], lt);
  view(c, cam, [L_SHOPIN, { d: 0.5, live: (c, t) => { kurtaArt(c, 400, 40, 1.75, { t, tag: 'TANVI', sway: Math.sin(t * 2) * 0.02 }); matchArt(c, 300 + Math.sin(t * 40) * 1.5, 1040, t, { h: 96 + 24 * span(lt, 0.3, 0.7), w: 30, ga: span(lt, 0.2, 0.6) }); glow(c, 400, 900, 520, 'rgba(255,160,60,0.45)', span(lt, 0.3, 0.9)); } }], t);
  lNight(c, 0.26); darkness(c, 0.36, [{ x: 360, y: 760, r: 560, k: 0.9 }]); vignette(c, 0.55, 0.18, 0.74);
  resultBar(c, t, { A: 'KURTA JALAO', B: 'FEETE SE BAAT' });
}
function sNoLau(c, t) {               // 2.9-5.6 the flame touches the cloth, shrinks, and will not sit
  const lt = t - TL.cut[1], cam = camAt([[0, 0, 0, 0.0], [2.7, 0, -20, 0.5]], lt), k = span(lt, 0.7, 2.0);
  view(c, cam, [{ d: 2, live: (c) => { clothBack(c, '#d4d4c4'); } }, { d: 0, live: (c, t) => { c.save(); c.translate(0, 0); matchArt(c, 270 + 90 * span(lt, 0, 0.5), 960, t, { h: lerp(150, 26, k), w: lerp(40, 14, k), blue: k > 0.5, ga: 1 - 0.6 * k }); c.restore(); } }], t);
  popWord(c, 'LAU NAHIN', 360, 330, t, 3.7, { px: 86, col: '#ffd23f', hold: 1.3, r: -0.05 }); lNight(c, 0.22); darkness(c, 0.34, [{ x: 330, y: 900, r: 560, k: 0.9 }]); vignette(c, 0.55, 0.18, 0.74);
}
function sTape(c, t) {                // 5.6-9.4 Tanvi's number drops from 3 to 2
  const lt = t - TL.cut[2], cam = camAt([[0, 0, 0, 0.0], [3.8, 10, -8, 0.16]], lt), sw = t >= 8.3;
  tapeScene(c, t, cam, { draw: (c, t) => { [[120, 'TANVI'], [360, 'BABUJI'], [600, 'TUM']].forEach(([x, n]) => txt(c, n, x, 668, { f: TITLE_F(34), c: '#3a1a10', a: 'center' }));
    const p = sw ? 1 + 0.5 * Math.max(0, 1 - (t - 8.3) * 3) : 1; redNum(c, sw ? '2' : '3', 120, 800, 118 * p, 1, t); redNum(c, '9', 360, 800, 118, 0.9, t); redNum(c, '?', 600, 800, 118, 0.55, t);
    if (sw) { c.save(); c.globalAlpha = Math.max(0, 1 - (t - 8.3) * 2.2); c.fillStyle = '#ff3347'; c.fillRect(-900, -700, 2600, 2400); c.restore(); } } });
  popWord(c, 'EK GHAT GAYA', 360, 260, t, 6.6, { px: 66, col: '#ff3347', hold: 1.2, r: -0.04 }); lNight(c, 0.24); darkness(c, 0.36, [{ x: 330, y: 760, r: 620, k: 0.9 }]); vignette(c, 0.55, 0.18, 0.74);
}
function sPati1(c, t) {               // 9.4-11.45 "Jalao, tab bhi naapega."
  const lt = t - TL.cut[3], cam = camAt([[0, 0, 0, 0.0], [2.05, 0, -10, 0.24]], lt);
  view(c, cam, [{ d: 2, live: (c) => { c.fillStyle = '#3a4a34'; c.fillRect(-900, -700, 2600, 2400); glow(c, 360, 500, 500, 'rgba(232,146,58,0.3)'); } }, { d: 0, live: (c, t) => lPati(c, { x: 350, y: 1580, s: 3.3, f: 1, t, eyes: 'normal', blink: false, look: [0.5, 0.2], mouth: patiMouth(t, 9.5, 11.4), arms: [0.4, 0.3, 0.2, 0.3] }) }], t);
  lNight(c, 0.3); darkness(c, 0.38, [{ x: 350, y: 720, r: 460, k: 1 }]); vignette(c, 0.58, 0.18, 0.73);
}
function sPati2(c, t) {               // 11.45-14.3 "Maine isi se bees saal udhaar liye the."
  const lt = t - TL.cut[4], cam = camAt([[0, 0, 0, 0.0], [2.85, -10, -8, 0.14]], lt);
  view(c, cam, [L_SHOPIN, { d: 0.6, live: (c, t) => { machineArt(c, 620, 1250, 0.8, t, false); lPati(c, { x: 250, y: 1300, s: 2.2, f: 1, t, eyes: 'normal', blink: false, look: [0.8, 0.3], mouth: patiMouth(t, 11.5, 14.2), arms: [1.2, 0.5, 0.2, 0.3] }); tapeStrip(c, 330, 900, 460, 760 + Math.sin(t * 3) * 20, 700, 1050, 30); redNum(c, '20', 560, 960, 110, 0.5 + 0.5 * span(lt, 0.8, 1.6), t); } }], t);
  lNight(c, 0.28); darkness(c, 0.36, [{ x: 330, y: 760, r: 560, k: 0.9 }]); vignette(c, 0.55, 0.18, 0.74);
}
function sFire(c, t) {                // 14.3-18.2 the night of the fire: the shutter is jammed
  const lt = t - TL.cut[5], cam = camAt([[0, 0, 0, 0.0], [3.9, 14, -10, 0.2]], lt);
  view(c, cam, [{ d: 2, live: (c, t) => fireBack(c, t) }, { d: 0.5, live: (c, t) => { jamShutter(c, t, 0); lPati(c, { x: 200, y: 1250, s: 2.1, f: 1, t, eyes: 'scared', blink: false, look: [0.9, -0.3], mouth: 'o', arms: [1.6, 0.6, 0.3, 0.3] }); [[80, 1290], [560, 1290], [330, 1310]].forEach(([fx, fy], i) => flameArt(c, fx, fy, 360 + 60 * Math.sin(t * 5 + i), 70, t, { seed: i + 3 })); } }], t);
  popWord(c, 'AAG WALI RAAT', 360, 300, t, 14.6, { px: 66, col: '#ffd23f', hold: 1.4, r: -0.04 }); darkness(c, 0.25, [{ x: 360, y: 760, r: 640, k: 0.8 }]); vignette(c, 0.55, 0.18, 0.74);
}
function sBeg(c, t) {                 // 18.2-22.5 he kneels and asks the tape for twenty years
  const lt = t - TL.cut[6], cam = camAt([[0, 0, 0, 0.0], [4.3, -6, -12, 0.3]], lt);
  view(c, cam, [{ d: 2, live: (c, t) => { fireBack(c, t); } }, { d: 0.4, live: (c, t) => { c.fillStyle = 'rgba(0,0,0,0.3)'; c.fillRect(-900, 1100, 2600, 1200); tapeCoil(c, 470, 780, 3.6); redNum(c, '20', 470, 930, 150, 0.95, t); tapeStrip(c, 470, 720, 470 + Math.sin(t * 3) * 40, 520, 470, 330, 34); kneelSil(c, 150, 1260, 1.7, t); } }], t);
  popWord(c, 'BEES SAAL', 360, 300, t, 20.2, { px: 92, col: '#ff3347', hold: 1.6, r: -0.05 }); darkness(c, 0.3, [{ x: 430, y: 720, r: 560, k: 0.8 }]); vignette(c, 0.55, 0.18, 0.74);
}
function sInterest(c, t) {            // 22.5-25.5 the interest: everybody's days
  const lt = t - TL.cut[7], cam = camAt([[0, 0, 0, 0.0], [3.0, 8, 0, 0.14]], lt);
  view(c, cam, [{ d: 2, live: (c) => { clothBack(c, '#9fa392'); } }, { d: 0, live: (c, t) => { [[120, 'TANVI', '2'], [360, 'BABUJI', '9'], [600, 'TUM', '?']].forEach(([x, n, d], i) => { const dr = Math.sin(t * 6 + i * 2) * 5; tagCard(c, x, 860 + dr, 0.72, n, d, { rot: Math.sin(t * 4 + i) * 0.05, px: n.length > 5 ? 40 : 56, spx: 70 }); }); for (let i = 0; i < 16; i++) { const R = rng('ldays' + i), x = 80 + R() * 560, y = 700 - ((t * 120 + i * 90) % 700); txt(c, 'DIN', x, y + 500, { f: MONO(22), c: 'rgba(255,50,70,0.8)', a: 'center' }); } } }], t);
  hud(c, 'BYAAJ', 40, 250, { col: '#ff3347', alpha: span(lt, 0.2, 0.4) }); lNight(c, 0.26); darkness(c, 0.4, [{ x: 360, y: 780, r: 540, k: 0.9 }]); vignette(c, 0.55, 0.18, 0.74);
}
function sMelt(c, t) {                // 25.5-28.45 his face melts into the numbers of the tape
  const lt = t - TL.cut[8], cam = camAt([[0, 0, 0, 0.0], [2.95, 0, -14, 0.28]], lt), k = span(lt, 0.4, 2.6);
  view(c, cam, [{ d: 2, live: (c) => { c.fillStyle = '#34463a'; c.fillRect(-900, -700, 2600, 2400); glow(c, 360, 500, 500, 'rgba(232,146,58,0.28)'); } }, { d: 0, live: (c, t) => { lPati(c, { x: 350, y: 1600, s: 3.4, f: 1, t, eyes: 'normal', blink: false, look: [0.5, 0.3], mouth: 'smile', arms: [0.4, 0.3, 0.2, 0.3] });
    for (let r = 0; r < 26; r++) for (let q = 0; q < 9; q++) { const R = rng('lm' + r + '_' + q), a = k * (0.2 + 0.8 * R()) * (r / 26 < k + 0.15 ? 1 : 0.2); if (a < 0.08) continue; const ch = String(Math.floor(((t * 9 + R() * 10) % 10))); txt(c, ch, 40 + q * 80, 160 + r * 42 + (k * 20), { f: MONO(34), c: `rgba(255,50,70,${a})`, a: 'center' }); } } }], t);
  lNight(c, 0.28); darkness(c, 0.34, [{ x: 350, y: 720, r: 480, k: 1 }]); vignette(c, 0.58, 0.18, 0.73);
}
function sScare(c, t) {               // 28.45-31.05 two zeros where the eyes were
  const S = TL.scare, lt = t - TL.cut[9], push = ez.inout3(span(t, S - 0.05, S + 0.25));
  c.save(); shake(c, t, [S + 0.02, S + 0.14], 22, 0.5);
  const cam = camAt([[0, 0, 0, 0.0], [0.15, 0, -20, 0.2], [2.6, 0, -26, 0.32]], lt);
  view(c, cam, [{ d: 2, live: (c) => { c.fillStyle = '#263a2a'; c.fillRect(-900, -700, 2600, 2400); glow(c, 360, 700, 560, 'rgba(255,50,60,0.34)', push); } }, { d: 0, live: (c, t) => { c.save(); c.translate(360, 720); c.scale(1 + 0.1 * push, 1 + 0.1 * push);
    c.beginPath(); c.ellipse(0, 0, 230, 320, 0, 0, TAU); inked(c, '#c9b79a', 9); c.beginPath(); c.moveTo(-95, 130); c.quadraticCurveTo(0, 100, 95, 130); c.quadraticCurveTo(0, 168, -95, 130); c.closePath(); c.fillStyle = '#232022'; c.fill();
    [-86, 86].forEach((ex, i) => { c.beginPath(); c.ellipse(ex, -60, 58, 70, 0, 0, TAU); c.fillStyle = '#0a0606'; c.fill(); const fl = 0.75 + 0.25 * Math.sin(t * 23 + i); glow(c, ex, -60, 130, 'rgba(255,40,50,0.8)', fl * push); txt(c, '0', ex, -22, { f: TITLE_F(130), c: '#ff3347', a: 'center', st: '#2a0408', sw: 8, alpha: 0.3 + 0.7 * push }); });
    c.beginPath(); c.moveTo(-80, 205); c.quadraticCurveTo(0, 240, 80, 205); c.strokeStyle = '#3a2a22'; c.lineWidth = 7; c.stroke();
    tapeStrip(c, -260, 330, 0, 380, 260, 330, 26); c.restore(); } }], t);
  c.restore(); lNight(c, 0.22); darkness(c, 0.3, [{ x: 360, y: 700, r: 520, k: 1 }]); vignette(c, 0.6, 0.16, 0.72);
}
function sBabuji(c, t) {              // 31.05-36.1 "Bahu, isiliye maine chaabi apne paas rakhi thi."
  const lt = t - TL.cut[10], cam = camAt([[0, 0, 0, 0.0], [5.0, 0, -10, 0.3]], lt);
  view(c, cam, [{ d: 2, live: (c) => { c.fillStyle = '#3a4a34'; c.fillRect(-900, -700, 2600, 2400); glow(c, 360, 500, 500, 'rgba(232,146,58,0.34)'); } }, { d: 0, live: (c, t) => { lBabu(c, { x: 340, y: 1560, s: 3.2, f: -1, t, eyes: lt > 2.6 ? 'normal' : 'tired', blink: false, look: [0.4, 0.5], mouth: talk(t, 31.15, 35.9, 12), arms: [0.4, 0.3, 0.2, 0.3] }); keyArt(c, 560, 1180, 0.4, 0.5); } }], t);
  lNight(c, 0.3); darkness(c, 0.4, [{ x: 350, y: 700, r: 460, k: 1 }]); vignette(c, 0.58, 0.18, 0.73);
}
function sQ(c, t) {                   // 36.1-40.15 the choice: cut the tape / hear it all
  const lt = t - TL.cut[11], cam = camAt([[0, 0, 0, 0], [4.0, 0, -4, 0.06]], lt), half = (x0, fn) => { c.save(); c.beginPath(); c.rect(x0, 0, W / 2, H); c.clip(); fn(c); c.restore(); }, open = 0.12 + 0.16 * (0.5 + 0.5 * Math.sin(t * 6));
  half(0, (c) => { c.fillStyle = '#3a4a34'; c.fillRect(0, 0, W, H); view(c, cam, [{ d: 0, live: (c, t) => { tapeStrip(c, 40, 760, 200, 700, 380, 780, 40); scissorsArt(c, 215, 500, 1.0, open); glow(c, 220, 760, 240, 'rgba(255,170,60,0.4)', 0.6 + 0.4 * Math.sin(t * 9)); } }], t); lNight(c, 0.26); });
  half(W / 2, (c) => { c.fillStyle = '#5a4430'; c.fillRect(0, 0, W, H); view(c, cam, [{ d: 0, live: (c, t) => { lPati(c, { x: 540, y: 1360, s: 2.0, f: -1, t, eyes: 'normal', blink: false, look: [0.2, 0.2], mouth: 'smile', arms: [0.4, 0.3, 0.2, 0.3] }); redNum(c, '2', 540, 520, 130, 0.8, t); } }], t); lNight(c, 0.2); });
  c.beginPath(); c.moveTo(W / 2, -20); c.lineTo(W / 2, H + 20); stroke2(c, '#fff', 8); txt(c, 'KYA KAROGI?', W / 2, 300, { f: TITLE_F(62), c: '#ffd23f', a: 'center', st: INK, sw: 14, s: pop(t, 36.3, 0.3, 2) || 0.001 });
  choiceCards(c, t, 'FEETA|KAAT DO', 'POORI BAAT|SUNO', 37.15, 37.95, 1010); vignette(c, 0.4, 0.25, 0.8);
}
function sEnd(c, t) { sm3End(c, t, { t0: TL.cut[12], kicker: 'COMMENT MEIN BATAO', lines: ['KYA KAROGI?', 'FEETA KAAT DO', 'YA POORI BAAT SUNO?'], btn: 'PART 5 KAL', bg: (c) => glow(c, W / 2, 640, 460, 'rgba(110,170,90,0.28)') }); }
const SCENES = [sMatch, sNoLau, sTape, sPati1, sPati2, sFire, sBeg, sInterest, sMelt, sScare, sBabuji, sQ, sEnd];
const CUTS = TL.cut.slice(1).map((t, i) => (i === 1 ? { t, d: 0.2, type: 'whip', dir: 1 } : { t, d: 0.001 }));
const COVER = { a: 'BEES SAAL', b: 'UDHAAR!', part: 4, series: 'Aakhri Naap', dy: 20, draw: (c) => { c.fillStyle = lg(c, 0, 0, 0, H, [[0, '#2a4a30'], [0.6, '#4f6a3c'], [1, '#c87a30']]); c.fillRect(0, -80, W, H + 160); glow(c, 430, 700, 560, 'rgba(232,146,58,0.5)'); tapeCoil(c, 470, 720, 4.4); tapeStrip(c, 470, 640, 480, 420, 400, 190, 46); redNum(c, '20', 470, 840, 170, 1, 1.2); lHero(c, { x: 150, y: 1240, s: 2.9, f: 1, t: 1, eyes: 'scared', blink: false, look: [0.7, -0.1], mouth: 'o', sweat: true, arms: [0.3, 0.3, 0.2, 0.3] }); glow(c, 470, 800, 260, 'rgba(255,50,60,0.4)'); } };

function explainer(ctx, t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none'; ctx.globalCompositeOperation = 'source-over';
  if (t < SM3_COVER_T - 0.001) { coverCard(ctx, COVER); return; }
  composite(ctx, t, SCENES, CUTS, (c) => { c.fillStyle = '#000'; c.fillRect(0, 0, W, H); });
  if (t >= TL.scare && t < TL.scare + 0.4) { const r = rng('gl' + Math.floor(t * 30)); for (let i = 0; i < 7; i++) { const y = r() * H, h = 10 + r() * 60; ctx.drawImage(ctx.canvas, 0, y, W, h, (r() - 0.5) * 80, y, W, h); } }
  ctx.setTransform(1, 0, 0, 1, 0, 0); if (t < TL.cut[12]) { ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = 'rgb(12,14,8)'; ctx.fillRect(0, 0, W, H); ctx.globalCompositeOperation = 'source-over'; } grain(ctx, t, 0.04);
  if (t >= TL.scare && t < TL.scare + 0.12) { ctx.fillStyle = '#fff'; ctx.globalAlpha = 0.65 * (1 - span(t, TL.scare, TL.scare + 0.12)); ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
  title(ctx, t); if (t < TL.cut[12]) captions(ctx, t);
}

// =================================== SOUND SCORE ===================================
function scoreSound(k) {
  k = gainKit(k, 1.7); const S = TL.scare;
  k.drone(0.3, 5.6, { note: 'A1', gain: 0.5 }); k.drone(5.6, 14.3, { note: 'E1', gain: 0.62 }); k.drone(14.3, S, { note: 'D1', gain: 0.65 }); k.drone(S + 0.3, TL.D, { note: 'F1', gain: 0.8 });
  k.hiss(0.3, { color: 'pink', dur: 41, filter: 'bandpass', ff: [[0, 300], [20, 460], [40, 340]], q: 0.6, gain: 0.02, a: 1.5, hold: 37, bus: 'amb' });
  k.hiss(14.4, { color: 'pink', dur: 8.1, filter: 'bandpass', ff: [[0, 2200], [8, 3000]], q: 0.7, gain: 0.03, a: 0.6, hold: 6.5, bus: 'amb' });   // fire crackle
  k.voice(0.3, { type: 'sawtooth', f: [[0, 2800], [0.25, 1700]], dur: 0.35, gain: 0.05, a: 0.003, filter: 'bandpass', ff: 2400, q: 1 });        // the match scratches
  for (let t = 6.0; t < 8.25; t += 0.8) { k.voice(t, { f: [[0, 70], [0.2, 48]], dur: 0.3, gain: 0.25 }); k.voice(t + 0.22, { f: [[0, 70], [0.2, 48]], dur: 0.25, gain: 0.17 }); }   // the tape beats
  k.voice(8.3, { f: [[0, 120], [0.4, 40]], dur: 0.5, gain: 0.3 });
  k.play('riser', S - 1.4, { dur: 1.35, gain: 0.15 }); k.play('stamp', S, { gain: 0.9 }); k.play('boom', S, { gain: 0.85 }); k.play('glitch', S, { gain: 0.45 });
  k.voice(S, { type: 'sawtooth', f: [[0, 640], [0.1, 2000], [0.5, 1300]], dur: 0.6, gain: 0.1, a: 0.003, filter: 'bandpass', ff: 2100, q: 1.2, verb: 0.3 });
  k.play('pop', 37.15, { f: 620, gain: 0.45 }); k.play('pop', 37.95, { f: 760, gain: 0.45 }); SND.chord(k, TL.cut[12], ['D3', 'F3', 'Ab3'], 0.6, 2.2);
}
