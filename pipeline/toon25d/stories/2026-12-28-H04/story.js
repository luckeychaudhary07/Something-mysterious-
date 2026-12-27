// =====================================================================================================
// Series H "Ghar Ka Naam", Part 4  (Horror Toon 2.5D, SM3: 2 videos a day, YouTube + Instagram)
// =====================================================================================================
// times come from caps.json (voice 42.22 s). 0-0.2 s = cover frame. Opening (0-4.2) has 3 versions (N, A, B), all the same length.
// Scope short: opening, the question, "Part 5, kal".
const TL = { D: 43.0, cut: [0, 4.2, 10.83, 12.45, 16.09, 22.42, 23.39, 28.18, 30.84, 32.55, 34.37, 37.4, 40.6], scare: 32.55 };
const TITLE = { t: [0.32, 2.5], l1: 'PART 4', l2: 'GHAR KA NAAM' };
// @CAPS
const RULES = [];
const END = null;
// @OPEN
// @USE sm3-kit

SAMPLE_CUES.push([0.6, 'graveyard_wind', { gain: 0.1, from: 1.0, dur: 9.0, fadeIn: 1.0, fadeOut: 1.6 }]);
SAMPLE_CUES.push([16.09, 'horror_swish', { gain: 0.22, hitAt: 0.99 }]);
SAMPLE_CUES.push([TL.scare, 'hit_drum', { gain: 0.75, hitAt: 0.03 }]);

// ---------- cast (same constants in every part of this series) ----------
const H_TUM = { jacket: '#e3a424', pants: '#2b3350', skin: '#dca27a', hair: '#1a1210', hairStyle: 'spiky', sleeves: 'short', bag: false };
const H_MAA = { saree: '#8e2f45', border: '#d9a441' };

// ---------- sets ----------
const HF = 936;   // feet line in the bedroom
function hRoomArt(c) {
  c.fillStyle = '#4b4468'; c.fillRect(-500, -300, 1900, 1210); c.fillStyle = 'rgba(0,0,0,0.10)'; for (let x = -500; x < 1400; x += 96) c.fillRect(x, -300, 6, 1210);
  c.fillStyle = '#383150'; c.fillRect(-500, 760, 1900, 150); c.fillStyle = INK; c.fillRect(-500, 756, 1900, 6);
  // window hole (left) and door hole (right)
  c.save(); c.globalCompositeOperation = 'destination-out'; c.fillRect(48, 300, 180, 240); c.fillRect(520, 420, 168, 490); c.restore();
  c.beginPath(); c.rect(34, 286, 208, 268); c.rect(48, 300, 180, 240); c.fillStyle = '#5a3f2e'; c.fill('evenodd'); c.strokeStyle = INK; c.lineWidth = 4; c.strokeRect(34, 286, 208, 268); c.strokeRect(48, 300, 180, 240);
  c.fillStyle = '#5a3f2e'; c.fillRect(133, 300, 10, 240); c.fillRect(48, 414, 180, 10); c.beginPath(); c.rect(20, 552, 236, 18); inked(c, '#5a3f2e', 4);
  c.beginPath(); c.rect(500, 400, 208, 512); c.rect(520, 420, 168, 492); c.fillStyle = '#5a3f2e'; c.fill('evenodd'); c.strokeStyle = INK; c.lineWidth = 4; c.strokeRect(500, 400, 208, 512); c.strokeRect(520, 420, 168, 492);
  // god calendar frame (plain), school photo, shelf with books
  c.beginPath(); c.rect(290, 320, 92, 120); inked(c, '#e8dcc0', 4); c.fillStyle = '#c4452e'; c.fillRect(290, 320, 92, 26); c.fillStyle = 'rgba(0,0,0,0.35)'; for (let r = 0; r < 4; r++) for (let k = 0; k < 6; k++) c.fillRect(299 + k * 13, 360 + r * 18, 7, 7);
  c.beginPath(); c.rect(276, 520, 150, 12); inked(c, '#6a4a34', 3); [['#b0453a', 30], ['#3a7a6a', 40], ['#c9a040', 34], ['#4a5aa0', 44], ['#8a4a7a', 36]].forEach(([col, h], i) => { c.beginPath(); c.rect(286 + i * 18, 520 - h, 15, h); inked(c, col, 2.5); });
  // switchboard beside the door
  c.beginPath(); c.roundRect(436, 600, 44, 62, 6); inked(c, '#e9e4d6', 3); [610, 632].forEach((y, i) => { c.beginPath(); c.roundRect(446, y, 24, 18, 3); inked(c, '#cfc8b4', 2); });
  // steel almirah in the far corner
  c.beginPath(); c.rect(880, 430, 230, 482); inked(c, '#5d6a78', 5); c.strokeStyle = 'rgba(0,0,0,0.4)'; c.lineWidth = 4; c.beginPath(); c.moveTo(995, 440); c.lineTo(995, 904); c.stroke(); c.beginPath(); c.rect(900, 460, 76, 120); c.fillStyle = '#8ea2b0'; c.fill(); c.strokeStyle = INK; c.lineWidth = 3; c.stroke(); c.beginPath(); c.rect(1008, 650, 10, 44); inked(c, '#c9ced4', 2.5);
  c.beginPath(); c.rect(900, 392, 190, 40); inked(c, '#7a4a3a', 4);
  c.fillStyle = INK; c.fillRect(-500, 906, 1900, 7);
}
const H_OUT = { d: 5, cache: ['h_out', -300, -100, 700, 1000, (c) => { skyArt(c, -300, -100, 700, 1000, { moon: [150, 380, 38], stars: 90, seed: 'hsky', horizon: 700 }); deadTreeArt(c, 270, 760, 380, '#0d0a1c', 'htr', 14); }] };
const hHall = (lit) => ({ d: 2.1, live: (c) => { c.fillStyle = lit ? '#a8763c' : '#2a2038'; c.fillRect(300, 200, 620, 900); if (lit) { c.fillStyle = 'rgba(0,0,0,0.12)'; for (let x = 300; x < 920; x += 60) c.fillRect(x, 200, 5, 900); glow(c, 600, 380, 420, 'rgba(255,205,120,0.65)'); } c.fillStyle = '#6a4a34'; c.fillRect(300, 860, 620, 300); } });
const H_WALL = { d: 1.2, cache: ['h_wall', -500, -300, 1400, 915, hRoomArt] };
const H_FLOOR = { d: 0.7, cache: ['h_floor', -600, 880, 1500, 1500, (c) => { c.fillStyle = '#5b4656'; c.fillRect(-600, 896, 2100, 700); c.strokeStyle = 'rgba(0,0,0,0.28)'; c.lineWidth = 3; for (let y = 930; y < 1500; y += 54) { c.beginPath(); c.moveTo(-600, y); c.lineTo(1500, y); c.stroke(); } for (let x = -600; x < 1500; x += 130) { c.beginPath(); c.moveTo(x, 896); c.lineTo(x - (360 - x) * 0.25, 1500); c.stroke(); } c.fillStyle = INK; c.fillRect(-600, 892, 2100, 6); }] };
function hBedArt(c) {   // bed along the left wall, a dark gap under it
  c.beginPath(); c.roundRect(-52, 610, 34, 330, 8); inked(c, '#6a432c', 5); c.beginPath(); c.roundRect(424, 700, 26, 240, 8); inked(c, '#6a432c', 5);
  c.fillStyle = '#050309'; c.fillRect(-20, 806, 446, 116); c.beginPath(); c.rect(-24, 782, 452, 30); inked(c, '#7a4e34', 4);
  mattressArt(c, -22, 730, 450, '#d9d2c4');
}
const H_BED = { d: 0.75, cache: ['h_bed', -80, 600, 480, 980, hBedArt] };
function hTube(c, x, y, on) { c.beginPath(); c.roundRect(x - 120, y - 12, 240, 24, 6); inked(c, '#cfc8b4', 3); c.beginPath(); c.roundRect(x - 112, y + 8, 224, 12, 6); inked(c, on ? '#fdfff2' : '#6a6878', 2.5); if (on) glow(c, x, y + 20, 380, 'rgba(235,245,255,0.5)'); }
// the switchboard, close: lvl of the switch 1 = up (on), 0 = down (off)
function hSwitch(c, x, y, s, up, lit) {
  c.save(); c.translate(x, y); c.scale(s, s); c.beginPath(); c.roundRect(-170, -190, 340, 380, 26); inked(c, '#efe8d8', 7); c.fillStyle = 'rgba(0,0,0,0.08)'; c.fillRect(-150, 150, 300, 24);
  [[-150, -170], [150, -170], [-150, 170], [150, 170]].forEach(([sx, sy]) => { c.beginPath(); c.arc(sx, sy, 8, 0, TAU); inked(c, '#b9b2a2', 2.5); });
  c.beginPath(); c.roundRect(-126, -130, 108, 200, 14); inked(c, '#d9d0bc', 5); c.beginPath(); c.roundRect(-114, -118 + 6, 84, 176, 10); inked(c, '#f7f2e6', 4); c.beginPath(); c.arc(-72, -84, 7, 0, TAU); c.fillStyle = '#8a8272'; c.fill();
  const u = up; c.beginPath(); c.roundRect(18, -130, 108, 200, 14); inked(c, '#d9d0bc', 5);
  c.beginPath(); c.moveTo(30, -118); c.lineTo(114, -118); c.lineTo(114, -30); c.lineTo(30, -30); c.closePath(); inked(c, u > 0.5 ? '#c9c0aa' : '#fffaf0', 4); c.beginPath(); c.moveTo(30, -30); c.lineTo(114, -30); c.lineTo(114, 58); c.lineTo(30, 58); c.closePath(); inked(c, u > 0.5 ? '#fffaf0' : '#b9b098', 4);
  c.beginPath(); c.arc(72, 104, 11, 0, TAU); inked(c, lit ? '#ff4b3a' : '#5a2a26', 3); if (lit) glow(c, 72, 104, 60, 'rgba(255,80,60,0.7)');
  txt(c, 'LIGHT', 72, 148, { f: CAP_F(26), c: '#8a8272', a: 'center' }); c.restore();
}
// the kitchen: warm bulb, counter with a sink, steel plates, a shelf of dabbas
function hKitchenArt(c) {
  c.fillStyle = '#c98f4a'; c.fillRect(-500, -300, 1800, 1300); c.strokeStyle = 'rgba(90,50,20,0.28)'; c.lineWidth = 3; for (let y = 420; y < 800; y += 62) { c.beginPath(); c.moveTo(-500, y); c.lineTo(1300, y); c.stroke(); } for (let x = -500; x < 1300; x += 62) { c.beginPath(); c.moveTo(x, 420); c.lineTo(x, 800); c.stroke(); }
  c.beginPath(); c.rect(40, 330, 640, 16); inked(c, '#6a4530', 4); [['#c9ced6', 60, 76], ['#c9ced6', 130, 92], ['#d8433a', 210, 70], ['#c9ced6', 282, 84], ['#3f8a5a', 360, 74], ['#c9ced6', 436, 96], ['#d9a030', 516, 72], ['#c9ced6', 590, 88]].forEach(([col, x, h]) => { c.beginPath(); c.roundRect(x, 330 - h, 56, h, 6); inked(c, col, 3.5); c.fillStyle = 'rgba(255,255,255,0.35)'; c.fillRect(x + 8, 330 - h + 14, 8, h - 24); c.beginPath(); c.rect(x - 3, 330 - h - 8, 62, 12); inked(c, col, 3); });
  c.beginPath(); c.rect(470, 440, 150, 170); inked(c, '#141230', 5); c.fillStyle = '#5a3f2e'; c.fillRect(541, 440, 8, 170); c.fillRect(470, 521, 150, 8);
  c.fillStyle = '#7a5236'; c.fillRect(-500, 910, 1800, 700); c.fillStyle = INK; c.fillRect(-500, 906, 1800, 7);
  c.beginPath(); c.rect(390, 742, 900, 170); inked(c, '#8a5a3a', 5); c.beginPath(); c.rect(376, 722, 930, 26); inked(c, '#3a3540', 4);
  c.beginPath(); c.rect(420, 712, 170, 14); inked(c, '#aeb6c0', 3);
  c.beginPath(); c.moveTo(560, 716); c.lineTo(560, 650); c.quadraticCurveTo(560, 624, 530, 624); c.lineTo(512, 624); c.lineTo(512, 640); stroke2(c, '#b9c0c8', 9);
  for (let i = 0; i < 6; i++) { c.beginPath(); c.ellipse(670, 712 - i * 11, 62 - (i % 2) * 6, 10, 0, 0, TAU); inked(c, '#c6ccd4', 3); }
}
const H_KIT = { d: 1.2, cache: ['h_kit', -500, -300, 1300, 1600, hKitchenArt] };
function hWater(c, t) { c.strokeStyle = 'rgba(200,230,255,0.85)'; c.lineWidth = 6; c.beginPath(); c.moveTo(512, 642); c.lineTo(512 + Math.sin(t * 40) * 1.5, 712); c.stroke(); for (let i = 0; i < 7; i++) { const u = (t * 1.6 + i / 7) % 1; c.fillStyle = `rgba(230,245,255,${0.7 * (1 - u)})`; c.beginPath(); c.arc(512 + (i - 3) * 13 * u * 1.4, 706 - Math.sin(u * PI) * 30, 4, 0, TAU); c.fill(); } }
// the real owner of the voice: a small pale child with big black eyes, an old black dot on the forehead side (kala teeka), long wet-looking hair. drawn upright; rot PI = hanging upside down
function hBachcha(c, x, y, s, t, o = {}) {
  c.save(); c.translate(x, y); c.rotate(o.rot || 0); c.scale(s, s); c.lineJoin = c.lineCap = 'round'; const hang = o.rot ? 1 : -1, m = o.mouth || 0;
  // body: a tiny old white kurta, thin arms
  c.beginPath(); c.moveTo(-86, 196); c.quadraticCurveTo(-130, 330, -150, 640); c.lineTo(150, 640); c.quadraticCurveTo(130, 330, 86, 196); c.closePath(); inked(c, '#b9b8b0', 7); c.strokeStyle = 'rgba(0,0,0,0.25)'; c.lineWidth = 5; c.beginPath(); c.moveTo(0, 210); c.lineTo(0, 330); c.stroke(); [240, 280, 320].forEach((yy) => { c.beginPath(); c.arc(0, yy, 7, 0, TAU); c.fillStyle = '#5a564e'; c.fill(); });
  c.beginPath(); c.rect(-34, 150, 68, 70); inked(c, '#93a0ab', 5); c.strokeStyle = '#111'; c.lineWidth = 9; c.beginPath(); c.moveTo(-36, 196); c.quadraticCurveTo(0, 214, 36, 196); c.stroke();
  c.beginPath(); c.arc(-152, 14, 32, 0, TAU); inked(c, '#93a0ab', 6); c.beginPath(); c.arc(152, 14, 32, 0, TAU); inked(c, '#93a0ab', 6);
  c.beginPath(); c.ellipse(0, 0, 158, 176, 0, 0, TAU); inked(c, '#a9b6c0', 8);
  c.save(); c.beginPath(); c.ellipse(0, 0, 154, 172, 0, 0, TAU); c.clip(); c.fillStyle = 'rgba(20,30,60,0.30)'; c.beginPath(); c.ellipse(96, 20, 120, 220, 0, 0, TAU); c.fill(); c.restore();
  // hair: falls toward the ground (away from the scalp when he hangs)
  c.beginPath(); c.moveTo(-160, -30); c.bezierCurveTo(-170, -170, -70, -214, 0, -212); c.bezierCurveTo(70, -214, 170, -170, 160, -30); c.bezierCurveTo(120, -110, 60, -120, 20, -96); c.bezierCurveTo(-10, -122, -110, -120, -160, -30); c.closePath(); inked(c, '#0c0a10', 5);
  const R = rng('hair'); c.strokeStyle = '#0c0a10'; for (let i = 0; i < 17; i++) { const hx = -140 + i * 17.5, L = 70 + R() * 90, sw = BRZ(t * 1.1 + i * 0.6) * 22; c.lineWidth = 9 + R() * 7; c.beginPath(); c.moveTo(hx, -186 + Math.abs(i - 8) * 9); c.quadraticCurveTo(hx + sw * 0.4, -186 + hang * -L * 0.5, hx + sw, (hang > 0 ? -186 - L : -150 + L * 0.55)); c.stroke(); }
  // eyes
  [-1, 1].forEach((sd) => { c.beginPath(); c.ellipse(sd * 66, 6, 50, 56, sd * 0.08, 0, TAU); inked(c, '#030207', 6); c.fillStyle = '#eef4ff'; c.beginPath(); c.arc(sd * 66 + (o.look || 0) * 14, 4 + Math.sin(t * 1.7) * 3, 8, 0, TAU); c.fill(); glow(c, sd * 66 + (o.look || 0) * 14, 4, 30, 'rgba(210,225,255,0.6)'); c.strokeStyle = 'rgba(30,25,60,0.45)'; c.lineWidth = 5; c.beginPath(); c.arc(sd * 66, 14, 62, 0.35, PI - 0.35); c.stroke(); });
  c.fillStyle = 'rgba(10,10,30,0.55)'; [-9, 9].forEach((nx) => { c.beginPath(); c.ellipse(nx, 70, 4.5, 7, 0, 0, TAU); c.fill(); });
  c.beginPath(); c.arc(104, -72, 13, 0, TAU); c.fillStyle = '#08060c'; c.fill();    // kala teeka
  // mouth: a small smile that opens when he speaks, wider than it should be
  const w = 74 + (o.wide || 0) * 34, op = 10 + m * 34; c.beginPath(); c.moveTo(-w, 100 - (o.wide || 0) * 16); c.quadraticCurveTo(0, 122 + op * 1.6, w, 100 - (o.wide || 0) * 16); c.quadraticCurveTo(0, 122 - op * 0.1, -w, 100 - (o.wide || 0) * 16); c.closePath(); inked(c, '#0a0508', 5);
  if (m > 0.15 || o.wide) { c.fillStyle = '#d8d8cf'; for (let i = -2; i <= 2; i++) { c.beginPath(); c.roundRect(i * 21 - 8, 112 - Math.abs(i) * 4, 16, 12 + m * 5, 4); c.fill(); } }
  c.restore();
}
// long pale fingers curling over an edge
function hFingers(c, x, y, s, t, k = 1) { c.save(); c.translate(x, y); c.scale(s, s); for (let i = 0; i < 4; i++) { const L = (74 + (i === 1 || i === 2 ? 20 : 0)) * k, bx = i * 27, wob = Math.sin(t * 3 + i * 0.8) * 4; c.beginPath(); c.moveTo(bx - 24, -6); c.quadraticCurveTo(bx + 6, -34 + wob, bx + 16 + wob, L); stroke2(c, '#a9b6c0', 15); c.beginPath(); c.ellipse(bx + 16 + wob, L - 3, 6, 10, 0, 0, TAU); c.fillStyle = '#4a5260'; c.fill(); } c.restore(); }
const hMoon = (cam) => { const [x, y] = toScreen(cam, 1.2, 140, 420); return { x, y: y + 60, r: 420, k: 0.42 }; };
const hDoorL = (cam, k = 0.75) => { const [x, y] = toScreen(cam, 1.2, 604, 640); return { x, y, r: 330, k }; };
const hBlanket = (c, x = 118, w = 300) => { blanketArt(c, x, 716, w, '#3f6f8a'); };
function hTumBed(c, t, o = {}) { toon(c, Object.assign({}, H_TUM, { x: 96, y: 756, s: 1.06, pose: 'sit', t, blink: false }, o)); hBlanket(c); }

const H_PAPA = { jacket: '#3d6a8a', pants: '#2b3350', skin: '#c98f66', hair: '#15100e', hairStyle: 'spiky', sleeves: 'long', bag: false };
function hPapa(c, o) {             // Papa: your father, a moustache and a pale shirt
  toon(c, Object.assign({}, H_PAPA, o)); const s = o.s || 1, f = o.f || 1;
  c.beginPath(); c.ellipse(o.x + f * s * 26, o.y - s * 205, s * 22, s * 6.5, 0, 0, TAU); c.fillStyle = '#120c0a'; c.fill();
}
function hPhone(c, x, y, s, name, t, rot = 0, ring = true) {
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); c.beginPath(); c.roundRect(-92, -180, 184, 360, 28); inked(c, '#15141c', 6); c.beginPath(); c.roundRect(-78, -160, 156, 320, 16); c.fillStyle = lg(c, 0, -160, 0, 160, [[0, '#1f3f6a'], [1, '#16203c']]); c.fill(); glow(c, 0, -20, 230, 'rgba(120,170,255,0.35)');
  txt(c, '11:42', -62, -132, { f: MONO(17), c: '#cfe0ff' }); c.beginPath(); c.arc(0, -46, 44, 0, TAU); inked(c, ring ? '#d9622b' : '#3d6a5c', 4); txt(c, name[0], 0, -28, { f: TITLE_F(50), c: '#fff', a: 'center' }); txt(c, name, 0, 36, { f: fitF(c, name, 38, 146), c: '#fff', a: 'center' });
  txt(c, ring ? 'CALL AA RAHI HAI' : 'CALL CHAL RAHI HAI', 0, 66, { f: CAP_F(17), c: '#9fc4ff', a: 'center' }); const p = (t * 1.6) % 1; c.strokeStyle = `rgba(255,255,255,${0.7 * (1 - p)})`; c.lineWidth = 4; c.beginPath(); c.arc(0, -46, 48 + p * 34, 0, TAU); c.stroke();
  [[-40, '#e0283a'], [40, '#2fb866']].forEach(([bx, col]) => { if (!ring && bx > 0) return; c.beginPath(); c.arc(ring ? bx : 0, 118, 26, 0, TAU); inked(c, col, 3); }); c.restore();
}

// ---------- Part 3 pieces ----------
// the comments feed: a video on top (a pale small face), then rows of blurred comment bars (never readable names)
function hFeed(c, x, y, s, t, scroll = 0, glowK = 1) {
  c.save(); c.translate(x, y); c.scale(s, s); c.beginPath(); c.roundRect(-190, -380, 380, 760, 36); inked(c, '#15141c', 7);
  c.save(); c.beginPath(); c.roundRect(-172, -362, 344, 724, 24); c.clip(); c.fillStyle = '#10142a'; c.fillRect(-180, -370, 360, 740);
  c.fillStyle = '#1d2748'; c.fillRect(-172, -362, 344, 250); c.fillStyle = '#a9b6c0'; c.beginPath(); c.ellipse(0, -236, 62, 70, 0, 0, TAU); c.fill(); c.fillStyle = '#030207'; [-24, 24].forEach((ex) => { c.beginPath(); c.ellipse(ex, -240, 17, 21, 0, 0, TAU); c.fill(); });
  c.fillStyle = '#e8e8f0'; c.fillRect(-172, -112, 344, 4); c.fillRect(-172, -112, 120 + (t * 3) % 80, 4);
  const R = rng('feed'); for (let i = 0; i < 9; i++) { const yy = -96 + i * 96 - (scroll * 96) % 96; const col = ['#c9573a', '#3a8a6a', '#5a6ac0', '#c99a3a', '#8a4a9a'][i % 5]; c.fillStyle = col; c.beginPath(); c.arc(-140, yy + 24, 20, 0, TAU); c.fill(); const w1 = 90 + R() * 70, w2 = 150 + R() * 80; c.fillStyle = 'rgba(200,210,235,0.5)'; c.beginPath(); c.roundRect(-104, yy + 6, w1, 14, 7); c.fill(); c.fillStyle = 'rgba(235,240,255,0.85)'; c.beginPath(); c.roundRect(-104, yy + 30, w2, 16, 8); c.fill(); }
  c.restore(); if (glowK) glow(c, 0, 0, 520, `rgba(120,170,255,${0.28 * glowK})`); c.restore();
}
// a street of flats at night; the windows go dark one by one (k = how many are dark)
const H_WINS = (() => { const r = rng('hwins'), a = []; for (let b = 0; b < 4; b++) for (let i = 0; i < 4; i++) for (let j = 0; j < 5; j++) a.push({ b, i, j, o: r() }); return a; })();
function hCity(c, t, dark) {
  c.save(); c.translate(0, 120); c.scale(0.667, 0.667);
  const B = [[-120, 420, 360], [250, 300, 520], [560, 560, 340], [880, 380, 420]];
  B.forEach(([bx, by, bw], b) => { c.beginPath(); c.rect(bx, by, bw, 2200 - by); inked(c, ['#1b1a33', '#242244', '#1a1830', '#201e3c'][b], 5); });
  const lit = H_WINS.length; const order = H_WINS.slice().sort((p, q) => p.o - q.o);
  H_WINS.forEach((w) => { const [bx, by, bw] = B[w.b]; const x = bx + 34 + w.i * ((bw - 80) / 4), y = by + 50 + w.j * 120; const rank = order.indexOf(w); const off = rank < dark; const fl = off && rank > dark - 1 ? 0.5 + 0.5 * Math.sin(t * 40) : 0; c.beginPath(); c.rect(x, y, 46, 64); c.fillStyle = off ? (fl > 0.6 ? '#f1c46c' : '#0a0916') : '#e8b45a'; c.fill(); c.strokeStyle = INK; c.lineWidth = 3; c.stroke(); if (!off) glow(c, x + 23, y + 32, 70, 'rgba(255,190,90,0.25)'); });
  c.restore();
}
function hBigRoomBg(c, col = '#1b1630') { c.fillStyle = col; c.fillRect(-1000, -700, 2800, 3000); }

// ---------- Part 4 pieces ----------
// an old sepia photo of three children, the one in the middle has a scratched-out face
function hKid(c, x, y, sc, o = {}) {
  c.save(); c.translate(x, y); c.scale(sc, sc); c.beginPath(); c.moveTo(-40, 0); c.lineTo(-52, 150); c.lineTo(52, 150); c.lineTo(40, 0); c.closePath(); inked(c, o.body || '#7a5d3a', 5);
  c.beginPath(); c.arc(0, -46, 52, 0, TAU); inked(c, '#c9a574', 5);
  c.beginPath(); c.arc(0, -62, 54, PI * 1.05, PI * 1.95); c.lineTo(0, -80); c.closePath(); c.fillStyle = '#2a1d14'; c.fill();
  if (o.scratch) { c.save(); c.beginPath(); c.arc(0, -46, 52, 0, TAU); c.clip(); c.fillStyle = '#b8935f'; c.fillRect(-60, -100, 120, 110); c.strokeStyle = '#efe4c8'; c.lineWidth = 5; const R = rng('scr'); for (let i = 0; i < 12; i++) { c.beginPath(); c.moveTo(-50 + R() * 100, -96 + R() * 100); c.lineTo(-50 + R() * 100, -96 + R() * 100); c.stroke(); } c.restore(); }
  else { c.fillStyle = '#1a120c'; [-18, 18].forEach((ex) => { c.beginPath(); c.arc(ex, -48, 6, 0, TAU); c.fill(); }); c.beginPath(); c.arc(0, -26, 12, 0.2, PI - 0.2); c.strokeStyle = '#1a120c'; c.lineWidth = 3.5; c.stroke(); }
  c.restore();
}
function hPhoto(c, x, y, s, rot = 0, o = {}) {
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); c.beginPath(); c.roundRect(-250, -330, 500, 660, 10); inked(c, '#efe4c8', 6);
  c.fillStyle = '#a98a5c'; c.fillRect(-226, -306, 452, 612); c.fillStyle = 'rgba(60,35,10,0.25)'; c.fillRect(-226, 150, 452, 156);
  hKid(c, -135, 20, 1.15, {}); hKid(c, 0, 20, 1.15, { scratch: !o.noScratch }); hKid(c, 135, 20, 1.15, {});
  c.fillStyle = 'rgba(255,240,200,0.07)'; c.fillRect(-226, -306, 452, 612); c.restore();
}
function hTrunkArt(c, x, y, s, open) {   // old tin trunk, lid opening by `open` 0..1
  c.save(); c.translate(x, y); c.scale(s, s);
  c.beginPath(); c.rect(-260, 0, 520, 240); inked(c, '#5a6a72', 6); c.fillStyle = '#3f4c54'; c.fillRect(-260, 40, 520, 14); c.fillRect(-260, 186, 520, 14);
  [-210, 210].forEach((rx) => { c.fillStyle = '#2a343a'; c.fillRect(rx - 7, 0, 14, 240); });
  c.fillStyle = '#05040a'; c.beginPath(); c.rect(-244, -10, 488, 20 + open * 20); c.fill();
  c.save(); c.translate(-260, 0); c.rotate(-open * 1.25); c.beginPath(); c.rect(0, -90, 520, 90); inked(c, '#66767e', 6); c.fillStyle = '#3f4c54'; c.fillRect(0, -50, 520, 12); c.beginPath(); c.roundRect(240, -30, 40, 34, 6); inked(c, '#c9a040', 3); c.restore();
  c.restore();
}
function hChappal(c, x, y, s, rot = 0) {
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); c.beginPath(); c.ellipse(0, 0, 70, 150, 0, 0, TAU); inked(c, '#b9382e', 6); c.beginPath(); c.ellipse(0, -28, 52, 100, 0, 0, TAU); c.fillStyle = 'rgba(255,255,255,0.12)'; c.fill();
  c.beginPath(); c.moveTo(-52, -20); c.quadraticCurveTo(0, -120, 52, -20); stroke2(c, '#e8d9b8', 20); c.beginPath(); c.arc(0, 78, 9, 0, TAU); c.fillStyle = '#2a1a18'; c.fill(); c.restore();
}
const hOldHouseDoor = (c, lit) => { c.beginPath(); c.rect(190, 230, 340, 760); inked(c, '#1d1626', 7); c.fillStyle = '#050309'; c.fillRect(214, 254, 292, 736); if (lit) glow(c, 360, 560, 300, 'rgba(255,180,90,0.25)'); };

// ---------- scenes ----------
function sHook(c, t) {             // 0-4.2 "Ab uske paas sab naam the... aur tumhara ghar ka naam bhi."
  const cam = camAt([[0, 0, 0, 0.0], [4.2, 4, -8, 0.16]], t), g = 0.6 + 0.4 * Math.sin(t * 2.5);
  view(c, cam, [{ d: 2, live: (c) => { hBigRoomBg(c, '#0d0a1c'); } }, { d: 0.4, live: (c, t) => { hFeed(c, 400, 560, 1.25, t, 0, g); } },
    { d: 0, live: (c, t) => toon(c, Object.assign({}, H_TUM, { x: 110, y: 1180, s: 1.75, t, eyes: 'scared', blink: false, look: [1, -0.2], mouth: t < 2 ? 'line' : 'o', sweat: t > 1.5, arms: [0.5, 1.1, 0.4, 1.1] })) }], t);
  blueNight(c, 0.4); darkness(c, 0.45, [{ x: 400, y: 560, r: 480, k: 0.9 }]); vignette(c, 0.5, 0.2, 0.75);
  resultBar(c, t, { A: 'HAAN, LIKHA THA', B: 'NAHI LIKHA' });
}
function sTrunk(c, t) {            // 4.2-10.83 Maa opens the old trunk; the photo of three children, one face scratched
  const lt = t - TL.cut[1], cam = camAt([[0, 0, 0, 0.0], [6.63, 0, -10, 0.16]], lt), open = span(t, 4.6, 6.2), ph = span(t, 7.2, 8.0);
  view(c, cam, [{ d: 2, live: (c) => { c.fillStyle = '#2b2236'; c.fillRect(-1000, -700, 2800, 3000); glow(c, 400, 600, 600, 'rgba(255,190,110,0.22)'); c.fillStyle = '#1d1628'; c.fillRect(-1000, 1000, 2800, 800); } },
    { d: 0, live: (c, t) => { hTrunkArt(c, 440, 880, 1.0, open); maa(c, Object.assign({}, H_MAA, { skin: '#dcd2c8', x: 150, y: 1320, s: 2.7, f: -1, t, eyes: 'scared', blink: false, look: [0.6, 0.3], mouth: talk(t, 4.3, 10.5, 14), arms: [1.6, 0.6 + 0.05 * Math.sin(t * 6), 0.4, 0.6] })); } },
    { d: 0, live: (c, t) => { if (ph > 0) { c.save(); c.globalAlpha = ph; hPhoto(c, 380, 560 - (1 - ph) * -60, 0.82 + ph * 0.5, -0.05); c.restore(); } } }], t);
  darkness(c, 0.4, [{ x: 400, y: 760, r: 520, k: 0.9 }]); vignette(c, 0.5, 0.18, 0.74);
  popWord(c, 'TEEN BACHCHE', 360, 180, t, 7.6, { px: 48, col: '#ffd23f', hold: 1.6 }); popWord(c, 'EK KA CHEHRA...', 360, 1060, t, 9.2, { px: 40, col: '#ff3347', hold: 1.4 });
}
function sAsk(c, t) {              // 10.83-12.45 "Maa, ye kaun hai?"
  const lt = t - TL.cut[2], cam = camAt([[0, 0, 0, 0.0], [1.62, 0, -6, 0.12]], lt);
  view(c, cam, [{ d: 2, live: (c) => { c.fillStyle = '#2b2236'; c.fillRect(-1000, -700, 2800, 3000); glow(c, 400, 500, 600, 'rgba(255,190,110,0.2)'); } },
    { d: 0, live: (c, t) => { toon(c, Object.assign({}, H_TUM, { x: 190, y: 1380, s: 2.5, t, eyes: 'scared', blink: false, look: [1, -0.1], mouth: talk(t, 10.9, 12.2, 14), sweat: true, arms: [0.6, 1.2, 0.2, 0.5] })); hPhoto(c, 520, 560, 0.72, 0.08); } }], t);
  darkness(c, 0.35, [{ x: 450, y: 600, r: 480, k: 0.9 }]); vignette(c, 0.5, 0.18, 0.74);
}
function sUncle(c, t) {            // 12.45-16.09 Maa: "Tumhare Papa ka chhota bhai. Saat saal ka tha."
  const lt = t - TL.cut[3], cam = camAt([[0, 0, 0, 0.0], [3.64, -6, -8, 0.16]], lt);
  view(c, cam, [{ d: 2, live: (c) => { c.fillStyle = '#4a3326'; c.fillRect(-1000, -700, 2800, 3000); glow(c, 520, 380, 620, 'rgba(255,205,120,0.4)'); } },
    { d: 0, live: (c, t) => { maa(c, Object.assign({}, H_MAA, { skin: '#dcd2c8', x: 380, y: 1420, s: 3.05, f: -1, t, eyes: 'scared', blink: false, look: [0.5, 0.2], mouth: talk(t, 12.5, 15.9, 15), arms: [1.9, 0.7 + 0.05 * Math.sin(t * 7), 0.3, 0.6] })); } }], t);
  darkness(c, 0.34, [{ x: 380, y: 660, r: 500, k: 0.9 }]); vignette(c, 0.5, 0.18, 0.74);
  popWord(c, 'PAPA KA CHHOTA BHAI', 360, 190, t, 12.7, { px: 40, col: '#fff', hold: 1.6 }); popWord(c, 'SAAT SAAL', 360, 250, t, 14.9, { px: 54, col: '#ff3347', hold: 1.0 });
}
function sNight(c, t) {            // 16.09-22.42 forty years ago: a small boy, a voice calls him by the house name, he answers
  const lt = t - TL.cut[4], cam = camAt([[0, 0, 0, 0.0], [6.33, 0, -14, 0.2]], lt), ey = span(t, 19.8, 21.0);
  view(c, cam, [{ d: 3, live: (c) => { hBigRoomBg(c, '#0a0816'); skyArt(c, -300, -100, 1000, 700, { moon: [600, 240, 40], stars: 60, seed: 'hn4', horizon: 600 }); } },
    { d: 1.0, live: (c, t) => { hOldHouseDoor(c, true); if (ey > 0) darkEyes(c, 360, 520, 1.6, t, ey); } },
    { d: 0.4, live: (c, t) => { toon(c, Object.assign({}, H_TUM, { jacket: '#9aa07a', pants: '#3a3a4a', x: 100 + span(t, 16.5, 20.5) * 60, y: 1190, s: 1.5, f: 1, t, eyes: 'normal', blink: false, look: [1, 0], mouth: 'line', arms: [0.2, 0.3, 0.1, 0.3] })); } }], t);
  blueNight(c, 0.5); darkness(c, 0.45, [{ x: 360, y: 640, r: 560, k: 0.55 }]); waves(c, 360, 640, t, 19.0, 21.2, 0.8); vignette(c, 0.6, 0.16, 0.72);
  popWord(c, 'CHALIS SAAL PEHLE', 360, 170, t, 16.3, { px: 42, col: '#ffd23f', hold: 1.6 }); popWord(c, 'GHAR KE NAAM SE', 360, 780, t, 18.9, { px: 42, col: '#ff3347', hold: 1.6 });
}
function sAaya(c, t) {             // 22.42-23.39 "Aaya..."
  const lt = t - TL.cut[5], cam = camAt([[0, 0, 0, 0.0], [0.97, 0, -4, 0.14]], lt);
  view(c, cam, [{ d: 2, live: (c) => { hBigRoomBg(c, '#07050f'); glow(c, 360, 520, 480, 'rgba(255,180,90,0.22)'); } },
    { d: 0, live: (c, t) => { toon(c, Object.assign({}, H_TUM, { jacket: '#9aa07a', x: 300, y: 1300, s: 2.4, f: 1, t, eyes: 'normal', blink: false, look: [1, 0], mouth: 'o', arms: [0.2, 0.3, 0.1, 0.3] })); } }], t);
  blueNight(c, 0.4); darkness(c, 0.4, [{ x: 360, y: 640, r: 460, k: 0.9 }]); vignette(c, 0.6, 0.16, 0.72);
  popWord(c, 'AAYA...', 360, 190, t, 22.5, { px: 62, col: '#ffd23f', hold: 0.8 });
}
function sChappal(c, t) {          // 23.39-28.18 never seen again; only one small chappal left in the trunk
  const lt = t - TL.cut[6], cam = camAt([[0, 0, 0, 0.0], [4.79, 0, -14, 0.2]], lt);
  view(c, cam, [{ d: 2, live: (c) => { c.fillStyle = '#05040a'; c.fillRect(-1000, -700, 2800, 3000); glow(c, 360, 660, 520, 'rgba(255,200,130,0.28)'); } },
    { d: 0, live: (c, t) => { c.beginPath(); c.roundRect(60, 280, 600, 760, 20); inked(c, '#2a343a', 8); c.fillStyle = '#16111c'; c.fillRect(84, 304, 552, 712); hChappal(c, 360, 640, 1.5, -0.35); } }], t);
  darkness(c, 0.5, [{ x: 360, y: 660, r: 420, k: 0.9 }]); vignette(c, 0.6, 0.16, 0.72);
  popWord(c, 'PHIR KABHI NAHIN MILA', 360, 190, t, 23.5, { px: 38, col: '#fff', hold: 1.8 }); popWord(c, 'EK CHHOTI CHAPPAL', 360, 190, t, 25.4, { px: 46, col: '#ffd23f', hold: 1.8 });
}
function sRule(c, t) {             // 28.18-30.84 Maa: "Tab se is ghar mein uska naam lena mana hai."
  const lt = t - TL.cut[7], cam = camAt([[0, 0, 0, 0], [2.66, -8, -8, 0.14]], lt);
  view(c, cam, [{ d: 2, live: (c) => { c.fillStyle = '#5a3f2a'; c.fillRect(-1000, -700, 2800, 3000); glow(c, 520, 360, 620, 'rgba(255,205,120,0.5)'); } },
    { d: 0, live: (c, t) => { maa(c, Object.assign({}, H_MAA, { skin: '#dcd2c8', x: 410, y: 1420, s: 3.05, f: -1, t, eyes: 'scared', blink: false, look: [0.6, 0], mouth: talk(t, 28.25, 30.6, 16), arms: [1.9, 0.7 + 0.05 * Math.sin(t * 7), 0.3, 0.6] })); } }], t);
  darkness(c, 0.34, [{ x: 350, y: 660, r: 500, k: 0.9 }]); vignette(c, 0.5, 0.18, 0.74);
  popWord(c, 'NAAM LENA MANA HAI', 360, 200, t, 29.2, { px: 40, col: '#ff3347', hold: 1.4 });
}
function sPhoto(c, t) {            // 30.84-32.55 "Tabhi photo wale bachche ne..." the photo, still
  const lt = t - TL.cut[8], cam = camAt([[0, 0, 0, 0.0], [1.71, 0, -6, 0.3]], lt);
  view(c, cam, [{ d: 2, live: (c) => { c.fillStyle = '#0b0912'; c.fillRect(-1000, -700, 2800, 3000); glow(c, 360, 620, 520, 'rgba(255,190,110,0.2)'); } },
    { d: 0, live: (c, t) => { hPhoto(c, 360 + Math.sin(t * 40) * 1.2 * span(t, 31.8, 32.5), 640, 1.2, 0.02); } }], t);
  blueNight(c, 0.3); darkness(c, 0.45, [{ x: 360, y: 640, r: 460, k: 0.8 }]); vignette(c, 0.6, 0.16, 0.72);
}
function sScare(c, t) {            // 32.55-34.37 SCARE: the scratched child turns his head and looks at you
  const lt = t - TL.cut[9], u = ez.back(span(lt, 0, 0.18), 1.3), cam = camAt([[0, 0, 0, 0.0], [1.82, 0, -12, 0.3]], lt);
  c.fillStyle = '#080612'; c.fillRect(0, 0, W, H); glow(c, W / 2, 620, 520, 'rgba(110,130,200,0.35)'); c.save(); shake(c, t, [TL.scare + 0.04, TL.scare + 0.14], 22, 0.5);
  view(c, cam, [{ d: 1, live: (c) => { c.globalAlpha = 0.5; hKid(c, -60, 780, 2.0, {}); hKid(c, 780, 780, 2.0, {}); c.globalAlpha = 1; } }, { d: 0, live: (c, t) => { hBachcha(c, 360, 520, 1.15 + 0.55 * u, t, { mouth: 0.2, wide: 1, look: 0 }); } }], t); c.restore();
  c.save(); c.strokeStyle = '#efe4c8'; c.lineWidth = 26; c.strokeRect(10, 10, W - 20, H - 20); c.restore(); vignette(c, 0.6, 0.18, 0.72);
}
function sNaam(c, t) {             // 34.37-37.4 the child: "Mera naam... kisi ko yaad hai?"
  const lt = t - TL.cut[10], cam = camAt([[0, 0, 0, 0.04], [3.03, 0, -8, 0.2]], lt), m = (t > 34.4 && t < 37.2 && Math.sin(t * 14) > -0.2) ? 0.7 : 0.1;
  view(c, cam, [{ d: 2, live: (c) => { hBigRoomBg(c, '#07050f'); glow(c, 360, 520, 480, 'rgba(110,130,200,0.25)'); } }, { d: 0, live: (c, t) => { hBachcha(c, 360, 520, 1.5, t, { mouth: m, look: Math.sin(t * 1.5) * 0.4 }); } }], t);
  blueNight(c, 0.35); darkness(c, 0.4, [{ x: 360, y: 520, r: 440, k: 0.8 }]); waves(c, 360, 840, t, 34.4, 37.2, 1); vignette(c, 0.6, 0.14, 0.7);
}
function sQ(c, t) {                // 37.4-40.6 the vote
  const lt = t - TL.cut[11], cam = camAt([[0, 0, 0, 0], [3.2, 0, -8, 0.1]], lt);
  view(c, cam, [{ d: 2, live: (c) => { c.fillStyle = '#12101e'; c.fillRect(-1000, -700, 2800, 3000); glow(c, 380, 540, 520, 'rgba(120,150,230,0.3)'); } }, { d: 0, live: (c, t) => { toon(c, Object.assign({}, H_TUM, { x: 300, y: 1330, s: 2.6, t, eyes: 'scared', blink: false, look: [0.4, 0.3], mouth: 'wobble', sweat: true, arms: [0.6, 1.3, 0.2, 0.5] })); } }], t);
  blueNight(c, 0.35); darkness(c, 0.4, [{ x: 360, y: 640, r: 460, k: 0.9 }]); choiceCards(c, t, 'NAAM|BOLO', 'PHOTO|JALA DO', 38.7, 39.5, 900); vignette(c, 0.45, 0.2, 0.78);
}
function sEnd(c, t) { sm3End(c, t, { t0: TL.cut[12], kicker: 'COMMENT MEIN LIKHO', lines: ['NAAM BOLO', 'YA', 'PHOTO JALA DO?'], btn: 'PART 5 KAL', bg: (c) => glow(c, W / 2, 640, 460, 'rgba(60,80,170,0.28)') }); }
const SCENES = [sHook, sTrunk, sAsk, sUncle, sNight, sAaya, sChappal, sRule, sPhoto, sScare, sNaam, sQ, sEnd];
const CUTS = TL.cut.slice(1).map((t, i) => (i === 3 || i === 8 ? { t, d: 0.22, type: 'whip', dir: i === 3 ? 1 : -1 } : { t, d: 0.001 }));
const COVER = { a: 'YE BACHCHA', b: 'KAUN HAI?', part: 4, series: 'Ghar Ka Naam', dy: 50, draw: (c) => { c.fillStyle = '#0a0a1e'; c.fillRect(0, -80, W, H + 80); glow(c, W / 2, 660, 600, 'rgba(80,100,200,0.45)'); hBachcha(c, 360, 600, 1.5, 36, { mouth: 0.4, wide: 1, look: 0 }); c.save(); c.translate(560, 1050); c.rotate(0.14); hPhoto(c, 0, 0, 0.32, 0); c.restore(); } };

function explainer(ctx, t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none'; ctx.globalCompositeOperation = 'source-over';
  if (t < SM3_COVER_T - 0.001) { coverCard(ctx, COVER); return; }
  composite(ctx, t, SCENES, CUTS, (c) => { c.fillStyle = '#000'; c.fillRect(0, 0, W, H); });
  if (t >= TL.scare && t < TL.scare + 0.4) { const r = rng('gl' + Math.floor(t * 30)); for (let i = 0; i < 7; i++) { const y = r() * H, h = 10 + r() * 60; ctx.drawImage(ctx.canvas, 0, y, W, h, (r() - 0.5) * 80, y, W, h); } }
  ctx.setTransform(1, 0, 0, 1, 0, 0); if (t < TL.cut[12]) { ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = 'rgb(9,10,22)'; ctx.fillRect(0, 0, W, H); ctx.globalCompositeOperation = 'source-over'; } grain(ctx, t, 0.04);
  if (t >= TL.scare && t < TL.scare + 0.12) { ctx.fillStyle = '#fff'; ctx.globalAlpha = 0.65 * (1 - span(t, TL.scare, TL.scare + 0.12)); ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
  title(ctx, t); ruleChip(ctx, t); if (t < TL.cut[12]) captions(ctx, t);
}

// =================================== SOUND SCORE ===================================
function scoreSound(k) {
  k = gainKit(k, 1.7); const S = TL.scare;
  k.drone(0.3, 16.09, { note: 'E1', gain: 0.6 }); k.drone(16.09, 30.84, { note: 'D1', gain: 0.65 }); k.drone(30.84, S, { note: 'C1', gain: 0.5 }); k.drone(S + 0.3, TL.D, { note: 'F1', gain: 0.8 });
  k.hiss(0.3, { color: 'pink', dur: 42, filter: 'bandpass', ff: [[0, 300], [20, 480], [40, 340]], q: 0.6, gain: 0.022, a: 1.5, hold: 38, bus: 'amb' });
  for (let t = 0.6; t < 4.0; t += 0.95) { k.voice(t, { f: [[0, 78], [0.1, 42]], dur: 0.22, gain: 0.12, soft: true }); k.voice(t + 0.17, { f: [[0, 68], [0.1, 38]], dur: 0.2, gain: 0.08, soft: true }); }
  k.play('click', 5.0, { gain: 0.6 }); k.play('click', 7.3, { gain: 0.4 });
  k.hiss(19.0, { color: 'brown', dur: 2.2, filter: 'bandpass', ff: [[0, 220], [2.2, 420]], q: 2, gain: 0.05, a: 0.4, pan: 0.5 });
  for (let t = 31.0; t < S - 0.2; t += 0.8) { k.voice(t, { f: [[0, 80], [0.1, 42]], dur: 0.22, gain: 0.14, soft: true }); k.voice(t + 0.17, { f: [[0, 70], [0.1, 38]], dur: 0.2, gain: 0.1, soft: true }); }
  k.play('riser', S - 1.2, { dur: 1.15, gain: 0.16 }); k.play('stamp', S, { gain: 0.9 }); k.play('boom', S, { gain: 0.85 }); k.play('glitch', S, { gain: 0.45 });
  k.voice(S, { type: 'sawtooth', f: [[0, 620], [0.1, 2100], [0.5, 1300]], dur: 0.6, gain: 0.1, a: 0.003, filter: 'bandpass', ff: 2100, q: 1.2, verb: 0.3 });
  k.play('pop', 38.7, { f: 620, gain: 0.45 }); k.play('pop', 39.5, { f: 760, gain: 0.45 });
  SND.chord(k, TL.cut[12], ['D3', 'F3', 'Ab3'], 0.6, 2.4);
}
