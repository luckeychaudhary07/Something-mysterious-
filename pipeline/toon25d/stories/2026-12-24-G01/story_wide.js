// =====================================================================================================
// WIDE (16:9, 1280x720 stage) version of Series G "Maa Ka Tiffin", Part 1. Same beats/timings/CAPS as story.js (minus the Part 2 tail + rule chip + end card).
// Build: python3 pipeline/toon25d/build_page.py story_wide.js page.html --template pipeline/toon25d/horror-toon-2.5d-wide.html --sfx hit_drum,horror_swish --vo vo.mp3
// =====================================================================================================
const TL = { D: 41.6, cut: [0, 2.7, 5.3, 7.7, 8.9, 9.9, 13.6, 17.6, 21.2, 22.7, 25.8, 29.0, 33.2, 36.5, 37.3, 39.3, 41.3], scare: 36.62, dark: 36.5 };
const TITLE = { t: [0.25, 3.3], l1: 'PART 1', l2: 'MAA KA TIFFIN' };
const CAPS = [
  [0.24, 2.25, 'Meri *maa* ko gaye *teen mahine* ho gaye.'],
  [2.89, 5.11, 'Phir bhi roz dopahar *1:10* par'],
  [5.34, 7.33, 'Unka *tiffin* aata hai. *Garam.*'],
  [7.74, 9.56, '*Kota.* Kamra *214.*'],
  [9.96, 11.45, 'Steel ke *chaar dibbe,*'],
  [11.85, 13.43, 'aur upar Maa ki *hari rubber band.*'],
  [13.73, 15.26, 'Pehle teen dibbon mein,'],
  [15.6, 17.29, 'Bilkul *unke haath* ka khaana.'],
  [17.71, 20.84, 'Aloo paratha. Kadhi. Sevaiyan.'],
  [21.24, 22.3, 'Main rote-rote *kha gaya.*'],
  [22.7, 25.46, 'Par *chautha dibba* bhaari tha. *Garam.*'],
  [25.85, 26.88, 'Aur uske andar se...'],
  [27.3, 28.67, '*Khurchne* ki aawaz aa rahi thi.'],
  [29.05, 30.91, 'Deewar par *Aunty ka card* laga tha.'],
  [31.29, 32.88, '*Chautha dibba kabhi mat kholna.*'],
  [33.28, 34.96, 'Maine dhakkan par haath rakha.'],
  [35.36, 35.69, 'Andar...'],
  [36.31, 37.04, '*Chudi khanki.*'],
  [37.26, 37.81, '*Kabir...*'],
  [38.2, 38.92, 'Teri maa *to...*'],
];
const RULES = [];
const END = null;


// real sounds (library) - two only
SAMPLE_CUES.push([TL.scare, 'hit_drum', { gain: 0.7, hitAt: 0.03 }]);
SAMPLE_CUES.push([TL.scare - 0.08, 'horror_swish', { gain: 0.22, hitAt: 0.99 }]);

// ---------- cast (new look for this story) ----------
const G_KABIR = { jacket: '#5b6b8a', pants: '#2a2f3c', skin: '#c9996f', hair: '#16120f', hairStyle: 'spiky', bag: false };
const G_FAIZAN = { jacket: '#3f8f7b', pants: '#d8d0b8', skin: '#b07a52', hair: '#0e0b0a', hairStyle: 'curly', glasses: true, bag: false };

// ---------- new kit pieces for this story ----------
// a steel cylinder (a tiffin box seen slightly from above): top rim at y = top, height H, radius R, top-ellipse ry
function gCyl(c, cx, top, R, H, ry, o = {}) {
  c.beginPath(); c.moveTo(cx - R, top); c.lineTo(cx - R, top + H); c.ellipse(cx, top + H, R, ry, 0, PI, 0, true); c.lineTo(cx + R, top); c.closePath();
  c.fillStyle = lg(c, cx - R, 0, cx + R, 0, o.stops || [[0, '#7d8896'], [0.3, '#dfe6ee'], [0.55, '#b4bfcc'], [1, '#5f6a7a']]); c.fill(); c.strokeStyle = INK; c.lineWidth = o.w || 4; c.stroke();
  if (o.ridge !== false) { c.strokeStyle = 'rgba(20,15,28,0.35)'; c.lineWidth = 2.5; c.beginPath(); c.ellipse(cx, top + H * 0.3, R - 1, ry, 0, 0.05, PI - 0.05); c.stroke(); c.beginPath(); c.ellipse(cx, top + H * 0.72, R - 1, ry, 0, 0.05, PI - 0.05); c.stroke(); }
  if (o.top !== false) { c.beginPath(); c.ellipse(cx, top, R, ry, 0, 0, TAU); c.fillStyle = o.topCol || '#c3ccd8'; c.fill(); c.strokeStyle = INK; c.lineWidth = o.w || 4; c.stroke(); c.beginPath(); c.ellipse(cx, top, R * 0.82, ry * 0.78, 0, 0, TAU); c.strokeStyle = 'rgba(20,15,28,0.28)'; c.lineWidth = 2.5; c.stroke(); }
}
// the 4-box tiffin carrier standing on y = base (box 1 on top ... box 4 at the bottom)
function gTiffin(c, x, base, s, o = {}) {
  const t = o.t || 0, R = 64, H = 50, ry = 15; c.save(); c.translate(x, base); c.scale(s, s); c.lineJoin = c.lineCap = 'round';
  if (o.shadow !== false) { c.fillStyle = 'rgba(0,0,0,0.3)'; c.beginPath(); c.ellipse(0, 6, R + 30, 14, 0, 0, TAU); c.fill(); }
  for (let i = 0; i < 4; i++) { const top = -(i + 1) * H - 2 + (i === 3 ? 0 : 0); gCyl(c, 0, top - ry * 0.0, R, H, ry, { top: i === 3, ridge: false }); }
  // frame: two rods + clasp + handle
  c.strokeStyle = INK; c.lineWidth = 12; [-R + 6, R - 6].forEach((rx) => { c.beginPath(); c.moveTo(rx, -4 * H + 6); c.lineTo(rx, -8); c.stroke(); });
  c.strokeStyle = '#aab4c0'; c.lineWidth = 5; [-R + 6, R - 6].forEach((rx) => { c.beginPath(); c.moveTo(rx, -4 * H + 6); c.lineTo(rx, -8); c.stroke(); });
  c.beginPath(); c.roundRect(-R + 2, -4 * H - 22, 2 * R - 4, 18, 8); inked(c, '#9aa5b3', 4);
  c.beginPath(); c.moveTo(-R + 14, -4 * H - 20); c.quadraticCurveTo(0, -4 * H - 92, R - 14, -4 * H - 20); stroke2(c, '#b8c2cf', 9);
  // numbers scratched on the sides
  c.fillStyle = 'rgba(20,15,28,0.55)'; c.font = '900 20px Nunito'; c.textAlign = 'center'; for (let i = 0; i < 4; i++) c.fillText(String(4 - i), 0, -(i + 1) * H + 32);
  // the green rubber band around the top box
  if (o.band !== false) { const by = -3 * H - 30, gl = o.bandGlow || 0; c.strokeStyle = INK; c.lineWidth = 16; c.beginPath(); c.moveTo(-R - 1, by); c.quadraticCurveTo(0, by + 22, R + 1, by); c.stroke(); c.strokeStyle = '#2fae5f'; c.lineWidth = 10; c.beginPath(); c.moveTo(-R - 1, by); c.quadraticCurveTo(0, by + 22, R + 1, by); c.stroke();
    c.strokeStyle = 'rgba(255,255,255,0.45)'; c.lineWidth = 3; c.beginPath(); c.moveTo(-R + 10, by + 3); c.quadraticCurveTo(-20, by + 16, 0, by + 16); c.stroke(); if (gl > 0) glow(c, 0, by + 10, 110, 'rgba(70,255,140,0.7)', gl); }
  // dent on box 4
  c.strokeStyle = 'rgba(20,15,28,0.45)'; c.lineWidth = 3; c.beginPath(); c.arc(R - 22, -H * 0.5, 13, -1.2, 1.2); c.stroke();
  c.restore();
}
// one steel box seen from above-front: lid on (open = 0), or ajar/open
function gBox(c, x, base, s, o = {}) {
  const R = 110, H = 118, ry = 42, t = o.t || 0, lift = o.lift || 0, ang = o.ang || 0; c.save(); c.translate(x + (o.dx || 0), base + (o.dy || 0)); c.scale(s, s); c.lineJoin = c.lineCap = 'round';
  c.fillStyle = 'rgba(0,0,0,0.32)'; c.beginPath(); c.ellipse(0, 8, R + 26, 22, 0, 0, TAU); c.fill();
  gCyl(c, 0, -H, R, H, ry, { top: false, ridge: true, w: 5 });
  // inside (black) when ajar
  if (lift > 0) { c.beginPath(); c.ellipse(0, -H, R - 6, ry - 3, 0, 0, TAU); c.fillStyle = '#020104'; c.fill(); c.strokeStyle = INK; c.lineWidth = 5; c.stroke(); }
  // lid
  c.save(); c.translate(o.lx || 0, -H - lift); c.rotate(ang); c.beginPath(); c.ellipse(0, 0, R + 4, ry + 2, 0, 0, TAU); c.fillStyle = lg(c, -R, 0, R, 0, [[0, '#9aa5b3'], [0.4, '#e6edf4'], [1, '#8794a4']]); c.fill(); c.strokeStyle = INK; c.lineWidth = 5; c.stroke();
  c.beginPath(); c.ellipse(0, 0, R * 0.8, ry * 0.76, 0, 0, TAU); c.strokeStyle = 'rgba(20,15,28,0.28)'; c.lineWidth = 3; c.stroke();
  c.beginPath(); c.ellipse(0, -2, 20, 9, 0, 0, TAU); inked(c, '#8794a4', 4);                                    // knob
  c.strokeStyle = 'rgba(20,15,28,0.5)'; c.lineWidth = 3; c.beginPath(); c.arc(R * 0.6, 4, 24, -0.4, 1.9); c.stroke();   // dent
  c.restore();
  // clamp
  if (!(lift > 0)) { c.beginPath(); c.roundRect(-14, -H - 10, 28, 40, 6); inked(c, '#7d8896', 4); }
  c.restore();
}
// steam wisps rising from (x,y)
function gSteam(c, x, y, t, n = 5, spread = 40, a = 0.35, seed = 1, rise2 = 220, col = '255,255,255') {
  const R = rng('gst' + seed); c.save();
  for (let i = 0; i < n; i++) { const ph = R(), u = (t * 0.33 + ph) % 1, sx = x + (R() - 0.5) * spread + Math.sin(t * 1.3 + i * 2) * 16 * u, sy = y - u * rise2, r = 16 + u * 38;
    c.globalAlpha = a * Math.sin(u * PI); c.fillStyle = rg(c, sx, sy, 0, r, [[0, `rgba(${col},0.9)`], [1, `rgba(${col},0)`]]); c.beginPath(); c.arc(sx, sy, r, 0, TAU); c.fill(); }
  c.restore();
}
// the mother's hand: warm and living (memory) or grey and cold (ghost). Fingers up, wrist at the bottom, green glass bangles.
function gMaaHand(c, x, y, s, o = {}) {
  const grey = !!o.grey, sk = grey ? '#93a39c' : '#cf9f78', dk = grey ? '#4d5d57' : '#a97a55', t = o.t || 0, sp = o.spread == null ? 0.25 : o.spread;
  c.save(); c.translate(x, y); c.rotate(o.rot || 0); c.scale(s, s); c.lineJoin = c.lineCap = 'round'; if (o.alpha != null) c.globalAlpha *= o.alpha;
  c.beginPath(); c.roundRect(-34, 30, 68, 300, 30); inked(c, sk, 4);
  [[-0.5, 62, 30, -22], [-0.2, 86, 34, -34], [0.1, 96, 34, -36], [0.38, 82, 32, -30]].forEach(([a, L, w, dx], k) => { c.save(); c.translate(dx * 0.7 + k * 4 - 10, -30); c.rotate(a * (0.6 + sp * 2.2) * (a < 0 ? 1 : 1)); c.beginPath(); c.roundRect(-w / 2, -L, w, L + 30, w / 2); inked(c, sk, 4);
    c.beginPath(); c.ellipse(0, -L + 12, w * 0.3, 14, 0, 0, TAU); c.fillStyle = grey ? 'rgba(190,200,120,0.55)' : 'rgba(240,190,40,0.6)'; c.fill();    // turmeric stain
    if (grey) { c.beginPath(); c.moveTo(-w * 0.34, -L + 2); c.lineTo(0, -L - 18); c.lineTo(w * 0.34, -L + 2); c.closePath(); inked(c, '#1c1620', 2.5); }                 // long dark nail
    c.restore(); });
  c.beginPath(); c.roundRect(-48, -48, 96, 106, 38); inked(c, sk, 4);
  c.save(); c.translate(-52, 20); c.rotate(-0.9 - sp * 0.8); c.beginPath(); c.roundRect(-17, -62, 34, 78, 17); inked(c, sk, 4); c.restore();
  c.strokeStyle = dk; c.lineWidth = 3; c.globalAlpha *= 0.6; c.beginPath(); c.moveTo(-30, 0); c.quadraticCurveTo(0, 14, 30, -4); c.stroke(); c.globalAlpha /= 0.6;
  for (let i = 0; i < 8; i++) { const by = 70 + i * 15 + Math.sin(t * 30 + i * 1.7) * (o.jit || 0), bx = Math.sin(t * 27 + i) * (o.jit || 0) * 0.6;
    c.beginPath(); c.ellipse(bx, by, 42, 11, 0, 0, TAU); c.strokeStyle = INK; c.lineWidth = 9; c.stroke(); c.strokeStyle = i % 2 ? '#2fae5f' : '#3fc873'; c.lineWidth = 5; c.stroke(); c.strokeStyle = 'rgba(255,255,255,0.5)'; c.lineWidth = 2; c.beginPath(); c.ellipse(bx, by, 42, 11, 0, PI * 1.15, PI * 1.5); c.stroke(); }
  if (grey) { c.strokeStyle = 'rgba(10,12,12,0.5)'; c.lineWidth = 4; [[-20, 150, -12, 230], [14, 170, 22, 270]].forEach(([a, b, c2, d]) => { c.beginPath(); c.moveTo(a, b); c.lineTo(c2, d); c.stroke(); }); }
  c.restore();
}
// distempered hostel wall with the window, the clock bracket, the doorway to the corridor (layer coords x -300..1100, y -100..900)
function gRoomWallArt(c) {
  c.fillStyle = '#7d8b63'; c.fillRect(-300, -100, 1400, 1000);
  c.fillStyle = 'rgba(60,50,25,0.15)'; [[600, 110, 100, 70, 0.3], [140, 80, 70, 40, -0.2], [440, 590, 60, 90, 0.1], [-120, 330, 80, 120, 0.2]].forEach(([x, y, a, b, r]) => { c.beginPath(); c.ellipse(x, y, a, b, r, 0, TAU); c.fill(); });
  c.fillStyle = 'rgba(0,0,0,0.07)'; for (let x = -300; x < 1100; x += 110) c.fillRect(x, -100, 5, 740);
  c.fillStyle = '#4b5844'; c.fillRect(-300, 640, 1400, 240); c.fillStyle = INK; c.fillRect(-300, 636, 1400, 6); c.fillRect(-300, 876, 1400, 8);
  // window (curtain nearly drawn, a slit of daylight)
  c.beginPath(); c.rect(330, 190, 180, 260); inked(c, '#dff0ee', 5); c.fillStyle = 'rgba(255,248,210,0.8)'; c.fillRect(334, 194, 172, 252);
  c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.moveTo(420, 190); c.lineTo(420, 450); c.moveTo(330, 320); c.lineTo(510, 320); c.stroke(); for (let x = 350; x < 510; x += 32) { c.beginPath(); c.moveTo(x, 190); c.lineTo(x, 450); c.lineWidth = 3; c.stroke(); }
  c.beginPath(); c.rect(300, 168, 240, 12); inked(c, '#3a2a22', 3);
  [[304, 105], [431, 109]].forEach(([x, w]) => { c.beginPath(); c.moveTo(x, 176); c.lineTo(x + w, 176); c.lineTo(x + w, 478); c.lineTo(x, 478); c.closePath(); inked(c, '#a8643a', 4);
    c.strokeStyle = 'rgba(0,0,0,0.22)'; c.lineWidth = 4; for (let k = 1; k < 5; k++) { c.beginPath(); c.moveTo(x + w * k / 5, 180); c.lineTo(x + w * k / 5, 474); c.stroke(); } });
  // timetable chart over the bunk
  c.beginPath(); c.rect(62, 190, 130, 190); inked(c, '#ece3c4', 4); c.strokeStyle = 'rgba(20,15,28,0.45)'; c.lineWidth = 2; for (let i = 1; i < 8; i++) { c.beginPath(); c.moveTo(70, 190 + i * 22); c.lineTo(184, 190 + i * 22); c.stroke(); } c.fillStyle = '#c0392b'; c.fillRect(70, 198, 114, 10);
  // calendar
  c.beginPath(); c.rect(560, 196, 62, 86); inked(c, '#f1ead2', 4); c.fillStyle = '#b8352b'; c.fillRect(560, 196, 62, 18); c.strokeStyle = 'rgba(20,15,28,0.5)'; c.lineWidth = 1.5; for (let i = 0; i < 5; i++) for (let j = 0; j < 6; j++) { c.strokeRect(564 + j * 9.4, 218 + i * 12, 9.4, 12); }
  c.strokeStyle = '#b8352b'; c.lineWidth = 2; for (let i = 0; i < 3; i++) for (let j = 0; j < 6; j++) { const x = 564 + j * 9.4, y = 218 + i * 12; c.beginPath(); c.moveTo(x + 1, y + 1); c.lineTo(x + 8, y + 11); c.moveTo(x + 8, y + 1); c.lineTo(x + 1, y + 11); c.stroke(); }
  // doorway to the corridor on the right: bright yellow corridor, the opposite wall, a door and a tube-light
  c.beginPath(); c.rect(590, 300, 150, 580); inked(c, '#e7e0a2', 6); c.fillStyle = lg(c, 590, 300, 740, 300, [[0, '#d8d08a'], [1, '#f6efb4']]); c.fillRect(594, 304, 142, 572);
  c.fillStyle = '#8a9566'; c.fillRect(594, 304, 142, 330); c.fillStyle = '#55603f'; c.fillRect(594, 560, 142, 316); c.fillStyle = INK; c.fillRect(594, 556, 142, 5);
  c.beginPath(); c.rect(620, 360, 70, 200); inked(c, '#7a5638', 3);
  c.beginPath(); c.moveTo(580, 296); c.lineTo(750, 296); c.lineTo(750, 880); c.lineTo(742, 880); c.lineTo(742, 306); c.lineTo(588, 306); c.lineTo(588, 880); c.lineTo(580, 880); c.closePath(); inked(c, '#5a3d2a', 4);
}
function gBunkArt(c) {
  [[20, 16], [216, 16]].forEach(([x, w]) => { c.beginPath(); c.rect(x, 500, w, 380); inked(c, '#6a4a34', 4); });
  c.beginPath(); c.rect(24, 610, 212, 12); inked(c, '#7a563c', 3); c.beginPath(); c.rect(24, 836, 212, 12); inked(c, '#7a563c', 3);
  mattressArt(c, 36, 560, 190, '#c9b79a'); blanketArt(c, 70, 560, 150, '#8a4a5a');
  c.beginPath(); c.roundRect(40, 508, 56, 54, 12); inked(c, '#3a4a6a', 3);                                                   // a rucksack on the top bed
  mattressArt(c, 36, 786, 190, '#d3cdb8'); blanketArt(c, 76, 786, 144, '#4a6a8a');
  c.strokeStyle = INK; c.lineWidth = 6; [[240, 520, 240, 880]].forEach(([a, b, c2, d]) => { c.beginPath(); c.moveTo(a, b); c.lineTo(c2, d); c.stroke(); });
  c.fillStyle = '#d8d2c0'; c.beginPath(); c.roundRect(244, 560, 22, 120, 6); c.fill(); c.strokeStyle = INK; c.lineWidth = 3; c.stroke();           // a hanging towel
}
function gTableArt(c) {   // layer x 300..640, y 740..950
  c.fillStyle = 'rgba(0,0,0,0.28)'; c.beginPath(); c.ellipse(450, 944, 150, 14, 0, 0, TAU); c.fill();
  c.beginPath(); c.rect(326, 820, 246, 118); inked(c, '#6a4a30', 4); c.beginPath(); c.rect(336, 832, 100, 44); inked(c, '#7a563c', 3); c.beginPath(); c.arc(386, 854, 5, 0, TAU); inked(c, '#caa24a', 2);
  c.beginPath(); c.rect(448, 832, 114, 44); inked(c, '#7a563c', 3); c.beginPath(); c.arc(505, 854, 5, 0, TAU); inked(c, '#caa24a', 2);
  c.beginPath(); c.roundRect(310, 800, 278, 22, 4); inked(c, '#86603e', 4); c.fillStyle = 'rgba(255,255,255,0.14)'; c.fillRect(316, 804, 266, 4);
}
function gChairArt(c, x) { c.beginPath(); c.rect(x - 38, 880, 90, 14); inked(c, '#4a4a58', 4); c.beginPath(); c.rect(x - 38, 790, 12, 100); inked(c, '#4a4a58', 4); [[x - 34, 894], [x + 44, 894]].forEach(([a, b]) => { c.beginPath(); c.rect(a, b, 10, 46); inked(c, '#34343e', 3); }); }
const G_WALL = { d: 1.2, cache: ['g_wall', -300, -100, 1100, 900, gRoomWallArt] };
const G_BUNK = { d: 1.0, cache: ['g_bunk', -50, 480, 300, 900, gBunkArt] };
const G_TABLE = { d: 0.55, cache: ['g_table', 300, 740, 640, 950, gTableArt] };
const G_FLOOR = { d: 0.8, cache: ['g_floor', -500, 860, 1300, 1500, (c) => { c.fillStyle = '#6b5a48'; c.fillRect(-500, 884, 1800, 700); c.strokeStyle = 'rgba(0,0,0,0.3)'; c.lineWidth = 3; for (let y = 914; y < 1500; y += 56) { c.beginPath(); c.moveTo(-500, y); c.lineTo(1300, y); c.stroke(); } for (let x = -500; x < 1300; x += 112) { c.beginPath(); c.moveTo(x, 884); c.lineTo(x, 1500); c.stroke(); } c.fillStyle = INK; c.fillRect(-500, 880, 1800, 6); }] };
function gClock(c, x, y, r, t) {
  c.beginPath(); c.arc(x, y, r + 8, 0, TAU); inked(c, '#2a2a30', 5); c.beginPath(); c.arc(x, y, r, 0, TAU); inked(c, '#efe8d2', 4);
  c.strokeStyle = INK; c.lineWidth = 3; for (let i = 0; i < 12; i++) { const a = i * PI / 6; c.beginPath(); c.moveTo(x + Math.sin(a) * (r - 4), y - Math.cos(a) * (r - 4)); c.lineTo(x + Math.sin(a) * (r - (i % 3 ? 10 : 16)), y - Math.cos(a) * (r - (i % 3 ? 10 : 16))); c.stroke(); }
  const hh = (1 + 10 / 60) / 12 * TAU, mm = 10 / 60 * TAU; c.lineCap = 'round'; c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.sin(hh) * r * 0.5, y - Math.cos(hh) * r * 0.5); c.stroke();
  c.lineWidth = 4; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.sin(mm) * r * 0.78, y - Math.cos(mm) * r * 0.78); c.stroke();
  const sa = (Math.floor(t * 1) % 60 + (1 - Math.exp(-((t % 1) * 14)))) / 60 * TAU; c.strokeStyle = '#b02a2a'; c.lineWidth = 2; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.sin(sa) * r * 0.86, y - Math.cos(sa) * r * 0.86); c.stroke();
  c.beginPath(); c.arc(x, y, 5, 0, TAU); c.fillStyle = INK; c.fill();
}
function gShaft(c, t) {
  c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = lg(c, 420, 320, 520, 900, [[0, 'rgba(255,240,190,0.26)'], [1, 'rgba(255,240,190,0)']]); c.beginPath(); c.moveTo(408, 330); c.lineTo(432, 330); c.lineTo(600, 900); c.lineTo(300, 900); c.closePath(); c.fill();
  const R = rng('gdust'); c.fillStyle = 'rgba(255,248,215,0.8)'; for (let i = 0; i < 22; i++) { const u = (t * 0.05 * (0.6 + R()) + R()) % 1, x = 420 + (R() - 0.3) * 40 + u * 140 * (R() + 0.3), y = 330 + u * 560; c.globalAlpha = 0.55 * Math.sin(u * PI); c.beginPath(); c.arc(x + Math.sin(t * 0.8 + i) * 6, y, 1.6 + R() * 1.6, 0, TAU); c.fill(); }
  c.restore();
}
function gTubeFlick(t) { return (t > 5.28 && t < 5.7) ? (FL(t * 28) > 0.0 ? 1 : 0.35) : (t > 32.0 && t < 32.35 ? (FL(t * 30) > 0.1 ? 1 : 0.3) : (t > 36.45 ? (FL(t * 22) > -0.1 ? 0.85 : 0.4) : 1)); }
function gPhotoFrame(c, x, y, t) {   // a framed photo seen from the back, a marigold garland over it, a diya
  c.save(); c.translate(x, y); c.beginPath(); c.moveTo(14, 0); c.lineTo(46, -30); c.lineTo(46, 0); c.closePath(); inked(c, '#4a3a2c', 3);
  c.beginPath(); c.roundRect(-30, -80, 66, 84, 4); inked(c, '#7a5a40', 4); c.strokeStyle = 'rgba(20,15,28,0.4)'; c.lineWidth = 2; c.strokeRect(-22, -72, 50, 68);
  for (let i = 0; i < 9; i++) { const u = i / 8; c.beginPath(); c.arc(-34 + u * 76, -80 + Math.sin(u * PI) * 26, 8, 0, TAU); inked(c, i % 2 ? '#e8902a' : '#f4b536', 2); }
  c.beginPath(); c.ellipse(-60, -2, 20, 7, 0, 0, TAU); inked(c, '#b87a3a', 3); const fl = 1 + 0.12 * FL(t * 9); c.beginPath(); c.moveTo(-60, -10); c.quadraticCurveTo(-52, -26 * fl, -60, -34 * fl); c.quadraticCurveTo(-68, -26 * fl, -60, -10); inked(c, '#ffd23f', 2); glow(c, -60, -20, 60, 'rgba(255,190,80,0.5)', 0.7);
  c.restore();
}
function gDabbaTop(c, x, y, R, kind, t, o = {}) {   // an open box seen from above, with food
  c.save(); c.translate(x, y); c.fillStyle = 'rgba(0,0,0,0.3)'; c.beginPath(); c.ellipse(6, R * 0.2, R + 16, R * 0.96, 0, 0, TAU); c.fill();
  c.beginPath(); c.arc(0, 0, R, 0, TAU); c.fillStyle = lg(c, -R, -R, R, R, [[0, '#e6edf4'], [0.5, '#a9b5c3'], [1, '#6b7686']]); c.fill(); c.strokeStyle = INK; c.lineWidth = 5; c.stroke();
  c.beginPath(); c.arc(0, 0, R * 0.84, 0, TAU); c.fillStyle = '#4d5766'; c.fill(); c.strokeStyle = INK; c.lineWidth = 3; c.stroke();
  const r2 = R * 0.78;
  if (kind === 'paratha') { c.beginPath(); c.arc(0, 0, r2, 0, TAU); inked(c, '#d79a3c', 4); c.fillStyle = 'rgba(120,60,10,0.4)'; const Rn = rng('par'); for (let i = 0; i < 26; i++) { c.beginPath(); c.ellipse((Rn() - 0.5) * r2 * 1.5, (Rn() - 0.5) * r2 * 1.5, 7 + Rn() * 9, 5 + Rn() * 6, Rn() * 3, 0, TAU); c.fill(); }
    c.strokeStyle = 'rgba(120,60,10,0.55)'; c.lineWidth = 3; c.beginPath(); c.moveTo(-r2 * 0.8, 0); c.lineTo(r2 * 0.8, 0); c.stroke(); c.beginPath(); c.roundRect(-14, -12, 28, 24, 6); inked(c, '#ffe27a', 2.5); }
  if (kind === 'kadhi') { c.beginPath(); c.arc(0, 0, r2, 0, TAU); inked(c, '#e6b830', 4); c.fillStyle = 'rgba(255,240,150,0.5)'; c.beginPath(); c.ellipse(-12, -14, r2 * 0.4, r2 * 0.18, -0.4, 0, TAU); c.fill(); const Rn = rng('kad'); for (let i = 0; i < 9; i++) { c.beginPath(); c.arc((Rn() - 0.5) * r2 * 1.2, (Rn() - 0.5) * r2 * 1.2, 11 + Rn() * 5, 0, TAU); inked(c, '#a8651f', 2.5); }
    [[-30, 20], [26, -22], [10, 34]].forEach(([a, b]) => { c.beginPath(); c.ellipse(a, b, 13, 5, 0.6, 0, TAU); inked(c, '#2f7a3a', 2); }); }
  if (kind === 'sevaiyan') { c.beginPath(); c.arc(0, 0, r2, 0, TAU); inked(c, '#efdca8', 4); c.strokeStyle = 'rgba(160,110,50,0.7)'; c.lineWidth = 3; const Rn = rng('sev'); for (let i = 0; i < 24; i++) { const a = Rn() * TAU, d = Rn() * r2 * 0.8; c.beginPath(); c.arc(Math.cos(a) * d, Math.sin(a) * d, 16 + Rn() * 18, Rn() * 6, Rn() * 6 + 2.2); c.stroke(); }
    c.fillStyle = '#4a2a1a'; for (let i = 0; i < 12; i++) { const a = i * 2.4, d = (i % 4 + 1) * r2 * 0.2; c.beginPath(); c.ellipse(Math.cos(a) * d, Math.sin(a) * d, 6, 4, a, 0, TAU); c.fill(); } c.fillStyle = '#f7f1dc'; for (let i = 0; i < 7; i++) { const a = i * 1.9 + 0.5, d = (i % 3 + 1) * r2 * 0.22; c.beginPath(); c.ellipse(Math.cos(a) * d, Math.sin(a) * d, 8, 3, a, 0, TAU); c.fill(); } }
  gSteam(c, 0, -4, t, 5, R * 0.8, 0.4, o.seed || 1, 150);
  c.restore();
}
function gBoxLidTop(c, x, y, R, t, o = {}) {   // box 4 closed, from above
  c.save(); c.translate(x, y); c.fillStyle = 'rgba(0,0,0,0.3)'; c.beginPath(); c.ellipse(6, R * 0.2, R + 16, R * 0.96, 0, 0, TAU); c.fill();
  c.beginPath(); c.arc(0, 0, R, 0, TAU); c.fillStyle = lg(c, -R, -R, R, R, [[0, '#e6edf4'], [0.5, '#aab6c4'], [1, '#6b7686']]); c.fill(); c.strokeStyle = INK; c.lineWidth = 5; c.stroke();
  c.beginPath(); c.arc(0, 0, R * 0.8, 0, TAU); c.strokeStyle = 'rgba(20,15,28,0.3)'; c.lineWidth = 3; c.stroke(); c.beginPath(); c.arc(0, 0, 18, 0, TAU); inked(c, '#8794a4', 4);
  c.strokeStyle = 'rgba(20,15,28,0.5)'; c.lineWidth = 3.5; c.beginPath(); c.arc(R * 0.55, R * 0.4, 28, -0.6, 2); c.stroke(); c.restore();
}
function gSign(c, t) { txt(c, 'LAXMI BOYS PG', 360, 150, { f: TITLE_F(46), c: '#fff', a: 'center', st: INK, sw: 8 }); }
function gBuildingArt(c) {   // layer x -300..1100, y -300..1000
  c.fillStyle = lg(c, 0, -300, 0, 700, [[0, '#a9bcc8'], [1, '#efe3bd']]); c.fillRect(-300, -300, 1400, 1700);
  c.fillStyle = 'rgba(255,255,255,0.35)'; [[100, -120, 160, 40], [560, -200, 200, 46], [340, -40, 120, 28]].forEach(([x, y, w, h]) => { c.beginPath(); c.ellipse(x, y, w, h, 0, 0, TAU); c.fill(); });
  // neighbour block with a coaching hoarding
  c.beginPath(); c.rect(-300, 60, 360, 900); inked(c, '#9ba7b0', 4); c.beginPath(); c.rect(-260, 140, 270, 150); inked(c, '#c0392b', 4); c.fillStyle = '#fff'; c.fillRect(-248, 152, 246, 22); c.fillStyle = '#111'; c.fillRect(-248, 186, 180, 14); c.fillRect(-248, 208, 150, 14);
  c.beginPath(); c.rect(700, 20, 400, 900); inked(c, '#aaa090', 4);
  // main hostel block
  c.beginPath(); c.rect(80, -40, 600, 960); inked(c, '#d2bd8a', 5); c.fillStyle = 'rgba(70,50,20,0.12)'; c.fillRect(80, -40, 600, 80); [[200, 300, 70, 90], [480, 520, 60, 110]].forEach(([x, y, w, h]) => c.fillRect(x, y, w, h));
  c.beginPath(); c.rect(120, 60, 520, 100); inked(c, '#1f4f7a', 5);
  for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) { const x = 118 + k * 134, y = 220 + r * 150; c.beginPath(); c.rect(x, y, 86, 96); inked(c, (r + k) % 3 === 0 ? '#e8d27a' : '#4b5560', 4); c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.moveTo(x + 43, y); c.lineTo(x + 43, y + 96); c.moveTo(x, y + 48); c.lineTo(x + 86, y + 48); c.stroke(); c.beginPath(); c.rect(x - 8, y + 96, 102, 12); inked(c, '#6a6a70', 3); }
  // the window of room 214 (second floor, second column): dark with a curtain
  c.beginPath(); c.rect(252, 370, 86, 96); inked(c, '#a8643a', 4); c.strokeStyle = 'rgba(0,0,0,0.25)'; c.lineWidth = 3; for (let k = 1; k < 5; k++) { c.beginPath(); c.moveTo(252 + k * 17, 372); c.lineTo(252 + k * 17, 464); c.stroke(); }
  // balcony laundry line, AC boxes
  c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.moveTo(100, 520); c.lineTo(660, 560); c.stroke(); [[170, 530, '#d8505a'], [300, 536, '#4a8ad0'], [420, 544, '#e8e0c0'], [540, 552, '#6ab070']].forEach(([x, y, col]) => { c.beginPath(); c.rect(x, y, 46, 70); inked(c, col, 3); });
  c.beginPath(); c.rect(556, 372, 60, 50); inked(c, '#cfd4d8', 4);
  // gate
  c.beginPath(); c.rect(250, 780, 190, 140); inked(c, '#3a4a58', 5); c.strokeStyle = 'rgba(255,255,255,0.15)'; c.lineWidth = 4; for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(250, 800 + i * 22); c.lineTo(440, 800 + i * 22); c.stroke(); }
  c.fillStyle = INK; c.fillRect(-300, 916, 1400, 8); c.fillStyle = '#4a4a50'; c.fillRect(-300, 924, 1400, 480); c.strokeStyle = 'rgba(255,255,255,0.18)'; c.lineWidth = 6; c.setLineDash([60, 50]); c.beginPath(); c.moveTo(-300, 1110); c.lineTo(1100, 1110); c.stroke(); c.setLineDash([]);
  c.beginPath(); c.rect(500, 800, 60, 116); inked(c, '#3f8f7b', 3); c.beginPath(); c.arc(96, 880, 24, 0, TAU); inked(c, '#222', 4); c.beginPath(); c.arc(168, 880, 24, 0, TAU); inked(c, '#222', 4); c.beginPath(); c.roundRect(90, 830, 90, 40, 12); inked(c, '#c8453b', 3);
}
// the corridor wall opposite the door (layer x -300..1100, y -100..900)
function gHallArt(c) {
  c.fillStyle = '#8a9566'; c.fillRect(-300, -100, 1400, 1000); c.fillStyle = 'rgba(60,50,25,0.14)'; c.beginPath(); c.ellipse(170, 150, 90, 60, 0.2, 0, TAU); c.fill();
  c.fillStyle = '#55603f'; c.fillRect(-300, 600, 1400, 280); c.fillStyle = INK; c.fillRect(-300, 596, 1400, 6); c.fillRect(-300, 876, 1400, 8);
  [[-20, '215'], [560, '216']].forEach(([x, n]) => { c.beginPath(); c.rect(x, 280, 200, 600); inked(c, '#7a5638', 5); c.beginPath(); c.rect(x + 30, 320, 140, 220); c.strokeStyle = 'rgba(0,0,0,0.3)'; c.lineWidth = 4; c.stroke(); c.beginPath(); c.rect(x + 70, 240, 60, 32); inked(c, '#caa24a', 3); c.beginPath(); c.arc(x + 172, 600, 8, 0, TAU); inked(c, '#caa24a', 2); });
  c.beginPath(); c.rect(250, 420, 60, 150); inked(c, '#c0392b', 4); c.beginPath(); c.rect(262, 396, 36, 26); inked(c, '#222', 3);                     // fire extinguisher
  c.beginPath(); c.rect(360, 330, 150, 110); inked(c, '#c9a56a', 4); [[372, 345], [420, 345], [452, 372]].forEach(([x, y]) => { c.beginPath(); c.rect(x, y, 34, 26); inked(c, '#f4efe0', 2); });      // notice board
  c.fillStyle = INK; c.fillRect(-300, 884, 1400, 6);
}
function gWallCardArt(c) {   // the corridor wall with the laminated card (layer x -300..1100, y -100..900)
  c.fillStyle = '#8a9566'; c.fillRect(-300, -100, 1400, 1000); c.fillStyle = 'rgba(60,50,25,0.14)'; c.beginPath(); c.ellipse(560, 100, 100, 60, 0.2, 0, TAU); c.fill();
  c.fillStyle = '#55603f'; c.fillRect(-300, 640, 1400, 240); c.fillStyle = INK; c.fillRect(-300, 636, 1400, 6);
  c.beginPath(); c.rect(-120, 170, 220, 712); inked(c, '#5a3d2a', 5); c.beginPath(); c.rect(-84, 240, 150, 220); c.strokeStyle = 'rgba(0,0,0,0.3)'; c.lineWidth = 4; c.stroke();   // door 214 frame at the left
  c.fillStyle = INK; c.fillRect(-300, 876, 1400, 8); c.fillStyle = '#6b5a48'; c.fillRect(-300, 884, 1400, 800); c.strokeStyle = 'rgba(0,0,0,0.3)'; c.lineWidth = 3; for (let y = 940; y < 1600; y += 56) { c.beginPath(); c.moveTo(-300, y); c.lineTo(1100, y); c.stroke(); }
}
function gCard(c, t, glare) {
  c.save(); c.translate(430, 560); c.rotate(-0.025); c.shadowColor = 'rgba(0,0,0,0.5)'; c.shadowBlur = 24; c.shadowOffsetY = 10; c.beginPath(); c.roundRect(-170, -240, 340, 480, 16); c.fillStyle = '#f7f1d6'; c.fill(); c.shadowColor = 'transparent';
  c.strokeStyle = INK; c.lineWidth = 5; c.stroke(); c.beginPath(); c.roundRect(-160, -230, 320, 460, 12); c.strokeStyle = 'rgba(255,255,255,0.6)'; c.lineWidth = 3; c.stroke();
  c.fillStyle = '#b8352b'; c.fillRect(-160, -230, 320, 66); txt(c, 'HOSTEL NIYAM', 0, -184, { f: TITLE_F(36), c: '#fff', a: 'center' });
  txt(c, 'GATE 10 BAJE BAND', 0, -120, { f: CAP_F(26), c: '#2a2a30', a: 'center' }); txt(c, 'ZOR SE MUSIC NAHI', 0, -78, { f: CAP_F(26), c: '#2a2a30', a: 'center' }); txt(c, 'MEHMAAN ANDAR NAHI', 0, -36, { f: CAP_F(26), c: '#2a2a30', a: 'center' });
  c.beginPath(); c.roundRect(-146, -2, 292, 150, 10); c.fillStyle = 'rgba(184,53,43,0.14)'; c.fill(); c.strokeStyle = '#b8352b'; c.lineWidth = 5; c.stroke();
  txt(c, 'TIFFIN KA', 0, 44, { f: TITLE_F(34), c: '#2a2a30', a: 'center' }); txt(c, 'CHAUTHA DIBBA', 0, 92, { f: TITLE_F(31), c: '#b8352b', a: 'center' }); txt(c, 'KABHI MAT KHOLNA', 0, 132, { f: TITLE_F(23), c: '#b8352b', a: 'center' });
  txt(c, '- GIRIJA AUNTY', 70, 206, { f: CAP_F(22), c: '#4a3a2a', a: 'center' });
  c.beginPath(); c.roundRect(-170, -240, 340, 480, 16); c.clip(); c.globalCompositeOperation = 'lighter'; c.fillStyle = lg(c, -170 + glare * 520, -240, -90 + glare * 520, 240, [[0, 'rgba(255,255,255,0)'], [0.5, 'rgba(255,255,255,0.28)'], [1, 'rgba(255,255,255,0)']]); c.fillRect(-170, -240, 340, 480);
  c.restore();
}
function gDoorPlateArt(c) {   // door 214, close (layer x -300..1100, y -100..1100)
  c.fillStyle = '#8a9566'; c.fillRect(-300, -100, 1400, 1800); c.beginPath(); c.rect(60, -100, 600, 1800); inked(c, '#7a5638', 6);
  c.strokeStyle = 'rgba(0,0,0,0.25)'; c.lineWidth = 4; c.strokeRect(130, 60, 460, 340); c.strokeRect(130, 470, 460, 440); for (let y = 80; y < 1600; y += 38) { c.beginPath(); c.moveTo(70, y); c.lineTo(650, y + 6); c.lineWidth = 2; c.stroke(); }
  c.beginPath(); c.roundRect(240, 150, 240, 150, 10); inked(c, '#b9a45a', 6); c.strokeStyle = 'rgba(255,255,255,0.35)'; c.lineWidth = 3; c.strokeRect(252, 162, 216, 126);
  c.beginPath(); c.rect(250, 440, 220, 66); inked(c, '#f1ead2', 3); c.beginPath(); c.rect(340, 424, 40, 22); c.fillStyle = 'rgba(230,220,170,0.8)'; c.fill();
  c.beginPath(); c.roundRect(540, 560, 34, 120, 10); inked(c, '#b9a45a', 4); c.beginPath(); c.arc(557, 740, 18, 0, TAU); inked(c, '#b9a45a', 4);
}
// foreground door frame, seen from inside the room, looking out (layer x -300..1100)
function gFrameFG(c) {
  c.beginPath(); c.rect(-300, -300, 370, 1500); inked(c, '#3a2a22', 5); c.beginPath(); c.rect(650, -300, 450, 1500); inked(c, '#3a2a22', 5); c.beginPath(); c.rect(-300, -300, 1400, 330); inked(c, '#3a2a22', 5);
  c.fillStyle = 'rgba(255,255,255,0.06)'; c.fillRect(54, 30, 10, 1100); c.fillRect(656, 30, 10, 1100);
  c.beginPath(); c.rect(-300, 920, 1400, 90); inked(c, '#4a3a30', 5); c.beginPath(); c.rect(-300, 1010, 1400, 600); inked(c, '#2a2118', 4);
}
function gSteamFG(c, t, a = 0.5) { c.save(); for (let i = 0; i < 4; i++) { const u = (t * 0.22 + i * 0.27) % 1, x = -200 + u * 1100, y = 700 + Math.sin(u * 7 + i) * 120 - i * 80; c.globalAlpha = a * Math.sin(u * PI); c.fillStyle = rg(c, x, y, 0, 260, [[0, 'rgba(255,255,255,0.55)'], [1, 'rgba(255,255,255,0)']]); c.beginPath(); c.ellipse(x, y, 300, 120, 0.2, 0, TAU); c.fill(); } c.restore(); }

// ---------- WIDE room: the 720-wide art is placed at scale .8 (floor line y 585), extras fill the sides ----------
const GFY = 585;
const GW = (c, fn, ox = 330, oy = -119, k = 0.8) => { c.save(); c.translate(ox, oy); c.scale(k, k); fn(); c.restore(); };
function gwWallArt(c) {
  c.fillStyle = '#7d8b63'; c.fillRect(-700, -300, 2800, 900); c.fillStyle = 'rgba(0,0,0,0.07)'; for (let x = -700; x < 1900; x += 90) c.fillRect(x, -300, 4, 700);
  c.fillStyle = '#4b5844'; c.fillRect(-700, 393, 2800, 200); c.fillStyle = INK; c.fillRect(-700, 389, 2800, 5);
  GW(c, () => gRoomWallArt(c));
  // left: almirah + poster
  c.beginPath(); c.rect(40, 175, 200, 410); inked(c, '#5a4a3a', 5); c.strokeStyle = 'rgba(0,0,0,0.3)'; c.lineWidth = 4; c.beginPath(); c.moveTo(140, 180); c.lineTo(140, 580); c.stroke();
  [[110, 380], [170, 380]].forEach(([x, y]) => { c.beginPath(); c.rect(x - 6, y, 12, 40); inked(c, '#caa24a', 2); });
  c.beginPath(); c.rect(260, 230, 56, 80); inked(c, '#e8d8a8', 3); c.fillStyle = '#b8352b'; c.fillRect(268, 240, 40, 30);
  // right: shelf of books, hook with a shirt
  c.beginPath(); c.rect(1000, 250, 200, 12); inked(c, '#4a3a2c', 3);
  [[1010, '#c0392b'], [1030, '#2f6a9a'], [1050, '#d8b040'], [1068, '#3a8a5a'], [1090, '#8a3a7a'], [1110, '#c0392b']].forEach(([x, col], i) => { c.beginPath(); c.rect(x, 200 - (i % 2) * 6, 16, 50 + (i % 2) * 6); inked(c, col, 2.5); });
  c.beginPath(); c.moveTo(1150, 300); c.lineTo(1190, 310); c.lineTo(1200, 400); c.lineTo(1140, 400); c.closePath(); inked(c, '#8a4a3a', 3);
}
const GW_WALL = { d: 1.2, cache: ['gw_wall', -700, -300, 1400, 600, gwWallArt] };
const GW_BUNK = { d: 1.0, cache: ['gw_bunk', 300, 240, 600, 620, (c) => GW(c, () => gBunkArt(c))] };
const GW_FLOOR = { d: 0.8, cache: ['gw_floor', -700, 560, 2100, 1260, (c) => { c.fillStyle = '#6b5a48'; c.fillRect(-700, GFY, 2800, 700); c.strokeStyle = 'rgba(0,0,0,0.3)'; c.lineWidth = 3; for (let y = GFY + 34; y < 1250; y += 46) { c.beginPath(); c.moveTo(-700, y); c.lineTo(2100, y); c.stroke(); } for (let x = -700; x < 2100; x += 100) { c.beginPath(); c.moveTo(x, GFY); c.lineTo(x - 40 + (x - 640) * 0.25, 1250); c.stroke(); } c.fillStyle = INK; c.fillRect(-700, GFY - 3, 2800, 6); }] };
const GW_TABLE = { d: 0.55, cache: ['gw_table', 540, 470, 880, 660, (c) => GW(c, () => gTableArt(c))] };
function gwRoomLayers(t, o = {}) {
  return [{ d: 10, live: (c) => { c.fillStyle = '#2a2a24'; c.fillRect(-900, -900, 3200, 3200); } }, GW_WALL, GW_BUNK,
    { d: 1.0, live: (c, t) => { GW(c, () => { gShaft(c, t); gClock(c, 250, 262, 50, t); }); } }, GW_FLOOR,
    { d: 0.7, live: (c, t) => { GW(c, () => gChairArt(c, 230)); toon(c, Object.assign({}, G_KABIR, { x: 540, y: 585, s: 0.86, pose: 'sit', t, eyes: 'normal', mouth: 'line', look: [0.8, 0.3], f: 1 }, o.kabir || {})); } },
    GW_TABLE, { d: 0.55, live: (c, t) => { GW(c, () => { gPhotoFrame(c, 536, 800, t); }); if (o.box4) { GW(c, () => { gBox(c, 450, 806, 0.5, { t, lift: 34, ang: -0.45, lx: -52 }); gSteam(c, 450, 700, t, 3, 20, 0.25, 4, 110, '170,255,200'); }); } else if (!o.noTiffin) { GW(c, () => { gTiffin(c, 450, 802, 0.78, { t }); gSteam(c, 450, 640, t, 4, 30, 0.3, 2, 140); }); }
      if (o.faizan) toon(c, Object.assign({}, G_FAIZAN, { x: 880, y: 600, s: 0.86, pose: 'idle', t, eyes: 'wide', mouth: o.faizan.mouth || 'o', look: [-0.9, 0.2], f: -1 })); } }];
}
const gwBg = (col = '#6f7d58', gx = 640, gy = 260) => ({ d: 4, live: (c) => { c.fillStyle = col; c.fillRect(-900, -900, 3400, 3200); glow(c, gx, gy, 520, 'rgba(255,240,190,0.22)'); } });
const gwTable = (y = GFY, col = '#86603e', d = 0.9) => ({ d, live: (c) => { c.fillStyle = col; c.fillRect(-700, y, 2800, 900); c.fillStyle = INK; c.fillRect(-700, y - 4, 2800, 6); } });
function gwSteamFG(c, t, a = 0.5) { c.save(); for (let i = 0; i < 4; i++) { const u = (t * 0.22 + i * 0.27) % 1, x = -200 + u * 1700, y = 470 + Math.sin(u * 7 + i) * 90 - i * 60; c.globalAlpha = a * Math.sin(u * PI); c.fillStyle = rg(c, x, y, 0, 260, [[0, 'rgba(255,255,255,0.55)'], [1, 'rgba(255,255,255,0)']]); c.beginPath(); c.ellipse(x, y, 320, 110, 0.2, 0, TAU); c.fill(); } c.restore(); }

// ---------- scenes (wide) ----------
const gLit = (c, a = 0.3, k = 0.6, fl = 1) => darkness(c, a, [{ x: W / 2, y: 200, r: 1000, k: k * fl }]);

function sRoom(c, t) {
  const lt = t - TL.cut[0], cam = camAt([[0, -50, -6, 0.0], [2.7, -80, -14, 0.2]], lt);
  view(c, cam, gwRoomLayers(t, { noTiffin: true, kabir: { eyes: 'sad', look: [1, 0.5] } }), t);
  gLit(c, 0.34, 0.7);
  hud(c, '3 MAHINE', 50, 230, { col: '#ffd23f', alpha: span(lt, 1.2, 1.5) * (1 - span(lt, 2.4, 2.7)) }); vignette(c, 0.4, 0.2, 0.75);
}
function sClock(c, t) {
  const lt = t - TL.cut[1], cam = camAt([[0, 20, -10, 0.1], [2.6, -10, 0, 0.5]], lt);
  view(c, cam, [{ d: 10, live: (c) => { c.fillStyle = '#2a2a24'; c.fillRect(-900, -900, 3200, 3200); } }, gwBg('#7d8b63', 560, 300),
    { d: 1.0, live: (c, t) => {
      c.fillStyle = '#4b5844'; c.fillRect(-700, 470, 2800, 300); c.fillStyle = INK; c.fillRect(-700, 466, 2800, 6);
      c.beginPath(); c.rect(150, 150, 150, 220); inked(c, '#ece3c4', 4); c.strokeStyle = 'rgba(20,15,28,0.45)'; c.lineWidth = 2; for (let i = 1; i < 8; i++) { c.beginPath(); c.moveTo(158, 150 + i * 27); c.lineTo(292, 150 + i * 27); c.stroke(); } c.fillStyle = '#c0392b'; c.fillRect(158, 158, 134, 12);
      c.beginPath(); c.rect(900, 120, 210, 300); inked(c, '#dff0ee', 5); c.fillStyle = 'rgba(255,248,210,0.85)'; c.fillRect(904, 124, 202, 292); c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.moveTo(1005, 120); c.lineTo(1005, 420); c.moveTo(900, 270); c.lineTo(1110, 270); c.stroke();
      c.beginPath(); c.moveTo(900, 120); c.lineTo(950, 120); c.lineTo(950, 430); c.lineTo(890, 430); c.closePath(); inked(c, '#a8643a', 4);
      c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = lg(c, 900, 300, 500, 600, [[0, 'rgba(255,240,190,0.28)'], [1, 'rgba(255,240,190,0)']]); c.beginPath(); c.moveTo(900, 300); c.lineTo(1100, 300); c.lineTo(700, 640); c.lineTo(300, 640); c.closePath(); c.fill(); c.restore();
      gClock(c, 560, 290, 130, t); } }, { d: 0.8, live: (c) => { c.fillStyle = '#6b5a48'; c.fillRect(-700, 560, 2800, 700); c.fillStyle = INK; c.fillRect(-700, 556, 2800, 6); } }], t);
  const [cx, cy] = toScreen(cam, 1.0, 560, 290); glow(c, cx, cy, 300, 'rgba(255,220,150,0.16)', 1); gLit(c, 0.36, 0.7);
  hud(c, '1:10 PM', 50, 230, { col: '#ffd23f', alpha: span(lt, 1.3, 1.6) * (1 - span(lt, 2.4, 2.6)) }); vignette(c, 0.45, 0.2, 0.75);
}
function gwHallArt(c) {
  c.fillStyle = '#8a9566'; c.fillRect(-700, -300, 2800, 900); c.fillStyle = '#55603f'; c.fillRect(-700, 393, 2800, 200); c.fillStyle = INK; c.fillRect(-700, 389, 2800, 5);
  GW(c, () => gHallArt(c), 200);
  c.beginPath(); c.rect(900, 180, 160, 100); inked(c, '#c9a56a', 4);
}
function sDoorway(c, t) {
  const lt = t - TL.cut[2], fl = lt < 0.5 ? (FL(t * 28) > 0.0 ? 1 : 0.3) : 1, cam = camAt([[0, 0, -20, 0.0], [2.4, 0, -50, 0.3]], lt), tf = span(lt, 0.15, 0.2);
  view(c, cam, [{ d: 10, live: (c) => { c.fillStyle = '#d8d08a'; c.fillRect(-900, -900, 3200, 3200); } },
    { d: 1.6, cache: ['gw_hall', -700, -300, 1400, 600, gwHallArt], live: (c, t) => { c.fillStyle = 'rgba(255,248,200,' + (0.35 * fl) + ')'; c.fillRect(-300, 40, 2000, 40); glow(c, 640, 60, 600, 'rgba(255,248,190,0.35)', fl); } },
    { d: 0.9, live: (c, t) => { c.fillStyle = '#6a5a48'; c.fillRect(-700, GFY, 2800, 900); c.fillStyle = INK; c.fillRect(-700, GFY - 3, 2800, 6); } },
    { d: 0.55, live: (c, t) => { c.globalAlpha = tf; const sh = lt < 0.5 ? Math.max(0, 1 - (lt - 0.15) * 6) * 10 : 0; gTiffin(c, 640, 612 - sh, 1.3, { t, bandGlow: 0.0 }); gSteam(c, 640, 290, t, 6, 70, 0.45, 3, 230); } },
    { d: -0.25, live: (c) => { c.beginPath(); c.rect(-400, -300, 650, 1100); inked(c, '#3a2a22', 5); c.beginPath(); c.rect(1030, -300, 650, 1100); inked(c, '#3a2a22', 5); c.beginPath(); c.rect(-400, -300, 2100, 340); inked(c, '#3a2a22', 5);
        c.fillStyle = 'rgba(255,255,255,0.06)'; c.fillRect(244, 40, 10, 700); c.fillRect(1026, 40, 10, 700); } }], t);
  darkness(c, 0.5, [{ x: 640, y: 380, r: 850, k: 0.85 * fl }]); vignette(c, 0.5, 0.2, 0.72);
  popWord(c, 'GARAM', 640, 210, lt, 1.6, { px: 58, col: '#ffd23f', hold: 0.8 });
}
function sBuilding(c, t) {
  const lt = t - TL.cut[3], cam = camAt([[0, 0, 70, 0.0], [1.2, 0, 0, 0.1]], lt);
  view(c, cam, [{ d: 3, cache: ['gw_bld', -600, -300, 1800, 700, (c) => {
    c.fillStyle = lg(c, 0, -300, 0, 600, [[0, '#a9bcc8'], [1, '#efe3bd']]); c.fillRect(-600, -300, 2400, 1000);
    c.beginPath(); c.rect(-500, 120, 700, 700); inked(c, '#aaa090', 4); c.beginPath(); c.rect(1080, 90, 700, 700); inked(c, '#9ba7b0', 4);
    c.save(); c.translate(404, 40); c.scale(0.62, 0.62); gBuildingArt(c); c.restore(); c.fillStyle = '#4a4a50'; c.fillRect(-600, 604, 2400, 300); c.fillStyle = INK; c.fillRect(-600, 600, 2400, 5); }],
    live: (c, t) => { c.save(); c.translate(404, 40); c.scale(0.62, 0.62); gSign(c, t); c.restore(); } }], t);
  c.fillStyle = 'rgba(30,20,10,0.18)'; c.fillRect(0, 0, W, H); vignette(c, 0.45, 0.2, 0.75);
  hud(c, 'KOTA, RAJASTHAN', 50, 50, { col: '#7ad7ff', alpha: span(lt, 0.15, 0.4) });
}
function sPlate(c, t) {
  const lt = t - TL.cut[4], cam = camAt([[0, 0, 40, 0.0], [1.0, 0, 10, 0.2]], lt);
  view(c, cam, [{ d: 1.0, cache: ['gw_plate', -700, -300, 1400, 800, (c) => { c.fillStyle = '#8a9566'; c.fillRect(-700, -300, 2100, 1100); c.save(); c.translate(280, 30); gDoorPlateArt(c); c.restore(); }],
    live: (c, t) => { c.save(); c.translate(280, 30); txt(c, '214', 360, 262, { f: TITLE_F(96), c: '#2a2418', a: 'center' }); txt(c, 'KABIR  FAIZAN', 360, 482, { f: CAP_F(26), c: '#1a1a1a', a: 'center' }); c.restore(); } }], t);
  gLit(c, 0.4, 0.7); vignette(c, 0.45, 0.2, 0.75);
}
function sStack(c, t) {
  const lt = t - TL.cut[5], cam = camAt([[0, 0, 50, 0.0], [1.7, 0, 30, 0.2], [3.7, 0, -70, 0.42]], lt), gl = pulse(lt, 2.0, 1.6);
  view(c, cam, [gwBg('#6f7d58', 640, 260), gwTable(585, '#86603e', 0.9),
    { d: 0.5, live: (c, t) => { gTiffin(c, 640, 590, 1.5, { t, bandGlow: gl }); gSteam(c, 640, 190, t, 6, 90, 0.4, 5, 200); } }], t);
  gLit(c, 0.3, 0.7); vignette(c, 0.4, 0.2, 0.75);
}
function gMemory(c, t, a) {   // a warm memory bubble: her hands rolling a roti
  c.save(); c.globalAlpha = a; c.translate(360, 300); c.beginPath(); c.arc(0, 0, 200, 0, TAU); c.fillStyle = '#e2b574'; c.fill(); c.strokeStyle = INK; c.lineWidth = 6; c.stroke(); c.save(); c.clip();
  glow(c, 0, -40, 240, 'rgba(255,230,160,0.8)', 1); c.beginPath(); c.ellipse(0, 70, 170, 54, 0, 0, TAU); inked(c, '#b8854a', 4); c.beginPath(); c.ellipse(0, 62, 120, 34, 0, 0, TAU); inked(c, '#f1e6c8', 3);
  const k = Math.sin(t * 5) * 22; c.beginPath(); c.roundRect(-150, 16 + k * 0.3, 300, 26, 13); inked(c, '#8a5a30', 4);
  gMaaHand(c, -140, 60 + k * 0.3, 0.55, { t, rot: 1.25, spread: 0.05, alpha: 1 }); gMaaHand(c, 140, 60 + k * 0.3, 0.55, { t, rot: -1.25, spread: 0.05 });
  c.restore(); c.restore();
}
function gMemoryW(c, t, a, x, y) { c.save(); c.translate(x - 360, y - 300); gMemory(c, t, a); c.restore(); }
function sSmell(c, t) {
  const lt = t - TL.cut[6], cam = camAt([[0, 0, 0, 0.0], [4.0, -20, -6, 0.1]], lt), mem = span(lt, 1.7, 2.3) * (1 - span(lt, 3.6, 4.0));
  view(c, cam, [{ d: 4, live: (c) => { c.fillStyle = '#6f7d58'; c.fillRect(-900, -900, 3400, 3200); c.fillStyle = 'rgba(255,240,190,0.18)'; c.fillRect(900, -200, 22, 1800); glow(c, 760, 260, 560, 'rgba(255,240,190,0.22)'); } },
    { d: 0.1, live: (c, t) => toon(c, Object.assign({}, G_KABIR, { x: 400, y: 740, s: 1.9, pose: 'look', t, eyes: lt < 1.5 ? 'sad' : 'shut', mouth: 'smile', look: [0.5, 0.5], blink: false, tear: lt > 0.8 })) },
    { d: -0.05, live: (c, t) => gMemoryW(c, t, mem, 900, 300) },
    { d: -0.35, live: (c, t) => gwSteamFG(c, t, 0.7) }], t);
  gLit(c, 0.3, 0.6); vignette(c, 0.45, 0.2, 0.75);
}
function sThree(c, t) {
  const lt = t - TL.cut[7], cam = camAt([[0, -40, 0, 0.0], [3.6, 40, -6, 0.06]], lt), XS = [210, 490, 770], T0 = [0.2, 1.6, 2.5], BY = 330;
  view(c, cam, [{ d: 2, live: (c) => { c.fillStyle = '#86603e'; c.fillRect(-900, -900, 3400, 3200); c.strokeStyle = 'rgba(40,20,10,0.25)'; c.lineWidth = 3; for (let y = -100; y < 1000; y += 46) { c.beginPath(); c.moveTo(-600, y); c.bezierCurveTo(300, y + 16, 900, y - 16, 1900, y + 8); c.stroke(); } } },
    { d: 0.5, live: (c, t) => { ['paratha', 'kadhi', 'sevaiyan'].forEach((kd, i) => { const u = ez.out3(span(lt, T0[i], T0[i] + 0.4)); if (u > 0) gDabbaTop(c, XS[i], BY, 118, kd, t, { seed: i + 1 });
        const lx = lerp(XS[i], XS[i] + 40, u), ly = lerp(BY, BY + 150, u), lr = lerp(118, 70, u); c.save(); c.translate(lx, ly); c.beginPath(); c.arc(0, 0, lr, 0, TAU); c.fillStyle = lg(c, -lr, -lr, lr, lr, [[0, '#e6edf4'], [1, '#7b8798']]); c.fill(); c.strokeStyle = INK; c.lineWidth = 4; c.stroke(); c.beginPath(); c.arc(0, 0, 14, 0, TAU); inked(c, '#8794a4', 3); c.restore(); });
      gBoxLidTop(c, 1050, BY, 118, t); } }], t);
  [[0.5, 'ALOO PARATHA', 0], [1.85, 'KADHI', 1], [2.75, 'SEVAIYAN', 2]].forEach(([t0, w, i]) => { const [sx, sy] = toScreen(cam, 0.5, XS[i], 150); popWord(c, w, sx, sy, lt, t0, { px: 38, col: '#ffd23f', hold: 0.9 }); });
  gLit(c, 0.25, 0.7); vignette(c, 0.4, 0.2, 0.75);
}
function sCry(c, t) {
  const lt = t - TL.cut[8], cam = camAt([[0, 0, 0, 0.0], [1.5, 10, -4, 0.08]], lt), S = 1.9, X = 520, Y = 740;
  view(c, cam, [gwBg('#6f7d58', 700, 260), gwTable(600, '#86603e', 0.7),
    { d: 0.55, live: (c, t) => { gBox(c, 1010, 610, 1.1, { t }); gSteam(c, 1010, 470, t, 3, 40, 0.3, 11, 140); } },
    { d: 0.1, live: (c, t) => { const bite = Math.sin(lt * 9) * 0.5; toon(c, Object.assign({}, G_KABIR, { x: X, y: Y, s: S, pose: 'cover', t, eyes: 'sad', mouth: 'line', look: [0.3, 0.6], blink: false, tear: true, arms: [1.57, 2.05 + bite * 0.12, 1.37, 2.37] }));
      c.save(); c.translate(X + 31 * S + 6, Y - 215 * S + 22); c.rotate(-0.4); c.scale(0.8, 0.8); c.beginPath(); c.moveTo(-34, -30); c.quadraticCurveTo(46, -34, 56, 8); c.quadraticCurveTo(10, 40, -34, 30); c.closePath(); inked(c, '#d79a3c', 4); c.restore(); } }], t);
  gLit(c, 0.3, 0.6); vignette(c, 0.5, 0.2, 0.75);
}
function sBox4(c, t) {
  const lt = t - TL.cut[9], cam = camAt([[0, 0, 30, 0.0], [3.1, 0, -20, 0.3]], lt), sag = Math.min(1, span(lt, 0.2, 0.5)) * 8;
  view(c, cam, [gwBg('#6f7d58', 700, 240), gwTable(570 + sag, '#86603e', 0.9),
    { d: 0.5, live: (c, t) => { gBox(c, 760, 590 + sag, 1.5, { t }); gSteam(c, 760, 350, t, 7, 120, 0.5, 6, 260, '255,235,200'); c.save(); c.globalAlpha = 0.22; c.strokeStyle = '#ffd9a0'; c.lineWidth = 6; for (let i = 0; i < 5; i++) { c.beginPath(); for (let x = -200; x <= 200; x += 12) c.lineTo(760 + x, 300 - i * 34 + Math.sin(x * 0.07 + t * 5 + i) * 7); c.stroke(); } c.restore(); } },
    { d: 0.2, live: (c, t) => toon(c, Object.assign({}, G_KABIR, { x: 250, y: 760, s: 1.6, pose: 'look', t, eyes: 'normal', mouth: 'line', look: [1, 0.3], blink: false })) }], t);
  popWord(c, 'BHAARI', 760, 180, lt, 0.7, { px: 64, col: '#ff4b5c', hold: 1.0, shake: true }); popWord(c, 'GARAM', 760, 180, lt, 2.1, { px: 64, col: '#ffd23f', hold: 0.8 });
  gLit(c, 0.34, 0.65); vignette(c, 0.5, 0.2, 0.75);
}
function sScratch(c, t) {
  const lt = t - TL.cut[10], cam = camAt([[0, 0, 0, 0.0], [3.2, 20, -6, 0.15]], lt), trem = lt > 1.5 ? Math.min(1, (lt - 1.5) / 1.0) : 0;
  view(c, cam, [gwBg('#6f7d58', 800, 300), gwTable(590, '#86603e', 0.7),
    { d: 0.5, live: (c, t) => { const jx = TREM(t * 40) * 3 * trem, jy = TREM(t * 37 + 3) * 3 * trem; gBox(c, 880 + jx, 610 + jy, 1.4, { t, lift: trem * (3 + Math.abs(Math.sin(t * 18)) * 3) }); gSteam(c, 880, 420, t, 5, 100, 0.35, 7, 220); } },
    { d: 0.1, live: (c, t) => toon(c, Object.assign({}, G_KABIR, { x: 330, y: 760, s: 1.8, pose: 'look', t, eyes: 'scared', mouth: 'pant', look: [0.95, 0.5], blink: false, sweat: true })) }], t);
  [[1.7, 'KHURCH', 800, 380, -0.15], [2.3, 'KHURCH', 980, 330, 0.12], [2.8, 'KHURCH', 870, 270, -0.08]].forEach(([t0, w, x, y, r]) => popWord(c, w, x, y, lt, t0, { px: 44, col: '#e8e0c0', hold: 0.5, r, shake: true }));
  gLit(c, 0.4, 0.6); vignette(c, 0.55, 0.2, 0.72);
}
function gwCardWall(c) {
  c.fillStyle = '#8a9566'; c.fillRect(-700, -300, 2800, 900); c.fillStyle = '#55603f'; c.fillRect(-700, 393, 2800, 200); c.fillStyle = INK; c.fillRect(-700, 389, 2800, 5);
  GW(c, () => gWallCardArt(c), 300);
  c.fillStyle = INK; c.fillRect(-700, 582, 2800, 5); c.fillStyle = '#6b5a48'; c.fillRect(-700, 587, 2800, 400);
  c.beginPath(); c.rect(1090, 250, 70, 190); inked(c, '#c0392b', 4); c.beginPath(); c.rect(1106, 220, 38, 30); inked(c, '#222', 3);
  c.beginPath(); c.rect(470, 100, 120, 90); inked(c, '#c9a56a', 4); [[482, 112], [520, 112], [548, 138]].forEach(([x, y]) => { c.beginPath(); c.rect(x, y, 30, 22); inked(c, '#f4efe0', 2); });
}
function sCard(c, t) {
  const lt = t - TL.cut[11], fl = gTubeFlick(t), cam = camAt([[0, -50, 0, 0.0], [1.9, 20, 0, 0.1], [4.2, 60, 10, 0.35]], lt), K = 0.9;
  view(c, cam, [{ d: 1.4, cache: ['gw_wallcard', -700, -300, 1400, 1000, gwCardWall], live: (c, t) => { c.save(); c.translate(760 - 430 * K, 330 - 560 * K); c.scale(K, K); gCard(c, t, span(lt, 0.2, 1.8)); c.restore(); } },
    { d: 1.0, live: (c, t) => { c.fillStyle = 'rgba(255,248,200,' + (0.2 * fl) + ')'; c.fillRect(-300, 0, 1900, 50); } }], t);
  darkness(c, 0.36 + (1 - fl) * 0.3, [{ x: 760, y: 330, r: 800, k: 0.75 * fl }]); vignette(c, 0.5, 0.2, 0.75);
}
function sHand(c, t) {
  const lt = t - TL.cut[12], cam = camAt([[0, 0, 30, 0.0], [3.3, 0, -10, 0.25]], lt), e = ez.inout3(span(lt, 0.4, 2.8)), trem = span(lt, 2.2, 3.3);
  view(c, cam, [gwBg('#6f7d58', 700, 260), gwTable(600, '#86603e', 0.9),
    { d: 0.5, live: (c, t) => { gBox(c, 760 + TREM(t * 40) * 3 * trem, 600, 1.45, { t, lift: trem * 3 }); gSteam(c, 760, 400, t, 5, 90, 0.35, 8, 200); } },
    { d: 0.2, live: (c, t) => { c.save(); handArt(c, lerp(-60, 430, e), lerp(330, 360, e), 0.9, { rot: PI / 2 + 0.25, skin: G_KABIR.skin, sleeve: G_KABIR.jacket, wound: false }); c.restore(); } }], t);
  gLit(c, 0.44, 0.6); vignette(c, 0.55, 0.2, 0.72);
}
function sScare(c, t) {
  const lt = t - TL.cut[13], u = ez.out3(span(lt, 0.0, 0.4)), e = ez.out3(span(lt, 0.05, 0.6)), hs = lerp(0.6, 2.0, e), hy = lerp(860, 510, e);
  c.fillStyle = '#020104'; c.fillRect(0, 0, W, H);
  c.save(); shake(c, t, [TL.scare, TL.scare + 0.1, TL.scare + 0.25], 22, 0.45);
  glow(c, 640, 460, 700, 'rgba(60,255,130,0.3)', 1 - span(lt, 0.5, 0.8));
  gBox(c, 640, 715, 1.8, { t, lift: 70 * u, ang: -0.5 * u, lx: -110 * u });
  gMaaHand(c, 640, hy, hs, { t, grey: true, spread: 1.0, jit: 3.5, rot: Math.sin(t * 40) * 0.03 });
  c.restore();
  c.fillStyle = 'rgba(30,150,80,' + (0.22 * (1 - span(lt, 0.1, 0.7))) + ')'; c.fillRect(0, 0, W, H);
}
function sFaizan(c, t) {
  const lt = t - TL.cut[14], cam = camAt([[0, 40, 0, 0.1], [2.0, 90, -4, 0.22]], lt), sp = Math.floor(lt * 7) % 2 ? 'o' : 'line';
  view(c, cam, gwRoomLayers(t, { box4: true, kabir: { eyes: 'scared', mouth: 'pant', sweat: true, look: [0.9, 0.4] }, faizan: { mouth: lt < 0.6 || (lt > 1.0 && lt < 1.4) || lt > 1.5 ? sp : 'line' } }), t);
  const [dx, dy] = toScreen(cam, 0.55, 880, 440), [bx, by] = toScreen(cam, 0.55, 690, 520);
  darkness(c, 0.62, [{ x: dx, y: dy, r: 620, k: 0.85 }, { x: bx, y: by, r: 320, k: 0.4 }]); vignette(c, 0.55, 0.2, 0.72);
  c.save(); c.globalCompositeOperation = 'lighter'; glow(c, bx, by - 20, 170, 'rgba(60,255,130,0.28)', 0.8 + 0.2 * Math.sin(t * 6)); c.restore();
}
function sLast(c, t) {
  const lt = t - TL.cut[15], cam = camAt([[0, 0, 20, 0.1], [2.0, 0, -6, 0.3]], lt), cl = ez.inout3(span(lt, 0.7, 1.5));
  view(c, cam, [{ d: 3, live: (c) => { c.fillStyle = '#4f5a40'; c.fillRect(-900, -900, 3400, 3200); } }, gwTable(585, '#6a4a30', 0.9),
    { d: 0.5, live: (c, t) => { gBox(c, 640, 600, 1.6, { t, lift: 70 * (1 - cl), ang: -0.5 * (1 - cl), lx: -110 * (1 - cl) }); gSteam(c, 640, 380, t, 4, 70, 0.25, 9, 200, '170,255,200'); glow(c, 640, 470, 280, 'rgba(60,255,130,0.4)', (1 - cl) * (0.7 + 0.3 * Math.sin(t * 9))); } }], t);
  darkness(c, 0.6, [{ x: 640, y: 440, r: 520, k: 0.6 }]); vignette(c, 0.6, 0.2, 0.7);
}
const SCENES = [sRoom, sClock, sDoorway, sBuilding, sPlate, sStack, sSmell, sThree, sCry, sBox4, sScratch, sCard, sHand, sScare, sFaizan, sLast];
const CUTS = [{ t: 2.7, d: 0.001 }, { t: 5.3, d: 0.001 }, { t: 7.7, d: 0.3, type: 'fade' }, { t: 8.9, d: 0.001 }, { t: 9.9, d: 0.3, type: 'fade' }, { t: 13.6, d: 0.001 }, { t: 17.6, d: 0.001 }, { t: 21.2, d: 0.001 },
  { t: 22.7, d: 0.001 }, { t: 25.8, d: 0.001 }, { t: 29.0, d: 0.3, type: 'fade' }, { t: 33.2, d: 0.3, type: 'fade' }, { t: 36.5, d: 0.001 }, { t: 37.3, d: 0.2, type: 'fade' }, { t: 39.3, d: 0.001 }];

function explainer(ctx, t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none'; ctx.globalCompositeOperation = 'source-over';
  composite(ctx, t, SCENES, CUTS, (c) => { c.fillStyle = '#000'; c.fillRect(0, 0, W, H); });
  if (t >= TL.scare && t < TL.scare + 0.5) { const r = rng('gl' + Math.floor(t * 30)); for (let i = 0; i < 8; i++) { const y = r() * H, h = 10 + r() * 70; ctx.drawImage(ctx.canvas, 0, y, W, h, (r() - 0.5) * 90, y, W, h); } }
  ctx.setTransform(1, 0, 0, 1, 0, 0); vignette(ctx, 0.55, 0.3, 0.85); grain(ctx, t, 0.045);
  if (t >= TL.scare && t < TL.scare + 0.15) { ctx.fillStyle = '#fff'; ctx.globalAlpha = 0.7 * (1 - span(t, TL.scare, TL.scare + 0.15)); ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
  title(ctx, t); captions(ctx, t);
  const fb = span(t, TL.D - 0.4, TL.D); if (fb > 0) { ctx.fillStyle = '#000'; ctx.globalAlpha = fb; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
}

// =================================== SOUND SCORE ===================================
// Quiet on purpose: a low bed, a tube-light hum, a clock tick, steam, a scratch inside a tin, bangle chimes, ONE scare.
function scoreSound(k) {
  k = gainKit(k, 1.7);
  const S = TL.scare;
  k.drone(0, S, { note: 'D2', gain: 0.4 }); k.drone(22.7, S, { note: 'A1', gain: 0.5 }); k.drone(S + 0.3, TL.D, { note: 'F1', gain: 0.8 });
  k.hiss(0, { color: 'pink', dur: S, filter: 'bandpass', ff: [[0, 320], [20, 520], [S, 380]], q: 0.6, gain: 0.03, a: 2, hold: S - 4, bus: 'amb' });            // room tone
  k.voice(0, { type: 'sawtooth', f: 100, dur: S - 0.2, gain: 0.006, filter: 'lowpass', ff: 300, soft: true });                                                   // tube-light hum
  for (let t = 0.5; t < 22.5; t += 1) k.play('tick', t, { f: 2800, gain: t > 2.7 && t < 5.3 ? 0.42 : 0.18, soft: true });                                            // wall clock
  for (let t = 22.8; t < 36.2; t += 1) k.play('tick', t, { f: 2400, gain: 0.3, soft: true });
  for (const t of [5.3, 5.38, 5.5, 32.0, 32.1, 32.2]) k.play('click', t, { gain: 0.45 });                                                                          // tube-light flicker
  SND.thud(k, 5.45, 0.9); k.voice(5.47, { f: [[0, 2600], [0.05, 2100]], dur: 0.35, gain: 0.05, a: 0.002, verb: 0.35 });                                              // the tiffin lands, steel rings
  k.hiss(5.6, { color: 'pink', dur: 1.8, filter: 'bandpass', ff: 3400, q: 0.7, gain: 0.03, a: 0.5, soft: true });                                                    // steam
  k.hiss(7.7, { color: 'brown', dur: 1.2, filter: 'lowpass', ff: 380, gain: 0.07, a: 0.3, bus: 'amb' }); for (const t of [7.9, 8.2, 8.6]) k.voice(t, { f: [[0, 900], [0.05, 600]], dur: 0.08, gain: 0.012, soft: true, pan: 0.5 });   // street, a scooter horn far away
  for (const t of [9.9, 14.1, 17.8, 19.1, 20.0]) k.voice(t, { f: [[0, 1900], [0.04, 1500]], dur: 0.12, gain: 0.04, a: 0.002, verb: 0.3, soft: true });                // lids clink
  k.voice(13.6, { f: [[0, 98], [3.5, 92]], dur: 4.2, gain: 0.04, a: 1.2, hold: 1.2, filter: 'lowpass', ff: 400, verb: 0.5 });                                    // warm pad while he eats
  SND.thud(k, 22.85, 1.0); k.voice(22.85, { f: [[0, 70], [1.8, 52]], dur: 2.4, gain: 0.12, a: 0.3 });                                                                // the heavy box
  for (let t = 26.0, i = 0; t < 28.9; i++) { SND.scratch(k, t, 0.16 + (i % 3) * 0.04, (i % 2 ? 0.4 : -0.4), 0.7 + (t - 26) * 0.15); t += 0.42 + (i % 3) * 0.12; }          // khurch khurch inside the tin
  k.voice(29.0, { type: 'sawtooth', f: [[0, 100], [3.9, 130]], dur: 4.0, gain: 0.01, a: 0.8, filter: 'lowpass', ff: 520, verb: 0.3 });                              // tube-light strain over the card
  for (let t = 33.8; t < 36.2; t += 0.78) { k.voice(t, { f: [[0, 80], [0.1, 42]], dur: 0.22, gain: 0.12, soft: true }); k.voice(t + 0.17, { f: [[0, 70], [0.1, 38]], dur: 0.2, gain: 0.08, soft: true }); }   // heartbeat
  for (let j = 0; j < 7; j++) k.voice(36.16 + j * 0.065, { f: 3300 + (j % 3) * 520, dur: 0.5, gain: 0.04 + j * 0.004, a: 0.002, verb: 0.4, pan: (j % 2 ? 0.3 : -0.3) });   // bangles chime: chudi khanki
  k.voice(S - 1.2, { type: 'sawtooth', f: [[0, 120], [0.8, 190], [1.2, 140]], dur: 1.3, gain: 0.015, a: 0.3, filter: 'bandpass', ff: 700, q: 6, verb: 0.4 });
  k.play('riser', S - 1.2, { dur: 1.1, gain: 0.14 });
  k.play('stamp', S, { gain: 0.9 }); k.play('boom', S, { gain: 0.8 }); k.play('glitch', S, { gain: 0.5 });
  k.voice(S, { type: 'sawtooth', f: [[0, 700], [0.1, 2200], [0.5, 1400]], dur: 0.6, gain: 0.1, a: 0.003, filter: 'bandpass', ff: 2200, q: 1.2, verb: 0.3 });
  for (let j = 0; j < 5; j++) k.voice(S + 0.2 + j * 0.11, { f: 3600 + (j % 3) * 300, dur: 0.6, gain: 0.03, a: 0.002, verb: 0.5, pan: 0 });                                     // bangles tremble in the black
  k.voice(40.6, { f: [[0, 900], [0.05, 500]], dur: 0.15, gain: 0.08, a: 0.002 }); k.play('click', 40.65, { gain: 0.6 });                                            // the lid shuts itself
}

