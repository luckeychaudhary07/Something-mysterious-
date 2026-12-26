// =====================================================================================================
// Series H "Ghar Ka Naam", Part 3  (Horror Toon 2.5D, SM3: 2 videos a day, YouTube + Instagram)
// =====================================================================================================
// times come from caps.json (voice 41.77 s). 0-0.2 s = cover frame. Opening (0-4.45) has 3 versions (N, A, B), all the same length.
// Scope short: opening, the question, "Part 4, kal".
const TL = { D: 42.56, cut: [0, 4.45, 7.4, 12.85, 16.0, 22.1, 26.15, 27.65, 30.65, 33.15, 35.3, 37.2, 39.97], scare: 35.3 };
const TITLE = { t: [0.32, 2.5], l1: 'PART 3', l2: 'GHAR KA NAAM' };
// @CAPS
const RULES = [];
const END = null;
// @OPEN
// @USE sm3-kit

SAMPLE_CUES.push([0.6, 'graveyard_wind', { gain: 0.1, from: 1.0, dur: 9.0, fadeIn: 1.0, fadeOut: 1.6 }]);
SAMPLE_CUES.push([16.0, 'horror_swish', { gain: 0.22, hitAt: 0.99 }]);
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

// ---------- scenes ----------
function hRoom(c, cam, t, lit, extra) { view(c, cam, [H_OUT, hHall(false), H_WALL, { d: 1.1, live: (c) => hTube(c, 330, 196, lit) }, H_FLOOR, H_BED].concat(extra), t); }
function sHook(c, t) {             // 0-4.45 "Tumne phone kaat diya... par screen band nahin hui. Wo chalti rahi."
  const cam = camAt([[0, 0, 0, 0.0], [4.45, 4, -8, 0.16]], t), g = 0.6 + 0.4 * Math.sin(t * 2.5);
  view(c, cam, [{ d: 2, live: (c) => { hBigRoomBg(c, '#0d0a1c'); } }, { d: 0.4, live: (c, t) => { hFeed(c, 400, 560, 1.25, t, 0, g); } },
    { d: 0, live: (c, t) => toon(c, Object.assign({}, H_TUM, { x: 110, y: 1180, s: 1.75, t, eyes: 'scared', blink: false, look: [1, -0.2], mouth: t < 2 ? 'line' : 'o', sweat: t > 1.5, arms: [0.5, 1.1, 0.4, 1.1] })) }], t);
  blueNight(c, 0.4); darkness(c, 0.45, [{ x: 400, y: 560, r: 480, k: 0.9 }]); vignette(c, 0.5, 0.2, 0.75);
  resultBar(c, t, { A: 'PHONE KAAT DO', B: 'POOCHO KAUN HAI' });
}
function sVideo(c, t) {            // 4.45-7.4 "Phone par ek video chal rahi thi. Yehi wali."
  const lt = t - TL.cut[1], cam = camAt([[0, 0, 0, 0.0], [2.95, 0, -6, 0.2]], lt);
  view(c, cam, [{ d: 2, live: (c) => { hBigRoomBg(c, '#0d0a1c'); } }, { d: 0.3, live: (c, t) => { hFeed(c, 360, 600, 1.6, t, 0, 1); } }], t);
  blueNight(c, 0.3); darkness(c, 0.4, [{ x: 360, y: 600, r: 500, k: 0.9 }]); vignette(c, 0.5, 0.2, 0.75);
  popWord(c, 'YEHI WALI', 360, 170, t, 6.55, { px: 62, col: '#ffd23f', hold: 0.8 });
}
function sComments(c, t) {         // 7.4-12.85 "Neeche sainkdon comment the. Logon ne apne ghar ke naam likh rakhe the."
  const lt = t - TL.cut[2], cam = camAt([[0, 0, 80, 0.0], [5.45, 0, -40, 0.12]], lt);
  view(c, cam, [{ d: 2, live: (c) => { hBigRoomBg(c, '#0d0a1c'); } }, { d: 0.3, live: (c, t) => { hFeed(c, 360, 660, 1.7, t, lt * 1.1, 1); } }], t);
  blueNight(c, 0.3); darkness(c, 0.35, [{ x: 360, y: 660, r: 520, k: 0.95 }]); vignette(c, 0.5, 0.2, 0.75);
  popWord(c, 'SAINKDON COMMENT', 360, 150, t, 8.4, { px: 40, col: '#fff', hold: 1.4 }); popWord(c, 'GHAR KE NAAM', 360, 205, t, 10.9, { px: 44, col: '#ff3347', hold: 1.4 });
}
function sKitne(c, t) {            // 12.85-16.0 the child: "Kitne saare... naam."
  const lt = t - TL.cut[3], cam = camAt([[0, 0, 0, 0.04], [3.15, 0, -8, 0.2]], lt), m = (t > 12.9 && t < 15.7 && Math.sin(t * 14) > -0.2) ? 0.7 : 0.1;
  view(c, cam, [{ d: 2, live: (c) => { hBigRoomBg(c, '#07050f'); glow(c, 360, 520, 480, 'rgba(110,130,200,0.25)'); } }, { d: 0, live: (c, t) => { hBachcha(c, 360, 520, 1.4, t, { mouth: m, look: Math.sin(t * 1.5) * 0.4 }); } }], t);
  blueNight(c, 0.35); darkness(c, 0.4, [{ x: 360, y: 520, r: 440, k: 0.8 }]); waves(c, 360, 820, t, 12.9, 15.8, 1); vignette(c, 0.6, 0.14, 0.7);
  popWord(c, 'KITNE SAARE...', 360, 1060, t, 13.0, { px: 44, col: '#ffd23f', hold: 1.6 });
}
function sWindows(c, t) {          // 16.0-22.1 one by one he reads; with each name a light goes out in some home
  const lt = t - TL.cut[4], cam = camAt([[0, 0, 0, 0.0], [6.1, 0, -20, 0.2]], lt), dark = Math.floor(span(t, 17.0, 21.4) * 38);
  view(c, cam, [{ d: 3, live: (c) => { hBigRoomBg(c, '#0a0916'); } }, { d: 1.1, live: (c, t) => { hCity(c, t, dark); } },
    { d: 0.5, live: (c, t) => { c.save(); c.globalAlpha = span(t, 17.2, 18.0) * 0.9; hFeed(c, 360, 1120, 0.6, t, lt * 1.4, 1); c.restore(); } }], t);
  blueNight(c, 0.45); darkness(c, 0.3, [{ x: 360, y: 640, r: 600, k: 0.5 }]); vignette(c, 0.55, 0.16, 0.72);
  [[16.8, 130, 150, 'NAAM'], [18.6, 480, 190, 'NAAM'], [20.2, 260, 230, 'NAAM']].forEach(([t0, x, y, w], i) => popWord(c, ['EK NAAM...', 'DOOSRA...', 'TEESRA...'][i], x, y, t, t0, { px: 38, col: '#cfd8ff', hold: 1.2, r: i ? 0.06 : -0.06 }));
  popWord(c, 'LIGHT BUJH GAYI', 360, 780, t, 20.4, { px: 40, col: '#ff3347', hold: 1.5 });
}
function sHansta(c, t) {           // 22.1-26.15 "Aur har baar... wo halke se hansta tha."
  const lt = t - TL.cut[5], cam = camAt([[0, 0, 0, 0.0], [4.05, 0, -10, 0.3]], lt), wide = span(t, 24.3, 25.0);
  view(c, cam, [{ d: 2, live: (c) => { hBigRoomBg(c, '#06040c'); glow(c, 360, 520, 480, 'rgba(110,130,200,0.22)'); } }, { d: 0, live: (c, t) => { hBachcha(c, 360, 540, 1.7, t, { mouth: 0.05, wide, look: 0 }); } }], t);
  blueNight(c, 0.4); darkness(c, 0.45, [{ x: 360, y: 540, r: 430, k: 0.75 }]); vignette(c, 0.65, 0.14, 0.7);
}
function sMaaAsk(c, t) {           // 26.15-27.65 Maa: "Tumne to nahin likha na?"
  const lt = t - TL.cut[6], cam = camAt([[0, 0, 0, 0], [1.5, -8, -8, 0.14]], lt);
  view(c, cam, [{ d: 2, live: (c) => { c.fillStyle = '#5a3f2a'; c.fillRect(-1000, -700, 2800, 3000); glow(c, 520, 360, 620, 'rgba(255,205,120,0.5)'); } }, { d: 0, live: (c, t) => { maa(c, Object.assign({}, H_MAA, { skin: '#dcd2c8', x: 410, y: 1420, s: 3.05, f: -1, t, eyes: 'scared', blink: false, look: [0.6, 0], mouth: talk(t, 26.2, 27.3, 16), arms: [1.9, 0.7 + 0.05 * Math.sin(t * 7), 0.3, 0.6] })); } }], t);
  darkness(c, 0.34, [{ x: 350, y: 660, r: 500, k: 0.9 }]); vignette(c, 0.5, 0.18, 0.74);
}
function sConfess(c, t) {          // 27.65-30.65 you: "Maa... maine likha tha."
  const lt = t - TL.cut[7], cam = camAt([[0, 0, 0, 0.0], [3.0, 6, -6, 0.16]], lt);
  view(c, cam, [{ d: 2, live: (c) => { hBigRoomBg(c, '#1b1630'); glow(c, 380, 560, 520, 'rgba(120,150,230,0.3)'); } }, { d: 0, live: (c, t) => toon(c, Object.assign({}, H_TUM, { x: 310, y: 1420, s: 3.05, t, eyes: 'scared', blink: false, look: [0.2, 0.3], mouth: talk(t, 27.7, 30.4, 15), sweat: true, arms: [0.6, 1.3, 0.2, 0.5] })) }], t);
  blueNight(c, 0.3); darkness(c, 0.4, [{ x: 360, y: 660, r: 460, k: 1 }]); vignette(c, 0.5, 0.18, 0.74);
  popWord(c, 'MAINE LIKHA THA', 360, 220, t, 28.6, { px: 42, col: '#ffd23f', hold: 1.6 });
}
function sSnatch(c, t) {           // 30.65-33.15 Maa snatches the phone and deletes the comment
  const lt = t - TL.cut[8], cam = camAt([[0, 0, 0, 0.0], [2.5, 0, -8, 0.14]], lt), snatch = span(t, 31.0, 31.35), del = span(t, 32.0, 32.7);
  view(c, cam, [{ d: 2, live: (c) => { c.fillStyle = '#4a3326'; c.fillRect(-1000, -700, 2800, 3000); glow(c, 500, 400, 620, 'rgba(255,205,120,0.4)'); } },
    { d: 0, live: (c, t) => { maa(c, Object.assign({}, H_MAA, { skin: '#dcd2c8', x: 330, y: 1420, s: 3.05, f: -1, t, eyes: 'scared', blink: false, look: [0.6, 0.3], mouth: 'line', arms: [1.9 + snatch * 0.5, 0.9, 0.3, 0.6] })); } },
    { d: 0, live: (c, t) => { const px = 500 - snatch * 200, py = 760 - snatch * 100; hFeed(c, px, py, 0.6, t, 0, 0.7); c.fillStyle = `rgba(10,10,20,${0.8 * del})`; c.beginPath(); c.roundRect(px - 100, py - 10 + 30, 200 * (1 - del * 0.4), 36, 10); c.fill(); } }], t);
  darkness(c, 0.3, [{ x: 400, y: 700, r: 560, k: 0.9 }]); vignette(c, 0.5, 0.18, 0.74);
  popWord(c, 'DELETE', 420, 300, t, 32.1, { px: 62, col: '#ff3347', hold: 0.9 });
}
function sSilence(c, t) {          // 33.15-35.3 "Kamre mein sannata ho gaya."
  const lt = t - TL.cut[9], cam = camAt([[0, ...aimAt(0.75, 420, 640, 0.0)], [2.15, ...aimAt(0.75, 360, 620, 0.2)]], lt);
  hRoom(c, cam, t, false, [{ d: 0.74, live: (c, t) => { hBlanket(c, 60, 340); toon(c, Object.assign({}, H_TUM, { x: 326, y: HF + 8, s: 1.34, t, f: 1, eyes: 'scared', blink: false, look: [1, 0], mouth: 'line', arms: [0.2, 0.3, 0, 0.3] })); } },
    { d: 0.75, live: (c, t) => { const a = span(t, 34.4, 35.2); if (a > 0) darkEyes(c, 280, 860, 0.9, t, a); } }]);
  blueNight(c, 0.55); darkness(c, 0.7, [hMoon(cam), hDoorL(cam, 0.5)]); vignette(c, 0.55, 0.2, 0.75);
}
function sScare(c, t) {            // 35.3-37.2 SCARE: "Maine... padh liya."
  const lt = t - TL.cut[10], u = ez.back(span(lt, 0, 0.18), 1.3), cam = camAt([[0, 0, 0, 0.0], [1.9, 0, -12, 0.3]], lt);
  c.fillStyle = '#080612'; c.fillRect(0, 0, W, H); glow(c, W / 2, 620, 520, 'rgba(110,130,200,0.35)'); c.save(); shake(c, t, [TL.scare + 0.04, TL.scare + 0.14], 22, 0.5);
  view(c, cam, [{ d: 0, live: (c, t) => { hBachcha(c, 360, 500, 1.15 + 0.55 * u, t, { mouth: (t > 35.4 && t < 36.9 && Math.sin(t * 15) > -0.2) ? 0.8 : 0.2, wide: 1, look: 0 }); } }], t); c.restore();
  c.save(); c.translate(120, 1160); c.rotate(-0.2); c.scale(0.45, 0.45); hPhone(c, 0, 0, 1, 'COMMENT', t, 0, false); c.restore(); waves(c, 360, 960, t, 35.4, 37.1, 1);
  vignette(c, 0.6, 0.18, 0.72);
}
function sQ(c, t) {                // 37.2-39.97 the vote
  const lt = t - TL.cut[11], cam = camAt([[0, 0, 0, 0], [2.8, 0, -8, 0.1]], lt);
  view(c, cam, [{ d: 2, live: (c) => { c.fillStyle = '#12101e'; c.fillRect(-1000, -700, 2800, 3000); glow(c, 380, 540, 520, 'rgba(120,150,230,0.3)'); } }, { d: 0, live: (c, t) => { toon(c, Object.assign({}, H_TUM, { x: 300, y: 1330, s: 2.6, t, eyes: 'scared', blink: false, look: [0.4, 0.3], mouth: 'wobble', sweat: true, arms: [0.6, 1.3, 0.2, 0.5] })); } }], t);
  blueNight(c, 0.35); darkness(c, 0.4, [{ x: 360, y: 640, r: 460, k: 0.9 }]); choiceCards(c, t, 'HAAN|LIKHA THA', 'NAHI|LIKHA', 38.6, 39.4, 900); vignette(c, 0.45, 0.2, 0.78);
}
function sEnd(c, t) { sm3End(c, t, { t0: TL.cut[12], kicker: 'COMMENT MEIN LIKHO', lines: ['HAAN, LIKHA THA', 'YA', 'NAHI LIKHA?'], btn: 'PART 4 KAL', bg: (c) => glow(c, W / 2, 640, 460, 'rgba(60,80,170,0.28)') }); }
const SCENES = [sHook, sVideo, sComments, sKitne, sWindows, sHansta, sMaaAsk, sConfess, sSnatch, sSilence, sScare, sQ, sEnd];
const CUTS = TL.cut.slice(1).map((t, i) => (i === 3 || i === 9 ? { t, d: 0.22, type: 'whip', dir: i === 3 ? 1 : -1 } : { t, d: 0.001 }));
const COVER = { a: 'WO COMMENTS', b: 'PADH RAHA HAI!', part: 3, series: 'Ghar Ka Naam', dy: 50, draw: (c) => { c.fillStyle = '#0a0a1e'; c.fillRect(0, -80, W, H + 80); glow(c, W / 2, 660, 600, 'rgba(80,100,200,0.45)'); hBachcha(c, 360, 600, 1.5, 36, { mouth: 0.4, wide: 1, look: 0 }); c.save(); c.translate(560, 1050); c.rotate(0.14); c.scale(0.9, 0.9); hFeed(c, 0, 0, 0.7, 0, 0, 0.8); c.restore(); } };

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
  k.drone(0.3, 16.0, { note: 'E1', gain: 0.6 }); k.drone(16.0, 33.15, { note: 'D1', gain: 0.65 }); k.drone(33.15, S, { note: 'C1', gain: 0.5 }); k.drone(S + 0.3, TL.D, { note: 'F1', gain: 0.8 });
  k.hiss(0.3, { color: 'pink', dur: 41, filter: 'bandpass', ff: [[0, 300], [20, 480], [40, 340]], q: 0.6, gain: 0.022, a: 1.5, hold: 37, bus: 'amb' });
  for (let t = 0.6; t < 4.3; t += 0.95) { k.voice(t, { f: [[0, 78], [0.1, 42]], dur: 0.22, gain: 0.12, soft: true }); k.voice(t + 0.17, { f: [[0, 68], [0.1, 38]], dur: 0.2, gain: 0.08, soft: true }); }   // heart
  k.hiss(12.9, { color: 'brown', dur: 2.9, filter: 'bandpass', ff: [[0, 220], [2.9, 420]], q: 2, gain: 0.05, a: 0.4, pan: 0.5 });
  for (let i = 0; i < 38; i++) { const tt = 17.0 + i * 0.116; k.play('tick', tt, { f: 1500 + (i % 5) * 120, gain: 0.22, soft: true }); }   // lights going out
  k.play('click', 31.1, { gain: 0.7 }); k.play('click', 32.2, { gain: 0.5 });
  for (let t = 33.4; t < S - 0.2; t += 0.8) { k.voice(t, { f: [[0, 80], [0.1, 42]], dur: 0.22, gain: 0.14, soft: true }); k.voice(t + 0.17, { f: [[0, 70], [0.1, 38]], dur: 0.2, gain: 0.1, soft: true }); }
  k.play('riser', S - 1.2, { dur: 1.15, gain: 0.16 }); k.play('stamp', S, { gain: 0.9 }); k.play('boom', S, { gain: 0.85 }); k.play('glitch', S, { gain: 0.45 });
  k.voice(S, { type: 'sawtooth', f: [[0, 620], [0.1, 2100], [0.5, 1300]], dur: 0.6, gain: 0.1, a: 0.003, filter: 'bandpass', ff: 2100, q: 1.2, verb: 0.3 });
  k.play('pop', 38.6, { f: 620, gain: 0.45 }); k.play('pop', 39.4, { f: 760, gain: 0.45 });
  SND.chord(k, TL.cut[12], ['D3', 'F3', 'Ab3'], 0.6, 2.4);
}
