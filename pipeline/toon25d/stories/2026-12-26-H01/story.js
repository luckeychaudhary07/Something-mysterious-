// =====================================================================================================
// DEMO STORY: Series H "Ghar Ka Naam", Part 1  (Horror Toon 2.5D, new system: 2 videos a day, YouTube + Instagram)
// =====================================================================================================
// times come from caps.json (voice 43.0 s). 0-0.2 s = cover frame. Scopes: the question and "Part 2, kal" are scope short (cut in the long video).
const TL = { D: 43.75, cut: [0, 1.46, 3.72, 6.42, 8.78, 10.32, 12.28, 15.45, 18.12, 19.3, 22.62, 25.46, 27.6, 28.98, 32.4, 35.45, 39.6, 41.75], off: 1.12, on: 12.95, self: 17.45, scare: 36.5 };
const TITLE = { t: [0.32, 2.5], l1: 'PART 1', l2: 'GHAR KA NAAM' };
const CAPS = [
  [0.24, 1.4, "Tumne *light* band ki..."],
  [1.96, 3.47, "aur andhere mein *Maa boli.*"],
  [3.79, 4.86, "\"So gaye kya?\""],
  [5.25, 6.2, "\"*Light jala do.*\""],
  [6.54, 8.57, "Par Maa toh *kitchen* mein bartan dho rahi hain."],
  [8.85, 10.07, "\"Maa, aapne bulaya?\""],
  [10.38, 12.09, "\"*Nahi toh.* Maine kuch nahi kaha.\""],
  [12.35, 13.24, "Tumne light jalayi."],
  [13.78, 14.8, "Kamra *khaali* tha."],
  [15.7, 18.02, "Phir light... *apne aap band ho gayi.*"],
  [18.2, 19.12, "\"*Paas aao na...*\""],
  [19.38, 20.67, "Is baar awaaz..."],
  [21.07, 22.38, "*bistar ke neeche* se aayi."],
  [22.78, 24.02, "Maa daudkar aayi."],
  [24.42, 25.32, "Chehra *safed.*"],
  [25.57, 27.26, "\"Usne tumhara *GHAR KA NAAM* liya?\""],
  [27.65, 28.85, "\"Nahi... nahi liya.\""],
  [29.04, 30.83, "\"Jab tak wo ghar ka naam na le..."],
  [31.11, 32.18, "use *JAWAB MAT DENA.*\""],
  [32.45, 35.36, "Tabhi andhere mein... *koi hansa.*"],
  [36.77, 38.04, "\"*Ghar ka naam...*"],
  [38.27, 39.19, "*bata do.*\""],
  [39.65, 40.38, "*Naam bataoge...*"],
  [40.78, 41.51, "ya *chup rahoge?*"],
  [41.79, 42.96, "*Part 2,* kal."],
];
const RULES = [[29.3, 32.1, 1, 'JAB TAK NAAM NA LE', 'JAWAB MAT DENA']];
const END = null;
// @USE sm3-kit

// real sounds (library), a few only
SAMPLE_CUES.push([2.75, 'zombie_gasp', { gain: 0.2, hitAt: 0.41, pan: 0.5 }]);
SAMPLE_CUES.push([18.1, 'horror_swish', { gain: 0.24, hitAt: 0.99 }]);
SAMPLE_CUES.push([19.4, 'graveyard_wind', { gain: 0.09, from: 1.0, dur: 9.5, fadeIn: 1.2, fadeOut: 1.6 }]);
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

// ---------- scenes ----------
function sSwitch(c, t) {           // 0-1.46 HOOK: your finger, the switch, darkness
  const lit = t < TL.off, press = ez.inout3(span(t, 0.35, 1.05)), cam = camAt([[0, 0, 0, 0.02], [1.46, 10, 10, 0.16]], t);
  view(c, cam, [{ d: 1.2, live: (c) => { c.fillStyle = '#5d5580'; c.fillRect(-1000, -700, 2800, 3000); c.fillStyle = 'rgba(0,0,0,0.10)'; for (let x = -900; x < 1700; x += 120) c.fillRect(x, -700, 8, 3000); } },
    { d: 0.9, live: (c) => hSwitch(c, 320, 540, 1.22, lit ? 1 : 0, lit) },
    { d: 0.3, live: (c, t) => { const x = lerp(760, 470, press) + (t > TL.off ? (t - TL.off) * 60 : 0), y = lerp(1120, 640, press); c.save(); c.translate(x, y); c.rotate(-0.62); c.beginPath(); c.moveTo(0, 330); c.lineTo(0, 170); stroke2(c, H_TUM.skin, 92); c.beginPath(); c.roundRect(-62, 40, 124, 150, 44); inked(c, H_TUM.skin, 6); [[34, 60, 74], [8, 40, 70]].forEach(([fx, fy, L]) => { c.beginPath(); c.roundRect(fx - 8, fy, 40, L, 18); inked(c, H_TUM.skin, 5); }); c.beginPath(); c.roundRect(-56, -86, 42, 170, 21); inked(c, H_TUM.skin, 6); c.beginPath(); c.roundRect(-49, -80, 28, 32, 12); inked(c, '#f0c8a8', 3); c.restore(); } }], t);
  if (lit) { glow(c, 360, 120, 760, 'rgba(240,245,255,0.28)'); } else { blueNight(c, 0.75); darkness(c, 0.78, [{ x: 260, y: 520, r: 420, k: 0.32 }]); }
  vignette(c, 0.45, 0.25, 0.8);
}
function sDarkBed(c, t) {          // 1.46-3.72 dark room; a voice from the corner
  const lt = t - TL.cut[1], heard = t > 2.72, cam = camAt([[0, ...aimAt(0.75, 210, 610, 0.42)], [1.1, ...aimAt(0.75, 225, 610, 0.5)], [2.3, ...aimAt(0.75, 300, 610, 0.36)]], lt);
  view(c, cam, [H_OUT, hHall(false), H_WALL, H_FLOOR, H_BED, { d: 0.74, live: (c, t) => hTumBed(c, t, { eyes: heard ? 'scared' : 'normal', mouth: heard ? 'o' : 'line', look: heard ? [1, 0] : [0.2, 0.2], arms: [0.5, 1.2, 0.45, 1.2] }) }], t);
  const [bx, by] = toScreen(cam, 0.74, 110, 560); blueNight(c, 0.6); darkness(c, 0.72, [hMoon(cam), { x: bx, y: by, r: 330, k: 0.66 }]);
  waves(c, 668, 560, t, 2.75, 3.72, -1); vignette(c, 0.5, 0.2, 0.75);
}
function hNakli(c, t, k, armU) { // the shape in the corner: Maa's outline, too still, too tall
  silhouette(c, (x) => maa(x, { x: 790, y: 938, s: 1.42 + k * 0.06, f: -1, t, bindi: false, sil: true, eyes: 'shut', arms: [0.1 + 1.55 * armU, 0.12, 0.05, 0.15] }), '#07050d');
}
function sNakli(c, t) {            // 3.72-6.42 the corner: a shape like Maa
  const lt = t - TL.cut[2], arm = ez.inout3(span(t, 5.2, 5.8)), cam = camAt([[0, ...aimAt(1.0, 700, 600, 0.22)], [2.7, ...aimAt(1.0, 772, 575, 0.66)]], lt);
  view(c, cam, [H_OUT, hHall(false), H_WALL, H_FLOOR, { d: 0.95, live: (c, t) => { hNakli(c, t, span(lt, 0, 2.7), arm); const on = span(t, 3.95, 4.3); darkEyes(c, 790 - 1.44 * 30, 938 - 1.44 * 246, 1.0, t, on); if (t > 5.3) { c.save(); c.globalAlpha = 0.75 * span(t, 5.3, 5.8); c.strokeStyle = 'rgb(235,240,255)'; c.lineWidth = 4; c.beginPath(); c.arc(790 - 1.44 * 30, 938 - 1.44 * 238, 26, 0.35, PI - 0.35); c.stroke(); c.restore(); } } }], t);
  blueNight(c, 0.55); const [sx, sy] = toScreen(cam, 0.95, 760, 640); darkness(c, 0.52, [{ x: sx - 170, y: sy, r: 400, k: 0.6 }]); vignette(c, 0.6, 0.15, 0.7);
}
function sKitchen(c, t) {          // 6.42-8.78 but Maa is in the kitchen
  const lt = t - TL.cut[3], cam = camAt([[0, -60, 10, 0.02], [2.4, 40, -10, 0.24]], lt), sc = Math.sin(t * 9) * 0.16;
  view(c, cam, [H_KIT, { d: 1.0, live: (c, t) => { hWater(c, t); glow(c, 330, 130, 420, 'rgba(255,215,130,0.7)'); c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.moveTo(330, -100); c.lineTo(330, 96); c.stroke(); c.beginPath(); c.arc(330, 122, 24, 0, TAU); inked(c, '#fff0c0', 3.5); } },
    { d: 0.8, live: (c, t) => { maa(c, Object.assign({}, H_MAA, { x: 318, y: 956, s: 1.42, t, look: [0.5, 0.7], mouth: 'smile', arms: [1.02 + sc, 0.35, 0.86 - sc, 0.42] })); c.beginPath(); c.ellipse(474 + sc * 40, 690, 44, 30, 0.5 + sc, 0, TAU); inked(c, '#d6dbe2', 4); } },
    { d: -0.12, live: (c) => { c.fillStyle = '#0c0814'; if (isWide) { c.fillRect(-900, -100, 640, 1600); c.fillRect(1010, -100, 700, 1600); } else { c.fillRect(-200, -100, 250, 1600); c.fillRect(690, -100, 260, 1600); } } }], t);
  vignette(c, 0.4, 0.25, 0.8);
}
function sCall(c, t) {             // 8.78-10.32 "Maa, aapne bulaya?"
  const lt = t - TL.cut[4], cam = camAt([[0, 0, 0, 0], [1.6, 24, -8, 0.1]], lt);
  view(c, cam, [H_OUT, hHall(true), H_WALL, H_FLOOR, H_BED, { d: 0.1, live: (c, t) => toon(c, Object.assign({}, H_TUM, { x: 250, y: 1370, s: 2.9, t, eyes: 'wide', blink: false, look: [0.9, 0], mouth: t > 8.9 && t < 10.05 ? (Math.sin(t * 17) > -0.3 ? 'laugh' : 'line') : 'line', arms: [0.75, 0.5, 0.1, 0.3] })) }], t);
  blueNight(c, 0.35); darkness(c, 0.34, [hDoorL(cam, 0.8), { x: 300, y: 660, r: 420, k: 0.8 }]); waves(c, 520, 730, t, 8.95, 10.2, 1); vignette(c, 0.45, 0.2, 0.75);
}
function sMaaAns(c, t) {           // 10.32-12.28 "Nahi toh. Maine kuch nahi kaha."
  const lt = t - TL.cut[5], cam = camAt([[0, 0, 0, 0], [2, -16, -6, 0.1]], lt), sp = t > 10.38 && t < 12.1;
  view(c, cam, [H_KIT, { d: 1.0, live: (c, t) => { hWater(c, t); glow(c, 330, 130, 460, 'rgba(255,215,130,0.6)'); } },
    { d: 0.1, live: (c, t) => { maa(c, Object.assign({}, H_MAA, { x: 420, y: 1390, s: 2.9, f: -1, t, eyes: 'normal', look: [0.7, 0], mouth: sp ? (Math.sin(t * 16) > -0.2 ? 'o' : 'line') : 'line', arms: [1.2, 1.0, 0.3, 0.8] })); c.beginPath(); c.ellipse(232, 1010, 104, 60, -0.35, 0, TAU); inked(c, '#d6dbe2', 5); c.beginPath(); c.ellipse(232, 1010, 74, 40, -0.35, 0, TAU); c.strokeStyle = 'rgba(0,0,0,0.25)'; c.lineWidth = 4; c.stroke(); } }], t);
  vignette(c, 0.35, 0.25, 0.8);
}
function hLitRoom(c, cam, t, on, extra) { view(c, cam, [H_OUT, hHall(true), H_WALL, { d: 1.1, live: (c) => hTube(c, 330, 196, on) }, H_FLOOR, H_BED].concat(extra), t); }
function sLightOn(c, t) {          // 12.28-15.45 light on: the room is empty
  const lt = t - TL.cut[6], on = t > TL.on, cam = camAt([[0, ...aimAt(0.75, 400, 640, 0.12)], [1.35, ...aimAt(0.75, 380, 640, 0.02)], [3.1, ...aimAt(0.75, 760, 640, 0.08)]], lt);
  hLitRoom(c, cam, t, on, [{ d: 0.74, live: (c) => hBlanket(c, 60, 340) }, { d: 0.7, live: (c, t) => toon(c, Object.assign({}, H_TUM, { x: 326, y: HF + 8, s: 1.34, t, f: 1, eyes: on ? 'wide' : 'scared', blink: false, look: on ? [t < 14 ? -0.9 : 1, 0] : [0.8, 0], mouth: 'line', arms: t < 13.5 ? [1.85, 0.1, 0.1, 0.3] : [0.2, 0.3, 0, 0.3] })) }]);
  if (!on) { blueNight(c, 0.55); darkness(c, 0.66, [hDoorL(cam, 0.8), hMoon(cam)]); } else { c.fillStyle = `rgba(255,255,255,${0.75 * (1 - span(t, TL.on, TL.on + 0.22))})`; c.fillRect(0, 0, W, H); }
  popWord(c, 'KHAALI', 430, 300, t, 14.05, { px: 58, col: '#fff', hold: 0.9 }); vignette(c, 0.3, 0.3, 0.85);
}
function sSwitchSelf(c, t) {       // 15.45-18.12 nobody touches it: the switch goes down by itself
  const lit = t < TL.self, tr = t > 16.1 && t < TL.self ? TREM(t * 26) * 5 * span(t, 16.1, 17.3) : 0, cam = camAt([[0, 0, 20, 0.0], [2.6, 14, 16, 0.3]], t - TL.cut[7]);
  view(c, cam, [{ d: 1.2, live: (c) => { c.fillStyle = '#5d5580'; c.fillRect(-1000, -700, 2800, 3000); c.fillStyle = 'rgba(0,0,0,0.10)'; for (let x = -900; x < 1700; x += 120) c.fillRect(x, -700, 8, 3000); } },
    { d: 0.9, live: (c, t) => { hSwitch(c, 350 + tr, 560, 1.22, lit ? 1 : 0, lit); } }], t);
  if (lit) { glow(c, 360, 120, 760, 'rgba(240,245,255,0.26)'); const f = FL(t * 24) > 0.45 && t > 16.4 ? 0.35 : 0; if (f) { c.fillStyle = `rgba(4,2,12,${f})`; c.fillRect(0, 0, W, H); } } else { blueNight(c, 0.8); darkness(c, 0.86, [{ x: 360, y: 560, r: 420, k: 0.32 }]); }
  popWord(c, 'KHAT!', 520, 330, t, TL.self, { px: 74, col: '#ff3b4a', hold: 0.35, r: 0.08 }); vignette(c, 0.5, 0.22, 0.78);
}
function sPaas(c, t) {             // 18.12-19.3 "Paas aao na..." right behind you
  const lt = t - TL.cut[8], cam = camAt([[0, 0, 0, 0], [1.2, -14, 0, 0.12]], lt);
  view(c, cam, [{ d: 3, live: (c) => { c.fillStyle = '#0b0916'; c.fillRect(-1000, -700, 2800, 3000); } },
    { d: 0.6, live: (c, t) => { const a = span(lt, 0.1, 0.7); darkEyes(c, 178, 470, 2.0, t, a * 0.9); c.save(); c.globalAlpha = a * 0.75; c.strokeStyle = 'rgb(220,228,245)'; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); c.arc(178, 500, 62, 0.4, PI - 0.4); c.stroke(); c.restore(); } },
    { d: 0, live: (c, t) => toon(c, Object.assign({}, H_TUM, { x: 420, y: 1400, s: 3.0, t, eyes: 'scared', blink: false, look: [-1, -0.1], mouth: 'wobble', sweat: true })) }], t);
  blueNight(c, 0.55); darkness(c, 0.62, [{ x: 470, y: 690, r: 400, k: 0.8 }, { x: 178, y: 490, r: 200, k: 0.7 }]); waves(c, 262, 560, t, 18.2, 19.3, 1); vignette(c, 0.55, 0.15, 0.7);
}
function sUnder(c, t) {            // 19.3-22.62 the voice is under the bed now
  const lt = t - TL.cut[9], e = span(t, 21.0, 21.5), cam = camAt([[0, ...aimAt(0.6, 300, 610, 0.1)], [1.5, ...aimAt(0.6, 262, 800, 0.62)], [3.4, ...aimAt(0.6, 250, 830, 0.88)]], lt);
  view(c, cam, [H_OUT, hHall(true), H_WALL, H_FLOOR, H_BED, { d: 0.74, live: (c, t) => { hBlanket(c, 60, 340); if (e > 0) { darkEyes(c, 214, 858, 1.35, t, e); } } }, { d: 0.62, live: (c, t) => { const k = ez.out3(span(t, 21.45, 22.2)); if (k > 0) { hFingers(c, 262, 890, 0.5, t, k); } } },
    { d: 0.45, live: (c, t) => toon(c, Object.assign({}, H_TUM, { x: 486, y: HF + 16, s: 1.36, f: -1, t, eyes: 'scared', blink: false, look: [0.6, 0.9], mouth: 'o', sweat: true, arms: [0.5, 1.5, 0.3, 1.4] })) }], t);
  blueNight(c, 0.5); const [ux, uy] = toScreen(cam, 0.74, 230, 850); darkness(c, 0.6, [{ x: ux, y: uy, r: 330, k: 0.62 }, hDoorL(cam, 0.55)]); vignette(c, 0.5, 0.18, 0.72);
}
function sMaaRun(c, t) {           // 22.62-25.46 Maa comes running, white as paper
  if (t < 24.3) { const lt = t - TL.cut[10], px = lerp(1010, 616, ez.out3(span(lt, 0, 1.45))), cam = camAt([[0, ...aimAt(1.2, 560, 640, 0.2)], [1.7, ...aimAt(1.2, 590, 640, 0.62)]], lt);
    view(c, cam, [H_OUT, hHall(true), { d: 1.6, live: (c, t) => maa(c, Object.assign({}, H_MAA, { x: px, y: 922, s: 1.44, f: -1, t, pose: lt < 1.4 ? 'run' : 'pant', ph: lt * 13, eyes: 'scared', blink: false, look: [0.8, 0], mouth: 'o' })) }, H_WALL, H_FLOOR], t);
    blueNight(c, 0.25); darkness(c, 0.5, [hDoorL(cam, 1), { x: toScreen(cam, 1.6, px, 700)[0], y: 640, r: 360, k: 0.7 }]); }
  else { const lt = t - 24.3, cam = camAt([[0, 0, 0, 0], [1.2, 0, -6, 0.14]], lt);
    view(c, cam, [{ d: 2, live: (c) => { c.fillStyle = '#7a5530'; c.fillRect(-1000, -700, 2800, 3000); glow(c, 420, 380, 620, 'rgba(255,205,120,0.5)'); } }, { d: 0, live: (c, t) => maa(c, Object.assign({}, H_MAA, { skin: '#e6e2dc', x: 420, y: 1420, s: 3.1, f: -1, t, eyes: 'scared', blink: false, look: [0.7, 0], mouth: 'wobble', sweat: true, arms: [0.9, 1.5, 0.5, 1.3] })) }], t); darkness(c, 0.25, [{ x: 360, y: 640, r: 560, k: 0.9 }]); }
  vignette(c, 0.45, 0.2, 0.75);
}
function hTwo(c, t, cam, o) {      // Maa holds you by the shoulders in the light of the door
  view(c, cam, [H_OUT, hHall(true), H_WALL, H_FLOOR, { d: 0.7, live: (c, t) => { toon(c, Object.assign({}, H_TUM, { x: 262, y: HF + 26, s: 1.62, f: 1, t, eyes: 'scared', blink: false, look: [0.9, -0.2], mouth: 'line', sweat: true }, o.tum || {})); maa(c, Object.assign({}, H_MAA, { skin: '#dcd2c8', x: 470, y: HF + 26, s: 1.74, f: -1, t, eyes: 'scared', blink: false, look: [0.9, 0.2], mouth: 'line', arms: [1.42, 0.12, 1.28, 0.2] }, o.maa || {})); } }], t);
  blueNight(c, 0.25); darkness(c, 0.45, [hDoorL(cam, 0.9), { x: 360, y: 640, r: 480, k: 0.75 }]); vignette(c, 0.45, 0.2, 0.78);
}
function sGhar(c, t) { const lt = t - TL.cut[11]; hTwo(c, t, camAt([[0, ...aimAt(0.7, 366, 660, 0.12)], [2.1, ...aimAt(0.7, 380, 640, 0.42)]], lt), { maa: { mouth: talk(t, 25.57, 27.26, 18) } }); }
function sNahi(c, t) {             // 27.6-28.98
  const lt = t - TL.cut[12], sh = Math.sin(t * 13) * 5 * (t > 27.7 && t < 28.7 ? 1 : 0), cam = camAt([[0, 0, 0, 0], [1.4, 8, -6, 0.1]], lt);
  view(c, cam, [{ d: 2, live: (c) => { c.fillStyle = '#1b1630'; c.fillRect(-1000, -700, 2800, 3000); glow(c, 660, 500, 460, 'rgba(255,190,110,0.35)'); } }, { d: 0, live: (c, t) => toon(c, Object.assign({}, H_TUM, { x: 310 + sh, y: 1410, s: 3.05, t, eyes: 'scared', blink: false, look: [0.8, -0.1], mouth: talk(t, 27.65, 28.85, 15), sweat: true })) }], t);
  darkness(c, 0.32, [{ x: 380, y: 660, r: 460, k: 0.9 }]); vignette(c, 0.5, 0.18, 0.72);
}
function sRule(c, t) {             // 28.98-32.4 the rule
  const lt = t - TL.cut[13], cam = camAt([[0, 0, 0, 0], [3.4, -10, -14, 0.16]], lt);
  view(c, cam, [{ d: 2, live: (c) => { c.fillStyle = '#5a3f2a'; c.fillRect(-1000, -700, 2800, 3000); glow(c, 520, 360, 620, 'rgba(255,205,120,0.5)'); } }, { d: 0, live: (c, t) => { maa(c, Object.assign({}, H_MAA, { skin: '#dcd2c8', x: 410, y: 1420, s: 3.05, f: -1, t, eyes: 'scared', blink: false, look: [0.6, 0], mouth: talk(t, 29.04, 32.2, 16), arms: [1.9, 0.7 + 0.05 * Math.sin(t * 7), 0.3, 0.6] })); c.beginPath(); c.moveTo(199, 716); c.lineTo(194 + Math.sin(t * 7) * 4, 650); stroke2(c, '#dcd2c8', 21); } }], t);
  darkness(c, 0.34, [{ x: 350, y: 660, r: 500, k: 0.9 }]); vignette(c, 0.5, 0.18, 0.74);
}
function sHansa(c, t) {            // 32.4-35.45 something laughs in the dark above them
  const lt = t - TL.cut[14], up = ez.inout3(span(t, 33.6, 35.3)), cam = camAt([[0, ...aimAt(0.7, 360, 640, 0.08)], [1.1, ...aimAt(0.7, 360, 640, 0.02)], [2.9, ...aimAt(0.7, 360, 330, 0.0)]], lt);
  view(c, cam, [H_OUT, hHall(t < 33.5), H_WALL, { d: 1.1, live: (c) => hTube(c, 330, 196, false) }, H_FLOOR, H_BED, { d: 0.7, live: (c, t) => { hBlanket(c, 60, 340); toon(c, Object.assign({}, H_TUM, { x: 300, y: HF + 16, s: 1.36, f: 1, t, eyes: 'scared', blink: false, look: [0.4, -1], mouth: 'o', sweat: true, arms: [0.4, 1.6, 0.2, 1.5] })); maa(c, Object.assign({}, H_MAA, { skin: '#dcd2c8', x: 432, y: HF + 16, s: 1.46, f: -1, t, eyes: 'scared', blink: false, look: [0.4, -1], mouth: 'line', arms: [1.4, 0.2, 1.2, 0.2] })); } }], t);
  blueNight(c, 0.6 + 0.1 * up); darkness(c, 0.62 + 0.14 * up, [hMoon(cam), { x: W / 2, y: toScreen(cam, 0.7, 360, 700)[1], r: 380, k: 0.6 }]);
  if (t > 34.3) { const a = span(t, 34.4, 35.0); darkEyes(c, 470, 210, 1.5, t, a); }
  vignette(c, 0.55, 0.16, 0.72);
}
function sUlta(c, t) {             // 35.45-39.6 it hangs from the ceiling. it is a child
  const S = TL.scare;
  if (t < S) { const lt = t - TL.cut[15]; c.fillStyle = '#080612'; c.fillRect(0, 0, W, H); const cam = camAt([[0, 0, 0, 0], [1.1, 0, 0, 0.1]], lt); view(c, cam, [{ d: 0, live: (c, t) => toon(c, Object.assign({}, H_TUM, { x: 320, y: 1440, s: 3.0, t, eyes: 'scared', blink: false, look: [0.2, -1], mouth: 'wobble', sweat: true })) }], t);
    blueNight(c, 0.5); darkness(c, 0.5, [{ x: 360, y: 700, r: 420, k: 0.9 }]); [[35.6, 190, 300], [35.86, 520, 250], [36.12, 350, 190]].forEach(([t0, x, y]) => popWord(c, 'HI', x, y, t, t0, { px: 60, col: '#9fc4ff', hold: 0.3, shake: 1 })); vignette(c, 0.6, 0.15, 0.7); return; }
  const lt = t - S, y = lerp(-420, 560, ez.back(span(lt, 0, 0.2), 1.2)) + Math.sin(t * 1.5) * 8, sp = (t > 36.72 && t < 38.05) || (t > 38.25 && t < 39.2), m = sp ? 0.35 + 0.65 * Math.abs(Math.sin(t * 11)) : 0;
  c.fillStyle = '#080816'; c.fillRect(0, 0, W, H); glow(c, W / 2, 620, 560, 'rgba(70,90,170,0.35)');
  c.save(); shake(c, t, [S + 0.05, S + 0.16], 22, 0.5); hBachcha(c, W / 2 + SWAY(t * 0.8) * 16, y, 1.34 + lt * 0.05, t, { rot: PI + SWAY(t * 0.6) * 0.06, mouth: m, wide: span(t, 39.1, 39.5), look: SWAY(t * 0.5) }); c.restore();
  vignette(c, 0.6, 0.2, 0.74);
}
function sQ(c, t) {                // 39.6-41.75 the vote
  const lt = t - TL.cut[16], cam = camAt([[0, 0, 0, 0], [2.2, 0, -8, 0.08]], lt);
  view(c, cam, [{ d: 2, live: (c) => { c.fillStyle = '#0d0a1c'; c.fillRect(-1000, -700, 2800, 3000); } }, { d: 0.3, live: (c, t) => { c.save(); c.globalAlpha = 0.55; hBachcha(c, 360, 60, 1.0, t, { rot: PI, wide: 1 }); c.restore(); } }, { d: 0, live: (c, t) => toon(c, Object.assign({}, H_TUM, { x: 330, y: 1230, s: 2.5, t, eyes: 'scared', blink: false, look: [0.1, -0.8], mouth: 'wobble', sweat: true, arms: [1.57, 2.05, 1.37, 2.37] })) }], t);
  blueNight(c, 0.4); darkness(c, 0.45, [{ x: 360, y: 600, r: 460, k: 0.9 }]); choiceCards(c, t, 'NAAM|BATAOGE', 'CHUP|RAHOGE', 39.68, 40.8, 880); vignette(c, 0.45, 0.2, 0.78);
}
function sEnd(c, t) { sm3End(c, t, { t0: TL.cut[17], kicker: 'COMMENT MEIN LIKHO', lines: ['TUMHARA', 'GHAR KA NAAM', 'KYA HAI?'], btn: 'PART 2 KAL', bg: (c) => glow(c, W / 2, 640, 460, 'rgba(60,80,170,0.28)') }); }
const SCENES = [sSwitch, sDarkBed, sNakli, sKitchen, sCall, sMaaAns, sLightOn, sSwitchSelf, sPaas, sUnder, sMaaRun, sGhar, sNahi, sRule, sHansa, sUlta, sQ, sEnd];
const CUTS = TL.cut.slice(1).map((t, i) => (i === 2 || i === 9 ? { t, d: 0.22, type: 'whip', dir: i === 2 ? 1 : -1 } : { t, d: 0.001 }));
const COVER = { a: 'NAAM MAT', b: 'BATANA!', part: 1, series: 'Ghar Ka Naam', dy: 70, draw: (c) => { c.fillStyle = '#0a0a1e'; c.fillRect(0, -80, W, H + 80); glow(c, W / 2, 660, 600, 'rgba(80,100,200,0.45)'); hBachcha(c, W / 2, 610, 1.24, 37.2, { rot: PI + 0.05, mouth: 0.5, wide: 1, look: 0 }); } };

function explainer(ctx, t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none'; ctx.globalCompositeOperation = 'source-over';
  if (t < SM3_COVER_T - 0.001) { coverCard(ctx, COVER); return; }
  composite(ctx, t, SCENES, CUTS, (c) => { c.fillStyle = '#000'; c.fillRect(0, 0, W, H); });
  if (t >= TL.scare && t < TL.scare + 0.4) { const r = rng('gl' + Math.floor(t * 30)); for (let i = 0; i < 7; i++) { const y = r() * H, h = 10 + r() * 60; ctx.drawImage(ctx.canvas, 0, y, W, h, (r() - 0.5) * 80, y, W, h); } }
  ctx.setTransform(1, 0, 0, 1, 0, 0); if (t < TL.cut[17]) { ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = 'rgb(9,10,22)'; ctx.fillRect(0, 0, W, H); ctx.globalCompositeOperation = 'source-over'; } grain(ctx, t, 0.04);
  if (t >= TL.scare && t < TL.scare + 0.12) { ctx.fillStyle = '#fff'; ctx.globalAlpha = 0.65 * (1 - span(t, TL.scare, TL.scare + 0.12)); ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
  title(ctx, t); ruleChip(ctx, t); if (t < TL.cut[17]) captions(ctx, t);
}

// =================================== SOUND SCORE ===================================
function scoreSound(k) {
  k = gainKit(k, 1.7); const S = TL.scare;
  k.play('riser', 0.25, { dur: 0.8, gain: 0.1 }); k.play('click', TL.off - 0.02, { gain: 1.0 }); k.voice(TL.off, { f: [[0, 260], [0.5, 34]], dur: 0.7, gain: 0.24 }); k.hiss(TL.off, { color: 'brown', dur: 0.35, filter: 'lowpass', ff: 420, gain: 0.16 });   // light off
  k.drone(TL.off, 6.4, { note: 'E1', gain: 0.75 }); k.drone(8.7, 10.3, { note: 'A1', gain: 0.4 }); k.drone(12.3, 25.4, { note: 'E1', gain: 0.6 }); k.drone(25.4, S, { note: 'D1', gain: 0.6 }); k.drone(S + 0.3, TL.D, { note: 'F1', gain: 0.8 });
  k.hiss(1.2, { color: 'pink', dur: 41, filter: 'bandpass', ff: [[0, 300], [20, 480], [40, 340]], q: 0.6, gain: 0.022, a: 1.5, hold: 37, bus: 'amb' });
  for (let t = 1.6; t < 6.2; t += 0.95) { k.voice(t, { f: [[0, 78], [0.1, 42]], dur: 0.22, gain: 0.13, soft: true }); k.voice(t + 0.17, { f: [[0, 68], [0.1, 38]], dur: 0.2, gain: 0.09, soft: true }); }   // heart
  // kitchen: running water and steel plates
  for (const [a, b] of [[6.5, 8.75], [10.35, 12.25]]) { k.hiss(a, { color: 'white', dur: b - a, filter: 'highpass', ff: 2600, gain: 0.022, a: 0.05, hold: b - a - 0.2, bus: 'amb' }); }
  [6.62, 7.3, 8.1, 8.55, 10.9, 11.6].forEach((t, i) => { [2100, 3170, 4600].forEach((f, j) => k.voice(t + (i % 2) * 0.03, { f: f * (1 + (i % 3) * 0.06), dur: 0.35 - j * 0.08, gain: 0.02 / (j + 1), a: 0.001, verb: 0.25, soft: true, pan: 0.3 })); });
  // light on, tube buzz, the switch moves by itself
  k.play('click', TL.on, { gain: 0.8 }); k.voice(TL.on, { type: 'sawtooth', f: 100, dur: TL.self - TL.on, gain: 0.007, filter: 'lowpass', ff: 320, soft: true });
  for (let t = 16.15; t < TL.self - 0.1; t += 0.14) k.play('tick', t, { f: 1500 + (t * 97 % 300), gain: 0.12 + (t - 16.1) * 0.1, soft: true });
  k.play('click', TL.self, { gain: 1.2 }); k.voice(TL.self, { f: [[0, 300], [0.6, 32]], dur: 0.8, gain: 0.26 }); k.hiss(TL.self, { color: 'brown', dur: 0.4, filter: 'lowpass', ff: 420, gain: 0.18 });
  // under the bed: a scrape, nails on tiles
  k.hiss(20.7, { color: 'brown', dur: 0.9, filter: 'bandpass', ff: [[0, 260], [0.9, 520]], q: 2, gain: 0.09, a: 0.2, pan: -0.4 }); SND.scratch(k, 21.55, 0.5, -0.3, 0.5); [21.7, 21.95, 22.2].forEach((t) => k.play('tick', t, { f: 2400, gain: 0.5, soft: true }));
  for (let t = 22.65; t < 24.1; t += 0.2) { k.voice(t, { f: [[0, 130], [0.08, 60]], dur: 0.12, gain: 0.13, soft: true, pan: 0.5 - (t - 22.6) * 0.3 }); k.hiss(t, { color: 'brown', dur: 0.06, filter: 'lowpass', ff: 700, gain: 0.07, soft: true }); }   // Maa's running feet
  k.voice(24.3, { type: 'triangle', f: [[0, 92], [1, 86]], dur: 1.2, gain: 0.06, a: 0.05, filter: 'lowpass', ff: 500, verb: 0.4 });
  k.play('pop', 29.3, { f: 700, gain: 0.35 });
  for (let t = 32.6; t < S - 0.2; t += 0.8) { k.voice(t, { f: [[0, 80], [0.1, 42]], dur: 0.22, gain: 0.15, soft: true }); k.voice(t + 0.17, { f: [[0, 70], [0.1, 38]], dur: 0.2, gain: 0.1, soft: true }); }
  k.play('click', 33.5, { gain: 0.4 }); k.play('riser', S - 1.5, { dur: 1.45, gain: 0.16 });
  k.play('stamp', S, { gain: 0.9 }); k.play('boom', S, { gain: 0.85 }); k.play('glitch', S, { gain: 0.45 });
  k.voice(S, { type: 'sawtooth', f: [[0, 620], [0.1, 2100], [0.5, 1300]], dur: 0.6, gain: 0.1, a: 0.003, filter: 'bandpass', ff: 2100, q: 1.2, verb: 0.3 });
  k.play('pop', 39.68, { f: 620, gain: 0.45 }); k.play('pop', 40.8, { f: 760, gain: 0.45 });
  SND.chord(k, TL.cut[17], ['D3', 'F3', 'Ab3'], 0.6, 2.4);
}
