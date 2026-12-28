// =====================================================================================================
// Series K "Andar Kaun Hai?", Part 5  (Horror Toon 2.5D, SM3: 2 videos a day, YouTube + Instagram)
// =====================================================================================================
// times come from caps.json (voice 40.58 s). 0-0.2 s = cover frame. Opening (0-4.4) has 3 versions (N, A, B), all the same length.
// Scope short: opening, the question, "Aakhri part, kal".
const TL = { D: 41.4, cut: [0, 4.4, 7.37, 10.26, 12.92, 14.93, 16.6, 18.22, 20.76, 23.24, 25.88, 28.88, 30.86, 32.96, 34.52, 36.54, 38.88], scare: 30.86 };
const TITLE = { t: [0.32, 2.6], l1: 'PART 5', l2: 'ANDAR KAUN HAI?' };
// @CAPS
const RULES = [];
const END = null;
// @OPEN
// @USE sm3-kit

SAMPLE_CUES.push([0.4, 'graveyard_wind', { gain: 0.12, from: 1.0, dur: 9.0, fadeIn: 1.0, fadeOut: 1.6 }]);
SAMPLE_CUES.push([4.4, 'horror_swish', { gain: 0.3, hitAt: 0.99 }]);
SAMPLE_CUES.push([7.37, 'terror_transition', { gain: 0.12, from: 0.5, dur: 2.4, fadeIn: 0.3, fadeOut: 1.0 }]);
SAMPLE_CUES.push([28.88, 'horror_swish', { gain: 0.22, hitAt: 0.99 }]);
SAMPLE_CUES.push([TL.scare, 'hit_drum', { gain: 0.75, hitAt: 0.03 }]);
SAMPLE_CUES.push([33.4, 'graveyard_wind', { gain: 0.12, from: 5.0, dur: 3.2, fadeIn: 0.4, fadeOut: 0.8 }]);


// ---------- cast (same constants in every part of this series) ----------
const K_TUM = { jacket: '#d9622b', pants: '#2b3350', skin: '#dca27a', hair: '#1a1210', hairStyle: 'spiky', hood: true, bag: '#2f6f7a' };
const K_ANDAR = Object.assign({}, K_TUM, { skin: '#c4b3a6', bag: false });      // the same person, a little too pale
const K_MAA = { saree: '#3d6a5c', border: '#c9b48a', skin: '#b98260', hair: '#8a8690' };   // older mother, grey bun, sleeping shawl
const KF = 948;

// ---------- sets ----------
const K_SKY = { d: 10, cache: ['k_sky', -700, -600, 1500, 1200, (c) => skyArt(c, -700, -600, 1500, 1200, { moon: [610, 170, 40], stars: 160, clouds: 4, seed: 'ksky', horizon: 800 })] };
const K_FAR = { d: 3.2, cache: ['k_far', -800, 200, 1800, 1100, (c) => { for (let i = 0; i < 9; i++) houseArt(c, -760 + i * 270, 930, 220, 190 + (i % 3) * 40, { wall: '#2a2444', roof: '#1b1732', windows: [[0.18, 0.3, i === 6], [0.6, 0.3, false]], door: 0.4 }); }] };
const KW = { x: 440, y: 440, w: 210, h: 230 };       // the window of the bedroom
function kDoorArt(c, x, y, w, h) {                   // blue wooden double door with brass, a peephole, mango leaves above
  c.beginPath(); c.rect(x - 22, y - 22, w + 44, h + 22); inked(c, '#3b2a24', 5); c.beginPath(); c.rect(x, y, w, h); inked(c, '#2f6a86', 5);
  c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.moveTo(x + w / 2, y); c.lineTo(x + w / 2, y + h); c.stroke();
  [[0.08, 0.06, 0.34, 0.26], [0.58, 0.06, 0.34, 0.26], [0.08, 0.38, 0.34, 0.24], [0.58, 0.38, 0.34, 0.24], [0.08, 0.68, 0.34, 0.26], [0.58, 0.68, 0.34, 0.26]].forEach(([a, b, q, r]) => { c.beginPath(); c.rect(x + w * a, y + h * b, w * q, h * r); c.fillStyle = 'rgba(0,0,0,0.16)'; c.fill(); c.strokeStyle = 'rgba(0,0,0,0.45)'; c.lineWidth = 3; c.stroke(); });
  c.beginPath(); c.roundRect(x + w / 2 - 24, y + h * 0.5, 48, 13, 5); inked(c, '#d0a441', 3); c.beginPath(); c.arc(x + w / 2 + 34, y + h * 0.53, 12, 0, TAU); c.strokeStyle = '#d0a441'; c.lineWidth = 6; c.stroke();
  c.beginPath(); c.arc(x + w * 0.25, y + h * 0.345, 7, 0, TAU); inked(c, '#0a0a10', 3);
  for (let i = 0; i < 11; i++) { const lx = x - 8 + i * (w + 16) / 10; c.beginPath(); c.moveTo(lx - 8, y - 4); c.quadraticCurveTo(lx - 10, y + 18, lx, y + 36); c.quadraticCurveTo(lx + 10, y + 18, lx + 8, y - 4); c.closePath(); inked(c, i % 2 ? '#d98a2a' : '#3f7a3f', 2.5); }
}
function kFrontArt(c) {                              // the house front at night
  c.fillStyle = '#5a4f74'; c.fillRect(-500, 40, 2000, 890); c.fillStyle = 'rgba(0,0,0,0.10)'; const R = rng('kw'); for (let i = 0; i < 60; i++) { c.beginPath(); c.ellipse(-480 + R() * 1900, 80 + R() * 820, 30 + R() * 60, 10 + R() * 20, 0, 0, TAU); c.fill(); }
  c.fillStyle = '#45395c'; c.fillRect(-500, 800, 2000, 130); c.fillStyle = INK; c.fillRect(-500, 796, 2000, 6); c.beginPath(); c.rect(-500, 20, 2000, 34); inked(c, '#3a3050', 4);
  c.save(); c.globalCompositeOperation = 'destination-out'; c.fillRect(KW.x, KW.y, KW.w, KW.h); c.restore();
  c.beginPath(); c.rect(KW.x - 16, KW.y - 16, KW.w + 32, KW.h + 32); c.rect(KW.x, KW.y, KW.w, KW.h); c.fillStyle = '#4a3427'; c.fill('evenodd'); c.strokeStyle = INK; c.lineWidth = 4; c.strokeRect(KW.x - 16, KW.y - 16, KW.w + 32, KW.h + 32); c.strokeRect(KW.x, KW.y, KW.w, KW.h);
  for (let i = 1; i < 6; i++) { const gx = KW.x + i * KW.w / 6; c.beginPath(); c.moveTo(gx, KW.y); c.lineTo(gx, KW.y + KW.h); stroke2(c, '#2b2733', 4); }
  c.beginPath(); c.rect(KW.x - 30, KW.y + KW.h + 14, KW.w + 60, 18); inked(c, '#4a3427', 4); c.beginPath(); c.rect(KW.x - 40, KW.y - 60, KW.w + 80, 24); inked(c, '#7a4a36', 4);
  kDoorArt(c, 100, 420, 240, 500); c.beginPath(); c.roundRect(366, 470, 46, 60, 5); inked(c, '#e6dcc4', 3); txt(c, '17', 389, 510, { f: TITLE_F(24), c: '#5a3f2e', a: 'center' });
  c.beginPath(); c.rect(60, 372, 320, 16); inked(c, '#7a4a36', 4);
}
const K_FRONT = { d: 1.2, cache: ['k_front', -500, 0, 1500, 935, kFrontArt] };
const K_STREET = { d: 0.7, cache: ['k_street', -900, 880, 1900, 1500, (c) => { c.fillStyle = '#6a5f78'; c.fillRect(-900, 912, 2800, 44); c.fillStyle = INK; c.fillRect(-900, 908, 2800, 6); c.fillRect(-900, 954, 2800, 5); c.fillStyle = '#332c46'; c.fillRect(-900, 958, 2800, 700); const R = rng('ks'); c.fillStyle = 'rgba(255,255,255,0.05)'; for (let i = 0; i < 90; i++) { c.beginPath(); c.ellipse(-880 + R() * 2760, 980 + R() * 440, 6 + R() * 16, 3 + R() * 5, 0, 0, TAU); c.fill(); }
  // wet footprints that lead up to the door (never mentioned)
  [[330, 1052, -0.5], [286, 1016, -0.45], [262, 978, -0.3], [226, 938, -0.2]].forEach(([x, y, a], i) => { c.save(); c.translate(x, y); c.scale(1, 0.55); c.rotate(a); c.globalAlpha = 0.85; c.fillStyle = 'rgba(150,190,230,0.55)'; c.beginPath(); c.ellipse(0, 4, 13, 27, 0, 0, TAU); c.fill(); [[-9, -27, 5], [-3, -31, 4.5], [4, -30, 4], [10, -26, 3.6]].forEach(([p, q, r]) => { c.beginPath(); c.arc(p, q, r, 0, TAU); c.fill(); }); c.restore(); }); }] };
// the bedroom, seen from outside or inside. sleeper: 0 lying, 1 sitting up
function kBedroomArt(c) {
  c.fillStyle = '#34406a'; c.fillRect(-400, -200, 1700, 1250); c.fillStyle = 'rgba(0,0,0,0.10)'; for (let x = -400; x < 1300; x += 84) c.fillRect(x, -200, 6, 1250);
  c.beginPath(); c.rect(150, 300, 110, 140); inked(c, '#5a4030', 4); c.fillStyle = '#1d2540'; c.fillRect(160, 310, 90, 120); c.beginPath(); c.arc(192, 366, 16, 0, TAU); c.arc(224, 372, 13, 0, TAU); c.fillStyle = '#8a7a6a'; c.fill();
  c.beginPath(); c.rect(520, 250, 130, 180); inked(c, '#2b3560', 4); c.strokeStyle = 'rgba(255,255,255,0.12)'; c.lineWidth = 3; for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(534, 280 + i * 32); c.lineTo(636, 280 + i * 32); c.stroke(); }
  c.fillStyle = '#4a3a4a'; c.fillRect(-400, 900, 1700, 500); c.fillStyle = INK; c.fillRect(-400, 896, 1700, 6);
}
const kBedroom = (d) => ({ d, cache: ['k_bedroom', -400, -200, 1300, 1400, kBedroomArt] });
function kBedArt(c) { c.beginPath(); c.roundRect(30, 640, 30, 300, 8); inked(c, '#6a432c', 5); c.beginPath(); c.roundRect(640, 740, 26, 200, 8); inked(c, '#6a432c', 5); c.fillStyle = '#080712'; c.fillRect(56, 850, 590, 60); c.beginPath(); c.rect(54, 822, 594, 32); inked(c, '#7a4e34', 4); mattressArt(c, 54, 770, 594, '#cfd0dc'); }
function kSleeper(c, t, o = {}) {                    // back to us, in YOUR orange hoodie; sit 0..1
  const sit = o.sit || 0, br = Math.sin(t * 1.6) * 2;
  if (sit <= 0) { c.save(); c.translate(150, 742); // lying on the side, seen from the back: hood, shoulders, blanket
    c.beginPath(); c.ellipse(26, -2, 50, 46, 0, 0, TAU); inked(c, K_TUM.hair, 4); c.beginPath(); c.arc(64, 6, 11, 0, TAU); inked(c, K_ANDAR.skin, 3);
    c.beginPath(); c.moveTo(56, 34); c.quadraticCurveTo(70, -56 - br, 190, -66 - br); c.quadraticCurveTo(300, -60 - br, 330, 34); c.closePath(); inked(c, K_TUM.jacket, 5); c.beginPath(); c.ellipse(84, 2, 34, 42, 0.3, 0, TAU); inked(c, '#b94f20', 4);
    c.beginPath(); c.moveTo(214, -40 - br); c.quadraticCurveTo(250, 0, 300, 20); stroke2(c, K_TUM.jacket, 26);
    c.beginPath(); c.moveTo(240, 36); c.quadraticCurveTo(300, -74 - br, 420, -38); c.lineTo(492, 0); c.lineTo(492, 46); c.lineTo(236, 46); c.closePath(); inked(c, '#4d5f96', 5); c.restore(); }
  else { const a = lerp(-1.45, 0, ez.back(sit, 1.6)); c.save(); c.translate(250, 782); c.rotate(a); toon(c, Object.assign({}, K_ANDAR, { x: 0, y: 14, s: 1.3, pose: 'sit', t, blink: false, eyes: o.eyes || 'void', look: o.look || [0, 0], mouth: o.mouth || 'line', arms: [0.7, 0.3, 0.6, 0.3], f: o.f || 1 })); c.restore(); blanketArt(c, 236, 736, 404, '#4d5f96'); }
}
const kBed = (d, o) => ({ d, cache: ['k_bed', 0, 600, 700, 980, kBedArt], live: (c, t) => { kSleeper(c, t, o || {}); } });
function kBagFloor(c, x, y) { c.beginPath(); c.roundRect(x, y - 96, 78, 96, 16); inked(c, K_TUM.bag, 4); c.beginPath(); c.roundRect(x + 10, y - 50, 58, 36, 8); inked(c, '#235a64', 3); c.strokeStyle = '#1c4a52'; c.lineWidth = 6; c.beginPath(); c.arc(x + 39, y - 98, 16, PI, TAU); c.stroke(); }
// the hall inside the house: the door from inside on the left, the bedroom doorway on the right
function kHallArt(c) {
  c.fillStyle = '#6b5a55'; c.fillRect(-600, -300, 2100, 1210); c.fillStyle = 'rgba(0,0,0,0.12)'; for (let x = -600; x < 1500; x += 100) c.fillRect(x, -300, 6, 1210); c.fillStyle = '#4e403f'; c.fillRect(-600, 780, 2100, 130); c.fillStyle = INK; c.fillRect(-600, 776, 2100, 6);
  c.save(); c.globalCompositeOperation = 'destination-out'; c.fillRect(780, 380, 250, 530); c.restore(); c.beginPath(); c.rect(756, 356, 298, 556); c.rect(780, 380, 250, 532); c.fillStyle = '#4a3427'; c.fill('evenodd'); c.strokeStyle = INK; c.lineWidth = 5; c.strokeRect(756, 356, 298, 556); c.strokeRect(780, 380, 250, 532);
  c.beginPath(); c.rect(28, 300, 324, 612); inked(c, '#3b2a24', 5); c.beginPath(); c.rect(50, 322, 280, 590); inked(c, '#2a5a72', 5); c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.moveTo(190, 322); c.lineTo(190, 912); c.stroke(); [380, 560, 740].forEach((y) => { c.beginPath(); c.rect(50, y, 280, 20); inked(c, '#234c60', 4); });
  c.beginPath(); c.roundRect(120, 600, 150, 16, 6); inked(c, '#d0a441', 3.5); c.beginPath(); c.arc(258, 608, 13, 0, TAU); inked(c, '#d0a441', 3);
  c.beginPath(); c.rect(470, 380, 130, 160); inked(c, '#5a4030', 5); c.fillStyle = '#2a2430'; c.fillRect(482, 392, 106, 136); c.beginPath(); c.arc(520, 456, 18, 0, TAU); c.arc(558, 462, 15, 0, TAU); c.fillStyle = '#9a8a78'; c.fill();
  c.fillStyle = INK; c.fillRect(-600, 906, 2100, 7);
}
const K_HALL = { d: 1.2, cache: ['k_hall', -600, -300, 1500, 915, kHallArt] };
const K_HFLOOR = { d: 0.7, cache: ['k_hfloor', -700, 880, 1700, 1500, (c) => { c.fillStyle = '#57454a'; c.fillRect(-700, 896, 2400, 700); c.strokeStyle = 'rgba(0,0,0,0.28)'; c.lineWidth = 3; for (let y = 930; y < 1500; y += 54) { c.beginPath(); c.moveTo(-700, y); c.lineTo(1700, y); c.stroke(); } c.fillStyle = INK; c.fillRect(-700, 892, 2400, 6); }] };
const kNightIn = (c, a = 0.4) => blueNight(c, a);
function kGlassShine(c) { c.fillStyle = 'rgba(150,180,255,0.10)'; c.fillRect(0, 0, W, H); c.save(); c.strokeStyle = 'rgba(255,255,255,0.10)'; c.lineWidth = 46; c.beginPath(); c.moveTo(-700, 1422); c.lineTo(620, -300); c.moveTo(-700, 1780); c.lineTo(900, -300); c.stroke(); c.restore(); }
function kBarsFg(c, n = 5, w = 26, a = 1) { c.save(); c.globalAlpha = a; for (let i = 0; i < n; i++) { const x = 60 + i * (W - 120) / (n - 1); c.beginPath(); c.moveTo(x, -40); c.lineTo(x, H + 40); stroke2(c, '#2b2733', w); c.strokeStyle = 'rgba(255,255,255,0.10)'; c.lineWidth = 5; c.beginPath(); c.moveTo(x - 6, 0); c.lineTo(x - 6, H); c.stroke(); } c.restore(); }
function kSmileFace(c, x, y, s, t, g, o = {}) { // your own face, smiling too much: g 0..1
  toon(c, Object.assign({}, K_ANDAR, { x, y, s, t, eyes: g > 0.5 ? 'void' : 'wide', blink: false, look: [0.1, 0], mouth: 'none', arms: [0.1, 0.2, 0, 0.2] }, o));
  const f = o.f || 1, mx = x + f * s * lerp(32, 21, g), my = y - s * 217, w = s * lerp(15, 34, g), cu = s * lerp(4, 23, g), op = s * lerp(1, 15, g);
  c.beginPath(); c.moveTo(mx - w, my - cu * 0.7); c.quadraticCurveTo(mx, my + cu, mx + w, my - cu * 0.7); c.quadraticCurveTo(mx, my + cu + op * 2, mx - w, my - cu * 0.7); c.closePath(); inked(c, g > 0.3 ? '#f1ecdc' : INK, 5);
  if (g > 0.3) { c.save(); c.clip(); c.strokeStyle = INK; c.lineWidth = 3.5; for (let i = -7; i <= 7; i++) { c.beginPath(); c.moveTo(mx + i * w / 7.4, my - cu); c.lineTo(mx + i * w / 7.4, my + cu + op * 2); c.stroke(); } c.beginPath(); c.moveTo(mx - w, my - cu * 0.7 + op * 0.4); c.quadraticCurveTo(mx, my + cu + op, mx + w, my - cu * 0.7 + op * 0.4); c.stroke(); c.restore(); }
}


// ---------- Part 3 extras ----------
const K_PAPA = Object.assign({}, K_TUM, { jacket: '#6d7284', pants: '#2f2c3a', skin: '#b98260', hood: false, bag: false });
const kFoot = (c, x, y, a, al, k = 1) => { c.save(); c.translate(x, y); c.scale(k, 0.55 * k); c.rotate(a); c.globalAlpha = al; c.fillStyle = 'rgba(150,190,230,0.6)'; c.beginPath(); c.ellipse(0, 4, 13, 27, 0, 0, TAU); c.fill(); [[-9, -27, 5], [-3, -31, 4.5], [4, -30, 4], [10, -26, 3.6]].forEach(([p, q, r]) => { c.beginPath(); c.arc(p, q, r, 0, TAU); c.fill(); }); c.restore(); };
function kStreet(c, cam, t, extra, o = {}) { view(c, cam, [K_SKY, K_FAR, kBedroom(2.0), { d: 1.8, live: (c, t) => { c.save(); c.translate(120, -40); kBedArt(c); kSleeper(c, t, {}); c.restore(); } }, K_FRONT, { d: 1.1, live: (c, t) => lampGlow(c, -60, 930, t, 560, 3) }, K_STREET].concat(extra || []), t); blueNight(c, o.n == null ? 0.42 : o.n); }
function kHand(c, x, y, s, rot = 0, col = K_TUM.skin) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); c.beginPath(); c.roundRect(-37, -31, 74, 84, 23); inked(c, col, 4); for (let i = 0; i < 4; i++) { c.beginPath(); c.roundRect(-39 + i * 20, -62, 20, 42, 9); inked(c, col, 3); } c.restore(); }
function kBolt(c, x, y, k, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); c.beginPath(); c.roundRect(0, 0, 150, 16, 6); inked(c, '#d0a441', 3.5); c.beginPath(); c.roundRect(lerp(-70, 0, k), -4, 80, 24, 7); inked(c, '#e3b955', 3.5); c.beginPath(); c.arc(140, 8, 13, 0, TAU); inked(c, '#d0a441', 3); c.restore(); }
const kWall = (c) => { c.fillStyle = '#4e4456'; c.fillRect(-1000, -700, 2800, 3000); c.fillStyle = 'rgba(0,0,0,0.12)'; for (let x = -900; x < 1700; x += 90) c.fillRect(x, -700, 6, 3000); };
function kHallView(c, cam, t, extra) { view(c, cam, [{ d: 3, live: (c) => { c.fillStyle = '#26305a'; c.fillRect(-1000, -700, 2800, 3000); } }, K_HALL, K_HFLOOR].concat(extra || []), t); blueNight(c, 0.4); }

// ---------- Part 4 extras ----------
const K_PADOSI = { jacket: '#d8d4c8', pants: '#6a7a8a', skin: '#b98260', hair: '#9a96a0', hairStyle: 'spiky', sleeves: 'short', mustache: true, glasses: true, bag: false };
const kFill = (col) => (c) => { c.fillStyle = col; c.fillRect(-1000, -700, 2800, 3000); };
const kRing = (c, x, y, s, a = 1) => { };
// the neighbour's green door in its frame (x, y = top left)
function kGreenDoor(c, x, y, w, h, open = 0) {
  c.beginPath(); c.rect(x - 26, y - 26, w + 52, h + 26); inked(c, '#3b2f45', 5);
  c.fillStyle = '#e0b268'; c.fillRect(x, y, w, h); glow(c, x + w / 2, y + h * 0.4, w * 1.1, 'rgba(255,210,130,0.5)');
  const lw = w * (1 - open * 0.92); c.beginPath(); c.rect(x, y, lw, h); inked(c, '#3f7a52', 5);
  c.strokeStyle = 'rgba(0,0,0,0.3)'; c.lineWidth = 4; for (let i = 1; i < 4; i++) { c.beginPath(); c.moveTo(x + 8, y + h * i / 4); c.lineTo(x + lw - 8, y + h * i / 4); c.stroke(); }
  c.beginPath(); c.arc(x + lw - 22, y + h * 0.52, 11, 0, TAU); inked(c, '#d0a441', 3);
}
// a phone drawn upright, centred at x, y
function kPhoneBody(c, x, y, s, rot = 0) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); c.beginPath(); c.roundRect(-190, -380, 380, 760, 36); inked(c, '#15141c', 7); c.beginPath(); c.roundRect(-172, -362, 344, 724, 24); c.fillStyle = '#10142a'; c.fill(); }
function kPhoneEnd(c) { c.restore(); }
// the family photo: Maa on the left, Papa on the right, the gap in the middle is YOU. fill 0..1 = something grows in the gap
function kFamPhoto(c, x, y, s, t, fill = 0, o = {}) {
  c.save(); c.translate(x, y); c.scale(s, s);
  c.beginPath(); c.roundRect(0, 0, 640, 800, 10); inked(c, '#efe6cf', 8); c.beginPath(); c.rect(26, 26, 588, 748); c.fillStyle = '#6a5a8a'; c.fill();
  c.save(); c.beginPath(); c.rect(26, 26, 588, 748); c.clip(); c.fillStyle = lg(c, 0, 26, 0, 774, [[0, '#8a78b0'], [1, '#5a4a74']]); c.fillRect(26, 26, 588, 748);
  c.fillStyle = '#4a3e60'; c.fillRect(26, 650, 588, 130); c.fillStyle = INK; c.fillRect(26, 646, 588, 6);
  c.beginPath(); c.rect(420, 150, 150, 120); inked(c, '#5a4030', 4); c.fillStyle = '#d9c8a0'; c.fillRect(430, 160, 130, 100);
  maa(c, Object.assign({}, K_MAA, { x: 140, y: 800, s: 1.55, t, eyes: 'normal', blink: false, look: [0.6, 0], mouth: 'smile', arms: [0.15, 0.3, 0.1, 0.3] }));
  toon(c, Object.assign({}, K_PAPA, { x: 500, y: 800, s: 1.55, f: -1, t, eyes: 'normal', blink: false, look: [-0.6, 0], mouth: 'smile', arms: [0.15, 0.3, 0.1, 0.3] }));
  // the gap: a dotted outline of a person where you should stand
  const pul = 0.55 + 0.25 * Math.sin(t * 3);
  c.save(); c.setLineDash([10, 12]); c.strokeStyle = `rgba(255,255,255,${0.5 * pul * (1 - fill)})`; c.lineWidth = 5; c.beginPath(); c.arc(320, 392, 46, 0, TAU); c.moveTo(262, 800); c.quadraticCurveTo(262, 470, 320, 456); c.quadraticCurveTo(378, 470, 378, 800); c.stroke(); c.restore();
  if (fill > 0) { c.save(); c.globalAlpha = Math.min(1, fill); toon(c, Object.assign({}, K_ANDAR, { x: 320, y: 800, s: 1.55, t, eyes: 'void', blink: false, look: [0, 0], mouth: 'none', arms: [0.1, 0.2, 0, 0.2] })); c.restore(); if (fill > 0.7) { const sm = span(fill, 0.7, 1); c.beginPath(); c.moveTo(292, 506); c.quadraticCurveTo(320, 506 + 34 * sm, 348, 506); c.quadraticCurveTo(320, 506 + 48 * sm, 292, 506); c.closePath(); inked(c, '#f1ecdc', 3); } }
  c.restore(); c.restore();
}
function kPhoto(c, x, y, w, h, lit) {       // a small gallery thumbnail
  c.beginPath(); c.rect(x, y, w, h); inked(c, '#6a5a8a', 3); c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip();
  c.fillStyle = '#4a3e60'; c.fillRect(x, y + h * 0.78, w, h * 0.22);
  [[0.22, K_MAA.saree], [0.78, '#6d7284']].forEach(([fx, col]) => { c.beginPath(); c.arc(x + w * fx, y + h * 0.46, w * 0.09, 0, TAU); inked(c, '#b98260', 2); c.beginPath(); c.roundRect(x + w * (fx - 0.11), y + h * 0.58, w * 0.22, h * 0.42, 6); inked(c, col, 2); });
  c.setLineDash([4, 5]); c.strokeStyle = `rgba(255,255,255,${0.35 + 0.5 * lit})`; c.lineWidth = 2.5; c.beginPath(); c.arc(x + w * 0.5, y + h * 0.46, w * 0.09, 0, TAU); c.rect(x + w * 0.39, y + h * 0.58, w * 0.22, h * 0.42); c.stroke(); c.setLineDash([]);
  c.restore();
}
function kClock(c, x, y, r, mins) {
  c.beginPath(); c.arc(x, y, r + 22, 0, TAU); inked(c, '#3a2a24', 8); c.beginPath(); c.arc(x, y, r, 0, TAU); inked(c, '#efe8d6', 6);
  for (let i = 0; i < 12; i++) { const a = i * PI / 6; c.beginPath(); c.moveTo(x + Math.sin(a) * r * 0.82, y - Math.cos(a) * r * 0.82); c.lineTo(x + Math.sin(a) * r * 0.94, y - Math.cos(a) * r * 0.94); c.strokeStyle = INK; c.lineWidth = i % 3 ? 5 : 10; c.stroke(); }
  const ma = (mins % 60) * PI / 30, ha = (4 - 1 + (mins % 60) / 60 + (mins >= 60 ? 1 : 0)) * PI / 6;
  c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.sin(ha) * r * 0.5, y - Math.cos(ha) * r * 0.5); stroke2(c, '#222', 14);
  c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.sin(ma) * r * 0.78, y - Math.cos(ma) * r * 0.78); stroke2(c, '#222', 10);
  c.beginPath(); c.arc(x, y, 14, 0, TAU); inked(c, '#c4122a', 3);
}


// ---------- Part 5 extras ----------
function kCup(c, x, y, s, rot = 0, fill = 1) {            // a china cup of tea, x/y = middle of the bottom
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);
  c.beginPath(); c.arc(52, -52, 26, -1.2, 1.9); c.strokeStyle = INK; c.lineWidth = 15; c.stroke(); c.strokeStyle = '#e8e4f2'; c.lineWidth = 7; c.stroke();
  c.beginPath(); c.moveTo(-50, -92); c.quadraticCurveTo(-50, 0, 0, 0); c.quadraticCurveTo(50, 0, 50, -92); c.closePath(); inked(c, '#e8e4f2', 5);
  c.beginPath(); c.ellipse(0, -92, 50, 13, 0, 0, TAU); inked(c, '#efe9f6', 4);
  if (fill > 0) { c.beginPath(); c.ellipse(0, -90, 43, 9, 0, 0, TAU); c.fillStyle = '#b3722f'; c.fill(); }
  c.beginPath(); c.moveTo(-30, -60); c.quadraticCurveTo(0, -48, 30, -60); c.strokeStyle = '#6a8ad0'; c.lineWidth = 5; c.stroke();
  c.restore();
}
function kSteam(c, x, y, t, s = 1, a = 1) { for (let i = 0; i < 3; i++) { const p = ((t * 0.7 + i / 3) % 1); c.save(); c.globalAlpha = 0.5 * a * Math.sin(p * PI); c.beginPath(); c.moveTo(x + (i - 1) * 22 * s, y - p * 150 * s); c.bezierCurveTo(x + (i - 1) * 22 * s + 24 * s, y - p * 150 * s - 40 * s, x + (i - 1) * 22 * s - 24 * s, y - p * 150 * s - 80 * s, x + (i - 1) * 22 * s + 6 * s, y - p * 150 * s - 120 * s); c.strokeStyle = '#f2f0ff'; c.lineWidth = 9 * s; c.lineCap = 'round'; c.stroke(); c.restore(); } }
function kKite(c, x, y, rot, t) {
  c.save(); c.translate(x, y); c.rotate(rot); c.beginPath(); c.moveTo(0, -70); c.lineTo(46, 0); c.lineTo(0, 86); c.lineTo(-46, 0); c.closePath(); inked(c, '#d9622b', 4); c.beginPath(); c.moveTo(0, -70); c.lineTo(0, 86); c.moveTo(-46, 0); c.lineTo(46, 0); c.strokeStyle = 'rgba(0,0,0,0.5)'; c.lineWidth = 3; c.stroke();
  c.beginPath(); c.moveTo(0, 86); for (let i = 1; i <= 6; i++) c.lineTo(Math.sin(t * 5 + i) * 14 * (i / 3), 86 + i * 22); c.strokeStyle = '#f0e6c8'; c.lineWidth = 4; c.stroke(); c.restore();
}
const kRoofFloor = (y0 = 900) => ({ d: 0.6, live: (c) => { c.fillStyle = '#4a4260'; c.fillRect(-900, y0, 1320, 1600); c.fillStyle = INK; c.fillRect(-900, y0 - 4, 1320, 8); c.fillStyle = '#6a6080'; c.fillRect(380, y0 - 4, 60, 14); } });

// ---------- scenes ----------
function sHook(c, t) {             // 0.2-4.4 the memory comes back: the kite in the night sky, your face remembering
  const cam = camAt([[0, 0, 0, 0.0], [4.2, 10, -14, 0.14]], t);
  view(c, cam, [K_SKY, { d: 3.2, live: (c, t) => { c.fillStyle = '#1a2040'; c.fillRect(-900, 980, 2800, 700); c.fillStyle = INK; c.fillRect(-900, 976, 2800, 6); } },
    { d: 1.0, live: (c, t) => kKite(c, 520 + Math.sin(t * 2) * 14, 360 + Math.cos(t * 1.7) * 10, 0.5 + Math.sin(t * 2.2) * 0.1, t) },
    { d: 0.3, live: (c, t) => toon(c, Object.assign({}, K_TUM, { x: 270, y: 1560, s: 3.3, f: 1, t, eyes: 'wide', blink: false, look: [0.8, -0.4], mouth: 'o', sweat: true, arms: [0.9, 0.7, 0.3, 0.4] })) }], t);
  blueNight(c, 0.42); darkness(c, 0.4, [{ x: 330, y: 700, r: 560, k: 0.9 }]); fog(c, t, 1100, 160, 0.16, 2); vignette(c, 0.5, 0.18, 0.76);
  hud(c, 'WO DIN YAAD AAYA', 40, 250, { col: '#ffd23f', alpha: span(t, 2.9, 3.1) * (1 - span(t, 4.1, 4.3)) });
  resultBar(c, t, { A: 'SAUDA KARO', B: 'MAA KO BATAO' });
}
function sSlip(c, t) {             // 4.4-7.37 "Tum chhat se fisle the."  you reach for the kite and slip off the edge
  const lt = t - TL.cut[1], cam = camAt([[0, 0, 0, 0.0], [2.9, -20, -10, 0.12]], lt), lean = ez.inout3(span(lt, 0.9, 1.5)), fall = span(lt, 1.5, 2.9), px = lerp(300, 390, lean) + fall * 30, py = lerp(900, 880, lean) + fall * fall * 900;
  view(c, cam, [K_SKY, K_FAR, kRoofFloor(900), { d: 1.0, live: (c, t) => { kKite(c, 560, 360 + Math.sin(t * 2) * 12, 0.3, t); c.beginPath(); c.moveTo(560, 450); c.lineTo(px + 40, py - 330 + fall * 40); c.strokeStyle = 'rgba(240,230,200,0.7)'; c.lineWidth = 2; c.stroke(); } },
    { d: 0.3, live: (c, t) => { c.save(); c.translate(px, py); c.rotate(lean * 0.35 + fall * 1.5); c.translate(-px, -py); toon(c, Object.assign({}, K_TUM, { x: px, y: py, s: 1.6, f: 1, t, eyes: 'scared', blink: false, look: [0.8, -0.6], mouth: 'o', bag: false, arms: [2.8 + Math.sin(t * 14) * 0.2 * fall, 0.1, 2.6, 0.1] })); c.restore(); } }], t);
  blueNight(c, 0.38); darkness(c, 0.32, [{ x: 420, y: 700, r: 640, k: 0.7 }]); vignette(c, 0.55, 0.16, 0.72);
}
function sCold(c, t) {             // 7.37-10.26 "Ek thande haath ne tumhein kheench liya."  a pale cold hand closes round your wrist
  const lt = t - TL.cut[2], cam = camAt([[0, 0, 0, 0.0], [2.9, 0, -30, 0.3]], lt), g = ez.out3(span(lt, 0.25, 0.7));
  view(c, cam, [{ d: 3, live: (c, t) => { c.fillStyle = '#0e1330'; c.fillRect(-1000, -700, 2800, 3000); glow(c, 380, 600, 520, 'rgba(120,180,255,0.30)'); } },
    { d: 0.3, live: (c, t) => { c.beginPath(); c.moveTo(360, 1500); c.lineTo(372, 760); stroke2(c, K_TUM.jacket, 150); kHand(c, 370, 650, 2.7, 0.0, K_TUM.skin);
      c.beginPath(); c.moveTo(lerp(700, 560, g), lerp(-100, -60, g)); c.lineTo(lerp(520, 400, g), lerp(380, 700, g)); stroke2(c, K_ANDAR.skin, 80); kHand(c, lerp(520, 395, g), lerp(380, 770, g), 2.9, PI, K_ANDAR.skin);
      c.save(); c.globalAlpha = g * (0.5 + 0.3 * Math.sin(t * 9)); for (let i = 0; i < 9; i++) { const a = i * 0.7 + t * 0.5; c.beginPath(); c.moveTo(395 + Math.cos(a) * 90, 780 + Math.sin(a) * 70); c.lineTo(395 + Math.cos(a) * 128, 780 + Math.sin(a) * 100); c.strokeStyle = '#cfe6ff'; c.lineWidth = 5; c.lineCap = 'round'; c.stroke(); } c.restore(); } }], t);
  blueNight(c, 0.3); darkness(c, 0.3, [{ x: 380, y: 740, r: 560, k: 1 }]); vignette(c, 0.55, 0.16, 0.72);
  popWord(c, 'THANDA HAATH', 360, 250, t, 8.0, { px: 64, col: '#9fd4ff', hold: 1.4 });
}
function sNobody(c, t) {           // 10.26-12.92 "Peeche dekha... koi nahin tha."  the roof is empty; wet footprints stop at the edge
  const lt = t - TL.cut[3], cam = camAt([[0, 0, 0, 0.0], [2.6, 20, -6, 0.2]], lt);
  view(c, cam, [K_SKY, K_FAR, { d: 0.9, live: (c) => { c.fillStyle = '#2e2846'; c.fillRect(300, 640, 120, 260); c.fillRect(260, 600, 200, 60); } }, kRoofFloor(900),
    { d: 0.5, live: (c, t) => { [[330, 1030, 0.2], [350, 990, 0.1], [372, 950, 0.2], [392, 915, 0.1]].forEach(([x, y, a], i) => kFoot(c, x - 150 + i * 6, y + 60, a, 0.9, 1.15)); } },
    { d: 0.2, live: (c, t) => toon(c, Object.assign({}, K_TUM, { x: 330, y: 1300, s: 2.4, f: -1, pose: 'sit', t, eyes: 'scared', blink: false, look: [1, -0.2], mouth: 'o', sweat: true, arms: [0.8, 0.6, 0.5, 0.5] })) }], t);
  blueNight(c, 0.36); darkness(c, 0.3, [{ x: 360, y: 700, r: 620, k: 0.7 }]); fog(c, t, 960, 200, 0.2, 3); vignette(c, 0.55, 0.16, 0.72);
  popWord(c, 'KOI NAHIN', 360, 250, t, 11.2, { px: 70, col: '#fff', hold: 1.2 });
}
function sHalf(c, t) {             // 12.92-14.93 "Maine bachaya tha."  his calm face behind the bars
  const lt = t - TL.cut[4], cam = camAt([[0, 0, 0, 0.0], [2.0, 0, -6, 0.2]], lt);
  view(c, cam, [{ d: 2, live: (c) => { c.fillStyle = '#1d2346'; c.fillRect(-1000, -700, 2800, 3000); glow(c, 400, 600, 460, 'rgba(120,150,255,0.3)'); } },
    { d: 0.5, live: (c, t) => { kSmileFace(c, 360, 1440, 3.2, t, 0.35, { eyes: 'normal', look: [0.1, 0], f: 1 }); } }], t);
  blueNight(c, 0.38); darkness(c, 0.4, [{ x: 380, y: 660, r: 460, k: 1 }]); kBarsFg(c, 4, 26, 1); kGlassShine(c); vignette(c, 0.55, 0.16, 0.72);
}
function sHalf2(c, t) {            // 14.93-16.6 "Aadhi zindagi meri hai."  one face, half yours, half his
  const lt = t - TL.cut[5], cam = camAt([[0, 0, 0, 0.1], [1.6, 0, -4, 0.28]], lt), split = 360 + Math.sin(lt * 2) * 6;
  const face = (c, col, ok) => view(c, cam, [{ d: 2, live: (c) => { c.fillStyle = col; c.fillRect(-1000, -700, 2800, 3000); } }, { d: 0, live: (c, t) => { if (ok) toon(c, Object.assign({}, K_TUM, { x: 360, y: 1440, s: 3.3, f: 1, t, eyes: 'scared', blink: false, look: [0, 0], mouth: 'wobble', sweat: true, arms: [0.1, 0.2, 0, 0.2] })); else kSmileFace(c, 360, 1440, 3.3, t, 0.8, { eyes: 'void', look: [0, 0], f: 1 }); } }], t);
  c.save(); c.beginPath(); c.rect(0, 0, split, H); c.clip(); face(c, '#3b2a30', true); c.restore();
  c.save(); c.beginPath(); c.rect(split, 0, W - split, H); c.clip(); face(c, '#142046', false); c.restore();
  c.beginPath(); c.moveTo(split, -20); c.lineTo(split, H + 20); stroke2(c, '#fff', 5);
  blueNight(c, 0.3); darkness(c, 0.3, [{ x: 360, y: 700, r: 520, k: 1 }]); vignette(c, 0.55, 0.16, 0.72);
  popWord(c, 'AADHI ZINDAGI', 360, 250, t, 15.0, { px: 58, col: '#ff3347', hold: 1.3 });
}
function sClock(c, t) {            // 16.6-18.22 "Chaar bajne mein teen minute."
  const lt = t - TL.cut[6], cam = camAt([[0, 0, 0, 0.0], [1.6, 0, -6, 0.2]], lt), mins = lerp(56.2, 57.1, ez.inout3(span(lt, 0.2, 1.5)));
  view(c, cam, [{ d: 2, live: (c) => { kWall(c); glow(c, 360, 560, 520, 'rgba(255,200,140,0.22)'); } }, { d: 0.4, live: (c, t) => { kClock(c, 360, 660, 270, mins); } }], t);
  blueNight(c, 0.3); darkness(c, 0.36, [{ x: 360, y: 660, r: 520, k: 1 }]); vignette(c, 0.55, 0.16, 0.72);
  popWord(c, '3 MINUT BAAKI', 360, 230, t, 16.7, { px: 60, col: '#ff3347', hold: 1.2 });
}
function sTea(c, t) {              // 18.22-20.76 "Maa ne usse chai di."
  const lt = t - TL.cut[7], cam = camAt([[0, 0, 0, 0.05], [2.5, -10, -6, 0.2]], lt), reach = ez.out3(span(lt, 0.2, 1.2));
  kHallView(c, cam, t, [{ d: 0.5, live: (c, t) => { maa(c, Object.assign({}, K_MAA, { x: 190, y: 1330, s: 2.3, f: 1, t, eyes: 'sad', blink: false, look: [0.8, 0.2], mouth: 'line', arms: [lerp(0.3, 1.45, reach), 0.1, 0.2, 0.3] }));
      toon(c, Object.assign({}, K_ANDAR, { x: 600, y: 1330, s: 2.3, f: -1, t, eyes: 'void', blink: false, look: [-1, 0], mouth: 'line', arms: [0.2, 0.3, lerp(0.2, 1.3, reach), 0.2] }));
      kCup(c, lerp(260, 470, reach) + 0, lerp(1010, 950, reach), 0.62, 0, 1); kSteam(c, lerp(260, 470, reach), lerp(920, 860, reach), t, 0.8, 1); } }]);
  vignette(c, 0.5, 0.2, 0.75);
}
function sDrink(c, t) {            // 20.76-23.24 "Usne bina phoonk maare pi li."  he drinks the hot tea at once
  const lt = t - TL.cut[8], cam = camAt([[0, 0, 0, 0.1], [2.4, 0, -6, 0.3]], lt), up = ez.inout3(span(lt, 0.15, 0.9)), tip = ez.inout3(span(lt, 0.9, 1.6)) * 0.9;
  view(c, cam, [{ d: 2, live: (c) => { c.fillStyle = '#1f1a30'; c.fillRect(-1000, -700, 2800, 3000); glow(c, 380, 640, 480, 'rgba(255,200,140,0.22)'); } },
    { d: 0, live: (c, t) => { kSmileFace(c, 340, 1470, 3.3, t, 0.0, { eyes: 'void', look: [0.7, 0], f: 1 }); const cy = lerp(1420, 930, up); kCup(c, 440, cy, 1.15, -tip * 0.55, 1 - tip * 0.8); if (tip < 0.3) kSteam(c, 440, cy - 110, t, 1.3, 1 - tip * 3); } }], t);
  blueNight(c, 0.3); darkness(c, 0.36, [{ x: 380, y: 680, r: 500, k: 1 }]); vignette(c, 0.55, 0.16, 0.72);
  popWord(c, 'BINA PHOONK', 360, 250, t, 21.4, { px: 64, col: '#ffd23f', hold: 1.4 });
}
function sCupFall(c, t) {          // 23.24-25.88 "Maa ke haath se pyala chhoot gaya."  the cup falls in slow motion and breaks
  const lt = t - TL.cut[9], cam = camAt([[0, 0, 0, 0.1], [2.6, 0, -10, 0.34]], lt), fallT = span(lt, 0.95, 1.95), by = 880, cy = lerp(480, by, fallT * fallT), br = fallT >= 1, bt = Math.max(0, lt - 1.95);
  view(c, cam, [{ d: 2, live: (c) => { c.fillStyle = '#241c2e'; c.fillRect(-1000, -700, 2800, 3000); c.fillStyle = '#57454a'; c.fillRect(-1000, 890, 2800, 1200); c.fillStyle = INK; c.fillRect(-1000, 886, 2800, 6); glow(c, 360, 700, 480, 'rgba(255,200,140,0.2)'); } },
    { d: 0.3, live: (c, t) => { const hx = 360 + Math.sin(t * 40) * 3 * (1 - span(lt, 0.2, 0.95)) * span(lt, 0.2, 0.3);
      if (lt < 1.0) { kHand(c, hx - 4, 380, 2.2, PI, K_MAA.skin); c.beginPath(); c.moveTo(hx + 30, -100); c.lineTo(hx, 340); stroke2(c, K_MAA.saree, 110); }
      if (!br) { kCup(c, hx + (cy > 520 ? 0 : 0), cy, 1.6, fallT * 0.5, 1); }
      else { c.beginPath(); c.ellipse(360, by + 6, 40 + bt * 190, 10 + bt * 34, 0, 0, TAU); c.fillStyle = 'rgba(179,114,47,0.85)'; c.fill();
        for (let i = 0; i < 9; i++) { const a = -PI * (0.1 + i * 0.1), v = 160 + (i % 3) * 70, x = 360 + Math.cos(a) * v * bt * 1.6, y = by - Math.sin(-a) * v * bt * 1.4 + 300 * bt * bt; c.save(); c.translate(x, y); c.rotate(bt * 3 + i); c.beginPath(); c.moveTo(-18, -4); c.lineTo(8, -16); c.lineTo(20, 10); c.closePath(); inked(c, i % 2 ? '#e8e4f2' : '#b3722f', 3); c.restore(); } } } }], t);
  blueNight(c, 0.28); darkness(c, 0.3, [{ x: 360, y: 760, r: 560, k: 1 }]); vignette(c, 0.55, 0.16, 0.72);
  if (br) { c.save(); c.globalAlpha = 0.5 * (1 - span(lt, 1.95, 2.1)); c.fillStyle = '#fff'; c.fillRect(0, 0, W, H); c.restore(); }
}
function sMaaSays(c, t) {          // 25.88-28.88 "Mera bachcha to thandi chai bhi phoonk kar peeta hai."
  const lt = t - TL.cut[10], cam = camAt([[0, 0, 0, 0.0], [3.0, 0, -8, 0.22]], lt);
  view(c, cam, [{ d: 2, live: (c) => { c.fillStyle = '#3a2e30'; c.fillRect(-1000, -700, 2800, 3000); glow(c, 340, 600, 500, 'rgba(255,205,130,0.3)'); } },
    { d: 1, live: (c, t) => { c.save(); c.globalAlpha = 0.5; toon(c, Object.assign({}, K_ANDAR, { x: 600, y: 1100, s: 1.2, f: -1, t, eyes: 'void', blink: false, look: [-1, 0], mouth: 'line', arms: [0.2, 0.3, 0.2, 0.3] })); c.restore(); } },
    { d: 0, live: (c, t) => maa(c, Object.assign({}, K_MAA, { x: 300, y: 1560, s: 3.4, f: 1, t, eyes: 'scared', blink: false, look: [0.4, 0], mouth: talk(t, 26.0, 28.5, 13), tear: true, arms: [0.5, 0.9, 0.3, 0.7] })) }], t);
  blueNight(c, 0.26); darkness(c, 0.34, [{ x: 340, y: 700, r: 520, k: 1 }]); vignette(c, 0.55, 0.16, 0.72);
}
function sMaaRun(c, t) {           // 28.88-30.86 "Maa darwaze ki taraf bhaagi."
  const lt = t - TL.cut[11], cam = camAt([[0, 0, 0, 0.0], [2.0, -40, -6, 0.14]], lt), px = lerp(760, 300, ez.inout3(span(lt, 0.05, 1.9)));
  kHallView(c, cam, t, [{ d: 0.3, live: (c, t) => maa(c, Object.assign({}, K_MAA, { x: px, y: 1380, s: 2.4, f: -1, t, pose: 'run', ph: t * 13, eyes: 'scared', blink: false, look: [-1, 0], mouth: 'o', sweat: true })) }]);
  fog(c, t, 960, 200, 0.2, 3); vignette(c, 0.55, 0.16, 0.72);
}
function sBolt(c, t) {             // 30.86-32.96 SCARE: he is already standing at the door with his hand on the bolt
  const lt = t - TL.cut[12], u = ez.back(span(lt, 0, 0.16), 1.5), cam = camAt([[0, 0, 0, 0.0], [2.0, 0, -8, 0.14]], lt);
  c.fillStyle = '#10142e'; c.fillRect(0, 0, W, H); c.save(); shake(c, t, [TL.scare + 0.04, TL.scare + 0.14], 22, 0.5);
  view(c, cam, [{ d: 3, live: (c) => { c.fillStyle = '#141b3c'; c.fillRect(-1000, -700, 2800, 3000); } },
    { d: 1.0, live: (c, t) => { c.save(); c.translate(-20, 60); c.scale(2.5, 2.5); kDoorArt(c, 50, 40, 240, 500); c.restore(); } },
    { d: 0.4, live: (c, t) => { kBolt(c, 70, 760, 0.0, 1.9); c.beginPath(); c.moveTo(560, 1500); c.lineTo(380, 900); stroke2(c, K_TUM.jacket, 120); kHand(c, 330, 800, 2.3, 1.2, K_ANDAR.skin); } },
    { d: 0, live: (c, t) => { kSmileFace(c, 560, 1500, 2.6 + 0.6 * u, t, 0.97, { eyes: 'void', look: [0, 0], f: -1 }); } },
    { d: 0, live: (c, t) => { maa(c, Object.assign({}, K_MAA, { x: 40, y: 1700, s: 3.1, f: 1, t, eyes: 'scared', blink: false, look: [0.7, 0], mouth: 'o', sweat: true, arms: [1.5, 0.6, 0.3, 0.5] })); } }], t); c.restore();
  vignette(c, 0.55, 0.16, 0.72);
}
function sCalm2(c, t) {            // 32.96-34.52 "Pakka, Maa?"
  const lt = t - TL.cut[13], cam = camAt([[0, 0, 0, 0.0], [1.5, 0, -6, 0.22]], lt);
  view(c, cam, [{ d: 2, live: (c) => { c.fillStyle = '#1d2346'; c.fillRect(-1000, -700, 2800, 3000); glow(c, 460, 600, 460, 'rgba(120,150,255,0.3)'); } },
    { d: 0.5, live: (c, t) => { kSmileFace(c, 400, 1440, 3.2, t, 0.6, { eyes: 'normal', look: [-0.4, 0], f: 1 }); kBolt(c, 520, 1110, 0, 1.6); kHand(c, 560, 1170, 1.7, 0.2, K_ANDAR.skin); } }], t);
  blueNight(c, 0.38); darkness(c, 0.4, [{ x: 440, y: 650, r: 460, k: 1 }]); vignette(c, 0.55, 0.16, 0.72);
}
function sOutside(c, t) {          // 34.52-36.54 "Bahar wala to ab dikhta bhi nahin."  the street outside, you almost gone
  const lt = t - TL.cut[14], cam = camAt([[0, 0, 0, 0.0], [2.0, 0, -8, 0.2]], lt), a = lerp(0.35, 0.05, span(lt, 0.1, 1.9));
  view(c, cam, [K_SKY, K_FAR, { d: 1.4, live: (c, t) => { c.fillStyle = '#332c46'; c.fillRect(-1100, 940, 3000, 900); c.fillStyle = INK; c.fillRect(-1100, 936, 3000, 6); lampArt(c, 520, 940, 470); lampGlow(c, 520, 940, t, 470, 5); } },
    { d: 0.3, live: (c, t) => { c.save(); c.globalAlpha = a; toon(c, Object.assign({}, K_TUM, { x: 330, y: 1450, s: 2.7, f: 1, t, eyes: 'sad', blink: false, look: [0.2, 0.2], mouth: 'wobble', tear: true, arms: [2.3, 1.9, 0.3, 0.5] })); c.restore(); } }], t);
  blueNight(c, 0.42); darkness(c, 0.42, [{ x: 400, y: 700, r: 500, k: 0.9 }]); fog(c, t, 940, 220, 0.3, 3); kBarsFg(c, 4, 26, 0.9); vignette(c, 0.55, 0.16, 0.72);
  popWord(c, 'DIKHTA BHI NAHIN', 360, 280, t, 35.0, { px: 54, col: '#fff', hold: 1.3 });
}
function sQ(c, t) {                // 36.54-38.88 the vote: open the door or not?
  const lt = t - TL.cut[15], cam = camAt([[0, 0, 0, 0], [2.3, 0, -4, 0.08]], lt), half = (x0, fn) => { c.save(); c.beginPath(); c.rect(x0, 0, W / 2, H); c.clip(); fn(c); c.restore(); };
  half(0, (c) => { c.fillStyle = '#4a3326'; c.fillRect(0, 0, W, H); glow(c, 180, 560, 420, 'rgba(255,205,120,0.4)'); view(c, cam, [{ d: 0, live: (c, t) => { kBolt(c, 40, 1000, 1, 1.5); kHand(c, 120, 1050, 1.8, 0.4, K_MAA.skin); maa(c, Object.assign({}, K_MAA, { x: 200, y: 1560, s: 2.4, f: 1, t, eyes: 'sad', blink: false, look: [0.4, 0], mouth: 'line', tear: true, arms: [0.4, 0.8, 0.3, 0.7] })); } }], t); blueNight(c, 0.15); });
  half(W / 2, (c) => { c.fillStyle = '#1a2040'; c.fillRect(0, 0, W, H); view(c, cam, [{ d: 0, live: (c, t) => { kBolt(c, 400, 1000, 0, 1.5); kSmileFace(c, 600, 1500, 2.2, t, 0.8, { eyes: 'void', look: [0, 0], f: -1 }); } }], t); blueNight(c, 0.34); });
  c.beginPath(); c.moveTo(W / 2, -20); c.lineTo(W / 2, H + 20); stroke2(c, '#fff', 8); txt(c, 'DARWAZA KHOLE?', W / 2, 300, { f: TITLE_F(56), c: '#ffd23f', a: 'center', st: INK, sw: 14, s: pop(t, 36.7, 0.3, 2) || 0.001 });
  choiceCards(c, t, 'KHOL|DO', 'MAT|KHOLO', 37.5, 38.1, 900); vignette(c, 0.4, 0.25, 0.8);
}
function sEnd(c, t) { sm3End(c, t, { t0: TL.cut[16], kicker: 'COMMENT MEIN BATAO', lines: ['KHOL DO?', 'YA MAT KHOLO?'], btn: 'AAKHRI PART KAL', bg: (c) => glow(c, W / 2, 640, 460, 'rgba(60,80,170,0.28)') }); }
const SCENES = [sHook, sSlip, sCold, sNobody, sHalf, sHalf2, sClock, sTea, sDrink, sCupFall, sMaaSays, sMaaRun, sBolt, sCalm2, sOutside, sQ, sEnd];
const CUTS = TL.cut.slice(1).map((t, i) => (i === 0 ? { t, d: 0.2, type: 'whip', dir: 1 } : { t, d: 0.001 }));
const COVER = { a: 'MAA KO', b: 'PATA CHAL GAYA!', part: 5, series: 'Andar Kaun Hai?', dy: 10, draw: (c) => { c.fillStyle = '#2a2236'; c.fillRect(0, -80, W, H + 160); glow(c, 380, 640, 600, 'rgba(255,190,120,0.40)'); maa(c, Object.assign({}, K_MAA, { x: 330, y: 1560, s: 3.7, f: 1, t: 36, eyes: 'scared', blink: false, look: [0.2, 0], mouth: 'o', tear: true, arms: [0.5, 0.9, 0.3, 0.7] })); kCup(c, 580, 1210, 0.9, 0.9, 0); } };

function explainer(ctx, t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none'; ctx.globalCompositeOperation = 'source-over';
  if (t < SM3_COVER_T - 0.001) { coverCard(ctx, COVER); return; }
  composite(ctx, t, SCENES, CUTS, (c) => { c.fillStyle = '#000'; c.fillRect(0, 0, W, H); });
  if (t >= TL.scare && t < TL.scare + 0.4) { const r = rng('gl' + Math.floor(t * 30)); for (let i = 0; i < 7; i++) { const y = r() * H, h = 10 + r() * 60; ctx.drawImage(ctx.canvas, 0, y, W, h, (r() - 0.5) * 80, y, W, h); } }
  ctx.setTransform(1, 0, 0, 1, 0, 0); if (t < TL.cut[16]) { ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = 'rgb(9,10,22)'; ctx.fillRect(0, 0, W, H); ctx.globalCompositeOperation = 'source-over'; } grain(ctx, t, 0.04);
  if (t >= TL.scare && t < TL.scare + 0.12) { ctx.fillStyle = '#fff'; ctx.globalAlpha = 0.65 * (1 - span(t, TL.scare, TL.scare + 0.12)); ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
  title(ctx, t); if (t < TL.cut[16]) captions(ctx, t);
}

// =================================== SOUND SCORE ===================================
function scoreSound(k) {
  k = gainKit(k, 1.7); const S = TL.scare;
  k.drone(0.3, 16.6, { note: 'A1', gain: 0.5 }); k.drone(16.6, 25.2, { note: 'E1', gain: 0.6 }); k.drone(25.3, S + 0.2, { note: 'C1', gain: 0.7 }); k.drone(S + 0.3, 36.5, { note: 'F1', gain: 0.8 }); k.drone(36.5, TL.D, { note: 'D1', gain: 0.6 });
  k.hiss(0.3, { color: 'pink', dur: 39, filter: 'bandpass', ff: [[0, 300], [20, 460], [38, 340]], q: 0.6, gain: 0.022, a: 1.5, hold: 36, bus: 'amb' });
  for (let t = 1.0; t < 4.2; t += 0.9) { k.voice(t, { f: [[0, 80], [0.1, 42]], dur: 0.22, gain: 0.1, soft: true }); k.voice(t + 0.17, { f: [[0, 70], [0.1, 38]], dur: 0.2, gain: 0.07, soft: true }); }   // heart
  k.play('riser', 5.5, { dur: 1.6, gain: 0.12 }); k.play('pop', 8.0, { f: 300, gain: 0.3 });
  for (let i = 0; i < 12; i++) k.play('tick', 16.65 + i * 0.13, { f: 1500, gain: 0.2, soft: true });   // the clock
  k.play('pop', 19.2, { f: 700, gain: 0.2 }); k.voice(21.2, { f: [[0, 220], [0.5, 120]], dur: 0.5, gain: 0.12, soft: true });   // a gulp
  k.hiss(25.15, { color: 'white', dur: 0.35, filter: 'highpass', ff: 2500, q: 0.7, gain: 0.5, a: 0.002 }); k.play('glitch', 25.15, { gain: 0.35 }); [25.2, 25.3, 25.42, 25.55].forEach((t, i) => k.play('pop', t, { f: 2200 - i * 250, gain: 0.25 }));   // the cup breaks
  for (let t = 28.95; t < 30.8; t += 0.2) k.voice(t, { f: [[0, 150], [0.1, 60]], dur: 0.12, gain: 0.1, soft: true });   // running
  k.play('riser', S - 1.2, { dur: 1.15, gain: 0.15 }); k.play('stamp', S, { gain: 0.9 }); k.play('boom', S, { gain: 0.85 }); k.play('glitch', S, { gain: 0.45 });
  k.voice(S, { type: 'sawtooth', f: [[0, 640], [0.1, 2000], [0.5, 1300]], dur: 0.6, gain: 0.1, a: 0.003, filter: 'bandpass', ff: 2100, q: 1.2, verb: 0.3 });
  k.play('click', 33.3, { gain: 0.35 });
  k.play('pop', 37.5, { f: 620, gain: 0.45 }); k.play('pop', 38.1, { f: 760, gain: 0.45 }); SND.chord(k, TL.cut[16], ['D3', 'F3', 'Ab3'], 0.6, 2.2);
}
