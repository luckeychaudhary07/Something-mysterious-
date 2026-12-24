// =====================================================================================================
// DEMO STORY: Series K "Andar Kaun Hai?", Part 1  (Horror Toon 2.5D, new system: 2 videos a day, YouTube + Instagram)
// =====================================================================================================
// times come from caps.json (voice 44.4 s). 0-0.2 s = cover frame. The question and "Part 2, kal" are scope short (cut in the long video).
const TL = { D: 45.2, cut: [0, 2.3, 3.82, 4.66, 7.28, 10.2, 11.75, 13.5, 16.98, 18.75, 20.2, 21.56, 24.95, 26.22, 29.0, 30.77, 33.7, 36.69, 40.42, 43.2], sit: 20.5, scare: 35.5 };
const TITLE = { t: [0.32, 2.6], l1: 'PART 1', l2: 'ANDAR KAUN HAI?' };
const CAPS = [
  [0.44, 2.12, "Tum raat *1 baje* ghar laute."],
  [2.52, 3.65, "Maa ne *darwaza nahi khola.*"],
  [3.92, 4.5, "\"Kaun hai?\""],
  [4.71, 6.33, "\"Maa, main hoon."],
  [6.35, 7.13, "Kholo na.\""],
  [7.35, 8.48, "\"*Jhooth* mat bolo."],
  [8.99, 9.97, "Mera bachcha toh..."],
  [10.38, 11.53, "*ANDAR SO RAHA HAI.*\""],
  [11.82, 13.25, "Tumne khidki se jhaanka."],
  [13.65, 14.86, "Bistar par *koi leta tha.*"],
  [15.26, 16.67, "*Tumhare kapdon mein.*"],
  [17.05, 18.52, "Phir tumne Maa ko phone milaya."],
  [18.92, 19.94, "Andar ghanti baji..."],
  [20.34, 21.37, "aur wo *uthkar baith gaya.*"],
  [21.63, 23.06, "\"Phone mat uthana, Maa."],
  [23.46, 24.69, "Baahar jo khada hai..."],
  [25.1, 26.03, "*WO MAIN NAHI HOON.*\""],
  [26.47, 28.76, "Awaaz... bilkul *tumhari* thi."],
  [29.16, 30.64, "Maa ne baari-baari dono ko dekha."],
  [30.83, 33.46, "\"Tum dono mein se... *MERA KAUN HAI?*\""],
  [33.76, 36.4, "Phir... andar wala *muskuraya.*"],
  [36.76, 39.29, "\"Us din *chhat par* kya hua tha..."],
  [39.69, 40.25, "*bata doon?*\""],
  [40.48, 41.31, "*Asli* kaun hai?"],
  [41.7, 43.02, "*Andar wala,* ya *tum?*"],
  [43.27, 44.43, "*Part 2,* kal."],
];
const RULES = [];
const END = null;
// @USE sm3-kit

SAMPLE_CUES.push([2.3, 'graveyard_wind', { gain: 0.12, from: 1.0, dur: 10.0, fadeIn: 1.0, fadeOut: 1.6 }]);
SAMPLE_CUES.push([20.5, 'horror_swish', { gain: 0.32, hitAt: 0.99 }]);
SAMPLE_CUES.push([TL.scare, 'hit_drum', { gain: 0.75, hitAt: 0.03 }]);
SAMPLE_CUES.push([38.0, 'graveyard_wind', { gain: 0.14, from: 5.0, dur: 3.0, fadeIn: 0.4, fadeOut: 0.8 }]);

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

// ---------- scenes ----------
const KN = [0.34, 0.6, 0.86, 1.62, 1.86];            // the knocks
function sKnock(c, t) {            // 0-2.3 HOOK: your fist on the door
  let hit = 0; KN.forEach((k) => { hit = Math.max(hit, 1 - span(Math.abs(t - k), 0, 0.09)); }); const cam = camAt([[0, 0, 0, 0.02], [2.3, 20, 10, 0.2]], t); cam.x += hit * 8; cam.y -= hit * 5;
  view(c, cam, [{ d: 1.2, live: (c) => { c.fillStyle = '#4a4062'; c.fillRect(-400, -300, 1700, 1900); c.save(); c.translate(hit * 6, 0); kDoorArt(c, 60, 170, 600, 1250); c.restore(); } },
    { d: 0.3, live: (c, t) => { const px = 500 - hit * 46, py = 700 + hit * 4; c.save(); c.translate(px, py); c.rotate(-0.5); c.beginPath(); c.moveTo(10, 460); c.lineTo(0, 120); stroke2(c, K_TUM.jacket, 128); c.beginPath(); c.moveTo(-60, 120); c.lineTo(62, 120); stroke2(c, '#b94f20', 30); c.beginPath(); c.roundRect(-74, -62, 150, 168, 46); inked(c, K_TUM.skin, 7); for (let i = 0; i < 4; i++) { c.beginPath(); c.roundRect(-78 + i * 38, -84, 40, 74, 18); inked(c, K_TUM.skin, 5); } c.beginPath(); c.roundRect(-92, 10, 110, 42, 20); inked(c, K_TUM.skin, 5); c.restore(); } }], t);
  blueNight(c, 0.45); darkness(c, 0.36, [{ x: 330, y: 560, r: 560, k: 0.9 }]);
  KN.forEach((k, i) => popWord(c, 'THAK', [170, 250, 150, 210, 300][i], [360, 440, 520, 400, 500][i], t, k, { px: 58, col: '#fff', hold: 0.2, r: -0.12 + (i % 2) * 0.2 }));
  hud(c, 'RAAT 1:00 BAJE', 40, 250, { col: '#ffd23f', alpha: span(t, 0.9, 1.1) }); vignette(c, 0.45, 0.22, 0.78);
}
function kStreet(c, cam, t, extra, o = {}) { view(c, cam, [K_SKY, K_FAR, Object.assign(kBedroom(2.0)), { d: 1.8, live: (c, t) => { c.save(); c.translate(120, -40); kBedArt(c); kSleeper(c, t, {}); c.restore(); } }, K_FRONT, { d: 1.1, live: (c, t) => lampGlow(c, -60, 930, t, 560, 3) }, K_STREET].concat(extra), t); blueNight(c, o.n == null ? 0.42 : o.n); }
function sDoorWide(c, t) {         // 2.3-3.82 nobody opens
  const lt = t - TL.cut[1], cam = camAt([[0, ...aimAt(0.7, 330, 640, 0.32)], [1.6, ...aimAt(0.7, 350, 640, 0.1)]], lt);
  kStreet(c, cam, t, [{ d: 0.68, live: (c, t) => toon(c, Object.assign({}, K_TUM, { x: 330, y: KF + 16, s: 1.34, f: -1, t, eyes: 'normal', look: [0.8, -0.1], mouth: 'line', arms: [0.2, 0.3, -0.1, 0.3] })) }]);
  darkness(c, 0.42, [{ x: toScreen(cam, 0.7, 260, 640)[0], y: 640, r: 460, k: 0.85 }]); fog(c, t, 930, 160, 0.2, 2); vignette(c, 0.45, 0.2, 0.78);
}
function sEye(c, t) {              // 3.82-4.66 "Kaun hai?" an eye in the peephole
  const lt = t - TL.cut[2], op = ez.out3(span(lt, 0.05, 0.22)), cam = camAt([[0, 0, 0, 0], [0.9, 0, 0, 0.14]], lt);
  view(c, cam, [{ d: 1, live: (c) => { c.fillStyle = '#2f6a86'; c.fillRect(-1000, -700, 2800, 3000); c.strokeStyle = 'rgba(0,0,0,0.25)'; c.lineWidth = 5; for (let y = -200; y < 1600; y += 120) { c.beginPath(); c.moveTo(-300, y); c.quadraticCurveTo(360, y + 26, 1100, y - 10); c.stroke(); } } },
    { d: 0.8, live: (c, t) => { c.beginPath(); c.arc(360, 580, 232, 0, TAU); inked(c, '#c99a3c', 9); c.beginPath(); c.arc(360, 580, 186, 0, TAU); inked(c, '#07060c', 7); c.save(); c.beginPath(); c.arc(360, 580, 182, 0, TAU); c.clip(); c.beginPath(); c.ellipse(360, 580, 190, 118 * op, 0, 0, TAU); inked(c, '#f4efe6', 6); const lx = Math.sin(t * 9) * 26; c.beginPath(); c.arc(360 + lx, 580, 66 * Math.min(1, op * 1.4), 0, TAU); inked(c, '#5a3a22', 6); c.beginPath(); c.arc(360 + lx, 580, 28, 0, TAU); c.fillStyle = '#050308'; c.fill(); c.beginPath(); c.arc(342 + lx, 560, 12, 0, TAU); c.fillStyle = '#fff'; c.fill(); c.strokeStyle = 'rgba(180,40,40,0.5)'; c.lineWidth = 3; [[210, 560], [220, 600], [510, 566], [500, 604]].forEach(([x, y]) => { c.beginPath(); c.moveTo(x, y); c.lineTo(x + (x < 360 ? 46 : -46), y + 6); c.stroke(); }); c.restore(); } }], t);
  blueNight(c, 0.35); darkness(c, 0.35, [{ x: 360, y: 580, r: 460, k: 1 }]); vignette(c, 0.5, 0.2, 0.75);
}
function sPeep(c, t) {             // 4.66-7.28 through the peephole: you, outside
  const lt = t - TL.cut[3], sp = t < 7.15;
  c.fillStyle = '#020204'; c.fillRect(0, 0, W, H); c.save(); c.beginPath(); c.arc(360, 570, 330 + Math.sin(t * 2) * 3, 0, TAU); c.clip();
  const cam = camAt([[0, 0, 0, 0], [2.6, 10, -10, 0.12]], lt); view(c, cam, [K_SKY, K_FAR, { d: 1.6, live: (c, t) => { c.fillStyle = '#332c46'; c.fillRect(-400, 860, 1600, 700); lampArt(c, 560, 900, 470); lampGlow(c, 560, 900, t, 470, 5); } }, { d: 0, live: (c, t) => toon(c, Object.assign({}, K_TUM, { x: 330 + Math.sin(t * 2) * 6, y: 1330, s: 3.05, t, eyes: 'normal', look: [0.5, 0], mouth: sp ? (Math.sin(t * 16) > -0.2 ? 'o' : 'smile') : 'smile', arms: [0.1, 0.3, -2.45 + (t > 4.9 && t < 6.4 ? Math.sin(t * 15) * 0.2 : 0), -0.35] })) }], t);
  blueNight(c, 0.3); c.fillStyle = rg(c, 360, 570, 190, 330, [[0, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,0.85)']]); c.fillRect(0, 0, W, H); c.restore(); c.beginPath(); c.arc(360, 570, 332, 0, TAU); c.strokeStyle = '#3a2f1c'; c.lineWidth = 16; c.stroke();
}
function sMaaIn(c, t) {            // 7.28-10.2 Maa, inside, her back to the door
  const lt = t - TL.cut[4], cam = camAt([[0, ...aimAt(0.4, 300, 620, 0.02)], [2.9, ...aimAt(0.4, 320, 610, 0.2)]], lt);
  view(c, cam, [{ d: 3, live: (c) => { c.fillStyle = '#26305a'; c.fillRect(-900, -500, 2800, 2400); } }, K_HALL, K_HFLOOR, { d: 0.4, live: (c, t) => maa(c, Object.assign({}, K_MAA, { x: 300, y: 1110, s: 2.1, f: 1, t, eyes: 'scared', blink: false, look: [t < 8.6 ? -0.9 : 0.9, 0], mouth: talk(t, 7.35, 9.97, 17), arms: [0.35, 1.9, 0.2, 1.8] })) }], t);
  blueNight(c, 0.4); darkness(c, 0.42, [{ x: 360, y: 600, r: 480, k: 0.95 }]); vignette(c, 0.5, 0.2, 0.75);
}
function sAndarBed(c, t) {         // 10.2-11.75 ...andar so raha hai
  const lt = t - TL.cut[5], cam = camAt([[0, ...aimAt(1.2, 560, 640, 0.0)], [0.6, ...aimAt(1.2, 900, 640, 0.35)], [1.6, ...aimAt(1.2, 910, 650, 0.95)]], lt);
  view(c, cam, [{ d: 2.2, live: (c, t) => { c.fillStyle = '#34406a'; c.fillRect(500, 100, 1000, 830); c.fillStyle = '#4a3a4a'; c.fillRect(500, 872, 1000, 400); c.save(); c.translate(560, 150); c.scale(0.86, 0.86); kBedArt(c); kSleeper(c, t, {}); c.restore(); } }, K_HALL, K_HFLOOR], t);
  blueNight(c, 0.4); const [dx, dy] = toScreen(cam, 1.2, 905, 660); darkness(c, 0.5, [{ x: dx, y: dy, r: 420, k: 0.9 }]); vignette(c, 0.5, 0.2, 0.75);
}
function sRunWin(c, t) {           // 11.75-13.5 to the window
  const lt = t - TL.cut[6], u = ez.inout3(span(lt, 0, 1.15)), px = lerp(210, 418, u), run = lt < 1.1, cam = camAt([[0, ...aimAt(0.7, 280, 640, 0.02)], [1.2, ...aimAt(0.7, 470, 620, 0.22)], [1.8, ...aimAt(0.7, 510, 600, 0.5)]], lt);
  kStreet(c, cam, t, [{ d: 0.66, live: (c, t) => toon(c, Object.assign({}, K_TUM, { x: px, y: KF + 16, s: 1.34, f: 1, t, pose: run ? 'run' : 'idle', ph: lt * 13, eyes: 'wide', blink: false, look: [1, -0.1], mouth: 'o', arms: run ? undefined : [2.0, 0.2, 1.7, 0.3] })) }]);
  darkness(c, 0.4, [{ x: toScreen(cam, 0.7, 470, 620)[0], y: 620, r: 460, k: 0.9 }]); vignette(c, 0.45, 0.2, 0.78);
}
function kPeek(c, t, cam, o = {}) { // the bedroom through the bars
  view(c, cam, [kBedroom(1.6), { d: 1.1, live: (c, t) => { c.beginPath(); c.rect(668, 800, 110, 130); inked(c, '#5a3d2a', 4); if (o.phone) o.phone(c, t); } }, kBed(1.0, o), { d: 0.9, live: (c) => kBagFloor(c, 470, 972) }].concat(o.extra || []), t);
  blueNight(c, 0.35); darkness(c, o.dark == null ? 0.36 : o.dark, [{ x: toScreen(cam, 1.0, 300, 720)[0], y: toScreen(cam, 1.0, 300, 720)[1], r: 480, k: 0.9 }].concat(o.lights || []));
}
function sBedPeek(c, t) {          // 13.5-16.98 someone in YOUR clothes
  const lt = t - TL.cut[7], cam = camAt([[0, ...aimAt(1.0, 360, 660, 0.0)], [1.7, ...aimAt(1.0, 340, 680, 0.3)], [3.4, ...aimAt(1.0, 296, 706, 1.02)]], lt);
  kPeek(c, t, cam); const k = span(lt, 1.4, 3.0); kBarsFg(c, 4, 30, 1 - k); c.save(); c.globalAlpha = 1 - k * 0.7; kGlassShine(c); c.restore();
  if (t > 15.3) { const [ax, ay] = toScreen(cam, 1.0, 316, 712), p = ez.out3(span(t, 15.3, 15.7)); c.strokeStyle = '#ff3347'; c.lineWidth = 8; c.beginPath(); c.arc(ax, ay, 190, -PI / 2, -PI / 2 + TAU * p); c.stroke(); } vignette(c, 0.5, 0.18, 0.74);
}
function kPhone(c, x, y, s, name, t, rot = 0, ring = false) {
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); c.beginPath(); c.roundRect(-92, -180, 184, 360, 28); inked(c, '#15141c', 6); c.beginPath(); c.roundRect(-78, -160, 156, 320, 16); c.fillStyle = lg(c, 0, -160, 0, 160, [[0, '#1f3f6a'], [1, '#16203c']]); c.fill(); glow(c, 0, -20, 230, 'rgba(120,170,255,0.35)');
  txt(c, '1:04', -62, -132, { f: MONO(17), c: '#cfe0ff' }); c.beginPath(); c.arc(0, -46, 44, 0, TAU); inked(c, ring ? '#d9622b' : '#3d6a5c', 4); txt(c, name[0], 0, -28, { f: TITLE_F(50), c: '#fff', a: 'center' }); txt(c, name, 0, 36, { f: fitF(c, name, 38, 146), c: '#fff', a: 'center' });
  txt(c, ring ? 'CALL AA RAHI HAI' : 'CALLING' + '.'.repeat(1 + Math.floor(t * 3) % 3), 0, 66, { f: CAP_F(17), c: '#9fc4ff', a: 'center' }); const p = (t * 1.6) % 1; c.strokeStyle = `rgba(255,255,255,${0.7 * (1 - p)})`; c.lineWidth = 4; c.beginPath(); c.arc(0, -46, 48 + p * 34, 0, TAU); c.stroke();
  [[-40, '#e0283a'], [40, '#2fb866']].forEach(([bx, col]) => { if (!ring && bx > 0) return; c.beginPath(); c.arc(ring ? bx : 0, 118, 26, 0, TAU); inked(c, col, 3); }); c.restore();
}
function sPhoneOut(c, t) {         // 16.98-18.75 you call Maa
  const lt = t - TL.cut[8], cam = camAt([[0, 0, 0, 0], [1.8, 10, -8, 0.1]], lt);
  view(c, cam, [K_SKY, K_FAR, { d: 1.5, live: (c) => { c.fillStyle = '#332c46'; c.fillRect(-600, 960, 2200, 900); c.fillStyle = INK; c.fillRect(-600, 956, 2200, 5); } }, { d: 1.4, live: (c) => { c.fillStyle = '#4b4166'; c.fillRect(-1300, -700, 1520, 3000); c.fillStyle = INK; c.fillRect(216, -700, 6, 3000); } }, { d: 0.2, live: (c, t) => toon(c, Object.assign({}, K_TUM, { x: 190, y: 1390, s: 2.9, t, eyes: 'scared', blink: false, look: [0.8, 0.3], mouth: 'line', sweat: true, arms: [1.35, 0.5, 0.1, 0.3] })) }, { d: 0, live: (c, t) => { kPhone(c, 520, 720, 1.24, 'MAA', t, 0.06); c.beginPath(); c.roundRect(392, 800, 74, 44, 20); inked(c, K_TUM.skin, 5); } }], t);
  blueNight(c, 0.25); darkness(c, 0.32, [{ x: 520, y: 700, r: 520, k: 1 }]); vignette(c, 0.45, 0.2, 0.76);
}
function sRing(c, t) {             // 18.75-20.2 it rings INSIDE, beside the bed
  const lt = t - TL.cut[9], vib = Math.sin(t * 90) * 4, cam = camAt([[0, ...aimAt(1.0, 560, 690, 0.42)], [1.5, ...aimAt(1.0, 540, 690, 0.52)]], lt);
  kPeek(c, t, cam, { dark: 0.55, phone: (c, t) => { c.save(); c.translate(722 + vib, 740); c.rotate(0.08); c.scale(0.46, 0.46); kPhone(c, 0, -60, 1, 'MERA BACHCHA', t, 0, true); c.restore(); }, lights: [{ x: toScreen(cam, 1.1, 722, 710)[0], y: toScreen(cam, 1.1, 722, 710)[1], r: 330, k: 0.95 }] });
  const [rx, ry] = toScreen(cam, 1.1, 700, 700); [[18.95, 0], [19.35, 1], [19.75, 2]].forEach(([k, i]) => popWord(c, 'TRING', rx - 120 + i * 40, ry - 190 - i * 34, t, k, { px: 50, col: '#ffd23f', hold: 0.25, r: -0.08 + i * 0.08 })); vignette(c, 0.5, 0.18, 0.74);
}
function sSitUp(c, t) {            // 20.2-21.56 it sits up. all at once
  const lt = t - TL.cut[10], u = span(t, TL.sit, TL.sit + 0.24), cam = camAt([[0, ...aimAt(1.0, 330, 650, 0.3)], [0.35, ...aimAt(1.0, 330, 640, 0.3)], [1.4, ...aimAt(1.0, 290, 590, 0.62)]], lt);
  c.save(); c.translate(W / 2, H / 2); c.scale(1.05, 1.05); c.translate(-W / 2, -H / 2); shake(c, t, [TL.sit + 0.1], 14, 0.35); kPeek(c, t, cam, { sit: Math.max(0.001, u) * (t >= TL.sit ? 1 : 0), eyes: 'void', dark: 0.58, lights: [{ x: 560, y: 760, r: 300, k: 0.6 }] }); c.restore(); vignette(c, 0.55, 0.16, 0.72);
}
function sAndarTalk(c, t) {        // 21.56-24.95 "Phone mat uthana, Maa. Baahar jo khada hai..."
  const lt = t - TL.cut[11], sp = (t > 21.63 && t < 23.06) || (t > 23.46 && t < 24.7), cam = camAt([[0, ...aimAt(0.8, 340, 640, 0.02)], [3.4, ...aimAt(0.8, 330, 630, 0.26)]], lt);
  view(c, cam, [kBedroom(1.6), { d: 1.0, cache: ['k_bed', 0, 600, 700, 980, kBedArt], live: (c, t) => kSleeper(c, t, { sit: 1, eyes: 'wide', look: [0.8, 0], mouth: sp ? (Math.sin(t * 15) > -0.1 ? 'o' : 'line') : 'line' }) },
    { d: 0.62, live: (c, t) => { maa(c, Object.assign({}, K_MAA, { x: 590, y: KF + 34, s: 1.72, f: -1, t, eyes: 'scared', blink: false, look: [0.7, 0], mouth: 'line', arms: [0.85, 1.25, 0.2, 0.4] })); const hx = 590 - 1.72 * (4 + Math.sin(0.85) * 46 + Math.sin(2.1) * 42), hy = KF + 34 + 1.72 * (-178 + Math.cos(0.85) * 46 + Math.cos(2.1) * 42); c.save(); c.translate(hx, hy - 20); c.scale(0.24, 0.24); kPhone(c, Math.sin(t * 90) * 8, 0, 1, 'MERA BACHCHA', t, -0.12, true); c.restore(); glow(c, hx, hy - 20, 130, 'rgba(120,170,255,0.4)'); } }], t);
  blueNight(c, 0.35); darkness(c, 0.42, [{ x: 250, y: 600, r: 420, k: 0.85 }, { x: 560, y: 640, r: 360, k: 0.85 }]); vignette(c, 0.5, 0.18, 0.75);
}
function sTurn(c, t) {             // 24.95-26.22 "...WO MAIN NAHI HOON." he turns to the window, to you
  const lt = t - TL.cut[12], lk = lerp(-1, 0.45, ez.inout3(span(lt, 0.05, 0.45))), cam = camAt([[0, 0, 0, 0], [1.3, 0, -8, 0.18]], lt);
  view(c, cam, [{ d: 2, live: (c) => { c.fillStyle = '#26305a'; c.fillRect(-1000, -700, 2800, 3000); } }, { d: 0, live: (c, t) => toon(c, Object.assign({}, K_ANDAR, { x: 320, y: 1440, s: 3.2, t, eyes: 'wide', blink: false, look: [lk, 0], mouth: talk(t, 25.1, 26.03, 15) })) }], t);
  blueNight(c, 0.42); darkness(c, 0.4, [{ x: 380, y: 670, r: 420, k: 0.95 }]); kBarsFg(c, 4, 26, 0.9); vignette(c, 0.55, 0.16, 0.72);
}
function sGlass(c, t) {            // 26.22-29 the same voice, the same face: you and him, one glass between
  const lt = t - TL.cut[13], cam = camAt([[0, 0, 0, 0], [2.8, 0, -6, 0.08]], lt), half = (x0, fn) => { c.save(); c.beginPath(); c.rect(x0, 0, W / 2, H); c.clip(); fn(c); c.restore(); };
  half(0, (c) => { view(c, cam, [K_SKY, K_FAR, { d: 1.5, live: (c) => { c.fillStyle = '#332c46'; c.fillRect(-600, 960, 2200, 900); c.fillStyle = INK; c.fillRect(-600, 956, 2200, 5); } }, { d: 0, live: (c, t) => toon(c, Object.assign({}, K_TUM, { x: 150, y: 1370, s: 2.75, t, f: 1, eyes: 'scared', blink: false, look: [1, 0], mouth: 'wobble', sweat: true })) }], t); blueNight(c, 0.25); });
  half(W / 2, (c) => { view(c, cam, [{ d: 2, live: (c) => { c.fillStyle = '#26305a'; c.fillRect(-1000, -700, 2800, 3000); } }, { d: 0, live: (c, t) => toon(c, Object.assign({}, K_ANDAR, { x: 570, y: 1370, s: 2.75, t, f: -1, eyes: 'wide', blink: false, look: [1, 0], mouth: 'line' })) }], t); blueNight(c, 0.45); darkness(c, 0.25, [{ x: 540, y: 660, r: 400, k: 1 }]); });
  c.beginPath(); c.moveTo(W / 2, -20); c.lineTo(W / 2, H + 20); stroke2(c, '#2b2733', 18); const a = span(t, 26.6, 26.9); txt(c, 'BAAHAR', 180, 330, { f: TITLE_F(44), c: '#fff', a: 'center', st: INK, sw: 9, alpha: a }); txt(c, 'ANDAR', 540, 330, { f: TITLE_F(44), c: '#ff3347', a: 'center', st: INK, sw: 9, alpha: a });
  waves(c, 470, 730, t, 26.5, 28.7, -1); vignette(c, 0.45, 0.2, 0.78);
}
function sMaaLook(c, t) {          // 29-30.77 Maa looks at one, then at the other
  const lt = t - TL.cut[14], lk = Math.sin((t - 29.05) * 4.6) > 0 ? -1 : 1, cam = camAt([[0, 0, 0, 0], [1.8, 0, -6, 0.1]], lt);
  view(c, cam, [{ d: 2, live: (c) => { c.fillStyle = '#4e4456'; c.fillRect(-1000, -700, 2800, 3000); c.fillStyle = 'rgba(0,0,0,0.12)'; for (let x = -900; x < 1700; x += 90) c.fillRect(x, -700, 6, 3000); } },
    { d: 0.9, live: (c, t) => { [[66, K_TUM, 1, 'scared', 'o'], [640, K_ANDAR, -1, 'wide', 'smile']].forEach(([x, cs, f, ey, mo]) => toon(c, Object.assign({}, cs, { x, y: 1010, s: 1.7, f, t, eyes: ey, blink: false, look: [1, 0], mouth: mo }))); } },
    { d: 0, live: (c, t) => maa(c, Object.assign({}, K_MAA, { x: 335, y: 1390, s: 2.35, t, eyes: 'scared', blink: false, look: [lk, 0], mouth: 'wobble', arms: [0.4, 1.9, 0.25, 1.9] })) }], t);
  blueNight(c, 0.35); darkness(c, 0.35, [{ x: 360, y: 640, r: 440, k: 1 }, { x: 60, y: 660, r: 260, k: 0.6 }, { x: 670, y: 660, r: 260, k: 0.6 }]); vignette(c, 0.5, 0.18, 0.76);
}
function sMaaCry(c, t) {           // 30.77-33.7 "Tum dono mein se... mera kaun hai?"
  const lt = t - TL.cut[15], cam = camAt([[0, 0, 0, 0], [2.9, 0, -14, 0.2]], lt);
  view(c, cam, [{ d: 2, live: (c) => { c.fillStyle = '#4e4456'; c.fillRect(-1000, -700, 2800, 3000); glow(c, 360, 420, 560, 'rgba(255,200,140,0.22)'); } }, { d: 0, live: (c, t) => maa(c, Object.assign({}, K_MAA, { x: 325, y: 1440, s: 3.2, t, eyes: 'sad', blink: false, look: [t < 32 ? -0.6 : 0.7, 0], mouth: talk(t, 30.83, 33.4, 13), tear: true, arms: [0.4, 2.0, 0.25, 1.95] })) }], t);
  blueNight(c, 0.3); darkness(c, 0.32, [{ x: 370, y: 660, r: 460, k: 1 }]); vignette(c, 0.5, 0.18, 0.75);
}
function kSmileFace(c, x, y, s, t, g, o = {}) { // your own face, smiling too much: g 0..1
  toon(c, Object.assign({}, K_ANDAR, { x, y, s, t, eyes: g > 0.5 ? 'void' : 'wide', blink: false, look: [0.1, 0], mouth: 'none', arms: [0.1, 0.2, 0, 0.2] }, o));
  const f = o.f || 1, mx = x + f * s * lerp(32, 21, g), my = y - s * 217, w = s * lerp(15, 34, g), cu = s * lerp(4, 23, g), op = s * lerp(1, 15, g);
  c.beginPath(); c.moveTo(mx - w, my - cu * 0.7); c.quadraticCurveTo(mx, my + cu, mx + w, my - cu * 0.7); c.quadraticCurveTo(mx, my + cu + op * 2, mx - w, my - cu * 0.7); c.closePath(); inked(c, g > 0.3 ? '#f1ecdc' : INK, 5);
  if (g > 0.3) { c.save(); c.clip(); c.strokeStyle = INK; c.lineWidth = 3.5; for (let i = -7; i <= 7; i++) { c.beginPath(); c.moveTo(mx + i * w / 7.4, my - cu); c.lineTo(mx + i * w / 7.4, my + cu + op * 2); c.stroke(); } c.beginPath(); c.moveTo(mx - w, my - cu * 0.7 + op * 0.4); c.quadraticCurveTo(mx, my + cu + op, mx + w, my - cu * 0.7 + op * 0.4); c.stroke(); c.restore(); }
}
function sSmile(c, t) {            // 33.7-36.69 the one inside smiles
  const S = TL.scare, lt = t - TL.cut[16], g = t < S ? 0.28 * ez.inout3(span(t, 34.5, S)) : 1;
  c.fillStyle = '#0b0f24'; c.fillRect(0, 0, W, H); const cam = camAt([[0, 0, 0, 0], [S - TL.cut[16], 0, -8, 0.2], [S - TL.cut[16] + 0.12, 0, -30, 0.36], [3, 0, -34, 0.44]], lt);
  c.save(); shake(c, t, [S + 0.02, S + 0.14], 20, 0.5); view(c, cam, [{ d: 2, live: (c) => { c.fillStyle = '#1a2248'; c.fillRect(-1000, -700, 2800, 3000); glow(c, 380, 560, 480, 'rgba(90,120,220,0.35)'); } }, { d: 0, live: (c, t) => kSmileFace(c, 322, 1440, 3.2, t, g) }], t); c.restore();
  blueNight(c, 0.3); darkness(c, 0.34, [{ x: 380, y: 670, r: 430, k: 1 }]); vignette(c, 0.6, 0.16, 0.72);
}
function sChhat(c, t) {            // 36.69-40.42 "Us din chhat par kya hua tha... bata doon?"
  if (t > 37.55 && t < 39.35) { const lt = t - 37.55, cam = camAt([[0, -20, 0, 0.0], [1.8, 40, -20, 0.22]], lt), wind = Math.sin(t * 5) * 6;   // the memory: two children on a roof, one on the parapet
    view(c, cam, [{ d: 10, live: (c) => { c.fillStyle = lg(c, 0, -200, 0, 1300, [[0, '#5a1626'], [0.6, '#c4502e'], [1, '#f0a050']]); c.fillRect(-900, -900, 2600, 2900); c.beginPath(); c.arc(420, 560, 130, 0, TAU); c.fillStyle = '#ffd88a'; c.fill(); } }, { d: 4, cache: ['k_town', -700, 500, 1600, 1100, (c) => { const R = rng('town'); c.fillStyle = '#4a1a2a'; for (let x = -700; x < 1600; x += 90 + R() * 60) { const h = 120 + R() * 190; c.fillRect(x, 980 - h, 80 + R() * 60, 400); } }] },
      { d: 0.8, live: (c, t) => { c.fillStyle = '#0c0610'; c.fillRect(-600, 850, 2000, 700); c.fillRect(-600, 800, 2000, 60); silhouette(c, (x) => { toon(x, { x: 470, y: 806, s: 1.25, f: 1, t, bag: false, hairStyle: 'spiky', arms: [1.3 + wind * 0.02, 0.1, -1.3, 0.1] }); toon(x, { x: 210, y: 858, s: 1.35, f: 1, t, bag: false, hairStyle: 'spiky', arms: [1.5, 0.05, 0.2, 0.3] }); }, '#0c0610'); } }], t);
    c.fillStyle = 'rgba(255,235,200,' + 0.7 * (1 - span(lt, 0, 0.16)) + ')'; c.fillRect(0, 0, W, H); hud(c, 'CHHAT', 40, 250, { col: '#ffd23f', alpha: span(lt, 0.15, 0.3) }); vignette(c, 0.6, 0.2, 0.75); return; }
  const lt = t - TL.cut[17], sp = t < 37.55 || (t > 39.65 && t < 40.3), cam = camAt([[0, 0, 0, 0.06], [3.7, 0, -10, 0.24]], lt);
  view(c, cam, [{ d: 2, live: (c) => { c.fillStyle = '#1a2248'; c.fillRect(-1000, -700, 2800, 3000); } }, { d: 0, live: (c, t) => { kSmileFace(c, 300, 1400, 3.0, t, 0.62 + (sp ? 0.22 * Math.sin(t * 14) : 0), { eyes: 'wide', look: [0.3, 0], arms: [1.9, 0.62, 0.1, 0.3] }); c.beginPath(); c.moveTo(514, 712); c.lineTo(520 + Math.sin(t * 6) * 4, 644); stroke2(c, K_ANDAR.skin, 21); } }], t);
  blueNight(c, 0.36); darkness(c, 0.36, [{ x: 380, y: 680, r: 440, k: 1 }]); kGlassShine(c); vignette(c, 0.55, 0.16, 0.73);
}
function sQ(c, t) {                // 40.42-43.2 the vote
  const lt = t - TL.cut[18], cam = camAt([[0, 0, 0, 0], [2.8, 0, -4, 0.06]], lt), half = (x0, fn) => { c.save(); c.beginPath(); c.rect(x0, 0, W / 2, H); c.clip(); fn(c); c.restore(); };
  half(0, (c) => { c.fillStyle = '#1a2248'; c.fillRect(0, 0, W, H); view(c, cam, [{ d: 0, live: (c, t) => kSmileFace(c, 140, 1230, 2.35, t, 0.7, { eyes: 'wide', look: [0.6, 0] }) }], t); blueNight(c, 0.4); });
  half(W / 2, (c) => { c.fillStyle = '#5a3a2a'; c.fillRect(0, 0, W, H); view(c, cam, [{ d: 0, live: (c, t) => toon(c, Object.assign({}, K_TUM, { x: 580, y: 1230, s: 2.35, f: -1, t, eyes: 'scared', blink: false, look: [0.6, 0], mouth: 'wobble', sweat: true })) }], t); });
  c.beginPath(); c.moveTo(W / 2, -20); c.lineTo(W / 2, H + 20); stroke2(c, '#fff', 8); txt(c, 'ASLI KAUN?', W / 2, 300, { f: TITLE_F(66), c: '#ffd23f', a: 'center', st: INK, sw: 14, s: pop(t, 40.5, 0.3, 2) || 0.001 });
  choiceCards(c, t, 'ANDAR|WALA', 'TUM', 41.68, 42.45, 900); vignette(c, 0.4, 0.25, 0.8);
}
function sEnd(c, t) { sm3End(c, t, { t0: TL.cut[19], kicker: 'COMMENT MEIN BATAO', lines: ['ASLI KAUN?', 'ANDAR WALA', 'YA TUM?'], btn: 'PART 2 KAL', bg: (c) => glow(c, W / 2, 640, 460, 'rgba(60,80,170,0.28)') }); }
const SCENES = [sKnock, sDoorWide, sEye, sPeep, sMaaIn, sAndarBed, sRunWin, sBedPeek, sPhoneOut, sRing, sSitUp, sAndarTalk, sTurn, sGlass, sMaaLook, sMaaCry, sSmile, sChhat, sQ, sEnd];
const CUTS = TL.cut.slice(1).map((t, i) => (i === 8 ? { t, d: 0.2, type: 'whip', dir: 1 } : { t, d: 0.001 }));
const COVER = { a: 'ANDAR TUM HO...', b: 'TOH BAAHAR', b2: 'KAUN HAI?', part: 1, series: 'Andar Kaun Hai?', dy: 40, draw: (c) => { c.fillStyle = '#141b3c'; c.fillRect(0, -80, W, H + 160); glow(c, 380, 700, 560, 'rgba(100,130,240,0.45)'); kSmileFace(c, 268, 1545, 3.75, 35.9, 1); kBarsFg(c, 3, 20, 0.0); } };

function explainer(ctx, t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none'; ctx.globalCompositeOperation = 'source-over';
  if (t < SM3_COVER_T - 0.001) { coverCard(ctx, COVER); return; }
  composite(ctx, t, SCENES, CUTS, (c) => { c.fillStyle = '#000'; c.fillRect(0, 0, W, H); });
  if (t >= TL.scare && t < TL.scare + 0.4) { const r = rng('gl' + Math.floor(t * 30)); for (let i = 0; i < 7; i++) { const y = r() * H, h = 10 + r() * 60; ctx.drawImage(ctx.canvas, 0, y, W, h, (r() - 0.5) * 80, y, W, h); } }
  ctx.setTransform(1, 0, 0, 1, 0, 0); if (t < TL.cut[19]) { ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = 'rgb(9,10,22)'; ctx.fillRect(0, 0, W, H); ctx.globalCompositeOperation = 'source-over'; } grain(ctx, t, 0.04);
  if (t >= TL.scare && t < TL.scare + 0.12) { ctx.fillStyle = '#fff'; ctx.globalAlpha = 0.65 * (1 - span(t, TL.scare, TL.scare + 0.12)); ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
  title(ctx, t); if (t < TL.cut[19]) captions(ctx, t);
}

// =================================== SOUND SCORE ===================================
function scoreSound(k) {
  k = gainKit(k, 1.7); const S = TL.scare;
  const knock = (t, g = 1) => { k.voice(t, { f: [[0, 210], [0.06, 92]], dur: 0.14, gain: 0.34 * g }); k.hiss(t, { color: 'brown', dur: 0.07, filter: 'lowpass', ff: 900, gain: 0.24 * g }); k.voice(t + 0.01, { type: 'triangle', f: 460, dur: 0.05, gain: 0.07 * g }); };
  KN.forEach((t, i) => knock(t, i < 3 ? 1.0 : 0.6));
  k.drone(0.3, 13.4, { note: 'A1', gain: 0.5 }); k.drone(13.4, 26.2, { note: 'E1', gain: 0.65 }); k.drone(26.2, S, { note: 'D1', gain: 0.65 }); k.drone(S + 0.3, TL.D, { note: 'F1', gain: 0.8 });
  k.hiss(0.3, { color: 'pink', dur: 43, filter: 'bandpass', ff: [[0, 300], [20, 460], [42, 340]], q: 0.6, gain: 0.022, a: 1.5, hold: 39, bus: 'amb' });
  for (let t = 2.4; t < 7.2; t += 0.75) for (let j = 0; j < 3; j++) k.voice(t + j * 0.05, { f: 4300 + (j % 2) * 120, dur: 0.03, gain: 0.005, a: 0.002, pan: 0.5, soft: true });
  k.play('click', 3.9, { gain: 0.6 }); k.voice(10.25, { f: [[0, 64], [0.3, 38]], dur: 0.6, gain: 0.2 });
  for (let t = 11.8; t < 12.9; t += 0.19) { k.voice(t, { f: [[0, 130], [0.08, 60]], dur: 0.12, gain: 0.12, soft: true, pan: -0.3 + (t - 11.8) * 0.4 }); k.hiss(t, { color: 'brown', dur: 0.06, filter: 'lowpass', ff: 700, gain: 0.07, soft: true }); }
  for (let t = 13.7; t < 16.9; t += 0.9) { k.voice(t, { f: [[0, 78], [0.1, 42]], dur: 0.22, gain: 0.13, soft: true }); k.voice(t + 0.17, { f: [[0, 68], [0.1, 38]], dur: 0.2, gain: 0.09, soft: true }); }
  k.play('pop', 15.3, { f: 640, gain: 0.35 }); for (let t = 17.5; t < 18.7; t += 0.62) k.voice(t, { f: 440, dur: 0.34, gain: 0.03, a: 0.02, hold: 0.28, soft: true });   // the calling tone
  const ring = (t, g) => { for (let i = 0; i < 9; i++) k.voice(t + i * 0.034, { type: 'triangle', f: i % 2 ? 1320 : 1046, dur: 0.06, gain: 0.07 * g, a: 0.002, verb: 0.2, pan: 0.4 }); k.voice(t, { type: 'sawtooth', f: 74, dur: 0.32, gain: 0.03 * g, filter: 'lowpass', ff: 240 }); };
  [18.9, 19.35, 19.8].forEach((t) => ring(t, 1)); [21.9, 22.9, 23.9].forEach((t) => ring(t, 0.28));
  k.voice(TL.sit, { f: [[0, 90], [0.3, 40]], dur: 0.5, gain: 0.32 }); k.hiss(TL.sit - 0.05, { color: 'pink', dur: 0.25, filter: 'bandpass', ff: [[0, 500], [0.2, 1800]], q: 1, gain: 0.14 });
  k.voice(24.95, { f: [[0, 98], [1.1, 88]], dur: 1.4, gain: 0.06, a: 0.2, filter: 'lowpass', ff: 420, verb: 0.5 });
  for (let t = 29.0; t < S - 0.3; t += 0.85) { k.voice(t, { f: [[0, 80], [0.1, 42]], dur: 0.22, gain: 0.14, soft: true }); k.voice(t + 0.17, { f: [[0, 70], [0.1, 38]], dur: 0.2, gain: 0.1, soft: true }); }
  k.play('riser', S - 1.5, { dur: 1.45, gain: 0.15 }); k.play('stamp', S, { gain: 0.9 }); k.play('boom', S, { gain: 0.85 }); k.play('glitch', S, { gain: 0.45 });
  k.voice(S, { type: 'sawtooth', f: [[0, 640], [0.1, 2000], [0.5, 1300]], dur: 0.6, gain: 0.1, a: 0.003, filter: 'bandpass', ff: 2100, q: 1.2, verb: 0.3 });
  k.play('click', 37.55, { gain: 0.5 }); k.voice(37.55, { f: [[0, 120], [0.5, 60]], dur: 0.9, gain: 0.12, verb: 0.4 }); k.play('tick', 40.0, { f: 3000, gain: 0.5 });
  k.play('pop', 41.68, { f: 620, gain: 0.45 }); k.play('pop', 42.45, { f: 760, gain: 0.45 }); SND.chord(k, TL.cut[19], ['D3', 'F3', 'Ab3'], 0.6, 2.2);
}
