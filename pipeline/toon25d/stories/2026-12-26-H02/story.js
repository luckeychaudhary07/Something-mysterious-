// =====================================================================================================
// Series H "Ghar Ka Naam", Part 2  (Horror Toon 2.5D, SM3: 2 videos a day, YouTube + Instagram)
// =====================================================================================================
// times come from caps.json (voice 42.7 s). 0-0.2 s = cover frame. Opening (0-5.03) has 3 versions (N, A, B), all the same length.
// Scope short: opening, the question, "Part 3, kal".
const TL = { D: 43.45, cut: [0, 5.03, 8.24, 11.17, 16.6, 18.97, 23.34, 28.07, 33.45, 36.95, 37.96, 41.0], scare: 36.95 };
const TITLE = { t: [0.32, 2.5], l1: 'PART 2', l2: 'GHAR KA NAAM' };
// @CAPS
const RULES = [];
const END = null;
// @OPEN
// @USE sm3-kit

SAMPLE_CUES.push([0.6, 'graveyard_wind', { gain: 0.1, from: 1.0, dur: 9.0, fadeIn: 1.0, fadeOut: 1.6 }]);
SAMPLE_CUES.push([5.0, 'zombie_gasp', { gain: 0.18, hitAt: 0.41, pan: 0.5 }]);
SAMPLE_CUES.push([22.0, 'horror_swish', { gain: 0.22, hitAt: 0.99 }]);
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

// ---------- scenes ----------
function hRoom(c, cam, t, lit, extra) { view(c, cam, [H_OUT, hHall(false), H_WALL, { d: 1.1, live: (c) => hTube(c, 330, 196, lit) }, H_FLOOR, H_BED].concat(extra), t); }
function sHook(c, t) {             // 0-5.03 "Tum chup rahe... aur agli raat woh sabko saath le aaya."
  const cam = camAt([[0, ...aimAt(0.75, 300, 610, 0.1)], [5, ...aimAt(0.75, 360, 610, 0.3)]], t), a1 = span(t, 1.6, 2.2), a2 = span(t, 3.2, 3.8);
  view(c, cam, [H_OUT, hHall(true), H_WALL, H_FLOOR, H_BED, { d: 0.74, live: (c, t) => { hTumBed(c, t, { eyes: 'scared', mouth: 'line', look: [1, 0], arms: [0.5, 1.2, 0.45, 1.2] }); } },
    { d: 0.9, live: (c, t) => { [[520, 1.12, 2], [660, 1.3, 1], [590, 1.46, 0]].forEach(([x, s, i]) => { const k = i === 0 ? span(t, 0.4, 1.0) : i === 1 ? a1 : a2; if (k <= 0) return; silhouette(c, (xx) => maa(xx, { x, y: 938, s, f: -1, t, bindi: false, sil: true, eyes: 'shut', arms: [0.1, 0.12, 0.05, 0.15] }), '#07050d', 0.95 * k); darkEyes(c, x - 30 * s, 938 - 246 * s, s * 0.9, t, k); }); } }], t);
  const [bx, by] = toScreen(cam, 0.74, 110, 560); blueNight(c, 0.6); darkness(c, 0.7, [hMoon(cam), { x: bx, y: by, r: 330, k: 0.62 }]); vignette(c, 0.5, 0.2, 0.75);
  resultBar(c, t, { A: 'NAAM BATA DO', B: 'CHUP RAHO' });
}
function sLight(c, t) {            // 5.03-8.24 light goes. from the almirah: Dadi
  const lt = t - TL.cut[1], lit = t < 5.2, cam = camAt([[0, ...aimAt(0.75, 420, 640, 0.0)], [1.0, ...aimAt(0.75, 480, 640, 0.0)], [3.1, ...aimAt(0.75, 900, 610, 0.34)]], lt);
  hRoom(c, cam, t, lit, [{ d: 0.74, live: (c, t) => { hBlanket(c, 60, 340); toon(c, Object.assign({}, H_TUM, { x: 326, y: HF + 8, s: 1.34, t, f: 1, eyes: 'scared', blink: false, look: [1, 0], mouth: 'line', arms: [0.2, 0.3, 0, 0.3] })); } }, { d: 1.2, live: (c, t) => { const a = span(t, 6.6, 7.2); if (a > 0) darkEyes(c, 990, 560, 1.3, t, a); } }]);
  if (!lit) { blueNight(c, 0.55); darkness(c, 0.7, [hDoorL(cam, 0.6), hMoon(cam)]); } else { c.fillStyle = `rgba(255,255,255,${0.7 * (1 - span(t, 5.1, 5.3))})`; c.fillRect(0, 0, W, H); }
  vignette(c, 0.5, 0.2, 0.75);
}
function sDadi(c, t) {             // 8.24-11.17 "Beta... darwaza khol de."
  const lt = t - TL.cut[2], cam = camAt([[0, ...aimAt(1.2, 990, 640, 0.18)], [2.9, ...aimAt(1.2, 990, 640, 0.34)]], lt);
  view(c, cam, [H_WALL, H_FLOOR, { d: 1.2, live: (c, t) => { c.fillStyle = 'rgba(0,0,0,0.78)'; c.fillRect(896, 440, 80, 460); c.fillRect(1010, 440, 80, 460); const a = 0.6 + 0.4 * Math.sin(t * 3); darkEyes(c, 990, 560, 1.9, t, span(t, 8.3, 8.6)); c.save(); c.globalAlpha = span(t, 8.3, 8.8) * 0.7; c.strokeStyle = 'rgb(225,232,248)'; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.arc(990, 612 + (t > 9.2 ? Math.sin(t * 18) * 6 : 0), 36, 0.4, PI - 0.4); c.stroke(); c.restore(); } }], t);
  blueNight(c, 0.5); const [sx, sy] = toScreen(cam, 1.2, 990, 600); darkness(c, 0.62, [{ x: sx, y: sy, r: 360, k: 0.7 }]); waves(c, 520, 640, t, 8.3, 11.1, 1); vignette(c, 0.55, 0.16, 0.72);
}
function sVillage(c, t) {          // 11.17-16.6 Dadi is in the village. the voice comes from inside the wall: yours
  const lt = t - TL.cut[3], cam = camAt([[0, ...aimAt(0.7, 300, 640, 0.02)], [5.2, ...aimAt(0.7, 330, 620, 0.26)]], lt), w = t > 14.1;
  view(c, cam, [{ d: 3, live: (c) => { c.fillStyle = '#1b1630'; c.fillRect(-1000, -700, 2800, 3000); } }, { d: 1.2, live: (c, t) => { c.fillStyle = '#4b4468'; c.fillRect(380, -100, 800, 1100); c.fillStyle = 'rgba(0,0,0,0.12)'; for (let x = 380; x < 1180; x += 96) c.fillRect(x, -100, 6, 1100); c.save(); c.strokeStyle = 'rgba(0,0,0,0.6)'; c.lineWidth = 6; c.beginPath(); c.moveTo(690, 280); c.lineTo(720, 420); c.lineTo(670, 520); c.lineTo(710, 660); c.stroke(); c.restore(); if (w) { const k = span(t, 14.1, 14.6); darkEyes(c, 700, 500, 1.4, t, k * 0.8); } } },
    { d: 0, live: (c, t) => toon(c, Object.assign({}, H_TUM, { x: 270, y: 1440, s: 3.0, t, eyes: 'scared', blink: false, look: [w ? 1 : -0.5, 0], mouth: 'line', sweat: true })) }], t);
  blueNight(c, 0.45); darkness(c, 0.48, [{ x: 330, y: 680, r: 450, k: 0.8 }]); if (w) waves(c, 600, 640, t, 14.2, 16.4, -1); vignette(c, 0.55, 0.16, 0.72);
  popWord(c, 'GAON MEIN', 360, 300, t, 11.9, { px: 56, col: '#fff', hold: 1.0 }); popWord(c, 'TUMHARI AWAAZ', 380, 330, t, 15.5, { px: 52, col: '#ff3347', hold: 0.9 });
}
function sTumVoice(c, t) {         // 16.6-18.97 "Main bhi... yahin hoon." a copy of you in the wall
  const lt = t - TL.cut[4], cam = camAt([[0, 0, 0, 0.04], [2.3, 0, -8, 0.18]], lt), m = (t > 16.62 && t < 17.45) || (t > 17.86 && t < 18.7);
  view(c, cam, [{ d: 3, live: (c) => { c.fillStyle = '#0b0916'; c.fillRect(-1000, -700, 2800, 3000); } }, { d: 1.2, live: (c, t) => { c.fillStyle = '#322a4a'; c.fillRect(-200, -100, 960, 1500); c.fillStyle = lg(c, 0, 150, 0, 1060, [[0, '#3a3a66'], [1, '#161432']]); c.beginPath(); c.moveTo(260, 200); c.lineTo(430, 150); c.lineTo(470, 560); c.lineTo(420, 1000); c.lineTo(220, 1060); c.lineTo(190, 560); c.closePath(); c.fill(); } },
    { d: 0.9, live: (c, t) => { silhouette(c, (x) => toon(x, Object.assign({}, H_TUM, { x: 330, y: 1040, s: 1.9, f: 1, t, eyes: 'normal', blink: false, mouth: m ? 'o' : 'line' })), '#04030a', 1); darkEyes(c, 330 + 12, 1040 - 246 * 1.9 + 10, 1.6, t, 1); c.save(); c.globalAlpha = m ? 0.8 : 0.3; c.strokeStyle = 'rgb(225,232,248)'; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); c.ellipse(330 + 52, 1040 - 246 * 1.9 + 110, 24, m ? 14 : 3, 0, 0, TAU); c.stroke(); c.restore(); } }], t);
  blueNight(c, 0.4); darkness(c, 0.45, [{ x: 360, y: 640, r: 460, k: 0.7 }]); vignette(c, 0.6, 0.14, 0.7);
}
function sMaaTell(c, t) {          // 18.97-23.34 Maa: "Ye sabki awaaz bana leta hai. Bas ek cheez ise nahi pata."
  const lt = t - TL.cut[5], cam = camAt([[0, 0, 0, 0], [4.2, -10, -14, 0.16]], lt);
  view(c, cam, [{ d: 2, live: (c) => { c.fillStyle = '#5a3f2a'; c.fillRect(-1000, -700, 2800, 3000); glow(c, 520, 360, 620, 'rgba(255,205,120,0.5)'); } }, { d: 0, live: (c, t) => { maa(c, Object.assign({}, H_MAA, { skin: '#dcd2c8', x: 410, y: 1420, s: 3.05, f: -1, t, eyes: 'scared', blink: false, look: [0.6, 0], mouth: talk(t, 19.0, 23.1, 16), arms: [1.9, 0.7 + 0.05 * Math.sin(t * 7), 0.3, 0.6] })); c.beginPath(); c.moveTo(199, 716); c.lineTo(194 + Math.sin(t * 7) * 4, 650); stroke2(c, '#dcd2c8', 21); } }], t);
  darkness(c, 0.34, [{ x: 350, y: 660, r: 500, k: 0.9 }]); vignette(c, 0.5, 0.18, 0.74);
}
function sPhone(c, t) {            // 23.34-28.07 the phone rings: Papa. you breathe out
  const lt = t - TL.cut[6], vib = t < 25.5 ? Math.sin(t * 80) * 4 : 0, cam = camAt([[0, 0, 0, 0.0], [4.7, 6, -6, 0.14]], lt);
  if (t < 25.5) { view(c, cam, [{ d: 2, live: (c) => { c.fillStyle = '#0d0a1c'; c.fillRect(-1000, -700, 2800, 3000); } }, { d: 0.3, live: (c, t) => { hPhone(c, 360 + vib, 640, 1.65, 'PAPA', t, 0.04, true); } }], t); blueNight(c, 0.25); darkness(c, 0.3, [{ x: 360, y: 620, r: 520, k: 1 }]); }
  else { view(c, cam, [{ d: 2, live: (c) => { c.fillStyle = '#1b1630'; c.fillRect(-1000, -700, 2800, 3000); glow(c, 380, 560, 520, 'rgba(120,150,230,0.3)'); } }, { d: 0, live: (c, t) => toon(c, Object.assign({}, H_TUM, { x: 310, y: 1420, s: 3.05, t, eyes: 'normal', blink: false, look: [0.2, 0.2], mouth: t > 26.4 ? 'smile' : 'line', arms: [0.6, 1.3, 0.2, 0.5] })) }], t); blueNight(c, 0.3); darkness(c, 0.34, [{ x: 360, y: 660, r: 460, k: 1 }]); }
  vignette(c, 0.45, 0.2, 0.76);
}
function sPapaCall(c, t) {         // 28.07-33.45 Papa on the phone: "Beta, ek baat bata... humne tumhara ghar ka naam kya rakha tha?"
  const lt = t - TL.cut[7], cam = camAt([[0, 0, 0, 0.02], [5.3, -8, -6, 0.18]], lt);
  view(c, cam, [{ d: 2, live: (c) => { c.fillStyle = '#1b1630'; c.fillRect(-1000, -700, 2800, 3000); glow(c, 380, 560, 520, 'rgba(120,150,230,0.28)'); } }, { d: 0, live: (c, t) => { toon(c, Object.assign({}, H_TUM, { x: 310, y: 1420, s: 3.05, t, eyes: 'scared', blink: false, look: [0.2, 0.3], mouth: 'line', sweat: t > 30.6, arms: [3.3, 0.9, 0.2, 0.5] })); c.save(); c.translate(168, 690); c.rotate(-0.15); c.scale(0.5, 0.5); hPhone(c, 0, 0, 1, 'PAPA', t, 0, false); c.restore(); } }], t);
  blueNight(c, 0.3); darkness(c, 0.36, [{ x: 360, y: 660, r: 460, k: 1 }]); waves(c, 560, 780, t, 28.2, 33.3, -1); vignette(c, 0.5, 0.18, 0.74);
  popWord(c, 'GHAR KA NAAM?', 380, 300, t, 31.2, { px: 56, col: '#ffd23f', hold: 1.8 });
}
function sDoorbell(c, t) {         // 33.45-36.95 the bell. "Bahar... Papa khade the."
  const lt = t - TL.cut[8], cam = camAt([[0, ...aimAt(0.75, 420, 640, 0.0)], [3.4, ...aimAt(0.75, 600, 650, 0.4)]], lt), open = span(t, 35.6, 36.2);
  view(c, cam, [H_OUT, { d: 2.1, live: (c) => { c.fillStyle = '#12101c'; c.fillRect(300, 200, 620, 900); } }, H_WALL, H_FLOOR, H_BED,
    { d: 0.9, live: (c, t) => { c.fillStyle = `rgb(${Math.round(7 + 143 * open)},${Math.round(5 + 95 * open)},${Math.round(13 + 45 * open)})`; c.fillRect(520, 420, 168, 492); if (open > 0) { silhouette(c, (x) => hPapa(x, { x: 604, y: 912, s: 0.98, f: -1, t, eyes: 'normal', mouth: 'line' }), '#06040b', open); } } },
    { d: 0.74, live: (c, t) => toon(c, Object.assign({}, H_TUM, { x: 190, y: HF + 8, s: 1.34, t, f: 1, eyes: 'scared', blink: false, look: [1, 0], mouth: 'o', arms: [0.2, 0.3, 0, 0.3] })) }], t);
  blueNight(c, 0.5); darkness(c, 0.58, [hMoon(cam), hDoorL(cam, 0.5)]); vignette(c, 0.5, 0.2, 0.74);
  [[33.5, 160, 300], [34.2, 520, 250]].forEach(([t0, x, y], i) => popWord(c, i ? 'TONG' : 'TING', x, y, t, t0, { px: 62, col: '#ffd23f', hold: 0.5, r: i ? 0.1 : -0.1 }));
}
function sScare(c, t) {            // 36.95-37.96 SCARE: Papa at the door, the phone in his hand is dark
  const lt = t - TL.cut[9], u = ez.back(span(lt, 0, 0.18), 1.3), cam = camAt([[0, 0, 0, 0.0], [1.0, 0, -12, 0.3]], lt);
  c.fillStyle = '#080612'; c.fillRect(0, 0, W, H); glow(c, W / 2, 620, 520, 'rgba(110,130,200,0.35)'); c.save(); shake(c, t, [TL.scare + 0.04, TL.scare + 0.14], 22, 0.5);
  view(c, cam, [{ d: 0, live: (c, t) => { hPapa(c, { x: 340, y: 1480, s: 2.7 + 0.5 * u, t, eyes: 'void', blink: false, look: [0, 0], mouth: 'smile', arms: [0.3, 0.2, 0.15, 0.2] }); c.save(); c.translate(80, 1080); c.rotate(-0.2); c.beginPath(); c.roundRect(-46, -90, 92, 180, 14); inked(c, '#0c0b12', 5); c.restore(); } }], t); c.restore();
  c.save(); c.translate(600, 1500); c.rotate(0.12); c.scale(0.5, 0.5); hPhone(c, 0, 0, 1, 'PAPA', t, 0, false); c.restore(); waves(c, 560, 1380, t, 37.1, 37.9, -1);
  vignette(c, 0.6, 0.18, 0.72);
}
function sQ(c, t) {                // 37.96-41.0 the vote
  const lt = t - TL.cut[10], cam = camAt([[0, 0, 0, 0], [3, 0, -8, 0.1]], lt);
  view(c, cam, [{ d: 2, live: (c) => { c.fillStyle = '#12101e'; c.fillRect(-1000, -700, 2800, 3000); glow(c, 380, 540, 520, 'rgba(120,150,230,0.3)'); } }, { d: 0, live: (c, t) => { toon(c, Object.assign({}, H_TUM, { x: 300, y: 1330, s: 2.6, t, eyes: 'scared', blink: false, look: [0.4, 0.3], mouth: 'wobble', sweat: true, arms: [3.3, 0.9, 0.2, 0.5] })); c.save(); c.translate(184, 700); c.rotate(-0.15); c.scale(0.44, 0.44); hPhone(c, 0, 0, 1, 'PAPA', t, 0, false); c.restore(); } }], t);
  blueNight(c, 0.35); darkness(c, 0.4, [{ x: 360, y: 640, r: 460, k: 0.9 }]); choiceCards(c, t, 'PHONE|KAAT DO', 'POOCHO|KAUN HAI', 38.9, 40.2, 900); vignette(c, 0.45, 0.2, 0.78);
}
function sEnd(c, t) { sm3End(c, t, { t0: TL.cut[11], kicker: 'COMMENT MEIN LIKHO', lines: ['PHONE KAAT DO', 'YA POOCHO', 'KAUN HAI?'], btn: 'PART 3 KAL', bg: (c) => glow(c, W / 2, 640, 460, 'rgba(60,80,170,0.28)') }); }
const SCENES = [sHook, sLight, sDadi, sVillage, sTumVoice, sMaaTell, sPhone, sPapaCall, sDoorbell, sScare, sQ, sEnd];
const CUTS = TL.cut.slice(1).map((t, i) => (i === 1 || i === 8 ? { t, d: 0.22, type: 'whip', dir: i === 1 ? 1 : -1 } : { t, d: 0.001 }));
const COVER = { a: 'PHONE PAR', b: 'PAPA NAHI THE!', part: 2, series: 'Ghar Ka Naam', dy: 50, draw: (c) => { c.fillStyle = '#0a0a1e'; c.fillRect(0, -80, W, H + 80); glow(c, W / 2, 660, 600, 'rgba(80,100,200,0.45)'); hPapa(c, { x: 300, y: 1450, s: 3.3, t: 37.4, eyes: 'void', blink: false, look: [0, 0], mouth: 'smile', arms: [0.3, 0.2, 0.15, 0.2] }); c.save(); c.translate(620, 1260); c.rotate(0.14); c.scale(0.55, 0.55); hPhone(c, 0, 0, 1, 'PAPA', 1, 0, false); c.restore(); } };

function explainer(ctx, t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none'; ctx.globalCompositeOperation = 'source-over';
  if (t < SM3_COVER_T - 0.001) { coverCard(ctx, COVER); return; }
  composite(ctx, t, SCENES, CUTS, (c) => { c.fillStyle = '#000'; c.fillRect(0, 0, W, H); });
  if (t >= TL.scare && t < TL.scare + 0.4) { const r = rng('gl' + Math.floor(t * 30)); for (let i = 0; i < 7; i++) { const y = r() * H, h = 10 + r() * 60; ctx.drawImage(ctx.canvas, 0, y, W, h, (r() - 0.5) * 80, y, W, h); } }
  ctx.setTransform(1, 0, 0, 1, 0, 0); if (t < TL.cut[11]) { ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = 'rgb(9,10,22)'; ctx.fillRect(0, 0, W, H); ctx.globalCompositeOperation = 'source-over'; } grain(ctx, t, 0.04);
  if (t >= TL.scare && t < TL.scare + 0.12) { ctx.fillStyle = '#fff'; ctx.globalAlpha = 0.65 * (1 - span(t, TL.scare, TL.scare + 0.12)); ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
  title(ctx, t); ruleChip(ctx, t); if (t < TL.cut[11]) captions(ctx, t);
}

// =================================== SOUND SCORE ===================================
function scoreSound(k) {
  k = gainKit(k, 1.7); const S = TL.scare;
  k.drone(0.3, 5.0, { note: 'E1', gain: 0.6 }); k.drone(5.0, 28.0, { note: 'E1', gain: 0.65 }); k.drone(28.0, S, { note: 'D1', gain: 0.6 }); k.drone(S + 0.3, TL.D, { note: 'F1', gain: 0.8 });
  k.hiss(0.3, { color: 'pink', dur: 41, filter: 'bandpass', ff: [[0, 300], [20, 480], [40, 340]], q: 0.6, gain: 0.022, a: 1.5, hold: 37, bus: 'amb' });
  k.play('click', 5.15, { gain: 1.0 }); k.voice(5.2, { f: [[0, 260], [0.5, 34]], dur: 0.7, gain: 0.24 }); k.hiss(5.2, { color: 'brown', dur: 0.35, filter: 'lowpass', ff: 420, gain: 0.16 });   // the light goes
  for (let t = 0.6; t < 5.0; t += 0.95) { k.voice(t, { f: [[0, 78], [0.1, 42]], dur: 0.22, gain: 0.12, soft: true }); k.voice(t + 0.17, { f: [[0, 68], [0.1, 38]], dur: 0.2, gain: 0.08, soft: true }); }   // heart
  k.hiss(8.2, { color: 'brown', dur: 2.9, filter: 'bandpass', ff: [[0, 220], [2.9, 420]], q: 2, gain: 0.05, a: 0.4, pan: 0.5 });
  k.voice(14.1, { f: [[0, 120], [0.6, 60]], dur: 0.9, gain: 0.1, verb: 0.4 }); k.play('tick', 12.0, { f: 2200, gain: 0.4, soft: true });
  const ring = (t, g) => { for (let i = 0; i < 9; i++) k.voice(t + i * 0.034, { type: 'triangle', f: i % 2 ? 1320 : 1046, dur: 0.06, gain: 0.07 * g, a: 0.002, verb: 0.2, pan: 0.4 }); k.voice(t, { type: 'sawtooth', f: 74, dur: 0.32, gain: 0.03 * g, filter: 'lowpass', ff: 240 }); };
  [23.4, 23.95, 24.5, 25.05].forEach((t) => ring(t, 1));
  k.play('click', 28.0, { gain: 0.5 });
  [33.5, 34.2].forEach((t, i) => { [i ? 523 : 659, i ? 392 : 523].forEach((f, j) => k.voice(t + j * 0.35, { type: 'sine', f, dur: 0.9, gain: 0.09, a: 0.004, verb: 0.4, pan: 0.3 })); });
  for (let t = 34.5; t < S - 0.3; t += 0.8) { k.voice(t, { f: [[0, 80], [0.1, 42]], dur: 0.22, gain: 0.14, soft: true }); k.voice(t + 0.17, { f: [[0, 70], [0.1, 38]], dur: 0.2, gain: 0.1, soft: true }); }
  k.play('riser', S - 1.5, { dur: 1.45, gain: 0.16 }); k.play('stamp', S, { gain: 0.9 }); k.play('boom', S, { gain: 0.85 }); k.play('glitch', S, { gain: 0.45 });
  k.voice(S, { type: 'sawtooth', f: [[0, 620], [0.1, 2100], [0.5, 1300]], dur: 0.6, gain: 0.1, a: 0.003, filter: 'bandpass', ff: 2100, q: 1.2, verb: 0.3 });
  k.play('pop', 38.9, { f: 620, gain: 0.45 }); k.play('pop', 40.2, { f: 760, gain: 0.45 });
  SND.chord(k, TL.cut[11], ['D3', 'F3', 'Ab3'], 0.6, 2.4);
}
