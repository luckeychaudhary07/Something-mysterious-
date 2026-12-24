// =====================================================================================================
// WIDE (16:9, 1280x720 stage) version of Series D "Dus Minute Ka Andhera", Part 1. Same beats/timings as story.js.
// Build: python3 pipeline/toon25d/build_page.py story_wide.js page.html --template pipeline/toon25d/horror-toon-2.5d-wide.html --sfx ... --vo vo_wide.mp3
// =====================================================================================================
const TL = { D: 40.9, cut: [0, 5.9, 8.4, 10.5, 13.6, 18.4, 21.2, 23.9, 27.0, 31.8, 33.8, 37.2, 40.7], scare: 34.1, dark: 23.9 };
const TITLE = { t: [0.25, 3.3], l1: 'PART 1', l2: 'DUS MINUTE KA ANDHERA' };
const CAPS = [
  [0.24, 4.82, 'Hamare ghar mein *40 saal* se roz raat *9:10*'],
  [4.84, 5.89, 'par *bijli* jaati hai.'],
  [6.29, 8.22, 'Us raat... *bijli nahi gayi.*'],
  [8.43, 10.28, '*AANKHEIN BAND KARO!*'],
  [10.53, 13.26, 'Chaar din pehle main Delhi se *Etawah* aayi thi.'],
  [13.65, 14.47, '*Niyam* seedha tha.'],
  [14.86, 16.59, 'Bijli jaate hi sab aangan mein.'],
  [16.97, 18.09, '*Peeth* ghar ki taraf.'],
  [18.49, 21.02, 'Na bolna, na mudna, na koi *naam.*'],
  [21.28, 23.66, '"*Wo ginti karta hai.*"'],
  [23.95, 26.6, '*9:10.* Andhera.'],
  [27.0, 28.35, 'Peeche se koi *ginne laga.*'],
  [28.61, 31.79, '*Ek... do... teen... chaar...*'],
  [32.04, 33.64, '*Aath* tak. Phir wo *ruk gaya.*'],
  [33.82, 37.05, '"*Nau* kahan hai?"'],
  [37.27, 39.26, 'Mere kaan ke bilkul *peeche.*'],
];
const RULES = [];
const END = null;
// real sounds (library) — a few only
SAMPLE_CUES.push([8.35, 'horror_swish', { gain: 0.28, hitAt: 0.99 }]);
SAMPLE_CUES.push([23.8, 'graveyard_wind', { gain: 0.1, from: 1.0, dur: 10.0, fadeIn: 1.4, fadeOut: 1.6 }]);
SAMPLE_CUES.push([31.75, 'zombie_gasp', { gain: 0.3, hitAt: 0.41, pan: -0.3 }]);
SAMPLE_CUES.push([TL.scare, 'hit_drum', { gain: 0.7, hitAt: 0.03 }]);

// ---------- cast (new look for this story) ----------
const D_TANYA = { jacket: '#c8453b', pants: '#2b3350', skin: '#d9a07a', hair: '#1a1014', hairStyle: 'long', bag: false };
const D_DADI = { jacket: '#e8e2d2', pants: '#e8e2d2', shawl: '#8f97a8', skin: '#c58c66', hair: '#d0d0d6', hairStyle: 'bun', glasses: true, bag: false };
const D_CHACHA = { jacket: '#4a6a8a', pants: '#d8d2c0', skin: '#c99872', hair: '#1a1410', hairStyle: 'spiky', mustache: true, bag: false };
const D_CHACHI = { jacket: '#b04a6a', pants: '#b04a6a', skin: '#d4a07c', hair: '#1a1014', hairStyle: 'bun', bag: false };
const D_BUA = { jacket: '#cfd0da', pants: '#cfd0da', skin: '#c99872', hair: '#9a9aa4', hairStyle: 'bun', bag: false };
const D_PINKU = { jacket: '#3a9a5a', pants: '#2b3350', skin: '#d9a07a', hair: '#1a1410', hairStyle: 'spiky', bag: false };
function dMat(c, x, y, w, col) { c.beginPath(); c.roundRect(x - w / 2, y - 8, w, 18, 5); inked(c, col, 3); c.strokeStyle = 'rgba(255,255,255,0.18)'; c.lineWidth = 3; c.beginPath(); c.moveTo(x - w / 2 + 8, y + 1); c.lineTo(x + w / 2 - 8, y + 1); c.stroke(); }
function dClock(c, x, y, r, t, run) {
  c.beginPath(); c.arc(x, y, r + 9, 0, TAU); inked(c, '#8a6a2a', 5); c.beginPath(); c.arc(x, y, r, 0, TAU); inked(c, '#e8dcc0', 4);
  c.strokeStyle = INK; c.lineWidth = 3; for (let i = 0; i < 12; i++) { const a = i * PI / 6; c.beginPath(); c.moveTo(x + Math.sin(a) * (r - 4), y - Math.cos(a) * (r - 4)); c.lineTo(x + Math.sin(a) * (r - (i % 3 ? 11 : 17)), y - Math.cos(a) * (r - (i % 3 ? 11 : 17))); c.stroke(); }
  const hh = (9 + 10 / 60) / 12 * TAU, mm = 10 / 60 * TAU; c.lineCap = 'round';
  c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.sin(hh) * r * 0.5, y - Math.cos(hh) * r * 0.5); c.stroke();
  c.lineWidth = 4; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.sin(mm) * r * 0.78, y - Math.cos(mm) * r * 0.78); c.stroke();
  if (run) { const sa = Math.floor(t) / 60 * TAU; c.strokeStyle = '#b02a2a'; c.lineWidth = 2; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.sin(sa) * r * 0.85, y - Math.cos(sa) * r * 0.85); c.stroke(); }
  c.beginPath(); c.arc(x, y, 5, 0, TAU); c.fillStyle = INK; c.fill();
}
const dBulbLvl = (t) => (t > 4.78 && t < 5.5 ? (FL(t * 22) > 0.1 ? 0.15 : 1) : 1);
function dBulb(c, t, lvl) { c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.moveTo(360, 30); c.lineTo(360, 210); c.stroke();
  c.beginPath(); c.moveTo(346, 210); c.lineTo(374, 210); c.lineTo(378, 230); c.lineTo(342, 230); c.closePath(); inked(c, '#2a2330', 3);
  c.beginPath(); c.arc(360, 252, 24, 0, TAU); inked(c, lvl > 0.3 ? '#ffe6a0' : '#4a4030', 3.5);
  if (lvl > 0) { glow(c, 360, 252, 260, 'rgba(255,200,110,0.55)', lvl); glow(c, 360, 252, 90, 'rgba(255,240,190,0.7)', lvl); } }
function dMoth(c, t, x, y) { for (let i = 0; i < 3; i++) { const a = t * 3 + i * 2.1, mx = x + Math.cos(a) * (50 + i * 14), my = y + Math.sin(a * 1.3) * 30; c.fillStyle = '#e8dcc0'; c.beginPath(); c.ellipse(mx, my, 5, 2.5, a, 0, TAU); c.fill(); } }
// Daddu: a tall drowned man, seen from behind/side, wet, faceless
function dDaddu(c, o) {
  const t = o.t || 0, s = o.s || 1, ph = o.ph || 0, sw = Math.sin(ph) * 9;
  c.save(); c.translate(o.x, o.y); c.scale(s * (o.f || 1), s); if (o.alpha != null) c.globalAlpha *= o.alpha; c.lineJoin = c.lineCap = 'round';
  c.fillStyle = 'rgba(70,110,135,0.5)'; c.beginPath(); c.ellipse(0, 0, 100, 17, 0, 0, TAU); c.fill();
  c.beginPath(); c.moveTo(-40, -250); c.lineTo(40, -250); c.lineTo(52 + sw, -6); c.lineTo(12 + sw, -2); c.lineTo(0, -130); c.lineTo(-12 - sw, -2); c.lineTo(-52 - sw, -6); c.closePath(); inked(c, '#6f8394', 4);
  c.beginPath(); c.moveTo(-46, -250); c.quadraticCurveTo(-56, -390, -28, -430); c.lineTo(28, -430); c.quadraticCurveTo(56, -390, 46, -250); c.closePath(); inked(c, '#8da2b2', 4);
  c.strokeStyle = 'rgba(20,30,40,0.35)'; c.lineWidth = 3; c.beginPath(); c.moveTo(0, -425); c.lineTo(2, -255); c.stroke();
  const arm = (x0, a1, a2, f) => { c.beginPath(); c.moveTo(x0, -410); const ex = x0 + Math.sin(a1) * 70, ey = -410 + Math.cos(a1) * 70; c.lineTo(ex, ey); const hx = ex + Math.sin(a2) * 60, hy = ey + Math.cos(a2) * 60; c.lineTo(hx, hy); stroke2(c, '#8da2b2', 18); c.beginPath(); c.arc(hx, hy, 11, 0, TAU); inked(c, '#b8c8d0', 3); return [hx, hy]; };
  arm(-34, -0.1, 0.1); const cnt = o.count ? Math.abs(Math.sin(t * 5)) : 0; const [hx, hy] = arm(34, 2.3 - cnt * 0.3, 3.1); if (o.count) { c.beginPath(); c.moveTo(hx, hy); c.lineTo(hx + 6, hy - 26); stroke2(c, '#b8c8d0', 7); }
  c.beginPath(); c.arc(0, -470, 38, 0, TAU); inked(c, '#0a0e13', 4);
  c.beginPath(); c.arc(0, -482, 38, PI * 1.05, PI * 1.95); c.fillStyle = '#c8d0d8'; c.fill(); c.strokeStyle = INK; c.lineWidth = 3; c.stroke();
  const R = rng('drip' + (o.seed || 0)); c.fillStyle = 'rgba(150,200,230,0.85)';
  for (let i = 0; i < 12; i++) { const u = ((t * 0.9 + R()) % 1), dx = (R() - 0.5) * 100, y0 = -400 + R() * 380, yy = y0 + u * (-y0 + 4); c.beginPath(); c.ellipse(dx, yy, 3, 6, 0, 0, TAU); c.fill(); }
  c.restore();
}
function dDrownedFace(c, x, y, s, t) {
  c.save(); c.translate(x, y); c.scale(s, s); c.lineJoin = c.lineCap = 'round';
  c.beginPath(); c.ellipse(0, 0, 150, 205, 0, 0, TAU); inked(c, '#8aa0aa', 6);
  c.save(); c.beginPath(); c.ellipse(0, 0, 147, 202, 0, 0, TAU); c.clip(); c.fillStyle = 'rgba(15,35,50,0.38)'; c.beginPath(); c.ellipse(105, 10, 120, 240, 0, 0, TAU); c.fill(); c.restore();
  c.strokeStyle = 'rgba(30,55,70,0.55)'; c.lineWidth = 4; for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(-90, -120 + i * 22); c.quadraticCurveTo(0, -140 + i * 22, 90, -120 + i * 22); c.stroke(); }
  c.strokeStyle = '#d8dce0'; c.lineWidth = 6; for (let i = 0; i < 10; i++) { c.beginPath(); c.moveTo(-100 + i * 22, -196 + Math.abs(i - 4.5) * 5); c.quadraticCurveTo(-110 + i * 22 + BRZ(t + i) * 12, -130, -104 + i * 22 + BRZ(t * 1.3 + i) * 18, -70); c.stroke(); }
  [-62, 62].forEach((ex, k) => { c.beginPath(); c.ellipse(ex, -34, 40, 36, (k ? -1 : 1) * 0.18, 0, TAU); inked(c, '#04070a', 5); c.fillStyle = 'rgba(200,236,255,0.9)'; c.beginPath(); c.arc(ex + (k ? -8 : 8), -30 + Math.sin(t * 2) * 3, 5, 0, TAU); c.fill(); });
  c.fillStyle = 'rgba(10,20,28,0.7)'; [-16, 16].forEach((nx) => { c.beginPath(); c.ellipse(nx, 36, 7, 11, 0, 0, TAU); c.fill(); });
  c.beginPath(); c.ellipse(0, 128 + Math.sin(t * 3) * 3, 46, 78 + Math.sin(t * 3) * 3, 0, 0, TAU); inked(c, '#03060a', 5);
  c.fillStyle = '#c9d2d6'; for (let i = 0; i < 6; i++) { c.beginPath(); c.roundRect(-33 + i * 11, 58, 9, 16, 2); c.fill(); }
  c.fillStyle = 'rgba(170,215,240,0.9)'; for (let i = 0; i < 9; i++) { const u = ((t * 1.4 + i * 0.37) % 1); c.beginPath(); c.ellipse(-120 + i * 30, 150 + u * 160, 5, 11, 0, 0, TAU); c.fill(); }
  c.restore();
}

// ---------- WIDE set: courtyard seen across the full width ----------
const FY = 585;  // floor line where people sit
const D_ROW = [['dadi', 110, 1.12, D_DADI, '#8a3a3a'], ['chacha', 310, 1.12, D_CHACHA, '#3a6a7a'], ['chachi', 510, 1.08, D_CHACHI, '#7a6a3a'],
  ['bua', 700, 1.08, D_BUA, '#5a3a7a'], ['pinku', 850, 0.78, D_PINKU, '#3a7a5a'], ['tanya', 1040, 1.12, D_TANYA, '#8a4a2a']];
function dRow(c, t, o = {}) {
  D_ROW.forEach(([k, x, s, cs, mc]) => { dMat(c, x + 26, FY + 4, 135 * s, mc);
    const ex = k === 'tanya' ? (o.tanya || {}) : (k === 'dadi' ? (o.dadi || {}) : {});
    toon(c, Object.assign({}, cs, { x, y: FY, s, pose: 'sit', t, eyes: 'shut', mouth: 'line', blink: false, f: 1 }, ex)); });
}
function dWallArt(c) {
  c.fillStyle = '#3a3048'; c.fillRect(-500, 150, 2300, 450); c.fillStyle = 'rgba(0,0,0,0.14)'; for (let x = -500; x < 1800; x += 110) c.fillRect(x, 150, 7, 450);
  c.fillStyle = '#241b30'; c.fillRect(-500, 96, 2300, 56); c.strokeStyle = INK; c.lineWidth = 4; c.strokeRect(-500, 96, 2300, 56);
  for (let x = -500; x < 1800; x += 36) { c.beginPath(); c.arc(x, 152, 16, 0, PI); inked(c, '#2f2440', 3); }
  // doorway of the house (left), warm room inside
  c.beginPath(); c.moveTo(-40, 592); c.lineTo(-40, 330); c.quadraticCurveTo(50, 230, 140, 330); c.lineTo(140, 592); c.closePath(); inked(c, '#1a1220', 5);
  glow(c, 50, 480, 140, 'rgba(255,170,70,0.3)');
  // Daddu's portrait with marigold garland (centre-left)
  c.beginPath(); c.rect(250, 230, 96, 140); inked(c, '#5a4030', 5); c.fillStyle = '#17121c'; c.fillRect(260, 240, 76, 120);
  c.beginPath(); c.arc(298, 292, 19, 0, TAU); inked(c, '#8a7a6a', 3); c.beginPath(); c.moveTo(264, 358); c.quadraticCurveTo(298, 312, 332, 358); c.closePath(); inked(c, '#8a7a6a', 3);
  c.beginPath(); c.moveTo(274, 298); c.quadraticCurveTo(298, 308, 322, 298); c.lineWidth = 4; c.strokeStyle = '#d8d8d8'; c.stroke();
  for (let i = 0; i < 15; i++) { const u = i / 14, gx = 246 + u * 104, gy = 244 + Math.sin(u * PI) * 64; c.beginPath(); c.arc(gx, gy, 8, 0, TAU); inked(c, i % 2 ? '#e8902a' : '#f0b030', 2); }
  // cracked tile (right)
  c.strokeStyle = 'rgba(0,0,0,0.55)'; c.lineWidth = 4; c.beginPath(); c.moveTo(1000, 230); c.lineTo(1015, 270); c.lineTo(1000, 300); c.lineTo(1022, 350); c.lineTo(1010, 390); c.stroke();
  c.strokeStyle = 'rgba(255,255,255,0.12)'; c.lineWidth = 2; c.strokeRect(970, 210, 90, 190); c.beginPath(); c.moveTo(1015, 210); c.lineTo(1015, 400); c.moveTo(970, 310); c.lineTo(1060, 310); c.stroke();
  // tulsi platform (far right)
  c.beginPath(); c.rect(1150, 500, 100, 92); inked(c, '#4a3a44', 4); for (let i = 0; i < 9; i++) { c.beginPath(); c.ellipse(1200 + (i - 4) * 9, 484 - Math.abs(i - 4) * 4, 8, 22, (i - 4) * 0.25, 0, TAU); inked(c, '#2f5a3a', 2); }
  c.fillStyle = INK; c.fillRect(-500, 592, 2300, 8);
}
const D_WALL = { d: 1.2, cache: ['dw_wall', -500, 0, 1800, 600, dWallArt] };
const D_FLOOR = { d: 0.7, cache: ['dw_floor', -700, 560, 2000, 1000, (c) => { c.fillStyle = '#2b2435'; c.fillRect(-700, 596, 2700, 420); c.strokeStyle = 'rgba(0,0,0,0.35)'; c.lineWidth = 3; for (let y = 626; y < 1000; y += 46) { c.beginPath(); c.moveTo(-700, y); c.lineTo(2000, y); c.stroke(); } for (let x = -700; x < 2000; x += 120) { c.beginPath(); c.moveTo(x, 596); c.lineTo(x, 1000); c.stroke(); } c.fillStyle = INK; c.fillRect(-700, 592, 2700, 6); }] };
const D_SKY = { d: 10, cache: ['dw_sky', -900, -400, 2200, 700, (c) => skyArt(c, -900, -400, 2200, 700, { moon: [1050, 40, 44], stars: 260, seed: 'dwsky', horizon: 260 })] };
const BX = 640;   // bulb x
const dBulbW = (c, t, lvl) => { c.save(); c.translate(BX - 360, -20); dBulb(c, t, lvl); c.restore(); };
const dLit = (c, cam, t, a = 0.5, lvl = 1) => { const [bx, by] = toScreen(cam, 1.0, BX, 232); darkness(c, a, lvl > 0 ? [{ x: bx, y: by, r: 700 * lvl, k: 0.9 * lvl }] : []); };
const courtyard = (t, lvl, row, clock = true) => [D_SKY, D_WALL, { d: 1.0, live: (c, t) => { dBulbW(c, t, lvl); if (lvl > 0) dMoth(c, t, BX, 232); if (clock) dClock(c, 830, 250, 54, t, true); } }, D_FLOOR, { d: 0.7, live: (c, t) => dRow(c, t, row) }];

// ---------- scenes ----------
function sBulb(c, t) {
  const lt = t - TL.cut[0], lvl = dBulbLvl(t), cam = camAt([[0, -90, -10, 0], [5.9, 60, -6, 0.12]], lt);
  view(c, cam, courtyard(t, lvl), t); dLit(c, cam, t, 0.5, lvl);
  hud(c, '9:10 PM', 830 - 40, 330, { col: '#ffd23f', alpha: span(t, 3.4, 3.7) * (1 - span(t, 5.6, 5.9)) });
}
function sBulbOn(c, t) {
  const lt = t - TL.cut[1], cam = camAt([[0, 40, -40, 0.1], [2.5, 150, -70, 0.42]], lt);
  view(c, cam, courtyard(t, 1), t); dLit(c, cam, t, 0.4, 1); vignette(c, 0.3, 0.25, 0.75);
}
function sDadiScream(c, t) {
  const lt = t - TL.cut[2], sh = lt < 0.5 ? 1 : 0.3, cam = camAt([[0, 0, 0, 0.0], [2.1, 0, -6, 0.05]], lt); cam.x += TREM(t * 30) * 7 * sh; cam.y += TREM(t * 33 + 9) * 6 * sh;
  view(c, cam, [D_SKY, { d: 3, live: (c) => { c.fillStyle = '#2a2036'; c.fillRect(-300, 0, 1900, 800); glow(c, 900, 260, 420, 'rgba(255,190,100,0.35)'); c.fillStyle = 'rgba(0,0,0,0.35)'; c.fillRect(980, 0, 14, 800); } },
    { d: 0.6, live: (c, t) => { [[960, 0.75, D_CHACHA], [1110, 0.72, D_CHACHI]].forEach(([x, s, cs]) => toon(c, Object.assign({}, cs, { x, y: 560, s, pose: 'cover', t, eyes: 'shut', mouth: 'line', blink: false, arms: [0.3, 0.3, 0.2, 0.3] }))); } },
    { d: 0, live: (c, t) => toon(c, Object.assign({}, D_DADI, { x: 400, y: 940, s: 2.35, pose: 'cover', t, eyes: 'wide', mouth: 'laugh', look: [0, 0], blink: false, arms: [0.35, 0.3, 0.2, 0.3] })) }], t);
  c.fillStyle = 'rgba(224,40,58,' + 0.2 * (1 - span(lt, 0, 0.5)) + ')'; c.fillRect(0, 0, W, H); vignette(c, 0.4, 0.2, 0.75);
}
function sArrive(c, t) {
  const lt = t - TL.cut[3], px = 100 + 120 * lt, cam = camAt([[0, 0, 0, 0], [3.1, 0, -4, 0.05]], lt); cam.x = (px - 520) * 1.2 + HAND(t) * 4;
  view(c, cam, [{ d: 10, cache: ['dw_sky2', -900, -400, 2400, 800, (c) => skyArt(c, -900, -400, 2400, 800, { moon: [300, 120, 40], clouds: 4, seed: 'dwsk2', horizon: 500 })] },
    { d: 3, cache: ['dw_far', -600, 150, 2600, 700, (c) => { for (let i = 0; i < 13; i++) houseArt(c, -500 + i * 230, 560, 190, 150 + (i % 3) * 30, { wall: '#2a2240', roof: '#1c1630', windows: [[0.2, 0.35, i % 4 === 0]], door: 0.55 }); }] },
    { d: 1.7, cache: ['dw_near', -600, 100, 2800, 700, (c) => { houseArt(c, 640, 570, 380, 270, { wall: '#4a3a55', roof: '#2c2238', windows: [[0.12, 0.4, true], [0.62, 0.4, false]], door: 0.4 }); houseArt(c, -200, 570, 330, 240, { wall: '#3c3048', roof: '#241c34', windows: [[0.2, 0.4, false]], door: 0.6 }); houseArt(c, 1300, 570, 340, 250, { wall: '#43354f', roof: '#281f35', windows: [[0.2, 0.4, true]], door: 0.5 }); }] },
    { d: 0.9, cache: ['dw_lamp', -600, 100, 3000, 700, (c) => { lampArt(c, 560, 560); lampArt(c, 1500, 560); }], live: (c, t) => { lampGlow(c, 560, 560, t, 330, 1); lampGlow(c, 1500, 560, t, 330, 2); } },
    { d: 0.6, cache: ['dw_road', -700, 520, 3200, 800, (c) => roadArt(c, -700, 3200, 580)], live: (c, t) => toon(c, Object.assign({}, D_TANYA, { x: px + 300, y: 668, s: 0.95, pose: 'walk', ph: px * 0.055, t, look: [0.5, 0], bag: '#3f6b4a' })) }], t);
  fog(c, t, 520, 100, 0.2, 1); darkness(c, 0.3, []);
  hud(c, '4 DIN PEHLE  -  ETAWAH', 60, 40, { col: '#7ad7ff', alpha: span(lt, 0.2, 0.5) });
}
function sRule(c, t) {
  const lt = t - TL.cut[4], cam = camAt([[0, 100, -10, 0.04], [4.8, -60, -16, 0.2]], lt);
  view(c, cam, courtyard(t, 1), t); dLit(c, cam, t, 0.45, 1); vignette(c, 0.3, 0.25, 0.75);
  const a = span(lt, 0.1, 0.4) * (1 - span(lt, 4.4, 4.8)); hud(c, 'NIYAM: PEETH GHAR KI TARAF  |  NA BOLNA, NA MUDNA, NA KOI NAAM', 60, 44, { col: '#ffd23f', alpha: a });
}
function sTanyaFace(c, t) {
  const lt = t - TL.cut[5], cam = camAt([[0, 0, 0, 0], [2.8, 10, -6, 0.06]], lt);
  view(c, cam, [D_SKY, { d: 3, live: (c) => { c.fillStyle = '#2a2036'; c.fillRect(-300, 0, 1900, 800); glow(c, 400, 260, 460, 'rgba(255,190,100,0.25)'); } },
    { d: 1.0, live: (c, t) => { D_ROW.filter((r) => r[0] !== 'tanya').slice(0, 4).forEach(([k, x, s, cs], i) => toon(c, Object.assign({}, cs, { x: 760 + i * 130, y: 600, s: s * 0.6, pose: 'sit', t, eyes: 'shut', mouth: 'line', blink: false }))); darkness(c, 0.0, []); } },
    { d: 0, live: (c, t) => toon(c, Object.assign({}, D_TANYA, { x: 360, y: 930, s: 2.3, pose: 'cover', t, eyes: 'scared', mouth: 'line', look: [0.7, 0], blink: false, sweat: true, arms: [0.3, 0.3, 0.2, 0.3] })) }], t);
  vignette(c, 0.45, 0.2, 0.75);
}
function sDadiWhisper(c, t) {
  const lt = t - TL.cut[6], cam = camAt([[0, 0, 0, 0], [2.7, -30, 0, 0.1]], lt);
  view(c, cam, [D_SKY, D_WALL,
    { d: 0.1, live: (c, t) => toon(c, Object.assign({}, D_DADI, { x: 780, y: 960, s: 2.4, pose: 'cover', t, eyes: 'scared', mouth: 'o', look: [-0.8, 0], blink: false, arms: [0.2, 0.3, 0.1, 0.3] })) }], t);
  darkness(c, 0.72, [{ x: 780, y: 330, r: 480, k: 0.8 }]); vignette(c, 0.5, 0.2, 0.7);
}
function sDark(c, t) {
  const lt = t - TL.cut[7], cam = camAt([[0, -80, -6, 0.0], [3.1, 100, -6, 0.1]], lt), flick = lt < 0.9 ? (FL(t * 30) > -0.2 ? 0.0 : 0.6) : 0;
  view(c, cam, [D_SKY, D_WALL, { d: 1.0, live: (c, t) => { dClock(c, 830, 250, 54, t, true); if (lt < 0.6) dBulbW(c, t, flick); else dBulbW(c, t, 0); } }, D_FLOOR, { d: 0.7, live: (c, t) => dRow(c, t) }], t);
  const [bx, by] = toScreen(cam, 1.0, BX, 232); darkness(c, 0.84, lt < 0.6 ? [{ x: bx, y: by, r: 600 * flick, k: 0.9 * flick }] : [{ x: 640, y: 300, r: 760, k: 0.2 }]); vignette(c, 0.45, 0.2, 0.75);
}
function sBehind(c, t) {
  const lt = t - TL.cut[8], dx = lerp(-140, 1060, ez.inout3(span(lt, 0.0, 4.5))), cam = camAt([[0, 0, -6, 0.0], [4.8, 60, -6, 0.1]], lt);
  view(c, cam, [D_SKY, D_WALL, D_FLOOR, { d: 0.7, live: (c, t) => dRow(c, t) },
    { d: 0.55, live: (c, t) => { dDaddu(c, { x: dx, y: 640, s: 0.9, t, ph: lt * 5, count: lt > 1.4, alpha: 0.88 + 0.1 * Math.sin(t * 6) }); } }], t);
  [[1.6, 150, 'EK'], [2.4, 330, 'DO'], [3.2, 520, 'TEEN'], [4.0, 720, 'CHAAR']].forEach(([t0, x, w]) => { const [sx, sy] = toScreen(cam, 0.7, x, 250); popWord(c, w, sx, sy, lt, t0, { px: 44, col: '#9fe0ff', hold: 0.5 }); });
  const [dsx, dsy] = toScreen(cam, 0.55, dx, 420); darkness(c, 0.84, [{ x: 640, y: 300, r: 760, k: 0.2 }, { x: dsx, y: dsy, r: 330, k: 0.45 }]); vignette(c, 0.5, 0.2, 0.7);
}
function sStop(c, t) {
  const lt = t - TL.cut[9], cam = camAt([[0, 60, -10, 0.06], [2.0, 120, -16, 0.22]], lt);
  view(c, cam, [D_SKY, D_WALL, D_FLOOR, { d: 0.7, live: (c, t) => dRow(c, t, { tanya: { eyes: 'wide', sweat: true, mouth: 'pant' } }) },
    { d: 0.55, live: (c, t) => dDaddu(c, { x: 1000, y: 640, s: 0.9, t, ph: 0, alpha: 0.9 }) }], t);
  const [sx, sy] = toScreen(cam, 0.55, 1000, 420); darkness(c, 0.84, [{ x: 760, y: 300, r: 720, k: 0.2 }, { x: sx, y: sy, r: 360, k: 0.45 }]); vignette(c, 0.5, 0.2, 0.7);
}
function sScare(c, t) {
  const lt = t - TL.cut[10], u = span(lt, 0.3, 0.45), s = lerp(0.25, 1.0, ez.out3(u)) + (lt > 0.45 ? (lt - 0.45) * 0.03 : 0);
  c.fillStyle = '#04070a'; c.fillRect(0, 0, W, H);
  if (lt < 0.3) { toon(c, Object.assign({}, D_TANYA, { x: 420, y: 920, s: 2.3, pose: 'cover', t, eyes: 'scared', mouth: 'line', look: [-0.6, 0], blink: false, sweat: true, arms: [0.3, 0.3, 0.2, 0.3] })); darkness(c, 0.85, [{ x: 520, y: 330, r: 460, k: 0.3 }]); }
  else { c.save(); shake(c, t, [TL.scare + 0.3, TL.scare + 0.4], 18, 0.5); dDrownedFace(c, W / 2, 330, s, t); c.restore(); c.fillStyle = 'rgba(30,90,140,' + 0.22 * (1 - span(lt, 0.3, 1.5)) + ')'; c.fillRect(0, 0, W, H); }
}
function sEar(c, t) {
  const lt = t - TL.cut[11], cam = camAt([[0, 0, 0, 0], [3.5, 10, -6, 0.08]], lt);
  view(c, cam, [{ d: 3, live: (c) => { c.fillStyle = '#0a0d12'; c.fillRect(-300, 0, 1900, 800); } },
    { d: 0, live: (c, t) => { toon(c, Object.assign({}, D_TANYA, { x: 470, y: 940, s: 2.4, pose: 'cover', t, eyes: 'wide', mouth: 'pant', look: [0.9, 0], blink: false, sweat: true, arms: [0.3, 0.3, 0.2, 0.3] })); } },
    { d: -0.1, live: (c, t) => { c.save(); c.globalAlpha = 0.16 + 0.1 * Math.sin(t * 2); dDrownedFace(c, 120, 420, 1.2, t); c.restore(); } }], t);
  breath(c, 40, 640, t, TL.cut[11] + 0.4, TL.cut[12]); vignette(c, 0.6, 0.15, 0.7);
}
const SCENES = [sBulb, sBulbOn, sDadiScream, sArrive, sRule, sTanyaFace, sDadiWhisper, sDark, sBehind, sStop, sScare, sEar];
const CUTS = [{ t: 5.9, d: 0.001 }, { t: 8.4, d: 0.001 }, { t: 10.5, d: 0.4, type: 'fade' }, { t: 13.6, d: 0.35, type: 'fade' }, { t: 18.4, d: 0.001 }, { t: 21.2, d: 0.001 }, { t: 23.9, d: 0.001 },
  { t: 27.0, d: 0.001 }, { t: 31.8, d: 0.001 }, { t: 33.8, d: 0.001 }, { t: 37.2, d: 0.3, type: 'fade' }];

function explainer(ctx, t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none'; ctx.globalCompositeOperation = 'source-over';
  composite(ctx, t, SCENES, CUTS, (c) => { c.fillStyle = '#000'; c.fillRect(0, 0, W, H); });
  if (t >= TL.scare && t < TL.scare + 0.5) { const r = rng('gl' + Math.floor(t * 30)); for (let i = 0; i < 8; i++) { const y = r() * H, h = 10 + r() * 50; ctx.drawImage(ctx.canvas, 0, y, W, h, (r() - 0.5) * 120, y, W, h); } }
  ctx.setTransform(1, 0, 0, 1, 0, 0); vignette(ctx, 0.55, 0.3, 0.85); grain(ctx, t, 0.045);
  if (t >= TL.scare && t < TL.scare + 0.15) { ctx.fillStyle = '#fff'; ctx.globalAlpha = 0.7 * (1 - span(t, TL.scare, TL.scare + 0.15)); ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
  title(ctx, t); captions(ctx, t);
  const fb = span(t, TL.D - 0.4, TL.D); if (fb > 0) { ctx.fillStyle = '#000'; ctx.globalAlpha = fb; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
}

// =================================== SOUND SCORE ===================================
// Quiet on purpose: a low bed, a bulb hum, clock ticks, wet steps in the dark, ONE scare. Crickets stop when the power goes.
function scoreSound(k) {
  k = gainKit(k, 1.7);
  const S = TL.scare, DK = TL.dark;
  k.drone(0, DK, { note: 'A1', gain: 0.5 }); k.drone(DK, S, { note: 'E1', gain: 0.55 }); k.drone(S + 0.3, TL.D, { note: 'F1', gain: 0.8 });
  k.hiss(0, { color: 'pink', dur: DK, filter: 'bandpass', ff: [[0, 300], [10, 500], [DK, 380]], q: 0.6, gain: 0.03, a: 2, hold: DK - 4, bus: 'amb' });
  k.voice(0, { type: 'sawtooth', f: 100, dur: DK - 0.2, gain: 0.006, filter: 'lowpass', ff: 300, soft: true });     // bulb hum
  for (let t = 0.4; t < DK - 0.5; t += 0.75) if (t < 4.7 || t > 5.6) for (let j = 0; j < 3; j++) k.voice(t + j * 0.05, { f: 4300 + (j % 2) * 120, dur: 0.03, gain: 0.005, a: 0.002, pan: 0.4, soft: true });
  for (let t = 0.5; t < 8.3; t += 1) k.play('tick', t, { f: 2800, gain: 0.3, soft: true });
  k.play('click', 4.78, { gain: 0.5 }); k.play('click', 5.45, { gain: 0.4 });
  k.voice(8.4, { f: [[0, 60], [0.2, 38]], dur: 0.4, gain: 0.18 });                                              // Dadi's scream lands
  for (let t = 10.7; t < DK - 0.2; t += 1) k.play('tick', t, { f: 2800, gain: 0.28, soft: true });
  k.voice(10.5, { f: [[0, 98], [3.0, 92]], dur: 3.4, gain: 0.045, a: 1.2, hold: 1.2, filter: 'lowpass', ff: 400, verb: 0.5 });
  for (let t = 14.0; t < 18.0; t += 0.85) { k.voice(t, { f: [[0, 80], [0.1, 42]], dur: 0.22, gain: 0.12, soft: true }); k.voice(t + 0.17, { f: [[0, 70], [0.1, 38]], dur: 0.2, gain: 0.08, soft: true }); }  // quiet heartbeat
  k.voice(DK, { f: [[0, 320], [0.5, 36]], dur: 0.6, gain: 0.22 }); k.hiss(DK, { color: 'brown', dur: 0.3, filter: 'lowpass', ff: 500, gain: 0.14 });   // the power goes
  for (let t = DK + 1.2; t < S - 0.3; t += 0.9) k.play('tick', t, { f: 2200, gain: 0.38, soft: true });             // the clock is LOUD in the dark
  for (let t = 27.3; t < 32.0; t += 0.78) { k.hiss(t, { color: 'brown', dur: 0.12, filter: 'lowpass', ff: 450, gain: 0.07, soft: true, pan: -0.2 + (t - 27.3) / 4.7 * 0.6 }); k.voice(t + 0.3, { f: [[0, 2600], [0.04, 1800]], dur: 0.06, gain: 0.025, soft: true, pan: 0.3 }); }  // wet steps and drips
  k.voice(S - 1.2, { type: 'sawtooth', f: [[0, 120], [0.8, 190], [1.2, 140]], dur: 1.3, gain: 0.015, a: 0.3, filter: 'bandpass', ff: 700, q: 6, verb: 0.4 });
  k.play('riser', S - 1.6, { dur: 1.5, gain: 0.16 });
  k.play('stamp', S, { gain: 0.9 }); k.play('boom', S, { gain: 0.8 }); k.play('glitch', S, { gain: 0.5 });
  k.voice(S, { type: 'sawtooth', f: [[0, 700], [0.1, 2200], [0.5, 1400]], dur: 0.6, gain: 0.1, a: 0.003, filter: 'bandpass', ff: 2200, q: 1.2, verb: 0.3 });
  SND.chord(k, TL.cut[12] - 2.0, ['D3', 'F3', 'Ab3'], 0.6, 2.6);
}

