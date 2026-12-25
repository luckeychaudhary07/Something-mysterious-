// =====================================================================================================
// Series K "Andar Kaun Hai?", Part 2  (Horror Toon 2.5D, SM3: 2 videos a day, YouTube + Instagram)
// =====================================================================================================
// times come from caps.json (voice 40.8 s). 0-0.2 s = cover frame. Opening (0-5.04) has 3 versions (N, A, B), all the same length.
// Scope short: opening, the question, "Part 3, kal".
const TL = { D: 41.6, cut: [0, 5.04, 9.86, 11.5, 16.2, 17.94, 20.05, 25.72, 30.38, 31.9, 33.95, 35.6, 39.15], scare: 30.38 };
const TITLE = { t: [0.32, 2.6], l1: 'PART 2', l2: 'ANDAR KAUN HAI?' };
// @CAPS
const RULES = [];
const END = null;
// @OPEN
// @USE sm3-kit

SAMPLE_CUES.push([0.4, 'graveyard_wind', { gain: 0.12, from: 1.0, dur: 9.0, fadeIn: 1.0, fadeOut: 1.6 }]);
SAMPLE_CUES.push([25.72, 'horror_swish', { gain: 0.3, hitAt: 0.99 }]);
SAMPLE_CUES.push([TL.scare, 'hit_drum', { gain: 0.75, hitAt: 0.03 }]);
SAMPLE_CUES.push([35.7, 'graveyard_wind', { gain: 0.12, from: 5.0, dur: 3.4, fadeIn: 0.4, fadeOut: 0.8 }]);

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

// ---------- scenes (Part 2: Maa asks questions, only one of the two answers before you think) ----------
const kWall = (c) => { c.fillStyle = '#4e4456'; c.fillRect(-1000, -700, 2800, 3000); c.fillStyle = 'rgba(0,0,0,0.12)'; for (let x = -900; x < 1700; x += 90) c.fillRect(x, -700, 6, 3000); };
function kThree(c, t, cam, o = {}) {  // Maa between the two of you (you left, him right), everything wide
  view(c, cam, [{ d: 2, live: (c) => { kWall(c); glow(c, 360, 520, 620, 'rgba(255,200,140,0.18)'); } },
    { d: 0.9, live: (c, t) => { [[66, K_TUM, 1, 'scared', o.tm || 'o', o.tl || [1, 0]], [640, K_ANDAR, -1, 'wide', o.am || 'smile', o.al || [1, 0]]].forEach(([x, cs, f, ey, mo, lk]) => toon(c, Object.assign({}, cs, { x, y: 1010, s: 1.7, f, t, eyes: ey, blink: false, look: lk, mouth: mo }))); } },
    { d: 0, live: (c, t) => maa(c, Object.assign({}, K_MAA, { x: 335, y: 1390, s: 2.35, t, eyes: 'scared', blink: false, look: [o.mk == null ? 0 : o.mk, 0], mouth: o.mm || 'wobble', arms: [0.4, 1.9, 0.25, 1.9] })) }], t);
  blueNight(c, 0.35); darkness(c, 0.35, [{ x: 360, y: 640, r: 440, k: 1 }, { x: 60, y: 660, r: 260, k: 0.6 }, { x: 670, y: 660, r: 260, k: 0.6 }]); vignette(c, 0.5, 0.18, 0.76);
}
function sHook(c, t) {             // 0-5.04 "Maa ke saamne do chehre the. Aur dono tumhare."
  const cam = camAt([[0, 0, 0, 0.0], [5, 0, -8, 0.16]], t), lk = Math.sin((t - 0.4) * 2.6) > 0 ? -1 : 1;
  kThree(c, t, cam, { mk: lk, mm: 'wobble', tm: 'wobble', am: 'smile' });
  hud(c, 'DONO TUM', 40, 250, { col: '#ffd23f', alpha: span(t, 3.3, 3.5) * (1 - span(t, 4.8, 5.0)) });
  resultBar(c, t, { A: 'ANDAR WALA ASLI HAI', B: 'TUM ASLI HO' });
}
function sAsk(c, t) {              // 5.04-9.86 Maa: "Jo poochhungi... dono ek saath batana."
  const lt = t - TL.cut[1], cam = camAt([[0, 0, 0, 0], [4.7, 0, -14, 0.2]], lt);
  view(c, cam, [{ d: 2, live: (c) => { kWall(c); glow(c, 360, 420, 560, 'rgba(255,200,140,0.22)'); } }, { d: 0, live: (c, t) => maa(c, Object.assign({}, K_MAA, { x: 325, y: 1440, s: 3.2, t, eyes: 'sad', blink: false, look: [Math.sin(t * 1.8) * 0.6, 0], mouth: talk(t, 5.09, 9.71, 13), arms: [0.4, 2.0, 0.25, 1.95] })) }], t);
  blueNight(c, 0.3); darkness(c, 0.32, [{ x: 370, y: 660, r: 460, k: 1 }]); vignette(c, 0.5, 0.18, 0.75);
}
function kHalves(c, t, cam, L, R, tint = 0) {   // you on the left, him on the right, one line between
  const half = (x0, fn) => { c.save(); c.beginPath(); c.rect(x0, 0, W / 2, H); c.clip(); fn(c); c.restore(); };
  half(0, (c) => { c.fillStyle = '#2c2540'; c.fillRect(0, 0, W, H); view(c, cam, [{ d: 0, live: (c, t) => toon(c, Object.assign({}, K_TUM, { x: 150, y: 1370, s: 2.75, t, f: 1, eyes: 'scared', blink: false, look: [1, 0], mouth: 'wobble', sweat: true }, L)) }], t); blueNight(c, 0.25); });
  half(W / 2, (c) => { c.fillStyle = '#26305a'; c.fillRect(0, 0, W, H); view(c, cam, [{ d: 0, live: (c, t) => toon(c, Object.assign({}, K_ANDAR, { x: 570, y: 1370, s: 2.75, t, f: -1, eyes: 'wide', blink: false, look: [1, 0], mouth: 'line' }, R)) }], t); blueNight(c, 0.45); darkness(c, 0.25, [{ x: 540, y: 660, r: 400, k: 1 }]); });
  c.beginPath(); c.moveTo(W / 2, -20); c.lineTo(W / 2, H + 20); stroke2(c, '#2b2733', 18); vignette(c, 0.45, 0.2, 0.78);
}
function sBoth(c, t) {             // 9.86-11.5 both: "Ghutne par."
  const lt = t - TL.cut[2], cam = camAt([[0, 0, 0, 0.02], [1.6, 0, -4, 0.1]], lt);
  kHalves(c, t, cam, { mouth: talk(t, 10.83, 11.42, 15) }, { mouth: talk(t, 9.92, 10.68, 15) });
  popWord(c, 'GHUTNE PAR', 360, 330, t, 9.95, { px: 60, col: '#fff', hold: 1.3 });
}
function sFirst(c, t) {            // 11.5-16.2 the same answer, but he was a moment earlier
  const lt = t - TL.cut[3], cam = camAt([[0, 0, 0, 0.0], [4.6, 0, -8, 0.16]], lt), ph = (lt * 1.15) % 1;
  const am = (ph > 0.05 && ph < 0.3) ? 'o' : 'line', tm = (ph > 0.38 && ph < 0.63) ? 'o' : 'line';
  kHalves(c, t, cam, { mouth: tm }, { mouth: am });
  const k = span(t, 13.5, 13.8); if (k > 0) { c.save(); c.globalAlpha = k; txt(c, 'EK PAL', 540, 330, { f: TITLE_F(66), c: '#ff3347', a: 'center', st: INK, sw: 12, s: pop(t, 13.5, 0.3, 2) || 0.001 }); txt(c, 'PEHLE', 540, 410, { f: TITLE_F(66), c: '#ff3347', a: 'center', st: INK, sw: 12, s: pop(t, 13.6, 0.3, 2) || 0.001 }); c.restore(); }
}
function sToy1(c, t) {             // 16.2-17.94 "Tumhara pehla khilauna?"
  const lt = t - TL.cut[4], cam = camAt([[0, 0, 0, 0.04], [1.7, 0, -8, 0.16]], lt);
  view(c, cam, [{ d: 2, live: (c) => { kWall(c); glow(c, 360, 420, 560, 'rgba(255,200,140,0.22)'); } }, { d: 0, live: (c, t) => maa(c, Object.assign({}, K_MAA, { x: 345, y: 1440, s: 3.2, t, f: -1, eyes: 'sad', blink: false, look: [0.6, 0], mouth: talk(t, 16.24, 17.62, 13), arms: [0.4, 2.0, 0.25, 1.95] })) }], t);
  blueNight(c, 0.3); darkness(c, 0.32, [{ x: 370, y: 660, r: 460, k: 1 }]); vignette(c, 0.5, 0.18, 0.75);
}
function kToy(c, x, y, s) {       // the red toy motor
  c.save(); c.translate(x, y); c.scale(s, s); c.beginPath(); c.roundRect(-110, -50, 220, 62, 18); inked(c, '#d2262c', 6); c.beginPath(); c.moveTo(-60, -50); c.lineTo(-38, -98); c.lineTo(48, -98); c.lineTo(78, -50); c.closePath(); inked(c, '#d2262c', 6);
  c.beginPath(); c.moveTo(-42, -56); c.lineTo(-28, -88); c.lineTo(4, -88); c.lineTo(4, -56); c.closePath(); inked(c, '#bfe3ff', 4); c.beginPath(); c.moveTo(16, -56); c.lineTo(16, -88); c.lineTo(42, -88); c.lineTo(62, -56); c.closePath(); inked(c, '#bfe3ff', 4);
  [-62, 62].forEach((wx) => { c.beginPath(); c.arc(wx, 14, 28, 0, TAU); inked(c, '#1a1a22', 5); c.beginPath(); c.arc(wx, 14, 10, 0, TAU); c.fillStyle = '#c9ced6'; c.fill(); }); c.restore();
}
function sToy2(c, t) {             // 17.94-20.05 both: "Laal motor."
  const lt = t - TL.cut[5], cam = camAt([[0, 0, 0, 0.0], [2.1, 0, -6, 0.1]], lt);
  kHalves(c, t, cam, { mouth: talk(t, 19.23, 19.82, 15) }, { mouth: talk(t, 17.98, 18.99, 15) });
  const p = pop(t, 18.0, 0.35, 2); if (p > 0) { c.save(); c.translate(W / 2, 360); c.scale(p, p); c.beginPath(); c.arc(0, -4, 150, 0, TAU); c.fillStyle = 'rgba(8,8,18,0.7)'; c.fill(); kToy(c, 0, 20, 0.95); c.restore(); }
}
function sThink(c, t) {            // 20.05-25.72 he knows it before you think of it
  const lt = t - TL.cut[6], cam = camAt([[0, 0, 0, 0.02], [5.6, -10, -10, 0.2]], lt), q = ez.out3(span(t, 21.2, 22.0));
  view(c, cam, [{ d: 2, live: (c) => { c.fillStyle = '#1d2342'; c.fillRect(-1000, -700, 2800, 3000); glow(c, 380, 560, 480, 'rgba(90,120,220,0.3)'); } },
    { d: 0.6, live: (c, t) => { c.save(); c.globalAlpha = 0.9; toon(c, Object.assign({}, K_ANDAR, { x: 640, y: 1130, s: 2.2, f: -1, t, eyes: 'wide', blink: false, look: [-0.6, 0], mouth: t > 21 ? 'smile' : 'line' })); c.restore(); } },
    { d: 0, live: (c, t) => { toon(c, Object.assign({}, K_TUM, { x: 270, y: 1440, s: 3.1, f: 1, t, eyes: 'scared', blink: false, look: [0.3, -0.9], mouth: 'wobble', sweat: true })); const bx = 470, by = 360, k = 1 + 0.04 * Math.sin(t * 5); c.save(); c.globalAlpha = q; c.translate(bx, by); c.scale(k, k); c.beginPath(); c.ellipse(0, 0, 150, 96, 0, 0, TAU); inked(c, '#f4efe6', 6); [[-70, 112, 14], [-100, 150, 8]].forEach(([dx, dy, r]) => { c.beginPath(); c.arc(dx, dy, r, 0, TAU); inked(c, '#f4efe6', 4); }); txt(c, '?', 0, 30, { f: TITLE_F(90), c: '#14080c', a: 'center' }); c.restore(); } }], t);
  blueNight(c, 0.35); darkness(c, 0.36, [{ x: 300, y: 660, r: 440, k: 0.95 }]); vignette(c, 0.55, 0.16, 0.72);
  txt(c, 'PEHLE', 540, 1500, { f: TITLE_F(70), c: '#ff3347', a: 'center', st: INK, sw: 12, s: pop(t, 20.5, 0.3, 2) || 0.001 });
}
function kShadowWall(c, t, o) {    // the lamp is on the left. his shadow should fall to the right
  view(c, o.cam, [{ d: 2, live: (c) => { c.fillStyle = '#3d3552'; c.fillRect(-1000, -700, 2800, 3000); glow(c, -80, 420, 640, 'rgba(255,190,120,0.35)'); c.fillStyle = '#2a2238'; c.fillRect(-1000, 1060, 2800, 800); c.fillStyle = INK; c.fillRect(-1000, 1056, 2800, 6); } },
    { d: 1, live: (c, t) => { silhouette(c, (x) => toon(x, Object.assign({}, K_ANDAR, { x: o.sx, y: 1052, s: o.ss, f: o.sf, t, eyes: 'wide', blink: false, look: [0.2, 0], mouth: 'line' })), '#05040a', 0.88); if (o.eyes > 0) darkEyes(c, o.sx - o.sf * 32 * o.ss, 1052 - 246 * o.ss, o.ss * 0.7, t, o.eyes); } },
    { d: 0.7, live: (c, t) => toon(c, Object.assign({}, K_ANDAR, { x: 300, y: 1130, s: 1.9, f: 1, t, eyes: 'wide', blink: false, look: [0.4, 0], mouth: 'line' })) }], t);
  blueNight(c, 0.4); darkness(c, 0.42, [{ x: 330, y: 700, r: 460, k: 0.9 }]); vignette(c, 0.5, 0.18, 0.74);
}
function sStare(c, t) {            // 25.72-30.38 he never blinks. his shadow is on the wrong side
  const lt = t - TL.cut[7];
  if (t < 28.85) { const cam = camAt([[0, 0, 0, 0.0], [3.1, -10, -30, 0.5]], lt);
    view(c, cam, [{ d: 2, live: (c) => { c.fillStyle = '#1a2248'; c.fillRect(-1000, -700, 2800, 3000); glow(c, 380, 560, 480, 'rgba(90,120,220,0.35)'); } }, { d: 0, live: (c, t) => toon(c, Object.assign({}, K_ANDAR, { x: 330, y: 1400, s: 3.2, t, eyes: 'wide', blink: false, look: [0, 0], mouth: 'line' })) }], t);
    blueNight(c, 0.35); darkness(c, 0.36, [{ x: 380, y: 670, r: 430, k: 1 }]); vignette(c, 0.55, 0.16, 0.72);
    txt(c, 'PALAK NAHI', 360, 300, { f: TITLE_F(62), c: '#fff', a: 'center', st: INK, sw: 12, s: pop(t, 27.15, 0.3, 2) || 0.001 }); return; }
  const cam = camAt([[0, 0, 0, 0.0], [1.5, -10, -6, 0.1]], t - 28.85); kShadowWall(c, t, { cam, sx: 640, ss: 2.4, sf: 1, eyes: 0 });
}
function sShadow(c, t) {           // 30.38-31.9 SCARE: the shadow falls toward the lamp and looks at you
  const lt = t - TL.cut[8], u = ez.back(span(lt, 0, 0.22), 1.4), cam = camAt([[0, -10, -6, 0.1], [1.5, 0, -20, 0.3]], lt);
  kShadowWall(c, t, { cam, sx: lerp(640, 70, ez.out3(span(lt, 0, 0.12))), ss: 2.4 + 1.3 * u, sf: -1, eyes: span(lt, 0.05, 0.2) });
}
function sAskIn(c, t) {            // 31.9-33.95 "To batao... tum andar aaye kaise?"
  const lt = t - TL.cut[9], cam = camAt([[0, 0, 0, 0.04], [2, 0, -10, 0.16]], lt);
  view(c, cam, [{ d: 2, live: (c) => { kWall(c); glow(c, 360, 420, 560, 'rgba(255,200,140,0.22)'); } }, { d: 0.8, live: (c, t) => { c.save(); c.globalAlpha = 0.9; toon(c, Object.assign({}, K_ANDAR, { x: 80, y: 1030, s: 1.9, f: 1, t, eyes: 'wide', blink: false, look: [1, 0], mouth: 'smile' })); c.restore(); } }, { d: 0, live: (c, t) => maa(c, Object.assign({}, K_MAA, { x: 450, y: 1440, s: 3.2, t, f: -1, eyes: 'scared', blink: false, look: [-0.8, 0], mouth: talk(t, 31.93, 33.79, 13), arms: [0.4, 2.0, 0.25, 1.95] })) }], t);
  blueNight(c, 0.3); darkness(c, 0.34, [{ x: 400, y: 660, r: 460, k: 1 }]); vignette(c, 0.5, 0.18, 0.75);
}
function sPoint(c, t) {            // 33.95-35.6 "Isne hi bulaya tha, Maa."
  const lt = t - TL.cut[10], sp = t > 33.99 && t < 35.4, cam = camAt([[0, 0, 0, 0.04], [1.6, 0, -10, 0.2]], lt);
  view(c, cam, [{ d: 2, live: (c) => { c.fillStyle = '#1a2248'; c.fillRect(-1000, -700, 2800, 3000); } }, { d: 0, live: (c, t) => { kSmileFace(c, 300, 1400, 3.0, t, 0.5 + (sp ? 0.18 * Math.sin(t * 14) : 0), { eyes: 'wide', look: [-0.8, 0], arms: [1.9, 0.62, 0.1, 0.3] }); c.beginPath(); c.moveTo(514, 712); c.lineTo(520 + Math.sin(t * 6) * 4, 644); stroke2(c, K_ANDAR.skin, 21); } }], t);
  blueNight(c, 0.36); darkness(c, 0.36, [{ x: 380, y: 680, r: 440, k: 1 }]); kGlassShine(c); vignette(c, 0.55, 0.16, 0.73);
}
function sQ(c, t) {                // 35.6-39.15 the vote: did you call him?
  const lt = t - TL.cut[11], cam = camAt([[0, 0, 0, 0], [3.4, 0, -4, 0.08]], lt), half = (x0, fn) => { c.save(); c.beginPath(); c.rect(x0, 0, W / 2, H); c.clip(); fn(c); c.restore(); };
  half(0, (c) => { c.fillStyle = '#1a2248'; c.fillRect(0, 0, W, H); view(c, cam, [{ d: 0, live: (c, t) => kSmileFace(c, 140, 1230, 2.35, t, 0.7, { eyes: 'wide', look: [0.6, 0] }) }], t); blueNight(c, 0.4); });
  half(W / 2, (c) => { c.fillStyle = '#5a3a2a'; c.fillRect(0, 0, W, H); view(c, cam, [{ d: 0, live: (c, t) => toon(c, Object.assign({}, K_TUM, { x: 580, y: 1230, s: 2.35, f: -1, t, eyes: 'scared', blink: false, look: [0.6, 0], mouth: 'wobble', sweat: true })) }], t); });
  c.beginPath(); c.moveTo(W / 2, -20); c.lineTo(W / 2, H + 20); stroke2(c, '#fff', 8); txt(c, 'BULAYA THA?', W / 2, 300, { f: TITLE_F(66), c: '#ffd23f', a: 'center', st: INK, sw: 14, s: pop(t, 35.7, 0.3, 2) || 0.001 });
  choiceCards(c, t, 'HAAN', 'NAHI', 38.2, 38.6, 900); vignette(c, 0.4, 0.25, 0.8);
}
function sEnd(c, t) { sm3End(c, t, { t0: TL.cut[12], kicker: 'COMMENT MEIN BATAO', lines: ['BULAYA THA?', 'HAAN YA NAHI?'], btn: 'PART 3 KAL', bg: (c) => glow(c, W / 2, 640, 460, 'rgba(60,80,170,0.28)') }); }
const SCENES = [sHook, sAsk, sBoth, sFirst, sToy1, sToy2, sThink, sStare, sShadow, sAskIn, sPoint, sQ, sEnd];
const CUTS = TL.cut.slice(1).map((t, i) => (i === 6 ? { t, d: 0.2, type: 'whip', dir: 1 } : { t, d: 0.001 }));
const COVER = { a: 'JAWAB EK...', b: 'SECOND PEHLE!', part: 2, series: 'Andar Kaun Hai?', dy: 30, draw: (c) => { c.fillStyle = '#141b3c'; c.fillRect(0, -80, W, H + 160); glow(c, 380, 700, 560, 'rgba(100,130,240,0.45)'); kSmileFace(c, 150, 1500, 3.1, 35.9, 0.9, { f: 1 }); toon(c, Object.assign({}, K_TUM, { x: 600, y: 1500, s: 3.1, f: -1, t: 3, eyes: 'scared', blink: false, look: [0.4, 0], mouth: 'wobble', sweat: true })); } };

function explainer(ctx, t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none'; ctx.globalCompositeOperation = 'source-over';
  if (t < SM3_COVER_T - 0.001) { coverCard(ctx, COVER); return; }
  composite(ctx, t, SCENES, CUTS, (c) => { c.fillStyle = '#000'; c.fillRect(0, 0, W, H); });
  if (t >= TL.scare && t < TL.scare + 0.4) { const r = rng('gl' + Math.floor(t * 30)); for (let i = 0; i < 7; i++) { const y = r() * H, h = 10 + r() * 60; ctx.drawImage(ctx.canvas, 0, y, W, h, (r() - 0.5) * 80, y, W, h); } }
  ctx.setTransform(1, 0, 0, 1, 0, 0); if (t < TL.cut[12]) { ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = 'rgb(9,10,22)'; ctx.fillRect(0, 0, W, H); ctx.globalCompositeOperation = 'source-over'; } grain(ctx, t, 0.04);
  if (t >= TL.scare && t < TL.scare + 0.12) { ctx.fillStyle = '#fff'; ctx.globalAlpha = 0.65 * (1 - span(t, TL.scare, TL.scare + 0.12)); ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
  title(ctx, t); if (t < TL.cut[12]) captions(ctx, t);
}

// =================================== SOUND SCORE ===================================
function scoreSound(k) {
  k = gainKit(k, 1.7); const S = TL.scare;
  k.drone(0.3, 20.0, { note: 'A1', gain: 0.5 }); k.drone(20.0, 30.2, { note: 'E1', gain: 0.65 }); k.drone(S + 0.3, TL.D, { note: 'F1', gain: 0.8 });
  k.hiss(0.3, { color: 'pink', dur: 39, filter: 'bandpass', ff: [[0, 300], [20, 460], [38, 340]], q: 0.6, gain: 0.022, a: 1.5, hold: 36, bus: 'amb' });
  for (let t = 0.6; t < 5.0; t += 0.9) { k.voice(t, { f: [[0, 78], [0.1, 42]], dur: 0.22, gain: 0.11, soft: true }); k.voice(t + 0.17, { f: [[0, 68], [0.1, 38]], dur: 0.2, gain: 0.08, soft: true }); }   // heart
  k.play('click', 9.9, { gain: 0.5 }); k.play('click', 10.8, { gain: 0.5 });
  [13.6, 14.7, 15.8].forEach((t) => k.voice(t, { f: [[0, 150], [0.2, 60]], dur: 0.3, gain: 0.1, soft: true }));   // the gap before your answer
  k.play('pop', 18.05, { f: 520, gain: 0.35 });
  for (let t = 20.1; t < 25.6; t += 0.85) { k.voice(t, { f: [[0, 80], [0.1, 42]], dur: 0.22, gain: 0.13, soft: true }); k.voice(t + 0.17, { f: [[0, 70], [0.1, 38]], dur: 0.2, gain: 0.09, soft: true }); }
  k.voice(25.72, { f: [[0, 98], [1.1, 88]], dur: 1.4, gain: 0.06, a: 0.2, filter: 'lowpass', ff: 420, verb: 0.5 });
  k.play('riser', S - 1.5, { dur: 1.45, gain: 0.15 }); k.play('stamp', S, { gain: 0.9 }); k.play('boom', S, { gain: 0.85 }); k.play('glitch', S, { gain: 0.45 });
  k.voice(S, { type: 'sawtooth', f: [[0, 640], [0.1, 2000], [0.5, 1300]], dur: 0.6, gain: 0.1, a: 0.003, filter: 'bandpass', ff: 2100, q: 1.2, verb: 0.3 });
  k.play('click', 35.7, { gain: 0.5 }); k.play('pop', 38.2, { f: 620, gain: 0.45 }); k.play('pop', 38.6, { f: 760, gain: 0.45 }); SND.chord(k, TL.cut[12], ['D3', 'F3', 'Ab3'], 0.6, 2.2);
}
