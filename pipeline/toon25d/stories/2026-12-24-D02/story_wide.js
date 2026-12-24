// =====================================================================================================
// STORY: Series D "Dus Minute Ka Andhera", Part 2  WIDE 16:9 (1280x720) version  -  morning after, Pinku's six toes, the wet garland
// =====================================================================================================
// times come from caps.json (voice 41.6 s) -> TL.D = voice + end card
const TL = { D: 42.0, cut: [0, 4.5, 8.2, 14.7, 18.15, 22.2, 27.05, 31.4, 36.6, 42.0], scare: 39.85, dark: 31.4 };
const TITLE = { t: [0.25, 3.3], l1: 'PART 2', l2: 'DUS MINUTE KA ANDHERA' };
const CAPS = [
  [4.53, 8.06, 'Subah Dadi se poocha: *kal raat kaun tha?*'],
  [8.26, 9.95, '"Koi nahi tha beta.'],
  [10.83, 12.34, '*Transformer* hai.'],
  [12.74, 14.51, 'Hamesha se aisa hi hai."'],
  [14.71, 17.81, 'Tabhi *Pinku* mere paas aa baitha.'],
  [18.17, 20.06, '"Didi, wo *roz poochhte* hain.'],
  [20.46, 22.03, 'Hum sab *chup* rehte hain."'],
  [22.21, 23.72, 'Uski chappal utri thi.'],
  [24.34, 26.83, 'Baayein pair mein *chhah ungliyan.*'],
  [27.07, 31.2, '"*Khaandaani nishaani* hai. Kisi se mat kehna."'],
  [31.43, 33.86, 'Main mudi. Dada ji ki *tasveer* par'],
  [34.26, 36.23, 'gende ki maala se *paani* tapak raha tha.'],
  [36.63, 37.74, '*Sookhe* farsh par.'],
  [38.14, 40.09, '*Tap... tap... tap.*'],
];
const RULES = [];
const END = null;

// real sounds (library): one swish, one drum
SAMPLE_CUES.push([22.2, 'horror_swish', { gain: 0.2, hitAt: 0.99 }]);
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


// ---------- new pieces for Part 2 ----------
const D_SKYM = { d: 10, cache: ['dw_skym', -900, -400, 2200, 1000, (c) => { c.fillStyle = lg(c, 0, -400, 0, 320, [[0, '#6f7fb4'], [0.6, '#c89aa0'], [1, '#e8b48e']]); c.beginPath(); c.rect(-900, -400, 2200, 1000); c.fill(); }] };
const mornTint = (c, a = 0.16) => { c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = 'rgba(255,205,150,' + a + ')'; c.fillRect(0, 0, W, H); c.restore(); };
const dTalk = (t, a, b) => (t > a && t < b && Math.sin(t * 19) > -0.2 ? 'o' : 'line');
function dCup(c, x, y, t) { c.beginPath(); c.roundRect(x - 16, y - 40, 32, 40, 4); inked(c, '#b9c0c8', 3); c.strokeStyle = 'rgba(255,255,255,0.5)'; c.lineWidth = 2;
  for (let i = 0; i < 3; i++) { c.beginPath(); const u = (t * 0.6 + i * 0.33) % 1; c.moveTo(x - 8 + i * 8, y - 44); c.quadraticCurveTo(x - 14 + i * 8 + Math.sin(t * 2 + i) * 6, y - 60 - u * 20, x - 6 + i * 8, y - 80 - u * 24); c.globalAlpha = 1 - u; c.stroke(); c.globalAlpha = 1; } }
// the garland drips: x, start y; falls to the floor (y), puddle grows after t0
function dDrips(c, t, x0, y0, y1, t0) {
  c.fillStyle = 'rgba(150,200,230,0.9)';
  for (let i = 0; i < 3; i++) { const u = ((t - t0) * 0.85 + i * 0.34) % 1; if (t < t0) break; const yy = y0 + u * u * (y1 - y0); c.beginPath(); c.ellipse(x0 + (i - 1) * 3, yy, 4, 8 + u * 6, 0, 0, TAU); c.fill(); }
  if (t > t0) { const g = Math.min(1, (t - t0) / 6); c.fillStyle = 'rgba(70,120,150,0.75)'; c.beginPath(); c.ellipse(x0, y1 + 8, 12 + 40 * g, 5 + 9 * g, 0, 0, TAU); c.fill();
    const rp = ((t - t0) * 0.85) % 1; c.strokeStyle = 'rgba(180,220,240,' + (0.6 * (1 - rp)) + ')'; c.lineWidth = 2; c.beginPath(); c.ellipse(x0, y1 + 8, 10 + 60 * rp * g, 3 + 14 * rp * g, 0, 0, TAU); c.stroke(); }
}
function dFoot(c, x, y, s, hl, t) {
  c.save(); c.translate(x, y); c.scale(s, s); c.lineJoin = c.lineCap = 'round'; const skin = '#d9a07a';
  c.beginPath(); c.moveTo(-60, -150); c.quadraticCurveTo(-95, 30, -60, 160); c.quadraticCurveTo(-10, 215, 45, 165); c.quadraticCurveTo(95, 60, 80, -60); c.quadraticCurveTo(60, -170, -60, -150); c.closePath(); inked(c, skin, 6);
  const toes = [[-62, -170, 20], [-30, -190, 19], [2, -197, 18], [34, -190, 17], [62, -172, 15], [86, -140, 13]];
  toes.forEach(([tx, ty, r], i) => { c.beginPath(); c.ellipse(tx, ty, r, r * 1.2, (i - 2.5) * 0.12, 0, TAU); inked(c, skin, 5); });
  c.fillStyle = 'rgba(0,0,0,0.12)'; c.beginPath(); c.ellipse(10, 60, 40, 80, 0.1, 0, TAU); c.fill();
  if (hl > 0) { const [tx, ty, r] = toes[5]; c.strokeStyle = '#ff3b4a'; c.lineWidth = 6; c.globalAlpha = hl; c.beginPath(); c.arc(tx, ty, 34 + 6 * Math.sin(t * 8), 0, TAU); c.stroke(); c.globalAlpha = 1; }
  c.restore(); }
function dChappal(c, x, y, s, rot) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); c.beginPath(); c.moveTo(-50, -140); c.quadraticCurveTo(-90, 30, -50, 150); c.quadraticCurveTo(0, 190, 50, 150); c.quadraticCurveTo(90, 30, 50, -140); c.quadraticCurveTo(0, -190, -50, -140); c.closePath(); inked(c, '#3a6aa8', 5);
  c.beginPath(); c.moveTo(-40, -30); c.quadraticCurveTo(0, -80, 40, -30); c.lineWidth = 14; stroke2(c, '#e8dcc0', 12); c.restore(); }

// ---------- scenes (wide) ----------
const dMorn = (extra) => [D_SKYM, D_WALL, D_FLOOR].concat(extra);
function sNightEar(c, t) {
  const lt = t - TL.cut[0], cam = camAt([[0, 0, 0, 0], [4.5, 10, -6, 0.08]], lt), fa = 0.1 + 0.22 * span(t, 3.3, 4.2);
  view(c, cam, [{ d: 3, live: (c) => { c.fillStyle = '#0a0d12'; c.fillRect(-300, 0, 1900, 800); } },
    { d: 0, live: (c, t) => { toon(c, Object.assign({}, D_TANYA, { x: 470, y: 940, s: 2.4, pose: 'cover', t, eyes: 'wide', mouth: 'pant', look: [0.9, 0], blink: false, sweat: true, arms: [0.3, 0.3, 0.2, 0.3] })); } },
    { d: -0.1, live: (c, t) => { c.save(); c.globalAlpha = fa; dDrownedFace(c, 120, 420, 1.2, t); c.restore(); } }], t);
  breath(c, 40, 640, t, 0.3, 4.5); vignette(c, 0.6, 0.15, 0.7);
}
function sAsk(c, t) {
  const lt = t - TL.cut[1], cam = camAt([[0, 30, -10, 0.02], [3.7, -20, -10, 0.14]], lt);
  view(c, cam, dMorn([{ d: 0.7, live: (c, t) => { dMat(c, 840, FY + 4, 150, '#8a3a3a'); dCup(c, 990, FY, t);
    toon(c, Object.assign({}, D_DADI, { x: 820, y: FY, s: 1.12, pose: 'sit', t, eyes: 'normal', mouth: 'line', look: [-0.6, 0], f: 1 }));
    toon(c, Object.assign({}, D_TANYA, { x: 440, y: 625, s: 1.1, pose: 'idle', t, eyes: 'scared', mouth: dTalk(t, 5.0, 8.1), look: [0.8, 0], blink: false, f: 1 })); } }]), t);
  mornTint(c, 0.2); vignette(c, 0.3, 0.2, 0.8);
  hud(c, 'SUBAH  -  8:00 AM', 60, 40, { col: '#ffd23f', alpha: span(lt, 0.2, 0.5) * (1 - span(lt, 2.8, 3.1)) });
}
function sDadiNo(c, t) {
  const lt = t - TL.cut[2], cam = camAt([[0, 0, 0, 0], [6.5, -20, -6, 0.1]], lt);
  view(c, cam, [D_SKYM, { d: 3, live: (c) => { c.fillStyle = '#4a3a50'; c.fillRect(-300, 0, 1900, 800); glow(c, 640, 300, 520, 'rgba(255,210,150,0.35)'); } },
    { d: 0, live: (c, t) => toon(c, Object.assign({}, D_DADI, { x: 640, y: 900, s: 2.3, pose: 'idle', t, eyes: lt > 3.2 ? 'scared' : 'normal', mouth: dTalk(t, 8.3, 14.5), look: [-0.6, 0.1], blink: true })) }], t);
  mornTint(c, 0.1); vignette(c, 0.45, 0.2, 0.75);
}
function sPinkuSits(c, t) {
  const lt = t - TL.cut[3], cam = camAt([[0, 30, -10, 0.04], [3.4, -30, -14, 0.14]], lt);
  view(c, cam, dMorn([{ d: 0.7, live: (c, t) => { dMat(c, 520, FY + 4, 150, '#8a4a2a'); dMat(c, 780, FY + 4, 120, '#3a7a5a');
    toon(c, Object.assign({}, D_TANYA, { x: 500, y: FY, s: 1.12, pose: 'sit', t, eyes: 'normal', mouth: 'line', look: [0.8, 0], f: 1 }));
    toon(c, Object.assign({}, D_PINKU, { x: 760 + 60 * (1 - ez.out3(span(lt, 0, 0.9))), y: FY, s: 0.9, pose: 'sit', t, eyes: 'normal', mouth: 'line', look: [-0.8, 0], f: -1 })); } }]), t);
  mornTint(c, 0.2); vignette(c, 0.3, 0.2, 0.8);
}
function sPinkuSpeak(c, t) {
  const lt = t - TL.cut[4], cam = camAt([[0, 0, 0, 0], [4.0, 15, -6, 0.1]], lt);
  view(c, cam, [D_SKYM, { d: 3, live: (c) => { c.fillStyle = '#4a3a50'; c.fillRect(-300, 0, 1900, 800); glow(c, 640, 300, 520, 'rgba(255,210,150,0.3)'); } },
    { d: 0, live: (c, t) => toon(c, Object.assign({}, D_PINKU, { x: 640, y: 690, s: 2.4, pose: 'sit', t, eyes: 'normal', mouth: dTalk(t, 18.2, 22.0), look: [0, 0], blink: true })) }], t);
  mornTint(c, 0.1); vignette(c, 0.45, 0.2, 0.75);
}
function sFoot(c, t) {
  const lt = t - TL.cut[5], z = 1 + 0.06 * span(lt, 0, 4.8);
  c.fillStyle = '#6a5848'; c.fillRect(0, 0, W, H); c.fillStyle = 'rgba(0,0,0,0.18)'; for (let y = 60; y < H; y += 120) c.fillRect(0, y, W, 6);
  glow(c, 700, 380, 600, 'rgba(255,220,170,0.35)');
  c.save(); c.translate(760, 390); c.scale(z, z); c.translate(-760, -390);
  dChappal(c, 400, 420, 0.85, -0.25); dFoot(c, 760, 390, 1.15, span(t, 24.3, 24.6) * (1 - span(t, 27.0, 27.05)), t);
  c.restore();
  [0, 1, 2, 3, 4, 5].forEach((tx, i) => { const n = i + 1; popWord(c, String(n), 540 + i * 84, 70, t, 24.4 + i * 0.3, { px: 48, col: n === 6 ? '#ff3b4a' : '#fff', hold: 0.9 }); });
  vignette(c, 0.45, 0.2, 0.75);
}
function sDadiNish(c, t) {
  const lt = t - TL.cut[6], cam = camAt([[0, 0, 0, 0.04], [4.3, 25, -6, 0.12]], lt);
  view(c, cam, [D_SKYM, { d: 3, live: (c) => { c.fillStyle = '#3a2f42'; c.fillRect(-300, 0, 1900, 800); glow(c, 640, 300, 520, 'rgba(255,200,140,0.25)'); } },
    { d: 0, live: (c, t) => toon(c, Object.assign({}, D_DADI, { x: 640, y: 900, s: 2.3, pose: 'idle', t, eyes: 'scared', mouth: dTalk(t, 27.1, 31.2), look: [0.7, 0.2], blink: false, sweat: true, f: -1 })) }], t);
  vignette(c, 0.5, 0.2, 0.75);
}
function sPortrait(c, t) {
  const lt = t - TL.cut[7], cam = camAt([[0, 60, 20, 0.05], [5.2, -330, 40, 0.5]], lt);
  view(c, cam, [D_SKYM, D_WALL, { d: 1.2, live: (c, t) => dDrips(c, t, 298, 330, 585, 33.0) }, D_FLOOR,
    { d: 0.7, live: (c, t) => toon(c, Object.assign({}, D_TANYA, { x: 540, y: 600, s: 1.1, pose: 'idle', t, eyes: 'scared', mouth: 'line', look: [-0.9, -0.2], blink: false, f: -1 })) }], t);
  darkness(c, 0.45, [{ x: 450, y: 280, r: 560, k: 0.5 }]); vignette(c, 0.4, 0.2, 0.75);
  hud(c, 'DADA JI KI TASVEER', 60, 40, { col: '#7ad7ff', alpha: span(lt, 0.2, 0.5) * (1 - span(lt, 2.2, 2.6)) });
}
function sDrip(c, t) {
  const lt = t - TL.cut[8], S = TL.scare, s = lerp(0.25, 1.0, ez.out3(span(t, S, S + 0.15)));
  c.fillStyle = '#0b0e13'; c.fillRect(0, 0, W, H);
  if (t < S || t > S + 0.55) {
    c.save(); c.translate(0, -14 * span(lt, 0, 5));
    c.beginPath(); c.rect(470, 40, 340, 470); inked(c, '#5a4030', 8); c.fillStyle = '#17121c'; c.fillRect(488, 58, 304, 434);
    c.beginPath(); c.arc(640, 210, 66, 0, TAU); inked(c, '#8a7a6a', 5); c.beginPath(); c.moveTo(528, 484); c.quadraticCurveTo(640, 280, 752, 484); c.closePath(); inked(c, '#8a7a6a', 5);
    c.strokeStyle = '#d8d8d8'; c.lineWidth = 10; c.beginPath(); c.moveTo(580, 236); c.quadraticCurveTo(640, 264, 700, 236); c.stroke();
    for (let i = 0; i < 12; i++) { const u = i / 11, gx = 480 + u * 320, gy = 440 + Math.sin(u * PI) * 70; c.beginPath(); c.arc(gx, gy, 22, 0, TAU); inked(c, i % 2 ? '#e8902a' : '#f0b030', 4); }
    c.restore();
    c.fillStyle = '#2b2435'; c.fillRect(0, 590, W, 140); c.fillStyle = INK; c.fillRect(0, 586, W, 8);
    dDrips(c, t, 640, 520, 580, 36.6);
    [[38.15, 'TAP', 400, 470], [39.0, 'TAP', 880, 420], [39.55, 'TAP', 420, 330]].forEach(([t0, w, x, y]) => popWord(c, w, x, y, t, t0, { px: 54, col: '#9fe0ff', hold: 0.6 }));
    darkness(c, 0.5, [{ x: 640, y: 320, r: 560, k: 0.5 }]); vignette(c, 0.5, 0.2, 0.75);
  } else { c.save(); shake(c, t, [S + 0.1, S + 0.2], 18, 0.5); dDrownedFace(c, W / 2, 330, s, t); c.restore(); c.fillStyle = 'rgba(30,90,140,' + 0.22 * (1 - span(t, S, S + 0.55)) + ')'; c.fillRect(0, 0, W, H); }
}
const SCENES = [sNightEar, sAsk, sDadiNo, sPinkuSits, sPinkuSpeak, sFoot, sDadiNish, sPortrait, sDrip];
const CUTS = [{ t: 4.5, d: 0.5, type: 'fade' }, { t: 8.2, d: 0.001 }, { t: 14.7, d: 0.35, type: 'fade' }, { t: 18.15, d: 0.001 }, { t: 22.2, d: 0.001 }, { t: 27.05, d: 0.001 }, { t: 31.4, d: 0.35, type: 'fade' }, { t: 36.6, d: 0.001 }];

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
// Night whisper, a bright quiet morning with birds, then the birds stop at the portrait, drips, ONE scare.
function scoreSound(k) {
  k = gainKit(k, 1.7);
  const S = TL.scare;
  k.drone(0, 4.5, { note: 'A1', gain: 0.5 }); k.drone(4.5, 31.4, { note: 'D2', gain: 0.22 }); k.drone(31.4, S, { note: 'E1', gain: 0.55 }); k.drone(S + 0.3, TL.D, { note: 'F1', gain: 0.8 });
  k.hiss(0, { color: 'pink', dur: 4.5, filter: 'bandpass', ff: [[0, 300], [4.5, 450]], q: 0.6, gain: 0.03, a: 1, hold: 2, bus: 'amb' });
  for (let t = 0.6; t < 4.0; t += 0.8) k.play('tick', t, { f: 2800, gain: 0.28, soft: true });
  for (let t = 5.0; t < 31.0; t += 1.15) { const f0 = 3000 + ((t * 137) % 900); k.voice(t, { f: [[0, f0], [0.05, f0 + 500], [0.1, f0 - 200]], dur: 0.12, gain: 0.012, a: 0.005, pan: Math.sin(t) * 0.5, soft: true }); if ((t * 10 | 0) % 3 === 0) k.voice(t + 0.17, { f: [[0, f0 + 300], [0.06, f0 + 700]], dur: 0.08, gain: 0.01, a: 0.004, pan: Math.sin(t) * 0.5, soft: true }); }
  for (let t = 5.0; t < 27.0; t += 2.4) k.voice(t, { f: [[0, 90], [0.08, 60]], dur: 0.15, gain: 0.03, soft: true });
  k.voice(31.4, { f: [[0, 320], [0.5, 36]], dur: 0.6, gain: 0.18 });                                     // the birds stop
  for (let t = 33.4; t < S - 0.3; t += 0.85) k.voice(t, { f: [[0, 1500], [0.06, 520]], dur: 0.09, gain: 0.07, a: 0.003, soft: true, verb: 0.3, pan: 0.1 });   // drip
  for (let t = 36.8; t < S - 0.2; t += 0.85) k.play('tick', t, { f: 2200, gain: 0.3, soft: true });
  k.voice(S - 1.2, { type: 'sawtooth', f: [[0, 120], [0.8, 190], [1.2, 140]], dur: 1.3, gain: 0.015, a: 0.3, filter: 'bandpass', ff: 700, q: 6, verb: 0.4 });
  k.play('riser', S - 1.6, { dur: 1.5, gain: 0.16 });
  k.play('stamp', S, { gain: 0.9 }); k.play('boom', S, { gain: 0.8 }); k.play('glitch', S, { gain: 0.5 });
  k.voice(S, { type: 'sawtooth', f: [[0, 700], [0.1, 2200], [0.5, 1400]], dur: 0.6, gain: 0.1, a: 0.003, filter: 'bandpass', ff: 2200, q: 1.2, verb: 0.3 });
  SND.chord(k, TL.D - 1.6, ['D3', 'F3', 'Ab3'], 0.6, 1.6);
}
