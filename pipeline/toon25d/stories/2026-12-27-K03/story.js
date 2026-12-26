// =====================================================================================================
// Series K "Andar Kaun Hai?", Part 3  (Horror Toon 2.5D, SM3: 2 videos a day, YouTube + Instagram)
// =====================================================================================================
// times come from caps.json (voice 40.24 s). 0-0.2 s = cover frame. Opening (0-4.28) has 3 versions (N, A, B), all the same length.
// Scope short: opening, the question, "Part 4, kal".
const TL = { D: 41.03, cut: [0, 4.28, 7.2, 9.6, 12.15, 13.55, 14.7, 17.4, 19.05, 21.9, 23.0, 25.7, 27.2, 30.2, 31.3, 33.2, 34.93, 38.68], scare: 33.2 };
const TITLE = { t: [0.32, 2.6], l1: 'PART 3', l2: 'ANDAR KAUN HAI?' };
// @CAPS
const RULES = [];
const END = null;
// @OPEN
// @USE sm3-kit

SAMPLE_CUES.push([0.4, 'graveyard_wind', { gain: 0.12, from: 1.0, dur: 9.0, fadeIn: 1.0, fadeOut: 1.6 }]);
SAMPLE_CUES.push([9.6, 'horror_swish', { gain: 0.3, hitAt: 0.99 }]);
SAMPLE_CUES.push([TL.scare, 'hit_drum', { gain: 0.75, hitAt: 0.03 }]);
SAMPLE_CUES.push([35.4, 'graveyard_wind', { gain: 0.12, from: 5.0, dur: 3.4, fadeIn: 0.4, fadeOut: 0.8 }]);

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

// ---------- scenes ----------
function sHook(c, t) {             // 0.2-4.28 you at the blue door; something walks down the lane toward you
  const cam = camAt([[0, ...aimAt(0.7, 300, 700, 0.06)], [4.1, ...aimAt(0.7, 330, 690, 0.3)]], t), fx = lerp(900, 640, ez.out3(span(t, 0.2, 3.9)));
  kStreet(c, cam, t, [
    { d: 0.7, live: (c, t) => { silhouette(c, (x) => toon(x, Object.assign({}, K_ANDAR, { x: fx, y: KF + 16, s: 1.5, f: -1, t, eyes: 'wide', blink: false, look: [-1, 0], mouth: 'line', pose: 'walk', ph: t * 6 })), '#05040a', 0.92); darkEyes(c, fx + 32 * 1.5, KF + 16 - 246 * 1.5, 1.05, t, 1); } },
    { d: 0.2, live: (c, t) => toon(c, Object.assign({}, K_TUM, { x: 190, y: 1500, s: 3.1, f: 1, t, eyes: 'scared', blink: false, look: [-0.7, 0], mouth: 'wobble', sweat: true, arms: [0.9 + Math.sin(t * 34) * 0.05, 0.5, 0.9, 0.5] })) }]);
  darkness(c, 0.38, [{ x: 300, y: 700, r: 470, k: 0.9 }]); fog(c, t, 930, 160, 0.2, 2); vignette(c, 0.5, 0.18, 0.76);
  hud(c, 'TEEN RAAT PEHLE', 40, 250, { col: '#ffd23f', alpha: span(t, 3.1, 3.3) * (1 - span(t, 4.1, 4.25)) });
  resultBar(c, t, { A: 'HAAN, BULAYA THA', B: 'NAHI BULAYA' });
}
function sDoor3(c, t) {            // 4.28-7.2 "Teen raat pehle. Isi chaukhat par."
  const lt = t - TL.cut[1], cam = camAt([[0, ...aimAt(0.7, 330, 640, 0.3)], [2.9, ...aimAt(0.7, 350, 640, 0.08)]], lt);
  kStreet(c, cam, t, [{ d: 0.68, live: (c, t) => toon(c, Object.assign({}, K_TUM, { x: 300, y: KF + 16, s: 1.34, f: -1, t, eyes: 'normal', look: [0.8, -0.1], mouth: 'smile', arms: [0.15, 0.3, -0.1, 0.3] })) }], { n: 0.5 });
  hud(c, 'TEEN RAAT PEHLE', 40, 250, { col: '#ffd23f', alpha: span(lt, 0.1, 0.3) * (1 - span(lt, 2.4, 2.6)) });
  darkness(c, 0.42, [{ x: toScreen(cam, 0.7, 300, 640)[0], y: 640, r: 470, k: 0.85 }]); fog(c, t, 930, 160, 0.2, 2); vignette(c, 0.45, 0.2, 0.78);
}
function sSteps(c, t) {            // 7.2-9.6 wet footprints come up behind you, one by one
  const lt = t - TL.cut[2], cam = camAt([[0, 0, 0, 0.0], [2.4, 0, -10, 0.16]], lt);
  view(c, cam, [K_SKY, K_FAR, { d: 1.5, live: (c) => { c.fillStyle = '#332c46'; c.fillRect(-900, 940, 2800, 900); c.fillStyle = INK; c.fillRect(-900, 936, 2800, 6); } },
    { d: 1.0, live: (c, t) => { for (let i = 0; i < 6; i++) { const t0 = 7.3 + i * 0.36, u = ez.out3(span(t, t0, t0 + 0.15)); if (u > 0) kFoot(c, 640 - i * 76, 1010 + i * 42, -0.35, Math.min(1, u * 1.2), 1.9); } } },
    { d: 0.3, live: (c, t) => toon(c, Object.assign({}, K_TUM, { x: 170, y: 1430, s: 2.7, f: 1, t, eyes: 'scared', blink: false, look: [1, 0.3], mouth: 'o', sweat: true, arms: [0.8, 0.5, 0.8, 0.5] })) }], t);
  blueNight(c, 0.38); darkness(c, 0.4, [{ x: 250, y: 700, r: 460, k: 0.9 }]); fog(c, t, 960, 200, 0.25, 4); vignette(c, 0.5, 0.18, 0.75);
}
function sTurn3(c, t) {            // 9.6-12.15 "Tum palte. Gali khaali thi."  the empty lane, one lamp
  const lt = t - TL.cut[3], cam = camAt([[0, 40, 0, 0.0], [2.5, -40, -6, 0.2]], lt);
  view(c, cam, [K_SKY, K_FAR, { d: 1.4, live: (c, t) => { c.fillStyle = '#332c46'; c.fillRect(-1100, 940, 3000, 900); c.fillStyle = INK; c.fillRect(-1100, 936, 3000, 6); lampArt(c, 520, 940, 470); lampGlow(c, 520, 940, t, 470, 5); } },
    { d: 1.0, live: (c, t) => { const u = span(t, 11.35, 11.6); if (u > 0) kFoot(c, 160, 1180, 0.2, u * 0.9); } }], t);
  blueNight(c, 0.4); darkness(c, 0.4, [{ x: 420, y: 640, r: 520, k: 0.85 }]); fog(c, t, 940, 220, 0.3, 3); vignette(c, 0.5, 0.18, 0.76);
  popWord(c, 'KHAALI', 360, 380, t, 10.6, { px: 66, col: '#fff', hold: 1.0 });
}
function sLaugh(c, t) {            // 12.15-13.55 "Aur tumne hanskar kaha..."
  const lt = t - TL.cut[4], cam = camAt([[0, 0, 0, 0.0], [1.4, 0, -6, 0.2]], lt);
  view(c, cam, [{ d: 2, live: (c) => { c.fillStyle = '#2c2848'; c.fillRect(-1000, -700, 2800, 3000); glow(c, 400, 600, 520, 'rgba(255,190,120,0.2)'); } }, { d: 0, live: (c, t) => toon(c, Object.assign({}, K_TUM, { x: 330, y: 1430, s: 3.05, f: -1, t, eyes: 'normal', blink: false, look: [-0.9, 0], mouth: 'smile', arms: [0.4, 0.3, 0.2, 0.3] })) }], t);
  blueNight(c, 0.35); darkness(c, 0.36, [{ x: 360, y: 680, r: 460, k: 1 }]); vignette(c, 0.5, 0.18, 0.75);
}
function sAaJao(c, t) {            // 13.55-14.7 TUM: "Aa jao."
  const lt = t - TL.cut[5], cam = camAt([[0, 0, 0, 0.1], [1.15, 0, -4, 0.3]], lt);
  view(c, cam, [{ d: 2, live: (c) => { c.fillStyle = '#2c2848'; c.fillRect(-1000, -700, 2800, 3000); glow(c, 400, 600, 520, 'rgba(255,190,120,0.2)'); } }, { d: 0, live: (c, t) => toon(c, Object.assign({}, K_TUM, { x: 330, y: 1460, s: 3.25, f: -1, t, eyes: 'normal', blink: false, look: [-0.9, 0], mouth: talk(t, 13.66, 14.5, 14), arms: [0.4, 0.3, 0.2, 0.3] })) }], t);
  blueNight(c, 0.35); darkness(c, 0.36, [{ x: 360, y: 680, r: 460, k: 1 }]); vignette(c, 0.5, 0.18, 0.75);
  popWord(c, 'AA JAO', 360, 330, t, 13.7, { px: 78, col: '#ff3347', hold: 1.0, r: -0.06 });
}
function kTable(c, t, extra) {     // the dinner table, front view
  c.fillStyle = '#3c3350'; c.fillRect(-1000, -700, 2800, 3000); glow(c, 360, 380, 560, 'rgba(255,200,140,0.3)');
  c.fillStyle = '#4a3a4a'; c.fillRect(-1000, 1000, 2800, 800); c.fillStyle = INK; c.fillRect(-1000, 996, 2800, 6);
  c.beginPath(); c.rect(-300, 1150, 1400, 44); inked(c, '#7a4e34', 5); c.beginPath(); c.rect(-100, 1194, 22, 300); inked(c, '#5a3a28', 4); c.beginPath(); c.rect(780, 1194, 22, 300); inked(c, '#5a3a28', 4);
}
const kPlate = (c, x, y, w, food) => { c.beginPath(); c.ellipse(x, y, w, w * 0.26, 0, 0, TAU); inked(c, '#cfd3da', 4); c.beginPath(); c.ellipse(x, y, w * 0.78, w * 0.19, 0, 0, TAU); inked(c, food ? '#e6dcc4' : '#f4f6fa', 3); if (food) { c.beginPath(); c.ellipse(x - w * 0.2, y - 4, w * 0.3, w * 0.1, 0, 0, TAU); inked(c, '#d98a2a', 3); c.beginPath(); c.ellipse(x + w * 0.25, y - 2, w * 0.28, w * 0.09, 0, 0, TAU); inked(c, '#c9a35a', 3); } };
function sPlates(c, t) {           // 14.7-17.4 "Us raat khane mein ek thaali zyada lagi thi."
  const lt = t - TL.cut[6], cam = camAt([[0, 0, 0, 0.0], [2.7, 0, -8, 0.18]], lt);
  view(c, cam, [{ d: 2, live: (c) => kTable(c, t) },
    { d: 1.0, live: (c, t) => { [[40, K_PAPA, 1], [250, K_MAA, 0], [650, K_TUM, -1]].forEach(([x, cs, k]) => { if (k === 0) maa(c, Object.assign({}, K_MAA, { x, y: 1230, s: 1.7, pose: 'sit', t, eyes: 'normal', blink: false, look: [0, 0.3], mouth: 'line' })); else toon(c, Object.assign({}, cs, { x, y: 1230, s: 1.7, f: k, pose: 'sit', t, eyes: 'normal', blink: false, look: [k * 0.2, 0.3], mouth: 'line' })); }); } },
    { d: 0.5, live: (c, t) => { [[40, 1], [250, 1], [650, 1]].forEach(([x, f]) => kPlate(c, x, 1170, 92, f)); const u = ez.out3(span(t, 15.9, 16.3)); c.save(); c.globalAlpha = u; kPlate(c, 445, 1170, 92, 1); c.restore(); } }], t);
  blueNight(c, 0.3); darkness(c, 0.3, [{ x: 360, y: 640, r: 560, k: 0.9 }]); vignette(c, 0.45, 0.2, 0.76);
}
function sPlateClean(c, t) {       // 17.4-19.05 "Kisi ne dhyan nahin diya." the fourth plate is wiped clean
  const lt = t - TL.cut[7], cam = camAt([[0, 0, 0, 0.1], [1.65, 0, -6, 0.4]], lt);
  view(c, cam, [{ d: 2, live: (c) => { c.fillStyle = '#4a3a4a'; c.fillRect(-1000, -700, 2800, 3000); glow(c, 360, 640, 520, 'rgba(255,200,140,0.35)'); } },
    { d: 0.6, live: (c, t) => { c.beginPath(); c.ellipse(360, 760, 420, 150, 0, 0, TAU); inked(c, '#dfe3ea', 6); c.beginPath(); c.ellipse(360, 760, 330, 112, 0, 0, TAU); inked(c, '#f7f9fc', 4); c.strokeStyle = 'rgba(120,150,190,0.5)'; c.lineWidth = 6; c.beginPath(); c.moveTo(240, 770); c.quadraticCurveTo(360, 800, 470, 760); c.stroke();
      for (let i = 0; i < 4; i++) kFoot(c, 270 + i * 54, 840 + (i % 2) * 18, -1.4, 0.8); } }], t);
  blueNight(c, 0.3); darkness(c, 0.34, [{ x: 360, y: 700, r: 520, k: 1 }]); vignette(c, 0.5, 0.18, 0.75);
  popWord(c, 'EK THAALI ZYADA', 360, 330, t, 17.5, { px: 56, col: '#ffd23f', hold: 1.2 });
}
function sMaaHand(c, t) {          // 19.05-21.9 "Maa ka haath kundi tak aaya..."
  const lt = t - TL.cut[8], reach = ez.inout3(span(lt, 0.2, 2.5)), cam = camAt([[0, ...aimAt(0.4, 300, 640, 0.0)], [2.85, ...aimAt(0.4, 230, 610, 0.42)]], lt);
  kHallView(c, cam, t, [{ d: 0.4, live: (c, t) => maa(c, Object.assign({}, K_MAA, { x: 440, y: 1110, s: 2.1, f: -1, t, eyes: 'scared', blink: false, look: [-1, 0], mouth: 'line', arms: [lerp(0.3, 1.45, reach), lerp(1.2, 0.15, reach), 0.2, 1.6] })) }]);
  darkness(c, 0.42, [{ x: toScreen(cam, 0.4, 300, 640)[0], y: 640, r: 470, k: 0.95 }]); vignette(c, 0.5, 0.2, 0.75);
}
function sStop(c, t) {             // 21.9-23.0 "Aur ruk gaya."  the hand shakes an inch from the bolt
  const lt = t - TL.cut[9], sh = Math.sin(t * 40) * 3;
  view(c, camAt([[0, 0, 0, 0], [1.1, 0, 0, 0.1]], lt), [{ d: 2, live: (c) => { c.fillStyle = '#2a5a72'; c.fillRect(-1000, -700, 2800, 3000); c.strokeStyle = 'rgba(0,0,0,0.25)'; c.lineWidth = 5; for (let y = -200; y < 1600; y += 120) { c.beginPath(); c.moveTo(-300, y); c.quadraticCurveTo(360, y + 26, 1100, y - 10); c.stroke(); } } },
    { d: 0.8, live: (c, t) => { kBolt(c, 130, 620, 1, 3.0); const bx = 130 + 3 * lerp(-70, 0, 1); c.save(); c.translate(sh, 0); kHand(c, 560, 540, 2.1, -1.3, K_MAA.skin); c.restore(); } }], t);
  blueNight(c, 0.3); darkness(c, 0.4, [{ x: 380, y: 640, r: 480, k: 1 }]); vignette(c, 0.55, 0.16, 0.72);
  popWord(c, 'RUK GAYA', 360, 330, t, 22.0, { px: 66, col: '#fff', hold: 0.9 });
}
function sAndarA(c, t) {           // 23.0-25.7 "Maa, mujhe thand lag rahi hai."  he stands behind her, hugging himself
  const lt = t - TL.cut[10], cam = camAt([[0, ...aimAt(0.4, 400, 640, 0.0)], [2.7, ...aimAt(0.4, 430, 630, 0.22)]], lt);
  kHallView(c, cam, t, [{ d: 0.45, live: (c, t) => { maa(c, Object.assign({}, K_MAA, { x: 400, y: 1110, s: 2.1, f: -1, t, eyes: 'scared', blink: false, look: [-1, 0], mouth: 'line', arms: [0.3, 1.2, 0.2, 1.6] })); toon(c, Object.assign({}, K_ANDAR, { x: 640, y: 1110, s: 2.1, f: -1, t, eyes: 'wide', blink: false, look: [-0.8, 0], mouth: talk(t, 23.1, 24.6, 14), arms: [0.9, 2.3, 0.9, 2.3] })); } }]);
  darkness(c, 0.42, [{ x: toScreen(cam, 0.45, 520, 640)[0], y: 640, r: 520, k: 0.95 }]); vignette(c, 0.5, 0.2, 0.75);
}
function sAndarB(c, t) {           // 25.7-27.2 "Darwaza mat kholna."  close on his smile
  const lt = t - TL.cut[11], cam = camAt([[0, 0, 0, 0.1], [1.5, 0, -6, 0.3]], lt);
  view(c, cam, [{ d: 2, live: (c) => { c.fillStyle = '#1a2248'; c.fillRect(-1000, -700, 2800, 3000); glow(c, 380, 560, 480, 'rgba(90,120,220,0.35)'); } }, { d: 0, live: (c, t) => toon(c, Object.assign({}, K_ANDAR, { x: 330, y: 1420, s: 3.2, t, eyes: 'wide', blink: false, look: [-0.5, 0], mouth: talk(t, 25.8, 27.0, 13) })) }], t);
  blueNight(c, 0.35); darkness(c, 0.36, [{ x: 380, y: 670, r: 430, k: 1 }]); vignette(c, 0.55, 0.16, 0.72);
  popWord(c, 'MAT KHOLNA', 360, 300, t, 25.9, { px: 62, col: '#ff3347', hold: 1.0 });
}
function sMaaSays(c, t) {          // 27.2-30.2 "Maaf karna... jo andar hai,"
  const lt = t - TL.cut[12], cam = camAt([[0, 0, 0, 0.05], [3.0, 0, -12, 0.24]], lt);
  view(c, cam, [{ d: 2, live: (c) => { kWall(c); glow(c, 360, 420, 560, 'rgba(255,200,140,0.22)'); } }, { d: 0, live: (c, t) => maa(c, Object.assign({}, K_MAA, { x: 330, y: 1440, s: 3.2, t, eyes: 'sad', blink: false, look: [t < 28.8 ? -0.5 : -0.9, 0], mouth: talk(t, 27.3, 29.8, 13), tear: true, arms: [0.4, 2.0, 0.25, 1.95] })) }], t);
  blueNight(c, 0.3); darkness(c, 0.32, [{ x: 370, y: 660, r: 460, k: 1 }]); vignette(c, 0.5, 0.18, 0.75);
}
function sPalm(c, t) {             // 30.2-31.3 "...wahi mera hai."  you, outside, your palm on the door
  const lt = t - TL.cut[13], cam = camAt([[0, 0, 0, 0.0], [1.1, 0, -6, 0.2]], lt);
  view(c, cam, [{ d: 2, live: (c) => { c.fillStyle = '#2f6a86'; c.fillRect(-1000, -700, 2800, 3000); c.strokeStyle = 'rgba(0,0,0,0.25)'; c.lineWidth = 5; for (let y = -200; y < 1600; y += 120) { c.beginPath(); c.moveTo(-300, y); c.quadraticCurveTo(360, y + 26, 1100, y - 10); c.stroke(); } } },
    { d: 0.3, live: (c, t) => toon(c, Object.assign({}, K_TUM, { x: 230, y: 1420, s: 3.0, f: 1, t, eyes: 'sad', blink: false, look: [0.9, 0.2], mouth: 'wobble', sweat: true, tear: true, arms: [1.9, 0.1, 0.3, 0.4] })) }], t);
  blueNight(c, 0.4); darkness(c, 0.4, [{ x: 300, y: 650, r: 470, k: 0.95 }]); vignette(c, 0.55, 0.16, 0.72);
  popWord(c, 'WAHI MERA HAI', 360, 300, t, 30.35, { px: 56, col: '#fff', hold: 0.8 });
}
function sBolt2(c, t) {            // 31.3-33.2 "Aur Maa ne..."  her hand goes up to the second bolt
  const lt = t - TL.cut[14], reach = ez.inout3(span(lt, 0.1, 1.3)), cam = camAt([[0, ...aimAt(0.4, 300, 600, 0.0)], [1.9, ...aimAt(0.4, 240, 520, 0.4)]], lt);
  kHallView(c, cam, t, [{ d: 0.4, live: (c, t) => { c.save(); c.translate(0, -140); kBolt(c, 120, 600, 0); c.restore(); maa(c, Object.assign({}, K_MAA, { x: 440, y: 1110, s: 2.1, f: -1, t, eyes: 'scared', blink: false, look: [-1, -0.3], mouth: 'line', arms: [lerp(0.3, 2.35, reach), lerp(1.2, 0.05, reach), 0.2, 1.6] })); } }]);
  darkness(c, 0.42, [{ x: toScreen(cam, 0.4, 300, 600)[0], y: 600, r: 470, k: 0.95 }]); vignette(c, 0.5, 0.2, 0.75);
}
function sWave(c, t) {             // 33.2-34.93 SCARE: behind her shoulder he looks at you through the bars and waves
  const lt = t - TL.cut[15], u = ez.back(span(lt, 0, 0.2), 1.4), cam = camAt([[0, 0, 0, 0.0], [1.7, 0, -6, 0.14]], lt), wv = Math.sin(t * 11) * 0.35;
  view(c, cam, [{ d: 2, live: (c) => { c.fillStyle = '#1d2346'; c.fillRect(-1000, -700, 2800, 3000); glow(c, 460, 600, 460, 'rgba(120,150,255,0.3)'); } },
    { d: 0.5, live: (c, t) => { kSmileFace(c, 420, 1400, 2.55 + 0.6 * u, t, 0.95, { eyes: 'void', look: [0, 0], arms: [0.1, 0.2, 0, 0.2] }); c.beginPath(); c.moveTo(600, 1060); c.lineTo(600 + Math.sin(wv) * 40, 840); stroke2(c, K_ANDAR.skin, 24); kHand(c, 600 + Math.sin(wv) * 50, 810, 1.0, wv, K_ANDAR.skin); } },
    { d: 0, live: (c, t) => maa(c, Object.assign({}, K_MAA, { x: 60, y: 1560, s: 3.4, f: -1, t, eyes: 'scared', blink: false, look: [-1, 0], mouth: 'line', arms: [0.4, 1.9, 0.25, 1.9] })) }], t);
  blueNight(c, 0.38); darkness(c, 0.4, [{ x: 470, y: 640, r: 420, k: 1 }]); kBarsFg(c, 4, 26, 1); kGlassShine(c); vignette(c, 0.55, 0.16, 0.72);
}
function sQ(c, t) {                // 34.93-38.68 the vote: break the door or wait for morning?
  const lt = t - TL.cut[16], cam = camAt([[0, 0, 0, 0], [3.7, 0, -4, 0.08]], lt), half = (x0, fn) => { c.save(); c.beginPath(); c.rect(x0, 0, W / 2, H); c.clip(); fn(c); c.restore(); };
  half(0, (c) => { c.fillStyle = '#2f6a86'; c.fillRect(0, 0, W, H); view(c, cam, [{ d: 0.6, live: (c) => { c.strokeStyle = 'rgba(0,0,0,0.25)'; c.lineWidth = 5; for (let y = -200; y < 1600; y += 120) { c.beginPath(); c.moveTo(-300, y); c.quadraticCurveTo(360, y + 26, 1100, y - 10); c.stroke(); } } }, { d: 0, live: (c, t) => toon(c, Object.assign({}, K_TUM, { x: 160, y: 1330, s: 2.5, f: 1, t, eyes: 'wide', blink: false, look: [1, 0], mouth: 'o', arms: [2.0 + Math.sin(t * 9) * 0.1, 0.4, 0.3, 0.4] })) }], t); blueNight(c, 0.3); });
  half(W / 2, (c) => { c.fillStyle = '#2a2a50'; c.fillRect(0, 0, W, H); view(c, cam, [{ d: 2, live: (c) => { const g = lg(c, 0, 0, 0, 1000, [[0, '#1a2248'], [0.6, '#46407a'], [1, '#d98a5a']]); c.fillStyle = g; c.fillRect(-300, -300, 1400, 1500); c.fillStyle = '#332c46'; c.fillRect(-300, 1020, 1400, 600); c.fillStyle = INK; c.fillRect(-300, 1016, 1400, 6); } }, { d: 0, live: (c, t) => toon(c, Object.assign({}, K_TUM, { x: 560, y: 1380, s: 2.5, f: -1, t, pose: 'sit', eyes: 'sad', blink: false, look: [0.4, 0.3], mouth: 'line', arms: undefined })) }], t); blueNight(c, 0.15); });
  c.beginPath(); c.moveTo(W / 2, -20); c.lineTo(W / 2, H + 20); stroke2(c, '#fff', 8); txt(c, 'DARWAZA TODO?', W / 2, 300, { f: TITLE_F(60), c: '#ffd23f', a: 'center', st: INK, sw: 14, s: pop(t, 35.1, 0.3, 2) || 0.001 });
  choiceCards(c, t, 'DARWAZA|TODO', 'SUBAH TAK|RUKO', 37.3, 37.7, 900); vignette(c, 0.4, 0.25, 0.8);
}
function sEnd(c, t) { sm3End(c, t, { t0: TL.cut[17], kicker: 'COMMENT MEIN BATAO', lines: ['DARWAZA TODO?', 'YA SUBAH TAK?'], btn: 'PART 4 KAL', bg: (c) => glow(c, W / 2, 640, 460, 'rgba(60,80,170,0.28)') }); }
const SCENES = [sHook, sDoor3, sSteps, sTurn3, sLaugh, sAaJao, sPlates, sPlateClean, sMaaHand, sStop, sAndarA, sAndarB, sMaaSays, sPalm, sBolt2, sWave, sQ, sEnd];
const CUTS = TL.cut.slice(1).map((t, i) => (i === 2 ? { t, d: 0.2, type: 'whip', dir: 1 } : { t, d: 0.001 }));
const COVER = { a: 'PALATKAR MAT', b: 'BULANA!', part: 3, series: 'Andar Kaun Hai?', dy: 30, draw: (c) => { c.fillStyle = '#141b3c'; c.fillRect(0, -80, W, H + 160); glow(c, 380, 700, 560, 'rgba(100,130,240,0.45)'); kSmileFace(c, 400, 1520, 3.3, 35.9, 0.95, { f: 1 }); c.beginPath(); c.moveTo(640, 1180); c.lineTo(660, 960); stroke2(c, K_ANDAR.skin, 26); kHand(c, 664, 930, 1.1, 0.2, K_ANDAR.skin); kBarsFg(c, 4, 22, 0.9); } };

function explainer(ctx, t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none'; ctx.globalCompositeOperation = 'source-over';
  if (t < SM3_COVER_T - 0.001) { coverCard(ctx, COVER); return; }
  composite(ctx, t, SCENES, CUTS, (c) => { c.fillStyle = '#000'; c.fillRect(0, 0, W, H); });
  if (t >= TL.scare && t < TL.scare + 0.4) { const r = rng('gl' + Math.floor(t * 30)); for (let i = 0; i < 7; i++) { const y = r() * H, h = 10 + r() * 60; ctx.drawImage(ctx.canvas, 0, y, W, h, (r() - 0.5) * 80, y, W, h); } }
  ctx.setTransform(1, 0, 0, 1, 0, 0); if (t < TL.cut[17]) { ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = 'rgb(9,10,22)'; ctx.fillRect(0, 0, W, H); ctx.globalCompositeOperation = 'source-over'; } grain(ctx, t, 0.04);
  if (t >= TL.scare && t < TL.scare + 0.12) { ctx.fillStyle = '#fff'; ctx.globalAlpha = 0.65 * (1 - span(t, TL.scare, TL.scare + 0.12)); ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
  title(ctx, t); if (t < TL.cut[17]) captions(ctx, t);
}

// =================================== SOUND SCORE ===================================
function scoreSound(k) {
  k = gainKit(k, 1.7); const S = TL.scare;
  k.drone(0.3, 19.0, { note: 'A1', gain: 0.5 }); k.drone(19.0, S + 0.2, { note: 'E1', gain: 0.65 }); k.drone(S + 0.3, TL.D, { note: 'F1', gain: 0.8 });
  k.hiss(0.3, { color: 'pink', dur: 39, filter: 'bandpass', ff: [[0, 300], [20, 460], [38, 340]], q: 0.6, gain: 0.022, a: 1.5, hold: 36, bus: 'amb' });
  for (let t = 0.6; t < 4.2; t += 0.9) { k.voice(t, { f: [[0, 78], [0.1, 42]], dur: 0.22, gain: 0.11, soft: true }); k.voice(t + 0.17, { f: [[0, 68], [0.1, 38]], dur: 0.2, gain: 0.08, soft: true }); }   // heart
  [7.45, 7.81, 8.17, 8.53, 8.89, 9.25].forEach((t) => k.voice(t, { f: [[0, 140], [0.12, 55]], dur: 0.16, gain: 0.12, soft: true }));   // wet steps
  k.play('click', 13.7, { gain: 0.4 }); k.play('pop', 16.0, { f: 480, gain: 0.3 });
  k.play('click', 20.4, { gain: 0.5 }); k.play('click', 22.2, { gain: 0.55 });
  for (let t = 19.1; t < 31.2; t += 0.85) { k.voice(t, { f: [[0, 80], [0.1, 42]], dur: 0.22, gain: 0.1, soft: true }); k.voice(t + 0.17, { f: [[0, 70], [0.1, 38]], dur: 0.2, gain: 0.07, soft: true }); }
  k.play('click', 32.2, { gain: 0.5 }); k.play('click', 32.7, { gain: 0.5 });
  k.play('riser', S - 1.2, { dur: 1.15, gain: 0.15 }); k.play('stamp', S, { gain: 0.9 }); k.play('boom', S, { gain: 0.85 }); k.play('glitch', S, { gain: 0.45 });
  k.voice(S, { type: 'sawtooth', f: [[0, 640], [0.1, 2000], [0.5, 1300]], dur: 0.6, gain: 0.1, a: 0.003, filter: 'bandpass', ff: 2100, q: 1.2, verb: 0.3 });
  k.play('click', 35.1, { gain: 0.5 }); k.play('pop', 37.3, { f: 620, gain: 0.45 }); k.play('pop', 37.7, { f: 760, gain: 0.45 }); SND.chord(k, TL.cut[17], ['D3', 'F3', 'Ab3'], 0.6, 2.2);
}
