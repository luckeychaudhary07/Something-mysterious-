// =====================================================================================================
// Series K "Andar Kaun Hai?", Part 6 = the last part  (Horror Toon 2.5D, SM3: 2 videos a day, YouTube + Instagram)
// =====================================================================================================
// times come from caps.json (voice 41.5 s). 0-0.2 s = cover frame. Opening (0-4.45) has 3 versions (N, A, B), all the same length.
// Scope short: opening, "Nayi kahani, kal" (no question in the last part: the end card asks "Tum hote toh kise chunte?").
const TL = { D: 42.3, cut: [0, 2.12, 4.45, 6.02, 8.59, 11.12, 13.27, 15.28, 16.85, 18.25, 19.56, 20.88, 22.89, 24.86, 25.93, 27.95, 29.22, 32.07, 33.22, 34.93, 36.89, 37.66, 39.66], scare: 27.95 };
const TITLE = { t: [0.32, 2.6], l1: 'PART 6', l2: 'ANDAR KAUN HAI?' };
// @CAPS
const RULES = [];
const END = null;
// @OPEN
// @USE sm3-kit

SAMPLE_CUES.push([0.4, 'graveyard_wind', { gain: 0.12, from: 1.0, dur: 9.0, fadeIn: 1.0, fadeOut: 1.6 }]);
SAMPLE_CUES.push([4.45, 'horror_swish', { gain: 0.3, hitAt: 0.99 }]);
SAMPLE_CUES.push([7.0, 'terror_transition', { gain: 0.12, from: 0.5, dur: 2.4, fadeIn: 0.3, fadeOut: 1.0 }]);
SAMPLE_CUES.push([24.9, 'horror_swish', { gain: 0.22, hitAt: 0.99 }]);
SAMPLE_CUES.push([TL.scare, 'hit_drum', { gain: 0.75, hitAt: 0.03 }]);
SAMPLE_CUES.push([30.0, 'graveyard_wind', { gain: 0.09, from: 5.0, dur: 5.5, fadeIn: 0.6, fadeOut: 1.4 }]);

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

// ---------- Part 6 extras ----------
const K_PADOSAN = { saree: '#8a4a6a', border: '#d9b46a', skin: '#a87a5c', hair: '#2a2424' };
function kSmileOnly(c, x, y, s, g, f = 1, a = 1) {            // only the smile of kSmileFace, hanging in the air
  const mx = x + f * s * lerp(32, 21, g), my = y - s * 217, w = s * lerp(15, 34, g), cu = s * lerp(4, 23, g), op = s * lerp(1, 15, g);
  c.save(); c.globalAlpha = a; c.beginPath(); c.moveTo(mx - w, my - cu * 0.7); c.quadraticCurveTo(mx, my + cu, mx + w, my - cu * 0.7); c.quadraticCurveTo(mx, my + cu + op * 2, mx - w, my - cu * 0.7); c.closePath(); inked(c, '#f1ecdc', 5);
  c.clip(); c.strokeStyle = INK; c.lineWidth = 3.5; for (let i = -7; i <= 7; i++) { c.beginPath(); c.moveTo(mx + i * w / 7.4, my - cu); c.lineTo(mx + i * w / 7.4, my + cu + op * 2); c.stroke(); } c.restore();
}
const kGround = (col, y0 = 940) => (c) => { c.fillStyle = col; c.fillRect(-1100, y0, 3000, 900); c.fillStyle = INK; c.fillRect(-1100, y0 - 4, 3000, 6); };
const K_FARD = { d: 3.2, cache: ['k_fard', -800, 200, 1800, 1100, (c) => { for (let i = 0; i < 9; i++) houseArt(c, -760 + i * 270, 930, 220, 190 + (i % 3) * 40, { wall: '#b49486', roof: '#8a6460', windows: [[0.18, 0.3, false], [0.6, 0.3, false]], door: 0.4 }); }] };
const kDawnSky = (c) => { c.fillStyle = lg(c, 0, -700, 0, 1100, [[0, '#6a7aa6'], [0.5, '#e7b48e'], [1, '#f4d3a2']]); c.fillRect(-1000, -700, 2800, 2200); };
function kClockScene(c, t, cam, mins, glowCol) {
  view(c, cam, [{ d: 2, live: (c) => { kWall(c); glow(c, 360, 560, 520, glowCol); } }, { d: 0.4, live: (c, t) => { kClock(c, 360, 660, 270, mins); } }], t);
  blueNight(c, 0.3); darkness(c, 0.36, [{ x: 360, y: 660, r: 520, k: 1 }]); vignette(c, 0.55, 0.16, 0.72);
}

// ---------- scenes ----------
function sClock1(c, t) {            // 0.2-2.12 "Chaar bajne mein ek minute tha"
  const cam = camAt([[0, 0, 0, 0.0], [2.1, 0, -6, 0.3]], t), mins = lerp(58.7, 59.4, ez.inout3(span(t, 0.2, 1.9)));
  kClockScene(c, t, cam, mins, 'rgba(255,200,140,0.22)');
  resultBar(c, t, { A: 'MAA, KHOL DO', B: 'MAA, MAT KHOLO' }, 0.25, 2.0);
}
function sBoltPull(c, t) {          // 2.12-4.45 "Aur Maa ne kundi kheench di"
  const lt = t - TL.cut[1], cam = camAt([[0, 0, 0, 0.0], [2.3, 0, -8, 0.16]], lt), k = ez.inout3(span(lt, 0.5, 1.5)), open = ez.inout3(span(lt, 1.5, 2.2)), hx = 70 + 1.9 * (lerp(0, -70, k) + 40);
  c.fillStyle = '#10142e'; c.fillRect(0, 0, W, H);
  view(c, cam, [{ d: 3, live: (c) => { c.fillStyle = '#141b3c'; c.fillRect(-1000, -700, 2800, 3000); } },
    { d: 1.0, live: (c, t) => { c.save(); c.translate(-20, 60); c.scale(2.5, 2.5); kDoorArt(c, 50, 40, 240, 500); c.restore(); if (open > 0) { c.fillStyle = lg(c, 0, 160, 0, 1410, [[0, `rgba(190,210,255,${0.55 * open})`], [1, `rgba(120,150,255,${0.9 * open})`]]); c.fillRect(405 - 22 * open, 160, 44 * open, 1250); } } },
    { d: 0.4, live: (c, t) => { kBolt(c, 70, 760, 1 - k, 1.9); c.beginPath(); c.moveTo(640, 1500); c.lineTo(hx + 40, 840); stroke2(c, K_MAA.saree, 120); kHand(c, hx, 800, 2.2, 1.2, K_MAA.skin); } },
    { d: 0, live: (c, t) => maa(c, Object.assign({}, K_MAA, { x: 640, y: 1720, s: 3.0, f: -1, t, eyes: 'scared', blink: false, look: [-0.8, 0], mouth: 'o', tear: true, arms: [1.5, 0.6, 0.3, 0.5] })) }], t);
  vignette(c, 0.55, 0.16, 0.72);
}
function sThresh1(c, t) {           // 4.45-6.02 "Chaukhat ke ek taraf wo."
  const lt = t - TL.cut[2], cam = camAt([[0, 0, 0, 0.0], [1.6, -10, -6, 0.2]], lt);
  view(c, cam, [{ d: 3, live: (c) => { c.fillStyle = '#2a1f2a'; c.fillRect(-1000, -700, 2800, 3000); glow(c, 260, 640, 640, 'rgba(255,200,140,0.35)'); c.fillStyle = '#0f1634'; c.fillRect(640, -700, 1200, 3000); } },
    { d: 0.5, live: (c, t) => { kSmileFace(c, 280, 1440, 3.2, t, 0.35, { eyes: 'normal', look: [0.9, 0], f: 1 }); } },
    { d: 0.25, live: (c) => { c.beginPath(); c.rect(560, -300, 96, 2400); inked(c, '#4a3427', 6); } }], t);
  blueNight(c, 0.25); darkness(c, 0.34, [{ x: 280, y: 700, r: 520, k: 1 }]); vignette(c, 0.55, 0.16, 0.72);
  popWord(c, 'WO', 360, 250, t, 4.55, { px: 70, col: '#ff3347', hold: 1.0 });
}
function sThresh2(c, t) {           // 6.02-8.59 "Doosri taraf dhundhle se tum."
  const lt = t - TL.cut[3], cam = camAt([[0, 0, 0, 0.0], [2.5, 12, -8, 0.16]], lt);
  view(c, cam, [K_SKY, K_FAR, { d: 1.4, live: (c, t) => { kGround('#332c46')(c); lampArt(c, 560, 940, 470); lampGlow(c, 560, 940, t, 470, 5); } },
    { d: 0.5, live: (c, t) => { c.save(); c.globalAlpha = 0.55 + 0.12 * Math.sin(t * 5); toon(c, Object.assign({}, K_TUM, { x: 420, y: 1420, s: 2.7, f: -1, t, eyes: 'sad', blink: false, look: [-1, 0], mouth: 'wobble', arms: [0.2, 0.3, 0.2, 0.3] })); c.restore(); } },
    { d: 0.2, live: (c) => { glow(c, -60, 900, 520, 'rgba(255,200,140,0.5)'); c.beginPath(); c.rect(-120, -300, 150, 2400); inked(c, '#4a3427', 6); } }], t);
  blueNight(c, 0.42); darkness(c, 0.4, [{ x: 420, y: 700, r: 520, k: 0.9 }]); fog(c, t, 1100, 160, 0.18, 3); vignette(c, 0.55, 0.16, 0.72);
  popWord(c, 'DHUNDHLE SE TUM', 360, 260, t, 6.3, { px: 54, col: '#9fd4ff', hold: 1.6 });
}
function sMaaQ1(c, t) {             // 8.59-11.12 "Aakhri sawaal. Jab tum paida hue,"
  const lt = t - TL.cut[4], cam = camAt([[0, 0, 0, 0.0], [2.5, 0, -8, 0.2]], lt);
  view(c, cam, [{ d: 2, live: (c) => { c.fillStyle = '#3a2e30'; c.fillRect(-1000, -700, 2800, 3000); glow(c, 340, 600, 500, 'rgba(255,205,130,0.3)'); } },
    { d: 0, live: (c, t) => maa(c, Object.assign({}, K_MAA, { x: 300, y: 1560, s: 3.4, f: 1, t, eyes: 'sad', blink: false, look: [0.4, 0], mouth: talk(t, 8.6, 11.1, 12), tear: true, arms: [0.5, 0.9, 0.3, 0.7] })) }], t);
  blueNight(c, 0.22); darkness(c, 0.34, [{ x: 340, y: 700, r: 520, k: 1 }]); vignette(c, 0.55, 0.16, 0.72);
  popWord(c, 'AAKHRI SAWAAL', 360, 250, t, 8.65, { px: 56, col: '#ffd23f', hold: 1.2 });
}
function sMaaQ2(c, t) {             // 11.12-13.27 "maine kaan mein kya kaha tha?"
  const lt = t - TL.cut[5], cam = camAt([[0, 0, 0, 0.0], [2.1, 0, -6, 0.18]], lt);
  view(c, cam, [{ d: 2, live: (c) => { c.fillStyle = '#2c2430'; c.fillRect(-1000, -700, 2800, 3000); glow(c, 520, 640, 520, 'rgba(255,205,130,0.3)'); } },
    { d: 0.6, live: (c, t) => maa(c, Object.assign({}, K_MAA, { x: 530, y: 1520, s: 2.7, f: -1, t, eyes: 'sad', blink: false, look: [-0.8, 0], mouth: talk(t, 11.1, 13.0, 11), tear: true, arms: [0.5, 0.9, 0.3, 0.7] })) },
    { d: 0, live: (c, t) => { c.save(); c.globalAlpha = 0.8; kSmileFace(c, 40, 1760, 3.9, t, 0.4, { eyes: 'void', look: [0.5, 0], f: 1 }); c.restore(); } }], t);
  blueNight(c, 0.3); darkness(c, 0.4, [{ x: 520, y: 700, r: 480, k: 1 }]); vignette(c, 0.55, 0.16, 0.72);
}
function sAnswer(c, t) {            // 13.27-15.28 "Ki tum meri duniya ho." (too fast, too calm)
  const lt = t - TL.cut[6], cam = camAt([[0, 0, 0, 0.0], [2.0, 0, -6, 0.26]], lt), g = lerp(0.3, 0.85, span(lt, 0.2, 1.9));
  view(c, cam, [{ d: 2, live: (c) => { c.fillStyle = '#1d2346'; c.fillRect(-1000, -700, 2800, 3000); glow(c, 400, 600, 480, 'rgba(120,150,255,0.3)'); } },
    { d: 0.5, live: (c, t) => { kSmileFace(c, 360, 1440, 3.2, t, g, { eyes: 'normal', look: [0.1, 0], f: 1 }); } }], t);
  blueNight(c, 0.38); darkness(c, 0.4, [{ x: 380, y: 660, r: 460, k: 1 }]); vignette(c, 0.55, 0.16, 0.72);
}
function sReact(c, t) {             // 15.28-16.85 "Usne turant jawab diya."  Maa stunned
  const lt = t - TL.cut[7], cam = camAt([[0, 0, 0, 0.0], [1.6, 0, -6, 0.22]], lt);
  view(c, cam, [{ d: 2, live: (c) => { c.fillStyle = '#3a2e30'; c.fillRect(-1000, -700, 2800, 3000); glow(c, 380, 600, 480, 'rgba(255,205,130,0.3)'); } },
    { d: 0, live: (c, t) => maa(c, Object.assign({}, K_MAA, { x: 400, y: 1600, s: 3.4, f: -1, t, eyes: 'scared', blink: false, look: [-0.5, 0], mouth: 'o', sweat: true, arms: [1.5, 0.6, 0.3, 0.5] })) }], t);
  blueNight(c, 0.25); darkness(c, 0.34, [{ x: 380, y: 700, r: 520, k: 1 }]); vignette(c, 0.55, 0.16, 0.72);
  popWord(c, 'TURANT!', 360, 260, t, 15.35, { px: 76, col: '#ff3347', hold: 1.0 });
}
function sTear(c, t) {              // 16.85-18.25 "Tumhari aankhen bhar aayin."
  const lt = t - TL.cut[8], cam = camAt([[0, 0, 0, 0.0], [1.4, 0, -6, 0.26]], lt);
  view(c, cam, [K_SKY, K_FAR, { d: 1.4, live: (c, t) => { kGround('#332c46')(c); lampArt(c, 520, 940, 470); lampGlow(c, 520, 940, t, 470, 5); } },
    { d: 0.2, live: (c, t) => { c.save(); c.globalAlpha = 0.78; toon(c, Object.assign({}, K_TUM, { x: 380, y: 1600, s: 3.4, f: -1, t, eyes: 'sad', blink: false, look: [-0.8, 0.2], mouth: 'wobble', tear: true, arms: [0.2, 0.3, 0.2, 0.3] })); c.restore(); } }], t);
  blueNight(c, 0.42); darkness(c, 0.4, [{ x: 380, y: 760, r: 500, k: 0.9 }]); vignette(c, 0.55, 0.16, 0.72);
}
function sNahin(c, t) {             // 18.25-19.56 "Mujhe nahin pata, Maa."
  const lt = t - TL.cut[9], cam = camAt([[0, 0, 0, 0.0], [1.3, 0, -6, 0.2]], lt);
  view(c, cam, [{ d: 2, live: (c) => { c.fillStyle = '#1f1a2c'; c.fillRect(-1000, -700, 2800, 3000); glow(c, 80, 700, 560, 'rgba(255,200,140,0.4)'); } },
    { d: 0, live: (c, t) => toon(c, Object.assign({}, K_TUM, { x: 400, y: 1620, s: 3.6, f: -1, t, eyes: 'sad', blink: false, look: [-0.9, 0.1], mouth: talk(t, 18.3, 19.4, 5), tear: true, arms: [0.2, 0.3, 0.2, 0.3] })) }], t);
  blueNight(c, 0.3); darkness(c, 0.34, [{ x: 400, y: 740, r: 520, k: 1 }]); vignette(c, 0.55, 0.16, 0.72);
}
function sMaaCry(c, t) {            // 19.56-20.88 "Maa ro padi."
  const lt = t - TL.cut[10], cam = camAt([[0, 0, 0, 0.0], [1.3, 0, -6, 0.22]], lt);
  view(c, cam, [{ d: 2, live: (c) => { c.fillStyle = '#3a2e30'; c.fillRect(-1000, -700, 2800, 3000); glow(c, 360, 640, 520, 'rgba(255,205,130,0.34)'); } },
    { d: 0, live: (c, t) => maa(c, Object.assign({}, K_MAA, { x: 330 + Math.sin(t * 9) * 3, y: 1660, s: 3.6, f: 1, t, eyes: 'sad', blink: false, look: [0.2, 0.3], mouth: 'wobble', tear: true, arms: [0.5, 0.9, 0.3, 0.7] })) }], t);
  blueNight(c, 0.2); darkness(c, 0.3, [{ x: 340, y: 740, r: 540, k: 1 }]); vignette(c, 0.55, 0.16, 0.72);
}
function sGrip(c, t) {              // 20.88-22.89 "Aur tumhara haath pakad liya."  two hands meet and clasp
  const lt = t - TL.cut[11], cam = camAt([[0, 0, 0, 0.0], [2.0, 0, -6, 0.18]], lt), g = ez.out3(span(lt, 0.2, 1.0)), warm = span(lt, 0.9, 1.5), lx = lerp(-60, 292, g), rx = lerp(780, 430, g), ly = lerp(1250, 860, g), ry = lerp(1250, 880, g);
  view(c, cam, [{ d: 2, live: (c) => { c.fillStyle = lg(c, 0, -700, 0, 1500, [[0, '#2a2236'], [1, '#4a3a3a']]); c.fillRect(-1000, -700, 2800, 3000); glow(c, 365, 800, 560 + 140 * warm, `rgba(255,200,140,${0.2 + 0.4 * warm})`); } },
    { d: 0.3, live: (c, t) => { c.beginPath(); c.moveTo(-300, 1700); c.lineTo(lx - 20, ly + 130); stroke2(c, K_TUM.jacket, 130); kHand(c, rx, ry, 2.5, -0.62, K_TUM.skin);
      c.beginPath(); c.moveTo(1100, 1700); c.lineTo(rx + 20, ry + 130); stroke2(c, K_MAA.saree, 130); kHand(c, lx, ly, 2.6, 0.62, K_MAA.skin);
      if (warm > 0) { const ty = 1020 + ((lt * 260) % 300); c.beginPath(); c.ellipse(372, ty, 9, 14, 0, 0, TAU); c.fillStyle = 'rgba(190,225,255,0.8)'; c.fill(); } } }], t);
  blueNight(c, 0.2); darkness(c, 0.3, [{ x: 365, y: 800, r: 560, k: 1 }]); vignette(c, 0.55, 0.16, 0.72);
}
function sForget(c, t) {            // 22.89-24.86 "Koi bachcha ye yaad nahin rakhta."
  const lt = t - TL.cut[12], cam = camAt([[0, 0, 0, 0.0], [2.0, 0, -6, 0.16]], lt);
  view(c, cam, [{ d: 2, live: (c) => { c.fillStyle = '#3a2e30'; c.fillRect(-1000, -700, 2800, 3000); glow(c, 380, 640, 560, 'rgba(255,205,130,0.34)'); } },
    { d: 0.3, live: (c, t) => { maa(c, Object.assign({}, K_MAA, { x: 190, y: 1500, s: 2.7, f: 1, t, eyes: 'sad', blink: false, look: [0.8, 0], mouth: talk(t, 23.0, 24.6, 8), tear: true, arms: [0.5, 0.9, 0.3, 0.7] }));
      toon(c, Object.assign({}, K_TUM, { x: 570, y: 1500, s: 2.7, f: -1, t, eyes: 'sad', blink: false, look: [-0.8, 0], mouth: 'smile', tear: true, arms: [0.2, 0.3, 0.2, 0.3] })); } }], t);
  blueNight(c, 0.2); darkness(c, 0.3, [{ x: 380, y: 740, r: 560, k: 1 }]); vignette(c, 0.55, 0.16, 0.72);
}
function sClock4(c, t) {            // 24.86-25.93 "Ghadi mein chaar baje."
  const lt = t - TL.cut[13], cam = camAt([[0, 0, 0, 0.0], [1.1, 0, -6, 0.3]], lt), mins = lerp(59.4, 60.0, ez.inout3(span(lt, 0.1, 0.7)));
  kClockScene(c, t, cam, mins, 'rgba(255,170,120,0.28)');
  popWord(c, 'CHAAR BAJE', 360, 230, t, 25.0, { px: 66, col: '#ff3347', hold: 0.9 });
}
function sSmile(c, t) {             // 25.93-27.95 "Andar wala muskuraya..."
  const lt = t - TL.cut[14], cam = camAt([[0, 0, 0, 0.0], [2.0, 0, -8, 0.3]], lt), g = lerp(0.2, 1.0, span(lt, 0.2, 1.9));
  view(c, cam, [{ d: 2, live: (c) => { c.fillStyle = '#1d2346'; c.fillRect(-1000, -700, 2800, 3000); glow(c, 360, 620, 500, 'rgba(120,150,255,0.34)'); } },
    { d: 0.5, live: (c, t) => { kSmileFace(c, 360, 1450, 3.2, t, g, { eyes: g > 0.5 ? 'void' : 'normal', look: [0, 0], f: 1 }); } }], t);
  blueNight(c, 0.38); darkness(c, 0.4, [{ x: 360, y: 660, r: 460, k: 1 }]); vignette(c, 0.55, 0.16, 0.72);
}
function sMelt(c, t) {              // 27.95-29.22 SCARE "aur paani banke beh gaya": the face runs away as water, the smile stays in the air
  const lt = t - TL.cut[15], u = ez.back(span(lt, 0, 0.14), 1.5), melt = ez.inout3(span(lt, 0.5, 1.2)), cam = camAt([[0, 0, 0, 0.0], [1.3, 0, -6, 0.12]], lt), lim = lerp(1900, 380, melt), S = 3.0 + 0.5 * u;
  c.fillStyle = '#10142e'; c.fillRect(0, 0, W, H); c.save(); shake(c, t, [TL.scare + 0.04, TL.scare + 0.14], 22, 0.5);
  view(c, cam, [{ d: 3, live: (c) => { c.fillStyle = '#141b3c'; c.fillRect(-1000, -700, 2800, 3000); glow(c, 380, 640, 520, 'rgba(120,150,255,0.35)'); } },
    { d: 0, live: (c, t) => {
      c.save(); c.beginPath(); c.rect(-1000, -700, 2800, lim + 700); c.clip(); kSmileFace(c, 360, 1440, S, t, 1.0, { eyes: 'void', look: [0, 0], f: 1 }); c.restore();
      for (let i = 0; i < 16; i++) { const px = 190 + i * 32 + Math.sin(i * 3.1) * 10, y0 = lim - ((i * 37) % 130); c.beginPath(); c.moveTo(px, y0); c.lineTo(px + Math.sin(t * 3 + i) * 6, 1900); c.strokeStyle = `rgba(150,200,255,${0.65 * melt})`; c.lineWidth = 14 + (i % 3) * 5; c.lineCap = 'round'; c.stroke(); }
      c.beginPath(); c.ellipse(360, 1680, 90 + melt * 420, 26 + melt * 70, 0, 0, TAU); c.fillStyle = `rgba(120,170,230,${0.75 * melt})`; c.fill();
      if (melt > 0.01) kSmileOnly(c, 360, 1440, S, 1.0, 1, 1 - span(melt, 0.8, 1.0)); } }], t); c.restore();
  vignette(c, 0.55, 0.16, 0.72);
}
function sFloor(c, t) {             // 29.22-32.07 "Subah farsh par geele pairon ke nishaan."  morning, a trail of wet prints leads to the open door
  const lt = t - TL.cut[16], cam = camAt([[0, 0, 0, 0.0], [2.85, 0, -14, 0.22]], lt);
  view(c, cam, [{ d: 3, live: (c) => { c.fillStyle = lg(c, 0, -300, 0, 900, [[0, '#caa27e'], [1, '#b98e70']]); c.fillRect(-1000, -700, 2800, 1700); c.fillStyle = 'rgba(0,0,0,0.08)'; for (let x = -1000; x < 1800; x += 100) c.fillRect(x, -700, 6, 1700); } },
    { d: 1.0, live: (c) => { c.fillStyle = '#fff1cc'; c.fillRect(250, 330, 220, 570); glow(c, 360, 620, 520, 'rgba(255,235,190,0.55)'); c.beginPath(); c.rect(224, 304, 272, 598); c.rect(250, 330, 220, 572); c.fillStyle = '#4a3427'; c.fill('evenodd'); } },
    { d: 0.7, live: (c, t) => { c.fillStyle = '#7a5a4a'; c.fillRect(-1100, 900, 3000, 900); c.fillStyle = INK; c.fillRect(-1100, 896, 3000, 6); c.strokeStyle = 'rgba(0,0,0,0.25)'; c.lineWidth = 3; for (let y = 940; y < 1500; y += 56) { c.beginPath(); c.moveTo(-1100, y); c.lineTo(1900, y); c.stroke(); }
      glow(c, 360, 940, 300, 'rgba(255,235,190,0.35)');
      for (let i = 0; i < 9; i++) { const y = 1300 - i * 46, k = lerp(2.3, 0.9, i / 8); kFoot(c, 360 + (i % 2 ? 34 : -34) * k, y, (i % 2 ? 0.06 : -0.06), 0.92, k); } } }], t);
  vignette(c, 0.45, 0.2, 0.78);
  popWord(c, 'GEELE NISHAAN', 360, 250, t, 29.3, { px: 54, col: '#2a4a8a', hold: 1.6 });
}
function sOut(c, t) {               // 32.07-33.22 "Bahar jaate hue."
  const lt = t - TL.cut[17], cam = camAt([[0, 0, 0, 0.0], [1.15, 50, -6, 0.1]], lt);
  view(c, cam, [{ d: 10, live: kDawnSky }, K_FARD, { d: 1.4, live: kGround('#9a8878') },
    { d: 0.8, live: (c, t) => { for (let i = 0; i < 8; i++) kFoot(c, -100 + i * 130, 1120 + (i % 2) * 50, -PI / 2 + (i % 2 ? 0.1 : -0.1), 0.9, 1.5); } }], t);
  vignette(c, 0.4, 0.2, 0.8);
}
function sNeigh(c, t) {             // 33.22-34.93 "Padosi ke darwaze tak."
  const lt = t - TL.cut[18], cam = camAt([[0, -30, 0, 0.0], [1.7, 30, -6, 0.14]], lt);
  view(c, cam, [{ d: 10, live: kDawnSky }, { d: 2, live: (c) => { c.fillStyle = '#bfa68a'; c.fillRect(-1000, 100, 2800, 880); c.fillStyle = 'rgba(0,0,0,0.08)'; for (let x = -1000; x < 1800; x += 90) c.fillRect(x, 100, 6, 880); } },
    { d: 1.0, live: (c) => { kGreenDoor(c, 470, 420, 240, 490, 0); } }, { d: 1.2, live: kGround('#9a8878', 920) },
    { d: 0.8, live: (c, t) => { for (let i = 0; i < 6; i++) kFoot(c, -120 + i * 110, 1080 + (i % 2) * 46, -PI / 2 + (i % 2 ? 0.1 : -0.1), 0.9, 1.5); } }], t);
  vignette(c, 0.4, 0.2, 0.8);
}
function sGap(c, t) {               // 34.93-36.89 "Wahan se awaaz aayi..."  the green door, a gap, a voice
  const lt = t - TL.cut[19], cam = camAt([[0, 0, 0, 0.0], [1.95, 40, -10, 0.5]], lt), open = 0.06 + 0.1 * ez.inout3(span(lt, 0.4, 1.8));
  view(c, cam, [{ d: 10, live: kDawnSky }, { d: 2, live: (c) => { c.fillStyle = '#bfa68a'; c.fillRect(-1000, 100, 2800, 880); } },
    { d: 1.0, live: (c) => { kGreenDoor(c, 300, 300, 330, 640, open); } }, { d: 1.2, live: kGround('#9a8878', 940) }], t);
  darkness(c, 0.3, [{ x: 520, y: 640, r: 520, k: 0.6 }]); vignette(c, 0.55, 0.2, 0.75);
}
function sPadosan(c, t) {           // 36.89-37.66 "Kaun hai?"
  const lt = t - TL.cut[20], cam = camAt([[0, 0, 0, 0.0], [0.8, 0, -4, 0.14]], lt);
  view(c, cam, [{ d: 2, live: (c) => { c.fillStyle = '#1a1524'; c.fillRect(-1000, -700, 2800, 3000); glow(c, 400, 640, 520, 'rgba(255,205,130,0.28)'); } },
    { d: 0, live: (c, t) => maa(c, Object.assign({}, K_PADOSAN, { x: 380, y: 1640, s: 3.5, f: -1, t, eyes: 'scared', blink: false, look: [-0.6, 0], mouth: talk(t, 36.95, 37.6, 3), sweat: true, arms: [1.5, 0.6, 0.3, 0.5] })) },
    { d: 0, live: (c) => { c.beginPath(); c.rect(640, -300, 200, 2400); inked(c, '#3f7a52', 6); } }], t);
  vignette(c, 0.55, 0.16, 0.72);
}
function sRoom(c, t) {              // 37.66-39.66 "Mera beta to andar so raha hai."  your orange hoodie, asleep in the neighbour's bed
  const lt = t - TL.cut[21], cam = camAt([[0, 0, 0, 0.0], [2.0, -20, -10, 0.2]], lt);
  view(c, cam, [{ d: 3, live: (c) => { c.fillStyle = '#10142e'; c.fillRect(-1000, -700, 2800, 3000); } }, kBedroom(2.0), { d: 1.4, live: (c, t) => { c.save(); c.translate(60, -40); kBedArt(c); kSleeper(c, t, {}); c.restore(); } },
    { d: 0.3, live: (c, t) => maa(c, Object.assign({}, K_PADOSAN, { x: 50, y: 1700, s: 2.6, f: 1, t, eyes: 'scared', blink: false, look: [0.9, 0], mouth: 'line', arms: [1.5, 0.6, 0.3, 0.5] })) }], t);
  blueNight(c, 0.42); darkness(c, 0.4, [{ x: 380, y: 740, r: 560, k: 0.8 }]); fog(c, t, 960, 160, 0.16, 2); vignette(c, 0.55, 0.16, 0.72);
}
function sEnd(c, t) { sm3End(c, t, { t0: TL.cut[22], kicker: 'TUM HOTE TOH', lines: ['KISE CHUNTE?'], btn: 'NAYI KAHANI KAL', bg: (c) => glow(c, W / 2, 640, 460, 'rgba(60,80,170,0.28)') }); }
const SCENES = [sClock1, sBoltPull, sThresh1, sThresh2, sMaaQ1, sMaaQ2, sAnswer, sReact, sTear, sNahin, sMaaCry, sGrip, sForget, sClock4, sSmile, sMelt, sFloor, sOut, sNeigh, sGap, sPadosan, sRoom, sEnd];
const CUTS = TL.cut.slice(1).map((t, i) => (i === 0 ? { t, d: 0.2, type: 'whip', dir: 1 } : { t, d: 0.001 }));
const COVER = { a: 'AAKHRI', b: 'SAWAAL', part: 6, series: 'Andar Kaun Hai?', dy: 10, draw: (c) => { c.fillStyle = '#10142e'; c.fillRect(0, -80, W, H + 160); glow(c, 380, 640, 620, 'rgba(120,150,255,0.42)'); kSmileFace(c, 360, 1500, 3.7, 36, 0.95, { eyes: 'void', look: [0, 0], f: 1 }); } };

function explainer(ctx, t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none'; ctx.globalCompositeOperation = 'source-over';
  if (t < SM3_COVER_T - 0.001) { coverCard(ctx, COVER); return; }
  composite(ctx, t, SCENES, CUTS, (c) => { c.fillStyle = '#000'; c.fillRect(0, 0, W, H); });
  if (t >= TL.scare && t < TL.scare + 0.4) { const r = rng('gl' + Math.floor(t * 30)); for (let i = 0; i < 7; i++) { const y = r() * H, h = 10 + r() * 60; ctx.drawImage(ctx.canvas, 0, y, W, h, (r() - 0.5) * 80, y, W, h); } }
  ctx.setTransform(1, 0, 0, 1, 0, 0); if (t < TL.cut[22]) { ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = 'rgb(9,10,22)'; ctx.fillRect(0, 0, W, H); ctx.globalCompositeOperation = 'source-over'; } grain(ctx, t, 0.04);
  if (t >= TL.scare && t < TL.scare + 0.12) { ctx.fillStyle = '#fff'; ctx.globalAlpha = 0.65 * (1 - span(t, TL.scare, TL.scare + 0.12)); ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
  title(ctx, t); if (t < TL.cut[22]) captions(ctx, t);
}

// =================================== SOUND SCORE ===================================
function scoreSound(k) {
  k = gainKit(k, 1.7); const S = TL.scare;
  k.drone(0.3, 8.6, { note: 'A1', gain: 0.5 }); k.drone(8.6, 22.8, { note: 'E1', gain: 0.55 }); k.drone(22.9, S + 0.2, { note: 'C1', gain: 0.7 }); k.drone(S + 0.3, 39.6, { note: 'F1', gain: 0.6 }); k.drone(39.6, TL.D, { note: 'D1', gain: 0.6 });
  k.hiss(0.3, { color: 'pink', dur: 40, filter: 'bandpass', ff: [[0, 300], [20, 420], [40, 320]], q: 0.6, gain: 0.022, a: 1.5, hold: 37, bus: 'amb' });
  for (let t = 0.5; t < 2.1; t += 0.8) { k.voice(t, { f: [[0, 80], [0.1, 42]], dur: 0.22, gain: 0.1, soft: true }); k.voice(t + 0.17, { f: [[0, 70], [0.1, 38]], dur: 0.2, gain: 0.07, soft: true }); }
  for (let i = 0; i < 9; i++) k.play('tick', 0.5 + i * 0.17, { f: 1500, gain: 0.18, soft: true });
  k.play('click', 3.2, { gain: 0.4 }); k.play('click', 3.5, { gain: 0.3 }); k.play('riser', 5.0, { dur: 1.4, gain: 0.1 }); k.play('pop', 6.4, { f: 300, gain: 0.25 });
  k.play('pop', 19.6, { f: 520, gain: 0.2 }); k.play('pop', 21.6, { f: 700, gain: 0.18 });
  for (let i = 0; i < 6; i++) k.play('tick', 24.9 + i * 0.16, { f: 1500, gain: 0.2, soft: true }); k.play('pop', 25.75, { f: 380, gain: 0.45 });
  k.play('riser', S - 1.5, { dur: 1.45, gain: 0.15 }); k.play('stamp', S, { gain: 0.9 }); k.play('boom', S, { gain: 0.85 }); k.play('glitch', S, { gain: 0.45 });
  k.voice(S, { type: 'sawtooth', f: [[0, 640], [0.1, 2000], [0.5, 1300]], dur: 0.6, gain: 0.1, a: 0.003, filter: 'bandpass', ff: 2100, q: 1.2, verb: 0.3 });
  k.hiss(S + 0.5, { color: 'white', dur: 0.9, filter: 'highpass', ff: 1800, q: 0.7, gain: 0.12, a: 0.05 });
  k.play('pop', 36.95, { f: 600, gain: 0.2 }); SND.chord(k, TL.cut[22], ['D3', 'F3', 'Ab3'], 0.6, 2.2);
}
