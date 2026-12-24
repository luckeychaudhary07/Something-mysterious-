// =====================================================================================================
// STORY: Series G "Maa Ka Tiffin", Part 2  (Horror Toon 2.5D, owner's Season 2)
// =====================================================================================================
// times come from caps.json (voice 36.13 s) -> TL.D = voice + end card
const TL = { D: 39.4, cut: [0, 3.0, 5.1, 8.8, 11.2, 13.9, 16.2, 18.5, 21.1, 24.1, 28.1, 31.1, 32.5, 33.3, 34.4, 36.1], scare: 33.4 };
const TITLE = { t: [0.25, 3.0], l1: 'PART 2', l2: 'MAA KA TIFFIN' };
const CAPS = [
  [0.23, 1.45, '*Chudi* ki awaaz sunte hi'],
  [1.47, 2.79, 'Maine *dhakkan* chhod diya.'],
  [3.17, 4.93, '*Faizan* ka chehra *safed* pad gaya tha.'],
  [5.14, 6.06, '*Teen mahine* pehle'],
  [6.08, 7.96, 'Maine *Maa* se kaha tha, *mat aana.*'],
  [9.03, 10.16, 'Usi raat unki *bus*'],
  [10.18, 11.04, 'ka *accident* ho gaya.'],
  [11.25, 13.8, '*Kabir...* Aunty ko bula. *Jaldi.*'],
  [13.99, 15.94, 'Gallery mein *Girija Aunty* mili.'],
  [16.34, 17.78, 'Maine *tiffin* unke haath mein rakh diya.'],
  [18.63, 19.78, 'Unhone *dhakkan* ke paas'],
  [19.8, 20.93, 'naak le jaakar *soongha.*'],
  [21.24, 22.11, '*Teen dibbe* hain.'],
  [22.51, 23.94, '*Chautha* mat chhuna, *beta.*'],
  [24.23, 26.59, 'Maine poochha, *Aunty,* ismein kya hai?'],
  [26.99, 27.8, 'Wo *kuchh nahi* boli.'],
  [28.19, 29.0, 'Bas *nal* par gayi,'],
  [29.4, 30.89, 'Baalti mein *namak* ghola, aur'],
  [31.21, 32.16, 'apne *haath dubo diye.*'],
  [32.55, 32.96, 'Aur *phir...*'],
  [33.36, 34.18, 'Wo *rone lagi.*'],
  [34.5, 36.13, '*Part 3* kal.'],
];
const RULES = [[22.45, 23.95, 1, 'CHAUTHA DIBBA', 'MAT CHHUNA']];
const END = { t: 36.3, kicker: 'AGLA PART', l1: 'PART 3:', l2: 'PAPA KI CHUPPI', btn: 'KAL SHAAM 6:40' };

// real sounds (library) - two only
SAMPLE_CUES.push([TL.scare, 'hit_drum', { gain: 0.7, hitAt: 0.03 }]);
SAMPLE_CUES.push([TL.scare - 0.08, 'horror_swish', { gain: 0.22, hitAt: 0.99 }]);

// ---------- cast (new look for this story) ----------
const G_KABIR = { jacket: '#5b6b8a', pants: '#2a2f3c', skin: '#c9996f', hair: '#16120f', hairStyle: 'spiky', bag: false };
const G_FAIZAN = { jacket: '#3f8f7b', pants: '#d8d0b8', skin: '#b07a52', hair: '#0e0b0a', hairStyle: 'curly', glasses: true, bag: false };
const GY = 880;
Array.prototype.with = function (t) { return [t, this[0], this[1], this[2]]; };
const gAim = (d, px, py, z) => [(px - 360) * (1 + d), (py - 640) * (1 + d), z];   // floor line of the room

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
function gTubeFlick(t) { return (t > 12.0 && t < 12.3) ? (FL(t * 28) > 0.0 ? 1 : 0.35) : (t > 33.2 ? (FL(t * 22) > -0.1 ? 0.85 : 0.4) : 1); }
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
const gLit = (c, a = 0.3, k = 0.6, fl = 1) => darkness(c, a, [{ x: W / 2, y: 120, r: 820, k: k * fl }]);
function gRoomLayers(t, o = {}) {
  const fl = gTubeFlick(t);
  return [{ d: 10, live: (c) => { c.fillStyle = '#2a2a24'; c.fillRect(-900, -900, 3000, 3200); } }, G_WALL, G_BUNK,
    { d: 1.0, live: (c, t) => { gShaft(c, t); gClock(c, 250, 262, 50, t); gPhotoFrame(c, 536, 800, t); } }, G_FLOOR,
    { d: 0.7, live: (c, t) => { gChairArt(c, 230); toon(c, Object.assign({}, G_KABIR, { x: 262, y: 884, s: 0.95, pose: 'sit', t, eyes: 'normal', mouth: 'line', look: [0.8, 0.3], f: 1 }, o.kabir || {})); } },
    G_TABLE, { d: 0.55, live: (c, t) => { if (o.box4) { gBox(c, 450, 806, 0.5, { t, lift: 34, ang: -0.45, lx: -52 }); gSteam(c, 450, 700, t, 3, 20, 0.25, 4, 110, '170,255,200'); } else if (!o.noTiffin) { gTiffin(c, 450, 802, 0.78, { t }); gSteam(c, 450, 640, t, 4, 30, 0.3, 2, 140); } if (o.faizan) toon(c, Object.assign({}, G_FAIZAN, { x: 660, y: 900, s: 1.0, pose: 'idle', t, eyes: 'wide', mouth: o.faizan.mouth || 'o', look: [-0.9, 0.2], f: -1 })); } }];
}
// ---------- Part 2: cast + new kit ----------
const G_GIRIJA = { jacket: '#a35d6a', pants: '#6a4a5a', skin: '#bf8d68', hair: '#d6d6da', hairStyle: 'bun', bag: false };
const gFloorFill = (c, y = 860, col = '#6a4a30') => { c.fillStyle = col; c.fillRect(-400, y, 1800, 800); c.fillStyle = INK; c.fillRect(-400, y - 4, 1800, 6); };
const gBg = (col) => ({ d: 10, live: (c) => { c.fillStyle = col; c.fillRect(-900, -900, 3000, 3200); } });
function gBus(c, x, y, s, lit, t) {
  c.save(); c.translate(x, y); c.scale(s, s); c.lineJoin = c.lineCap = 'round';
  c.fillStyle = 'rgba(0,0,0,0.4)'; c.beginPath(); c.ellipse(0, 4, 190, 14, 0, 0, TAU); c.fill();
  c.beginPath(); c.roundRect(-180, -150, 360, 130, 16); inked(c, '#c9552e', 5);
  c.fillStyle = '#f0e2b8'; c.fillRect(-176, -62, 352, 14); c.strokeStyle = INK; c.lineWidth = 3; c.strokeRect(-176, -62, 352, 14);
  for (let i = 0; i < 6; i++) { c.beginPath(); c.roundRect(-160 + i * 52, -136, 40, 60, 6); inked(c, lit ? (i % 2 ? '#ffd98a' : '#ffe9b0') : '#15151c', 3); }
  c.beginPath(); c.roundRect(150, -136, 30, 70, 6); inked(c, lit ? '#ffd98a' : '#15151c', 3);
  [-110, 100].forEach((wx) => { c.beginPath(); c.arc(wx, -18, 26, 0, TAU); inked(c, '#1a1a1e', 5); c.beginPath(); c.arc(wx, -18, 10, 0, TAU); inked(c, '#8a8a92', 3); });
  c.beginPath(); c.arc(176, -52, 8, 0, TAU); inked(c, lit ? '#fff7c8' : '#444', 2); c.beginPath(); c.arc(-176, -52, 7, 0, TAU); inked(c, '#d02a2a', 2);
  c.restore();
}
function gRoadNight(c) {   // layer x -300..1100, y 700..1500: wet highway at night, centre dashes
  c.fillStyle = '#17171d'; c.fillRect(-400, 780, 1900, 700); c.fillStyle = INK; c.fillRect(-400, 776, 1900, 6);
  c.fillStyle = '#2c2c34'; c.fillRect(-400, 800, 1900, 14);
  c.fillStyle = 'rgba(255,255,255,0.18)'; for (let x = -400; x < 1500; x += 150) c.fillRect(x, 1040, 80, 10);
  c.fillStyle = '#3a3a44'; for (let x = -380; x < 1500; x += 120) { c.fillRect(x, 760, 10, 30); }
}
function gHillsNight(c) { c.fillStyle = '#0c1020'; c.beginPath(); c.moveTo(-400, 800); for (let x = -400; x <= 1500; x += 100) c.lineTo(x, 640 + Math.sin(x * 0.012) * 70 + Math.sin(x * 0.03) * 25); c.lineTo(1500, 800); c.closePath(); c.fill(); }
function gPhone(c, t, lt) {
  c.save(); c.translate(360, 560); c.beginPath(); c.roundRect(-210, -400, 420, 800, 44); inked(c, '#0d0d12', 6);
  const dead = lt > 3.3; c.beginPath(); c.roundRect(-190, -380, 380, 760, 30); c.fillStyle = dead ? '#050507' : lg(c, 0, -380, 0, 380, [[0, '#1d2a3c'], [1, '#0f1622']]); c.fill();
  if (!dead) {
    c.beginPath(); c.arc(0, -250, 62, 0, TAU); inked(c, '#2a6a4a', 4); txt(c, 'M', 0, -228, { f: TITLE_F(76), c: '#fff', a: 'center' });
    c.beginPath(); c.ellipse(0, -186, 74, 16, 0, 0, TAU); c.strokeStyle = INK; c.lineWidth = 9; c.stroke(); c.strokeStyle = '#2fae5f'; c.lineWidth = 5; c.stroke();
    txt(c, 'MAA', 0, -130, { f: TITLE_F(54), c: '#fff', a: 'center' });
    txt(c, lt < 0.9 ? 'calling...' : 'connected', 0, -90, { f: CAP_F(26), c: '#9fb4c8', a: 'center' });
    const msg = 'Mat aana. Mujhe tumhari zaroorat nahi.'; const n = Math.floor(msg.length * span(lt, 1.0, 2.6));
    c.beginPath(); c.roundRect(-165, -40, 330, 120, 20); c.fillStyle = '#2a6a4a'; c.fill(); c.strokeStyle = INK; c.lineWidth = 3; c.stroke();
    const a = msg.slice(0, n), words = a.split(' '); let line = '', y = 8, lines = [];
    words.forEach((w) => { if ((line + ' ' + w).trim().length > 17) { lines.push(line); line = w; } else line = (line + ' ' + w).trim(); }); lines.push(line);
    lines.forEach((l, i) => txt(c, l, 0, y + i * 34, { f: CAP_F(28), c: '#fff', a: 'center' }));
    c.beginPath(); c.arc(0, 270, 52, 0, TAU); inked(c, lt > 3.0 ? '#8a1f26' : '#d02a3a', 5); txt(c, 'END', 0, 280, { f: CAP_F(26), c: '#fff', a: 'center' });
  }
  c.restore();
}
function gBucket(c, x, y, s, t, o = {}) {   // a steel bucket seen slightly from above, water inside
  c.save(); c.translate(x, y); c.scale(s, s); c.lineJoin = c.lineCap = 'round';
  c.fillStyle = 'rgba(0,0,0,0.3)'; c.beginPath(); c.ellipse(0, 6, 120, 18, 0, 0, TAU); c.fill();
  c.beginPath(); c.moveTo(-100, -170); c.lineTo(-76, -6); c.quadraticCurveTo(0, 14, 76, -6); c.lineTo(100, -170); c.closePath(); c.fillStyle = lg(c, -100, 0, 100, 0, [[0, '#7d8896'], [0.35, '#dfe6ee'], [0.6, '#b4bfcc'], [1, '#5f6a7a']]); c.fill(); c.strokeStyle = INK; c.lineWidth = 5; c.stroke();
  c.beginPath(); c.ellipse(0, -170, 100, 26, 0, 0, TAU); inked(c, '#2b3a4a', 5); c.beginPath(); c.ellipse(0, -166, 90, 21, 0, 0, TAU); c.fillStyle = o.water || '#7fb2c8'; c.fill();
  const salt = o.salt || 0; if (salt > 0) { const R = rng('salt'); c.fillStyle = 'rgba(255,255,255,0.9)'; for (let i = 0; i < 26; i++) { const a = R() * TAU, d = R() * 80; c.globalAlpha = salt * (0.4 + R() * 0.6); c.beginPath(); c.arc(Math.cos(a + t * 0.8) * d, -166 + Math.sin(a + t * 0.8) * d * 0.22, 2 + R() * 2.5, 0, TAU); c.fill(); } c.globalAlpha = 1; }
  c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); c.moveTo(-100, -170); c.bezierCurveTo(-90, -300, 90, -300, 100, -170); c.stroke();
  c.restore();
}
function gTapWallArt(c) {   // layer x -300..1100 y -100..1100
  c.fillStyle = '#7d8b63'; c.fillRect(-300, -100, 1400, 1300); c.fillStyle = 'rgba(60,50,25,0.15)'; [[200, 150, 110, 70], [700, 380, 90, 120]].forEach(([x, y, a, b]) => { c.beginPath(); c.ellipse(x, y, a, b, 0.3, 0, TAU); c.fill(); });
  c.fillStyle = '#4b5844'; c.fillRect(-300, 700, 1400, 500); c.fillStyle = INK; c.fillRect(-300, 696, 1400, 6);
  c.fillStyle = '#6b5a48'; c.fillRect(-300, 900, 1400, 400); c.fillStyle = INK; c.fillRect(-300, 896, 1400, 6);
  c.beginPath(); c.rect(560, 470, 150, 24); inked(c, '#8a96a2', 4); c.beginPath(); c.rect(690, 470, 28, 60); inked(c, '#8a96a2', 4); c.beginPath(); c.roundRect(560, 440, 40, 40, 8); inked(c, '#b9c2cc', 4); c.beginPath(); c.arc(580, 440, 20, 0, TAU); inked(c, '#c0392b', 3);
}
function gSalt(c, x, y, lt) {   // a salt packet tipped over
  c.save(); c.translate(x, y); c.rotate(2.2); c.beginPath(); c.roundRect(-34, -50, 68, 100, 8); inked(c, '#f4f4f8', 4); c.fillStyle = '#2a5aa8'; c.fillRect(-30, -20, 60, 22); txt(c, 'NAMAK', 0, -4, { f: CAP_F(16), c: '#fff', a: 'center' }); c.restore();
}

// ---------- scenes ----------
function sLid(c, t) {
  const lt = t - TL.cut[0], cam = camAt([[0, 0, 60, 0.0], [3.0, 0, -10, 0.3]], lt), cl = ez.out3(span(lt, 0.3, 0.75));
  view(c, cam, [gBg('#4f5a40'), { d: 0.9, live: (c) => gFloorFill(c, 830, '#6a4a30') },
    { d: 0.5, live: (c, t) => { const jx = lt > 0.3 && lt < 0.8 ? TREM(t * 40) * 4 : 0; gBox(c, 360 + jx, 920, 1.9, { t, lift: 70 * (1 - cl), ang: -0.5 * (1 - cl), lx: -110 * (1 - cl) }); gSteam(c, 360, 700, t, 5, 80, 0.3, 9, 220, '170,255,200'); glow(c, 360, 780, 240, 'rgba(60,255,130,0.4)', (1 - cl) * 0.8 + 0.12 * (0.5 + 0.5 * Math.sin(t * 7))); } }], t);
  popWord(c, 'KHANK', 360, 430, lt, 0.2, { px: 70, col: '#7affb0', hold: 0.8, shake: true });
  darkness(c, 0.55, [{ x: 360, y: 700, r: 460, k: 0.6 }]); vignette(c, 0.55, 0.2, 0.72);
}
function sPale(c, t) {
  const lt = t - TL.cut[1], cam = camAt([gAim(0.7, 600, 740, 0.12).with(0), gAim(0.7, 650, 730, 0.34).with(2.1)], lt);
  view(c, cam, gRoomLayers(t, { kabir: { eyes: 'scared', mouth: 'pant', sweat: true, look: [0.9, 0.4] }, faizan: { mouth: 'line' } }), t);
  const [dx, dy] = toScreen(cam, 1.2, 665, 600);
  darkness(c, 0.5, [{ x: dx, y: dy, r: 560, k: 0.85 }]); c.fillStyle = 'rgba(215,235,230,0.10)'; c.fillRect(0, 0, W, H); vignette(c, 0.55, 0.2, 0.72);
}
function sPhone(c, t) {
  const lt = t - TL.cut[2], cam = camAt([[0, 0, 40, 0.0], [3.7, 0, -20, 0.3]], lt);
  view(c, cam, [gBg('#0a0d18'), { d: 4, live: (c) => glow(c, 360, 520, 520, 'rgba(70,110,170,0.22)', 1) }, { d: 0.4, live: (c, t) => gPhone(c, t, lt) }], t);
  hud(c, '3 MAHINE PEHLE', 40, 190, { col: '#ffd23f', alpha: span(lt, 0.05, 0.3) * (1 - span(lt, 2.9, 3.2)) });
  vignette(c, 0.55, 0.2, 0.72);
}
function sBus(c, t) {
  const lt = t - TL.cut[3], cam = camAt([[0, 0, 0, 0.0], [2.4, 20, -10, 0.12]], lt), crash = lt > 1.4, bx = lerp(-260, 560, ez.inout3(span(lt, 0, 1.45))), tilt = crash ? 0.28 * ez.out3(span(lt, 1.4, 1.8)) : 0;
  view(c, cam, [gBg('#070a16'), { d: 3, live: (c) => { glow(c, 520, 300, 360, 'rgba(120,140,210,0.2)'); c.fillStyle = '#f4ecd2'; c.beginPath(); c.arc(560, 260, 38, 0, TAU); c.fill(); gHillsNight(c); } },
    { d: 0.9, live: (c) => gRoadNight(c) },
    { d: 0.6, live: (c, t) => { c.save(); c.translate(bx, 0); if (crash) { c.translate(0, 790); c.rotate(tilt); c.translate(0, -790); } gBus(c, 0, 800, 1.35, !crash || (FL(t * 25) > 0), t); if (!crash) { const g2 = c.createRadialGradient(250, 740, 0, 250, 740, 320); } c.restore();
        if (!crash) { c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = lg(c, bx + 180, 740, bx + 600, 740, [[0, 'rgba(255,248,200,0.45)'], [1, 'rgba(255,248,200,0)']]); c.beginPath(); c.moveTo(bx + 175, 735); c.lineTo(bx + 700, 640); c.lineTo(bx + 700, 860); c.closePath(); c.fill(); c.restore(); } } }], t);
  if (crash) { const u = span(lt, 1.38, 1.8); c.fillStyle = '#fff'; c.globalAlpha = 0.85 * (1 - u); c.fillRect(0, 0, W, H); c.globalAlpha = 1; c.fillStyle = 'rgba(200,30,30,' + (0.18 * (0.6 + 0.4 * Math.sin(t * 14))) + ')'; c.fillRect(0, 0, W, H); }
  hud(c, 'KOTA HIGHWAY, RAAT', 40, 190, { col: '#ff6a6a', alpha: span(lt, 0.1, 0.3) });
  vignette(c, 0.6, 0.2, 0.72);
}
function sFzCall(c, t) {
  const lt = t - TL.cut[4], cam = camAt([gAim(0.7, 470, 690, 0.1).with(0), gAim(0.7, 560, 720, 0.34).with(2.7)], lt), sp = Math.floor(lt * 7) % 2 ? 'o' : 'line';
  view(c, cam, gRoomLayers(t, { kabir: { eyes: 'scared', mouth: 'pant', sweat: true, look: [0.9, 0.4] }, faizan: { mouth: lt < 1.9 ? sp : 'line' } }), t);
  const [dx, dy] = toScreen(cam, 1.2, 665, 600);
  darkness(c, 0.5, [{ x: dx, y: dy, r: 620, k: 0.85 }, { x: W / 2, y: 640, r: 500, k: 0.4 }]); vignette(c, 0.55, 0.2, 0.72);
}
function sCorr(c, t) {
  const lt = t - TL.cut[5], fl = gTubeFlick(t), u = ez.out3(span(lt, 0.0, 1.5)), gx = lerp(950, 665, u), cam = camAt([[0, 120, 0, 0.0], [2.3, 170, 0, 0.14]], lt);
  view(c, cam, [gBg('#d8d08a'), { d: 1.4, cache: ['g_wallcard', -300, -100, 1100, 1600, gWallCardArt], live: (c, t) => { gCard(c, t, span(lt, 0.2, 1.8)); } },
    { d: 0.7, live: (c, t) => { toon(c, Object.assign({}, G_GIRIJA, { x: gx, y: 990, s: 1.5, pose: u < 0.98 ? 'walk' : 'idle', ph: u * 12, t, eyes: 'tired', mouth: 'line', look: [-0.8, 0.3], f: -1 })); } }], t);
  darkness(c, 0.36 + (1 - fl) * 0.3, [{ x: 400, y: 440, r: 640, k: 0.75 * fl }]); vignette(c, 0.5, 0.2, 0.75);
}
function sHandover(c, t) {
  const lt = t - TL.cut[6], cam = camAt([[0, 0, 20, 0.0], [2.3, 0, -10, 0.2]], lt), mv = ez.inout3(span(lt, 0.7, 1.5));
  view(c, cam, [gBg('#5a6648'), { d: 3, live: (c) => glow(c, 360, 500, 460, 'rgba(255,240,190,0.2)') },
    { d: 0.4, live: (c, t) => { const tx = lerp(240, 470, mv); gTiffin(c, tx, 980, 1.45, { t }); gSteam(c, tx, 520, t, 5, 70, 0.4, 3, 240);
      handArt(c, tx - 150 - (1 - span(lt, 0, 0.5)) * 0 - mv * 130, 700, 1.0, { rot: PI / 2 + 0.05, skin: G_KABIR.skin, sleeve: G_KABIR.jacket, wound: false });
      handArt(c, lerp(900, tx + 150, ez.out3(span(lt, 0.2, 1.1))), 700, 1.0, { rot: -PI / 2 - 0.05, skin: G_GIRIJA.skin, sleeve: G_GIRIJA.jacket, wound: false }); } }], t);
  gLit(c, 0.34, 0.65); vignette(c, 0.5, 0.2, 0.75);
}
function sSniff(c, t) {
  const lt = t - TL.cut[7], cam = camAt([[0, 0, 0, 0.0], [2.6, -20, -10, 0.12]], lt), lean = ez.inout3(span(lt, 0.2, 1.4));
  view(c, cam, [{ d: 4, live: (c) => { c.fillStyle = '#6f7d58'; c.fillRect(-900, -900, 3000, 3200); glow(c, 520, 260, 420, 'rgba(255,240,190,0.2)'); } },
    { d: 0.1, live: (c, t) => { toon(c, Object.assign({}, G_GIRIJA, { x: 270 + lean * 20, y: 1330, s: 2.6, pose: 'look', t, eyes: lt > 1.2 ? 'shut' : 'tired', mouth: 'line', look: [0.7, 0.5], blink: false })); } },
    { d: -0.05, live: (c, t) => { const bx = lerp(690, 600, lean), by = lerp(1010, 960, lean); gBox(c, bx, by, 1.0, { t, lift: 30, ang: -0.35, lx: -60 }); gSteam(c, bx, by - 140, t, 5, 60, 0.5, 11, 260, '170,255,200'); } }], t);
  gLit(c, 0.34, 0.6); vignette(c, 0.5, 0.2, 0.75);
}
function sSay(c, t) {
  const lt = t - TL.cut[8], cam = camAt([[0, 0, 0, 0.0], [3.0, 20, -10, 0.18]], lt), sp = Math.floor(lt * 7) % 2 ? 'o' : 'line', talk = (lt > 0.1 && lt < 0.95) || (lt > 1.35 && lt < 2.9);
  view(c, cam, [{ d: 4, live: (c) => { c.fillStyle = '#4f5a40'; c.fillRect(-900, -900, 3000, 3200); glow(c, 400, 300, 440, 'rgba(255,230,160,0.18)'); } },
    { d: 0.1, live: (c, t) => toon(c, Object.assign({}, G_GIRIJA, { x: 300, y: 1330, s: 2.6, pose: 'look', t, eyes: 'wide', mouth: talk ? sp : 'line', look: [0.4, 0.2], blink: false })) }], t);
  gLit(c, 0.4, 0.6); vignette(c, 0.55, 0.2, 0.72);
}
function sAsk(c, t) {
  const lt = t - TL.cut[9], cam = camAt([[0, 0, 20, 0.0], [4.0, 10, -10, 0.25]], lt), sp = Math.floor(lt * 7) % 2 ? 'o' : 'line', fl = gTubeFlick(t);
  view(c, cam, [gBg('#d8d08a'), { d: 1.6, cache: ['g_hall', -300, -100, 1100, 900, gHallArt] },
    { d: 0.9, live: (c) => { c.fillStyle = '#6a5a48'; c.fillRect(-400, 884, 1800, 700); c.fillStyle = INK; c.fillRect(-400, 880, 1800, 6); } },
    { d: 0.6, live: (c, t) => { toon(c, Object.assign({}, G_KABIR, { x: 190, y: 1000, s: 1.45, pose: 'look', t, eyes: 'sad', mouth: lt < 2.5 ? sp : 'line', look: [0.9, 0.3], f: 1 }));
      toon(c, Object.assign({}, G_GIRIJA, { x: 560, y: 1000, s: 1.45, pose: 'look', t, eyes: lt < 2.5 ? 'tired' : 'sad', mouth: 'line', look: [-0.2, 0.9], f: -1 })); } }], t);
  darkness(c, 0.4, [{ x: W / 2, y: 400, r: 700, k: 0.7 * fl }]); vignette(c, 0.5, 0.2, 0.75);
}
function sTap(c, t) {
  const lt = t - TL.cut[10], cam = camAt([[0, -40, 0, 0.0], [3.0, 40, 10, 0.25]], lt), salt = span(lt, 1.2, 1.5) * (1 - span(lt, 2.2, 2.6)), stream = 0.6 + 0.4 * Math.sin(lt * 40);
  view(c, cam, [gBg('#4f5a40'), { d: 1.3, cache: ['g_tapwall', -300, -100, 1100, 1200, gTapWallArt] },
    { d: 0.7, live: (c, t) => { c.strokeStyle = 'rgba(180,230,255,0.75)'; c.lineWidth = 7; for (let i = 0; i < 3; i++) { const o = ((t * 3 + i * 0.33) % 1); c.beginPath(); c.moveTo(704, 530 + o * 90); c.lineTo(704, 560 + o * 190); c.stroke(); }
        gBucket(c, 704, 960, 1.15, t, { salt: Math.min(1, salt + span(lt, 1.5, 2.5)) });
        toon(c, Object.assign({}, G_GIRIJA, { x: 330, y: 960, s: 1.5, pose: 'look', t, eyes: 'tired', mouth: 'line', look: [0.9, 0.5], f: 1, arms: salt > 0 ? [1.5, 0.3, 0.1, 0.3] : undefined }));
        if (salt > 0) { gSalt(c, 470, 700, lt); c.fillStyle = '#fff'; for (let i = 0; i < 18; i++) { const u2 = (t * 2.2 + i * 0.13) % 1; c.globalAlpha = salt; c.beginPath(); c.arc(500 + u2 * 200 + Math.sin(i) * 6, 730 + u2 * 70, 3.2, 0, TAU); c.fill(); } c.globalAlpha = 1; } } }], t);
  popWord(c, 'NAMAK', 360, 330, lt, 1.2, { px: 62, col: '#ffffff', hold: 1.0 });
  gLit(c, 0.34, 0.6); vignette(c, 0.5, 0.2, 0.75);
}
function sHands(c, t) {
  const lt = t - TL.cut[11], cam = camAt([[0, 0, 0, 0.0], [1.4, 0, 0, 0.12]], lt), sc = Math.sin(lt * 9) * 16;
  view(c, cam, [gBg('#1b1f1c'), { d: 3, live: (c) => glow(c, 360, 620, 520, 'rgba(120,170,190,0.22)') },
    { d: 0.3, live: (c, t) => { handArt(c, 250 + sc, 470, 1.15, { rot: PI - 0.1, skin: G_GIRIJA.skin, sleeve: G_GIRIJA.jacket, wound: false }); handArt(c, 470 - sc, 470, 1.15, { rot: PI + 0.1, skin: G_GIRIJA.skin, sleeve: G_GIRIJA.jacket, wound: false });
        c.beginPath(); c.ellipse(360, 760, 320, 250, 0, 0, TAU); c.fillStyle = 'rgba(110,170,196,0.55)'; c.fill(); c.strokeStyle = INK; c.lineWidth = 8; c.stroke();
        c.strokeStyle = 'rgba(255,255,255,0.4)'; c.lineWidth = 3; for (let i = 0; i < 4; i++) { const r2 = ((t * 0.7 + i * 0.25) % 1); c.globalAlpha = 1 - r2; c.beginPath(); c.ellipse(360, 760, 60 + r2 * 250, 40 + r2 * 190, 0, 0, TAU); c.stroke(); } c.globalAlpha = 1;
        const R = rng('slt2'); c.fillStyle = '#fff'; for (let i = 0; i < 40; i++) { const a = R() * TAU, d = R() * 270; c.globalAlpha = 0.5 + 0.5 * Math.sin(t * 5 + i); c.beginPath(); c.arc(360 + Math.cos(a + t) * d, 760 + Math.sin(a + t) * d * 0.78, 2.6, 0, TAU); c.fill(); } c.globalAlpha = 1; } }], t);
  popWord(c, 'SCRUB', 360, 300, lt, 0.1, { px: 56, col: '#cfe9ff', hold: 1.0, shake: true });
  gLit(c, 0.34, 0.6); vignette(c, 0.55, 0.2, 0.72);
}
function sCry2(c, t) {
  const lt = t - TL.cut[12], cam = camAt([[0, 0, 0, 0.1], [0.9, 0, -10, 0.3]], lt);
  view(c, cam, [{ d: 4, live: (c) => { c.fillStyle = '#4f5a40'; c.fillRect(-900, -900, 3000, 3200); glow(c, 400, 300, 440, 'rgba(255,230,160,0.15)'); } },
    { d: 0.1, live: (c, t) => toon(c, Object.assign({}, G_GIRIJA, { x: 300, y: 1330, s: 2.7, pose: 'look', t, eyes: 'sad', mouth: 'wobble', look: [0.2, 0.7], blink: false, tear: true })) }], t);
  gLit(c, 0.45, 0.6); vignette(c, 0.6, 0.2, 0.72);
}
function sScare(c, t) {
  const lt = t - TL.cut[13], u = ez.out3(span(lt, 0.0, 0.3));
  c.fillStyle = '#020104'; c.fillRect(0, 0, W, H);
  c.save(); shake(c, t, [TL.scare, TL.scare + 0.1, TL.scare + 0.25], 22, 0.45);
  glow(c, 360, 760, 620, 'rgba(60,255,130,0.3)', 1 - span(lt, 0.6, 1.0));
  const jx = TREM(t * 45) * 7 * (1 - span(lt, 0.6, 1.0)), lift = 26 + Math.abs(Math.sin(t * 38)) * 30 * (1 - span(lt, 0.7, 1.0));
  gBox(c, 360 + jx, 1180, 2.2, { t, lift, ang: -0.18 * u, lx: -40 * u });
  c.fillStyle = 'rgba(80,255,150,0.5)'; c.beginPath(); c.ellipse(360 + jx, 1180 - 118 * 2.2 + 0, 150, 26, 0, 0, TAU); c.fill();
  c.restore();
  c.fillStyle = 'rgba(30,150,80,' + (0.22 * (1 - span(lt, 0.1, 0.7))) + ')'; c.fillRect(0, 0, W, H);
}
function sLast2(c, t) {
  const lt = t - TL.cut[14], cam = camAt([[0, 0, 20, 0.1], [1.7, 0, -10, 0.35]], lt);
  view(c, cam, [{ d: 3, live: (c) => { c.fillStyle = '#3f4a35'; c.fillRect(-900, -900, 3000, 3200); } },
    { d: 0.1, live: (c, t) => { toon(c, Object.assign({}, G_GIRIJA, { x: 270, y: 1360, s: 2.5, pose: 'cover', t, eyes: 'sad', mouth: 'wobble', look: [0.3, 0.7], blink: false, tear: true, arms: [1.57, 2.05, 1.37, 2.37] })); } },
    { d: 0.5, live: (c, t) => { gTiffin(c, 600, 1130, 0.85, { t }); glow(c, 600, 1000, 260, 'rgba(60,255,130,0.34)', 0.7 + 0.3 * Math.sin(t * 8)); } }], t);
  darkness(c, 0.55, [{ x: 560, y: 1000, r: 420, k: 0.5 }, { x: 300, y: 760, r: 420, k: 0.45 }]); vignette(c, 0.6, 0.2, 0.7);
}
function sEnd(c, t) { c.fillStyle = '#04070a'; c.fillRect(0, 0, W, H); glow(c, W / 2, 680, 420, 'rgba(40,130,80,0.22)'); endCard(c, t); }
const SCENES = [sLid, sPale, sPhone, sBus, sFzCall, sCorr, sHandover, sSniff, sSay, sAsk, sTap, sHands, sCry2, sScare, sLast2, sEnd];
const CUTS = [{ t: 3.0, d: 0.001 }, { t: 5.1, d: 0.3, type: 'fade' }, { t: 8.8, d: 0.001 }, { t: 11.2, d: 0.3, type: 'fade' }, { t: 13.9, d: 0.001 }, { t: 16.2, d: 0.001 }, { t: 18.5, d: 0.001 }, { t: 21.1, d: 0.001 },
  { t: 24.1, d: 0.001 }, { t: 28.1, d: 0.3, type: 'fade' }, { t: 31.1, d: 0.001 }, { t: 32.5, d: 0.001 }, { t: 33.3, d: 0.001 }, { t: 34.4, d: 0.2, type: 'fade' }, { t: 36.1, d: 0.5, type: 'fade' }];

function explainer(ctx, t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none'; ctx.globalCompositeOperation = 'source-over';
  composite(ctx, t, SCENES, CUTS, (c) => { c.fillStyle = '#000'; c.fillRect(0, 0, W, H); });
  if (t >= TL.scare && t < TL.scare + 0.5) { const r = rng('gl' + Math.floor(t * 30)); for (let i = 0; i < 8; i++) { const y = r() * H, h = 10 + r() * 70; ctx.drawImage(ctx.canvas, 0, y, W, h, (r() - 0.5) * 90, y, W, h); } }
  ctx.setTransform(1, 0, 0, 1, 0, 0); vignette(ctx, 0.55, 0.3, 0.85); grain(ctx, t, 0.045);
  if (t >= TL.scare && t < TL.scare + 0.15) { ctx.fillStyle = '#fff'; ctx.globalAlpha = 0.7 * (1 - span(t, TL.scare, TL.scare + 0.15)); ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
  title(ctx, t); ruleChip(ctx, t); captions(ctx, t);
  const fb = span(t, TL.D - 0.4, TL.D); if (fb > 0) { ctx.fillStyle = '#000'; ctx.globalAlpha = fb; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
}

// =================================== SOUND SCORE ===================================
// Quiet on purpose: a low bed, tube-light hum, a phone, a night road and a crash far away, tap water, ONE scare.
function scoreSound(k) {
  k = gainKit(k, 1.7);
  const S = TL.scare;
  k.drone(0, S, { note: 'D2', gain: 0.4 }); k.drone(21.1, S, { note: 'A1', gain: 0.5 }); k.drone(S + 0.3, TL.D, { note: 'F1', gain: 0.8 });
  k.hiss(0, { color: 'pink', dur: S, filter: 'bandpass', ff: [[0, 320], [20, 520], [S, 380]], q: 0.6, gain: 0.03, a: 2, hold: S - 4, bus: 'amb' });            // room tone
  k.voice(0, { type: 'sawtooth', f: 100, dur: S - 0.2, gain: 0.006, filter: 'lowpass', ff: 300, soft: true });                                                   // tube-light hum
  for (let t = 3.2; t < 5.0; t += 1) k.play('tick', t, { f: 2800, gain: 0.18, soft: true });
  for (const t of [0.3, 0.36, 0.55]) k.voice(t, { f: [[0, 2400], [0.05, 1900]], dur: 0.2, gain: 0.05, a: 0.002, verb: 0.35 });                                       // the lid clinks shut
  SND.thud(k, 0.55, 0.7);
  for (let j = 0; j < 5; j++) k.voice(0.1 + j * 0.07, { f: 3300 + (j % 3) * 520, dur: 0.5, gain: 0.03 + j * 0.003, a: 0.002, verb: 0.4, pan: (j % 2 ? 0.3 : -0.3) });   // bangles
  for (const t of [5.55, 5.9]) { k.voice(t, { f: [[0, 800], [0.04, 700]], dur: 0.1, gain: 0.03, a: 0.002, soft: true }); }                                          // phone buzz
  k.voice(5.2, { type: 'sawtooth', f: 180, dur: 0.5, gain: 0.012, filter: 'lowpass', ff: 600, soft: true });
  k.hiss(8.8, { color: 'brown', dur: 1.5, filter: 'lowpass', ff: 300, gain: 0.08, a: 0.3, bus: 'amb' });                                                             // engine on the highway
  k.voice(10.15, { type: 'sawtooth', f: [[0, 420], [0.5, 400]], dur: 0.55, gain: 0.04, a: 0.01, filter: 'lowpass', ff: 900, verb: 0.3 });                           // a far horn
  SND.thud(k, 10.22, 1.0); k.hiss(10.22, { color: 'brown', dur: 0.7, filter: 'lowpass', ff: 700, gain: 0.12, a: 0.01, bus: 'amb' });                                  // the crash, muffled
  for (const t of [12.0, 12.08, 12.2]) k.play('click', t, { gain: 0.35 });
  k.voice(14.0, { f: [[0, 98], [3.5, 92]], dur: 4.2, gain: 0.03, a: 1.2, hold: 1.2, filter: 'lowpass', ff: 400, verb: 0.5 });
  for (let t = 14.4, i = 0; t < 16.0; i++) { SND.thud(k, t, 0.15); t += 0.5; }                                                                                        // her footsteps
  SND.thud(k, 17.2, 0.5); k.voice(17.22, { f: [[0, 2600], [0.05, 2100]], dur: 0.35, gain: 0.04, a: 0.002, verb: 0.35 });                                              // the tiffin changes hands
  k.hiss(19.0, { color: 'pink', dur: 1.8, filter: 'bandpass', ff: 3000, q: 0.7, gain: 0.025, a: 0.5, soft: true });                                                   // she sniffs
  k.voice(22.5, { type: 'sawtooth', f: [[0, 100], [1.5, 130]], dur: 1.6, gain: 0.012, a: 0.4, filter: 'lowpass', ff: 520, verb: 0.3 });
  k.hiss(28.1, { color: 'pink', dur: 3.0, filter: 'bandpass', ff: 2400, q: 0.5, gain: 0.05, a: 0.4, soft: true });                                                    // tap water running
  for (let t = 29.4; t < 30.4; t += 0.05) k.hiss(t, { dur: 0.03, filter: 'highpass', ff: 6500, gain: 0.015, soft: true });                                              // salt falling
  for (let t = 31.2; t < 32.4; t += 0.3) k.hiss(t, { color: 'pink', dur: 0.25, filter: 'bandpass', ff: 1200, q: 1, gain: 0.05, a: 0.05, soft: true });                  // scrubbing in water
  for (let t = 32.6; t < 33.3; t += 0.35) { k.voice(t, { f: [[0, 80], [0.1, 42]], dur: 0.22, gain: 0.12, soft: true }); k.voice(t + 0.17, { f: [[0, 70], [0.1, 38]], dur: 0.2, gain: 0.08, soft: true }); }   // heartbeat
  k.voice(S - 0.9, { type: 'sawtooth', f: [[0, 120], [0.8, 190], [0.9, 140]], dur: 0.95, gain: 0.015, a: 0.3, filter: 'bandpass', ff: 700, q: 6, verb: 0.4 });
  k.play('riser', S - 0.9, { dur: 0.85, gain: 0.14 });
  k.play('stamp', S, { gain: 0.9 }); k.play('boom', S, { gain: 0.8 }); k.play('glitch', S, { gain: 0.5 });
  k.voice(S, { type: 'sawtooth', f: [[0, 700], [0.1, 2200], [0.5, 1400]], dur: 0.6, gain: 0.1, a: 0.003, filter: 'bandpass', ff: 2200, q: 1.2, verb: 0.3 });
  for (let j = 0; j < 6; j++) k.voice(S + 0.1 + j * 0.09, { f: 3600 + (j % 3) * 300, dur: 0.6, gain: 0.03, a: 0.002, verb: 0.5, pan: 0 });                                       // bangles in the tin
  SND.chord(k, TL.cut[15] + 0.1, ['D3', 'F3', 'Ab3'], 0.6, 3.0); k.play('pop', TL.cut[15] + 1.0, { f: 800, gain: 0.5 });
}
