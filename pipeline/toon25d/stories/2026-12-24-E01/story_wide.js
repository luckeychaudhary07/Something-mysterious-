// =====================================================================================================
// WIDE (16:9, 1280x720 stage) version of Series E "Bhimpur Halt, 1:15", Part 1. Same beats/timings as story.js (end card dropped, D trimmed).
// Build: python3 pipeline/toon25d/build_page.py story_wide.js page.html --template pipeline/toon25d/horror-toon-2.5d-wide.html --sfx graveyard_wind,hit_drum --vo vo.mp3
// =====================================================================================================
const TL = { D: 41.6, cut: [0, 4.15, 9.4, 12.45, 15.4, 20.0, 22.55, 24.1, 26.3, 28.95, 32.5, 34.9, 37.1, 38.72, 39.95, 40.95], scare: 38.72, bell: 27.72 };
const TITLE = { t: [0.25, 3.3], l1: 'PART 1', l2: 'BHIMPUR HALT 1:15' };
const CAPS = [
  [0.24, 2.38, 'Teesre din *register* mein ek entry mili.'],
  [2.78, 3.55, 'Meri *likhawat* mein.'],
  [4.2, 5.4, 'Jo maine *likhi hi nahi thi.*'],
  [5.8, 6.55, '*Up 1:15.*'],
  [6.95, 7.86, '*212 yatri.*'],
  [8.25, 8.83, '*Ticket zero.*'],
  [9.53, 12.2, 'Teen din pehle main *Bhimpur Halt* pahuncha.'],
  [12.51, 13.26, 'Ghana *kohra.*'],
  [13.65, 15.29, 'Pehli raat. *Akele.*'],
  [15.47, 18.51, '*1:15* par ghanti bajegi.'],
  [18.91, 19.63, '*Uthna mat.*'],
  [20.03, 22.23, '*Hari laltain* mat dikhana.'],
  [22.63, 23.86, '*Ticket* mat bechna.'],
  [24.13, 25.94, 'Yahan raat ko koi *gaadi* nahi rukti.'],
  [26.34, 27.65, 'Phir *ghanti* kiske liye?'],
  [28.05, 28.78, '*Ghanti baji.*'],
  [28.96, 32.17, '*Yatrigan* kripya dhyan dein.'],
  [32.55, 34.71, '*Gaadi aa rahi hai.*'],
  [34.93, 36.65, 'Speaker saalon se *kharab* tha.'],
  [37.15, 38.24, 'Line par koi *batti* nahi.'],
  [38.63, 39.54, 'Phir bhi *seeti baji.*'],
];
const RULES = [];
const END = null;

// real sounds (library): one fog bed (twice, quiet) and the one scare hit
SAMPLE_CUES.push([9.3, 'graveyard_wind', { gain: 0.1, from: 0.8, dur: 8.0, fadeIn: 1.4, fadeOut: 1.8 }]);
SAMPLE_CUES.push([32.4, 'graveyard_wind', { gain: 0.09, from: 1.2, dur: 6.4, fadeIn: 1.4, fadeOut: 1.0 }]);
SAMPLE_CUES.push([TL.scare, 'hit_drum', { gain: 0.7, hitAt: 0.03 }]);

// ---------- cast ----------
const E_ARYAN = { jacket: '#44668f', pants: '#262b38', skin: '#d6a47e', hair: '#15101a', hairStyle: 'spiky', bag: false };
const E_RAM = { jacket: '#8a7a50', pants: '#4b4636', shawl: '#6e5f54', skin: '#b98a64', hair: '#e8e8ee', hairStyle: 'spiky', mustache: true, beard: true, bag: false };
const eTalk = (t, a, b) => (t >= a && t <= b && Math.sin(t * 14) > -0.25 ? 'o' : 'line');
const FY = 520, PT = 535, BASE = 507, IFL = 585;   // wide: exterior feet / platform top / structure base; interior floor line
const eHand = (s, a1, a2, x, y) => [x + (Math.sin(a1) * 46 + Math.sin(a1 + a2) * 42) * s, y - 178 * s + (Math.cos(a1) * 46 + Math.cos(a1 + a2) * 42) * s];

// ---------- kit pieces for this story (copied from story.js) ----------
function eLantern(c, x, y, s, t, o = {}) {      // x,y = top ring of the lantern
  const col = o.col || 'amber', glass = col === 'green' ? '#5af2a4' : col === 'red' ? '#ff5656' : '#ffd890';
  const gl = col === 'green' ? 'rgba(60,255,150,0.6)' : col === 'red' ? 'rgba(255,60,60,0.55)' : 'rgba(255,190,90,0.6)', fl = 0.85 + 0.15 * FL(t * 7 + (o.seed || 0)), a = o.a == null ? 1 : o.a;
  c.save(); c.globalAlpha *= a; c.translate(x, y); c.rotate(o.sw || 0); c.scale(s, s); c.lineJoin = c.lineCap = 'round';
  c.beginPath(); c.arc(0, 6, 13, PI, TAU); c.lineWidth = 5; c.strokeStyle = INK; c.stroke();
  c.beginPath(); c.roundRect(-24, 6, 48, 13, 4); inked(c, '#2a2630', 3);
  c.beginPath(); c.roundRect(-30, 19, 60, 88, 22); inked(c, glass, 3.5);
  c.fillStyle = 'rgba(255,255,255,0.25)'; c.beginPath(); c.roundRect(-22, 28, 9, 56, 5); c.fill();
  c.beginPath(); c.ellipse(0, 66, 8, 17 * fl, 0, 0, TAU); c.fillStyle = '#fff7d2'; c.fill();
  c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.moveTo(-30, 60); c.lineTo(30, 60); c.stroke();
  c.beginPath(); c.roundRect(-32, 104, 64, 16, 5); inked(c, '#2a2630', 3);
  if (a > 0.05) glow(c, 0, 66, 190, gl, fl * a);
  c.restore();
}
function eClock(c, x, y, r, hh, mm) {
  c.beginPath(); c.arc(x, y, r + 8, 0, TAU); inked(c, '#4a3a2a', 5); c.beginPath(); c.arc(x, y, r, 0, TAU); inked(c, '#e6dcc2', 4);
  c.strokeStyle = INK; c.lineWidth = 3; for (let i = 0; i < 12; i++) { const a = i * PI / 6; c.beginPath(); c.moveTo(x + Math.sin(a) * (r - 4), y - Math.cos(a) * (r - 4)); c.lineTo(x + Math.sin(a) * (r - (i % 3 ? 10 : 16)), y - Math.cos(a) * (r - (i % 3 ? 10 : 16))); c.stroke(); }
  const ha = (hh % 12 + mm / 60) / 12 * TAU, ma = mm / 60 * TAU; c.lineCap = 'round';
  c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.sin(ha) * r * 0.5, y - Math.cos(ha) * r * 0.5); c.stroke();
  c.lineWidth = 4; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.sin(ma) * r * 0.78, y - Math.cos(ma) * r * 0.78); c.stroke();
  c.beginPath(); c.arc(x, y, 5, 0, TAU); c.fillStyle = INK; c.fill();
}
function eHangBell(c, x, y, s, ang, t) {       // brass station bell on an iron bracket; (x,y) = hanging point
  c.save(); c.translate(x, y); c.scale(s, s); c.lineJoin = c.lineCap = 'round';
  c.beginPath(); c.moveTo(-110, -6); c.lineTo(-110, 14); c.lineTo(0, 14); c.lineTo(0, 0); c.lineTo(-96, -6); c.closePath(); inked(c, '#1f1b24', 3);
  c.beginPath(); c.moveTo(-100, 12); c.lineTo(-44, 50); c.lineTo(-40, 42); c.lineTo(-96, 6); c.closePath(); inked(c, '#1f1b24', 2.5);
  c.rotate(ang);
  c.beginPath(); c.roundRect(-6, 0, 12, 22, 4); inked(c, '#3a3036', 3);
  c.beginPath(); c.moveTo(-26, 22); c.bezierCurveTo(-28, 50, -52, 84, -66, 112); c.lineTo(66, 112); c.bezierCurveTo(52, 84, 28, 50, 26, 22); c.closePath(); inked(c, '#cd9a2e', 4);
  c.fillStyle = 'rgba(255,240,170,0.35)'; c.beginPath(); c.moveTo(-14, 30); c.bezierCurveTo(-18, 56, -34, 84, -44, 104); c.lineTo(-30, 104); c.bezierCurveTo(-24, 80, -8, 54, -4, 30); c.fill();
  c.beginPath(); c.ellipse(0, 112, 66, 10, 0, 0, TAU); inked(c, '#8a6418', 3.5);
  c.beginPath(); c.arc(0, 124 + Math.abs(Math.sin(ang * 3)) * 3, 11, 0, TAU); inked(c, '#4a3a1a', 3);
  c.strokeStyle = '#b9a98a'; c.lineWidth = 5; c.beginPath(); c.moveTo(0, 130); c.quadraticCurveTo(-8 + ang * 70, 230, 3 + ang * 120, 330); c.stroke();
  c.restore();
}
function eLeverFrame(c, x, base) {
  c.beginPath(); c.rect(x - 8, base - 170, 150, 170); inked(c, '#1a1620', 4);
  [['#c8302e', 0], ['#c8302e', 1], ['#e0b02a', 2]].forEach(([col, i]) => { const lx = x + 24 + i * 44; c.beginPath(); c.rect(lx - 6, base - 360, 12, 200); inked(c, '#2a2630', 3); c.beginPath(); c.roundRect(lx - 14, base - 392, 28, 40, 6); inked(c, col, 3); });
}
function eCalendar(c, x, y) {
  c.save(); c.translate(x, y); c.rotate(-0.07); c.beginPath(); c.rect(0, 0, 92, 128); inked(c, '#dcd0b0', 4); c.beginPath(); c.rect(0, 0, 92, 36); inked(c, '#b02a2a', 4);
  c.fillStyle = '#f4ecd8'; c.beginPath(); c.arc(46, 10, 6, 0, TAU); c.fill();
  c.strokeStyle = 'rgba(30,24,20,0.5)'; c.lineWidth = 2; for (let i = 1; i < 5; i++) { c.beginPath(); c.moveTo(6, 40 + i * 17); c.lineTo(86, 40 + i * 17); c.stroke(); } for (let j = 1; j < 6; j++) { c.beginPath(); c.moveTo(6 + j * 13, 42); c.lineTo(6 + j * 13, 122); c.stroke(); }
  c.restore();
}
function ePaleFace(c, x, y, s, t, o = {}) {
  c.save(); c.translate(x, y); c.scale(s, s); c.lineJoin = c.lineCap = 'round';
  c.beginPath(); c.moveTo(-70, -50); c.bezierCurveTo(-82, -110, 82, -110, 70, -50); c.lineTo(76, 40); c.bezierCurveTo(60, 120, -60, 120, -76, 40); c.closePath(); inked(c, o.skin || '#c3c8d2', 5);
  c.fillStyle = 'rgba(20,30,50,0.28)'; c.beginPath(); c.moveTo(20, -80); c.bezierCurveTo(70, -60, 90, 40, 40, 112); c.lineTo(76, 40); c.lineTo(70, -50); c.closePath(); c.fill();
  c.strokeStyle = '#0a0d14'; c.lineWidth = 7; for (let i = 0; i < 7; i++) { c.beginPath(); c.moveTo(-60 + i * 20, -92); c.quadraticCurveTo(-64 + i * 20 + BRZ(t + i) * 6, -50, -60 + i * 20 + BRZ(t * 1.2 + i) * 10, -10); c.stroke(); }
  [-30, 30].forEach((ex, k) => { c.beginPath(); c.ellipse(ex, -8, 17, 24 + Math.sin(t * 2 + k) * 1.5, 0, 0, TAU); inked(c, '#04060a', 3.5); });
  c.beginPath(); c.ellipse(0, 64, 17, 27 + Math.sin(t * 3) * 3, 0, 0, TAU); inked(c, '#020306', 4);
  c.restore();
}
// head-on dark locomotive with no head-lamp light, pale faces in the cab windows, number plate 212
function eTrainFront(c, cx, cy, s, t) {
  c.save(); c.translate(cx, cy); c.scale(s, s); c.lineJoin = c.lineCap = 'round';
  c.strokeStyle = 'rgba(8,10,16,0.9)'; c.lineWidth = 12; [[-110, -330], [110, 330]].forEach(([a, b]) => { c.beginPath(); c.moveTo(a * 0.2, 290); c.lineTo(a * 3.2, 1300); c.stroke(); });
  c.beginPath(); c.roundRect(-270, -380, 540, 680, 46); inked(c, '#131b2a', 6);
  c.fillStyle = 'rgba(80,100,130,0.16)'; c.beginPath(); c.roundRect(-250, -366, 80, 640, 30); c.fill();
  c.beginPath(); c.roundRect(-240, -350, 480, 70, 20); inked(c, '#131a26', 4);
  [-1, 1].forEach((sd, k) => { c.beginPath(); c.roundRect(sd * 128 - 100, -270, 200, 140, 18); inked(c, '#030509', 5); c.save(); c.beginPath(); c.roundRect(sd * 128 - 100, -270, 200, 140, 18); c.clip(); ePaleFace(c, sd * 128, -178, 0.78, t + k * 3); c.restore(); });
  c.beginPath(); c.arc(0, -30, 78, 0, TAU); inked(c, '#2a3548', 6); [0, 1, 2, 3, 4, 5, 6, 7].forEach((i) => { c.beginPath(); c.arc(Math.cos(i * PI / 4) * 70, -30 + Math.sin(i * PI / 4) * 70, 4, 0, TAU); inked(c, '#58647a', 2); }); c.beginPath(); c.arc(0, -30, 58, 0, TAU); inked(c, '#05070b', 4);
  c.strokeStyle = 'rgba(160,190,220,0.4)'; c.lineWidth = 3; c.beginPath(); c.moveTo(-30, -70); c.lineTo(-6, -30); c.lineTo(-22, 8); c.moveTo(-6, -30); c.lineTo(34, -40); c.stroke();
  c.beginPath(); c.roundRect(-90, 68, 180, 62, 8); inked(c, '#0a0b10', 4); txt(c, '212', 0, 114, { f: TITLE_F(46), c: '#e8e4d8', a: 'center' });
  c.beginPath(); c.roundRect(-310, 190, 620, 52, 8); inked(c, '#2a1c16', 5); [-220, 220].forEach((bx) => { c.beginPath(); c.arc(bx, 216, 34, 0, TAU); inked(c, '#4a4c56', 4); });
  c.beginPath(); c.moveTo(-200, 242); c.lineTo(-250, 330); c.lineTo(250, 330); c.lineTo(200, 242); c.closePath(); inked(c, '#12161f', 5);
  c.restore();
}
function eTrackArt(c, x0, x1, y) {
  c.fillStyle = lg(c, 0, y, 0, y + 190, [[0, '#2a2e3a'], [1, '#12141b']]); c.fillRect(x0, y, x1 - x0, 300);
  const R = rng('ebal'); c.fillStyle = 'rgba(255,255,255,0.07)'; for (let i = 0; i < (x1 - x0) / 5; i++) { c.beginPath(); c.ellipse(x0 + R() * (x1 - x0), y + 4 + R() * 180, 2 + R() * 4, 1.5 + R() * 2, 0, 0, TAU); c.fill(); }
  for (let x = x0; x < x1; x += 58) { c.beginPath(); c.moveTo(x + 10, y + 26); c.lineTo(x + 44, y + 26); c.lineTo(x + 32, y + 120); c.lineTo(x - 8, y + 120); c.closePath(); inked(c, '#3a2a22', 2.5); }
  c.beginPath(); c.rect(x0, y + 32, x1 - x0, 8); inked(c, '#59616f', 2.5); c.beginPath(); c.rect(x0, y + 94, x1 - x0, 14); inked(c, '#8e96a4', 3); c.fillStyle = 'rgba(255,255,255,0.3)'; c.fillRect(x0, y + 96, x1 - x0, 3);
}
function ePlatArt(c, x0, x1, top) {
  c.fillStyle = '#4a566b'; c.fillRect(x0, top - 30, x1 - x0, 30); c.fillStyle = '#323b4c'; c.fillRect(x0, top, x1 - x0, 62);
  c.strokeStyle = 'rgba(0,0,0,0.35)'; c.lineWidth = 3; for (let x = x0; x < x1; x += 70) { c.beginPath(); c.moveTo(x, top); c.lineTo(x, top + 62); c.stroke(); }
  c.fillStyle = INK; c.fillRect(x0, top - 2, x1 - x0, 5); c.fillRect(x0, top + 60, x1 - x0, 4); c.fillStyle = '#d6b032'; c.fillRect(x0, top - 20, x1 - x0, 6); c.fillStyle = 'rgba(255,255,255,0.06)'; c.fillRect(x0, top - 30, x1 - x0, 6);
}
function eRoomArt(c, x, base, w, h) {
  c.beginPath(); c.rect(x, base - h, w, h); inked(c, '#6a4540', 4);
  c.strokeStyle = 'rgba(0,0,0,0.22)'; c.lineWidth = 2; for (let y = base - h + 14; y < base; y += 26) { c.beginPath(); c.moveTo(x, y); c.lineTo(x + w, y); c.stroke(); }
  c.fillStyle = 'rgba(0,0,0,0.2)'; c.fillRect(x, base - 26, w, 26);
  const dx = x + 36; c.beginPath(); c.rect(dx, base - 176, 84, 176); inked(c, '#20150f', 4); c.strokeStyle = 'rgba(0,0,0,0.5)'; c.lineWidth = 3; for (let i = 1; i < 4; i++) { c.beginPath(); c.moveTo(dx + i * 21, base - 176); c.lineTo(dx + i * 21, base); c.stroke(); } c.beginPath(); c.arc(dx + 70, base - 86, 5, 0, TAU); c.fillStyle = '#c9a050'; c.fill();
  glow(c, x + 240, base - 120, 150, 'rgba(255,190,90,0.34)'); c.beginPath(); c.rect(x + 190, base - 176, 100, 100); inked(c, '#ffc064', 4); c.strokeStyle = INK; c.lineWidth = 4; [1, 2].forEach((i) => { c.beginPath(); c.moveTo(x + 190 + i * 33, base - 176); c.lineTo(x + 190 + i * 33, base - 76); c.stroke(); }); c.beginPath(); c.moveTo(x + 190, base - 126); c.lineTo(x + 290, base - 126); c.stroke();
  c.beginPath(); c.rect(x + 184, base - 72, 112, 10); inked(c, '#4a3a30', 3);
  c.beginPath(); c.rect(x + 336, base - 170, 72, 96); inked(c, '#150f0c', 4); c.strokeStyle = '#6a6672'; c.lineWidth = 3; for (let i = 1; i < 5; i++) { c.beginPath(); c.moveTo(x + 336 + i * 14, base - 170); c.lineTo(x + 336 + i * 14, base - 74); c.stroke(); }
  c.beginPath(); c.rect(x + 330, base - 214, 84, 32); inked(c, '#2a4a7a', 3); txt(c, 'TICKET', x + 372, base - 191, { f: TITLE_F(17), c: '#fff', a: 'center' });
  c.beginPath(); c.moveTo(x - 36, base - h + 6); c.lineTo(x - 6, base - h - 78); c.lineTo(x + w + 6, base - h - 78); c.lineTo(x + w + 36, base - h + 6); c.closePath(); inked(c, '#3b4756', 4);
  c.strokeStyle = 'rgba(0,0,0,0.28)'; c.lineWidth = 2.5; for (let i = x - 20; i < x + w + 30; i += 15) { c.beginPath(); c.moveTo(i, base - h - 74); c.lineTo(i - 3, base - h + 2); c.stroke(); }
  c.fillStyle = 'rgba(150,80,40,0.28)'; [[60, 30], [210, 50], [350, 24]].forEach(([a, b]) => { c.beginPath(); c.ellipse(x + a, base - h - 70 + b, 22, 8, 0.1, 0, TAU); c.fill(); });
}
function eBoardArt(c, x, base) {
  c.beginPath(); c.rect(x + 8, base - 420, 14, 420); inked(c, '#2a2630', 3); c.beginPath(); c.rect(x + 268, base - 420, 14, 420); inked(c, '#2a2630', 3);
  c.beginPath(); c.roundRect(x - 14, base - 476, 326, 80, 8); inked(c, '#d9b43a', 5); c.strokeStyle = INK; c.lineWidth = 4; c.strokeRect(x - 4, base - 466, 306, 60);
  txt(c, 'BHIMPUR HALT', x + 148, base - 422, { f: TITLE_F(36), c: '#1a1410', a: 'center' });
}
function eSignalArt(c, x, base) {
  c.beginPath(); c.rect(x - 9, base - 440, 18, 440); inked(c, '#25222d', 3); c.strokeStyle = 'rgba(0,0,0,0.5)'; c.lineWidth = 3; for (let y = base - 430; y < base - 20; y += 42) { c.beginPath(); c.moveTo(x - 9, y); c.lineTo(x + 9, y + 42); c.moveTo(x + 9, y); c.lineTo(x - 9, y + 42); c.stroke(); }
  c.beginPath(); c.rect(x - 4, base - 430, 128, 26); inked(c, '#8a2a2a', 3.5); c.fillStyle = '#e6e0d4'; c.fillRect(x + 54, base - 430, 22, 26); c.beginPath(); c.rect(x - 22, base - 360, 44, 52); inked(c, '#0c0a10', 3);
}
function eTimetable(c, x, base) {
  c.beginPath(); c.rect(x + 8, base - 190, 10, 190); inked(c, '#2a2630', 3); c.beginPath(); c.rect(x + 150, base - 190, 10, 190); inked(c, '#2a2630', 3);
  c.beginPath(); c.roundRect(x - 12, base - 250, 192, 124, 6); inked(c, '#1e3a5a', 4); c.strokeStyle = '#e6e0d4'; c.lineWidth = 2; c.strokeRect(x - 4, base - 242, 176, 108);
  txt(c, 'TRAIN TIMES', x + 84, base - 214, { f: TITLE_F(15), c: '#e6e0d4', a: 'center' }); txt(c, 'UP 05:10', x + 84, base - 184, { f: MONO(16), c: '#f0d890', a: 'center' }); txt(c, 'DN 21:35', x + 84, base - 162, { f: MONO(16), c: '#f0d890', a: 'center' });
  txt(c, 'RAAT:  KOI NAHI', x + 84, base - 138, { f: MONO(14), c: '#ff9a8a', a: 'center' });
}
function eTrees(c, x0, x1, base, seed, col) { const R = rng(seed); for (let x = x0 + 80; x < x1; x += 160 + R() * 240) deadTreeArt(c, x, base, 300 + R() * 240, col, seed + Math.floor(x), 12 + R() * 8); }
function ePole(c, x, base, h) { c.beginPath(); c.rect(x - 7, base - h, 14, h); inked(c, '#1a1a22', 3); c.beginPath(); c.rect(x - 60, base - h + 14, 120, 10); inked(c, '#1a1a22', 3); }
function eDesk(c, t) {
  c.beginPath(); c.rect(100, 822, 520, 26); inked(c, '#6a4a34', 4); c.beginPath(); c.rect(114, 848, 492, 140); inked(c, '#4a3224', 4);
  c.strokeStyle = 'rgba(0,0,0,0.4)'; c.lineWidth = 3; [0, 1].forEach((i) => { c.beginPath(); c.rect(130 + i * 240, 866, 220, 90); c.stroke(); c.beginPath(); c.arc(240 + i * 240, 910, 6, 0, TAU); c.fillStyle = '#c9a050'; c.fill(); });
  c.beginPath(); c.moveTo(220, 820); c.lineTo(470, 820); c.lineTo(500, 790); c.lineTo(250, 790); c.closePath(); inked(c, '#d9ceb2', 3.5);   // the open register (seen from the front)
  c.strokeStyle = 'rgba(40,50,80,0.55)'; c.lineWidth = 2; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(250 + i * 8, 800 + i * 5); c.lineTo(480 + i * 6, 800 + i * 5); c.stroke(); }
  c.beginPath(); c.roundRect(540, 790, 36, 32, 8); inked(c, '#cfd6e0', 3);
}
function eSpeaker(c, x, y, s, t, o = {}) {      // rusty horn loudspeaker, (x,y) = the mounting pole top; horn points right
  c.save(); c.translate(x, y); c.scale(s, s); c.lineJoin = c.lineCap = 'round';
  c.beginPath(); c.moveTo(-70, 0); c.lineTo(6, 0); c.lineTo(6, 70); c.lineTo(-70, 70); c.closePath(); inked(c, '#4a4046', 3.5); c.beginPath(); c.rect(-10, 64, 20, o.pole || 560); inked(c, '#2b2833', 3.5);
  c.beginPath(); c.roundRect(-120, 8, 56, 54, 8); inked(c, '#3a3036', 3.5);
  c.beginPath(); c.moveTo(6, 10); c.lineTo(190, -70); c.lineTo(190, 150); c.lineTo(6, 60); c.closePath(); inked(c, '#7a5238', 4);
  c.fillStyle = 'rgba(150,80,40,0.45)'; [[40, 18, 18], [110, 70, 24], [150, -6, 14], [80, 110, 12]].forEach(([a, b, r]) => { c.beginPath(); c.ellipse(a, b, r, r * 0.55, 0.3, 0, TAU); c.fill(); });
  c.beginPath(); c.ellipse(190, 40, 22, 110, 0, 0, TAU); inked(c, '#1a1216', 4); c.beginPath(); c.ellipse(190, 40, 12, 80, 0, 0, TAU); c.fillStyle = '#070508'; c.fill();
  c.strokeStyle = 'rgba(220,220,230,0.45)'; c.lineWidth = 1.5; [[20, 20, 150, -60], [20, 55, 150, 140], [80, 30, 170, 130], [60, 5, 170, -40]].forEach(([a, b, d, e]) => { c.beginPath(); c.moveTo(a, b); c.quadraticCurveTo((a + d) / 2, (b + e) / 2 + 12, d, e); c.stroke(); });
  c.strokeStyle = INK; c.lineWidth = 5; const sw = Math.sin(t * 1.4) * 8 * (o.sway == null ? 1 : o.sway); c.beginPath(); c.moveTo(-100, 62); c.bezierCurveTo(-120, 130, -90 + sw, 190, -112 + sw * 1.4, 270); c.stroke(); c.strokeStyle = '#8a6a30'; c.lineWidth = 2.5; c.stroke(); c.beginPath(); c.arc(-112 + sw * 1.4, 274, 6, 0, TAU); c.fillStyle = '#c9a050'; c.fill();
  c.restore();
}

// ---------- WIDE sets ----------
function eTreesW(c, x0, x1, base, seed, col) { const R = rng(seed); for (let x = x0 + 80; x < x1; x += 140 + R() * 220) deadTreeArt(c, x, base, 150 + R() * 130, col, seed + Math.floor(x), 8 + R() * 6); }
const EW_SKY = { d: 10, cache: ['ew_sky', -900, -400, 2300, 700, (c) => skyArt(c, -900, -400, 2300, 700, { top: '#05080f', bot: '#1d2a3c', moon: [1020, 110, 40], stars: 150, seed: 'ewsky', horizon: 520 })] };
const EW_FAR = { d: 5, cache: ['ew_far', -1000, 150, 2600, 800, (c) => { hillsArt(c, -1000, 2600, 440, 60, '#0a111c', 'ewfar'); eTreesW(c, -1000, 2600, 470, 'ewfT', '#070d17'); hillsArt(c, -1000, 2600, 505, 30, '#0e1724', 'ewfar2'); }] };
const EW_MID = { d: 2.6, cache: ['ew_mid', -1200, 150, 2800, 560, (c) => { for (let x = -700; x < 2600; x += 520) ePole(c, x, 520, 300); c.strokeStyle = 'rgba(8,10,16,0.9)'; c.lineWidth = 3; for (let k = 0; k < 3; k++) { c.beginPath(); c.moveTo(-1220, 238 + k * 18); for (let x = -1220; x < 2600; x += 520) c.quadraticCurveTo(x + 260, 282 + k * 18, x + 520, 238 + k * 18); c.stroke(); } }] };
const EW_ROOM = { d: 1.1, cache: ['ew_room', -500, 100, 2300, 620, (c) => {
  eRoomArt(c, 470, BASE, 440, 250); eTimetable(c, 1000, BASE);
  c.save(); c.translate(1290, BASE); c.scale(0.8, 0.8); eSignalArt(c, 0, 0); c.restore();
  lampArt(c, 330, BASE, 300); lampArt(c, 1500, BASE, 300);
  c.save(); c.translate(-100, BASE); c.scale(0.85, 0.85); eBoardArt(c, 0, 0); c.restore();
}], live: (c, t) => { lampGlow(c, 330, BASE, t, 300, 1); lampGlow(c, 1500, BASE, t, 300, 2); } };
const EW_PLAT = (chars) => ({ d: 0.9, cache: ['ew_plat', -900, 440, 2600, 700, (c) => ePlatArt(c, -900, 2600, PT)], live: chars });
const EW_TRACK = { d: 0.55, cache: ['ew_track', -1400, 560, 3000, 900, (c) => eTrackArt(c, -1400, 3000, 598)] };
const eFg = (seed, a) => ({ d: -0.15, live: (c, t) => fog(c, t, 470, 200, a, seed) });
const eLight = (cam, d, px, py, r, k) => { const [sx, sy] = toScreen(cam, d, px, py); return { x: sx, y: sy, r, k }; };
const eGlass = (() => { let L = null; return () => L || (L = CM.layer(W, H)); })();

// ---------- interior: the station office (wide) ----------
const IWIN = { x: 60, y: 520, w: 200, h: 230 };       // in the -355 shifted space -> screen y 165..395
function eInnerWallW(c) {
  c.save(); c.translate(0, -355);
  roomWallArt(c, -500, 1800, IWIN, { wall: '#34413f', wainscot: '#232d2c', floor: '#3a2d27' });
  c.fillStyle = 'rgba(0,0,0,0.14)'; [[470, 600, 60, 120], [760, 640, 90, 70], [1130, 830, 60, 90]].forEach(([a, b, w, h]) => { c.beginPath(); c.ellipse(a, b, w, h / 2, 0.3, 0, TAU); c.fill(); });
  c.save(); c.translate(480, 0);
  c.beginPath(); c.rect(500, 470, 250, 330); inked(c, '#150f0c', 4); c.strokeStyle = '#6a6672'; c.lineWidth = 4; for (let i = 1; i < 9; i++) { c.beginPath(); c.moveTo(500 + i * 27.7, 470); c.lineTo(500 + i * 27.7, 800); c.stroke(); }
  c.beginPath(); c.rect(480, 796, 290, 22); inked(c, '#5a4030', 4); c.beginPath(); c.rect(480, 818, 290, 124); inked(c, '#46332a', 4);
  c.beginPath(); c.roundRect(500, 410, 250, 44, 6); inked(c, '#2a4a7a', 4); txt(c, 'TICKET  WINDOW', 625, 441, { f: TITLE_F(24), c: '#fff', a: 'center' });
  c.restore();
  eCalendar(c, 300, 545);
  c.restore();
}
const EW_INWALL = { d: 1.2, cache: ['ew_inwall', -500, -100, 1800, 760, eInnerWallW] };
const EW_OUT = { d: 4, live: (c) => { const g = lg(c, 0, 100, 0, 460, [[0, 'rgba(16,26,40,1)'], [1, 'rgba(60,78,100,1)']]); c.fillStyle = g; c.fillRect(-60, 100, 420, 360); } };
const eDeskW = (c, t) => { c.save(); c.translate(200, -355); eDesk(c, t); c.restore(); };
const eIClock = (hh, mm, r = 46) => ({ d: 1.15, live: (c, t) => eClock(c, 655, 215, r, hh, mm) });

// ---------- scenes ----------
function sOffice(c, t) {
  const lt = t - TL.cut[0], cam = camAt([[0, -30, -10, 0.0], [4.15, 40, 8, 0.16]], lt);
  view(c, cam, [EW_SKY, EW_OUT, EW_INWALL, eIClock(1, 32),
    { d: 0.9, live: (c, t) => { toon(c, Object.assign({}, E_ARYAN, { x: 480, y: IFL, s: 1.25, pose: 'look', t, eyes: 'wide', mouth: 'line', look: [0.7, 0.8], blink: false, arms: [0.9, -0.3, 0.7, -0.2], sweat: lt > 2 })); eDeskW(c, t); eLantern(c, 770, 360, 0.8, t); } },
    { d: 0.7, live: (c, t) => { fog(c, t, 520, 160, 0.12, 4); } }], t);
  darkness(c, 0.5, [eLight(cam, 0.9, 770, 420, 560, 0.85), eLight(cam, 1.2, 160, 280, 260, 0.35)]); vignette(c, 0.4, 0.25, 0.75);
}
function sRegister(c, t) {
  const lt = t - TL.cut[1], cam = camAt([[0, 0, -10, 0.0], [5.25, 10, 14, 0.08]], lt), t0 = TL.cut[1];
  view(c, cam, [{ d: 3, live: (c) => { c.fillStyle = '#1a120e'; c.fillRect(-300, -200, 1900, 1100); } },
    { d: 0.8, live: (c, t) => {
      c.beginPath(); c.roundRect(90, 70, 1100, 550, 16); inked(c, '#3a2a22', 5);
      [110, 650].forEach((px) => { c.beginPath(); c.roundRect(px, 88, 520, 514, 8); inked(c, '#d9ceb2', 3.5); });
      c.fillStyle = lg(c, 600, 0, 700, 0, [[0, 'rgba(60,40,20,0)'], [0.5, 'rgba(60,40,20,0.35)'], [1, 'rgba(60,40,20,0)']]); c.fillRect(600, 88, 100, 514);
      c.strokeStyle = 'rgba(60,70,110,0.35)'; c.lineWidth = 2; for (let y = 215; y < 590; y += 55) { c.beginPath(); c.moveTo(122, y); c.lineTo(618, y); c.moveTo(662, y); c.lineTo(1158, y); c.stroke(); }
      const cols = [[130, 'TRAIN'], [330, 'TIME'], [680, 'YATRI'], [900, 'TICKET']]; cols.forEach(([x, s]) => txt(c, s, x, 195, { f: MONO(18, 800), c: 'rgba(60,40,30,0.7)' }));
      c.strokeStyle = 'rgba(60,40,30,0.5)'; c.lineWidth = 3; [[300, 170, 300, 590], [660, 170, 660, 590], [870, 170, 870, 590]].forEach(([a, b, d1, e1]) => { c.beginPath(); c.moveTo(a, b); c.lineTo(d1, e1); c.stroke(); });
      txt(c, 'DUTY: ARYAN K.', 130, 142, { f: TITLE_F(26), c: '#16224a' });
      [['DN 21:35', '21:36', '09', '09', 255], ['UP 05:10', '05:12', '14', '14', 310], ['DN 21:35', '21:35', '11', '11', 365]].forEach(([a, b, d1, e1, y]) => { [[130, a], [330, b], [680, d1], [900, e1]].forEach(([x, s]) => txt(c, s, x, y, { f: MONO(24, 700), c: 'rgba(40,52,100,0.65)' })); });
      const Y = 500, rev = (t0r, t1r) => ez.out3(span(t, t0r, t1r)), reveal = (x, w, p, fn) => { if (p <= 0) return; c.save(); c.beginPath(); c.rect(x - 6, Y - 54, w * p + 6, 84); c.clip(); fn(); c.restore(); };
      const ink = '#0a1648', f1 = TITLE_F(50);
      reveal(120, 300, rev(5.75, 6.5), () => { txt(c, 'UP  1:15', 130, Y, { f: f1, c: ink, st: 'rgba(10,20,80,0.35)', sw: 3 }); });
      reveal(670, 230, rev(6.9, 7.8), () => { txt(c, '212', 680, Y, { f: f1, c: ink, st: 'rgba(10,20,80,0.35)', sw: 3 }); txt(c, 'YATRI', 790, Y - 2, { f: TITLE_F(24), c: ink }); });
      reveal(890, 200, rev(8.2, 8.8), () => { txt(c, 'ZERO', 900, Y, { f: TITLE_F(44), c: '#a0121c', st: 'rgba(120,10,20,0.35)', sw: 3 }); });
      c.strokeStyle = 'rgba(160,18,28,0.75)'; c.lineWidth = 5; c.beginPath(); c.moveTo(122, Y + 16); c.lineTo(122 + 1030 * rev(5.75, 8.8), Y + 20); c.stroke();
      const pp = clamp((t - 5.75) / 3.05), px = 130 + 960 * ez.inout3(pp), py = Y - 54 + Math.sin(t * 9) * 5 + (pp > 0 && pp < 1 ? 0 : 40);
      c.save(); c.translate(px, py); c.rotate(0.9); c.globalAlpha = span(t, 5.3, 5.7) * (1 - span(t, 9.0, 9.3)); c.beginPath(); c.roundRect(-8, -130, 16, 120, 6); inked(c, '#5a3a22', 3.5); c.beginPath(); c.moveTo(-8, -10); c.lineTo(8, -10); c.lineTo(0, 22); c.closePath(); inked(c, '#9aa0aa', 3); c.restore();
    } },
    { d: -0.1, live: (c, t) => { fog(c, t, 300, 300, 0.1, 6); } }], t);
  darkness(c, 0.52, [eLight(cam, 0.8, 640, 330, 800, 0.9)]); vignette(c, 0.5, 0.25, 0.75);
  hud(c, 'MERI LIKHAWAT  (ARYAN K.)', 90, 22, { col: '#ffd23f', alpha: span(lt, 0.3, 0.6) * (1 - span(t, 5.6, 5.9)) });
}
function sArrive(c, t) {
  const lt = t - TL.cut[2], px = 100 + 140 * lt, cam = camAt([[0, 0, 0, 0], [3.05, 0, -6, 0.05]], lt); cam.x = (px - 380) * 1.9 + HAND(t) * 5;
  view(c, cam, [EW_SKY, EW_FAR, EW_MID, EW_ROOM, EW_PLAT((c, t) => { toon(c, Object.assign({}, E_ARYAN, { x: px, y: FY, s: 1.15, pose: 'walk', ph: px * 0.055, t, look: [0.5, 0], bag: '#5a4a3a' })); }), EW_TRACK, eFg(2, 0.2)], t);
  darkness(c, 0.4, [eLight(cam, 1.1, 379, 240, 520, 0.8), eLight(cam, 1.1, 1549, 240, 420, 0.6), eLight(cam, 0.9, px + 60, 440, 300, 0.45)]); vignette(c, 0.35, 0.25, 0.75);
  hud(c, '3 DIN PEHLE  -  BHIMPUR HALT', 36, 28, { col: '#7ad7ff', alpha: span(lt, 0.2, 0.5) });
}
function sNight(c, t) {
  const lt = t - TL.cut[3], cam = camAt([[0, 120, -30, 0.3], [2.95, 0, 0, 0.0]], lt), X = 400;
  view(c, cam, [EW_SKY, EW_FAR, EW_MID, EW_ROOM, EW_PLAT((c, t) => { const ar = [0.5, 0.55, 0.1, 0.3], [lx, ly] = eHand(1.15, ar[0], ar[1], X, FY); toon(c, Object.assign({}, E_ARYAN, { x: X, y: FY, s: 1.15, pose: 'idle', arms: ar, t, eyes: 'scared', mouth: 'line', look: [0.4, -0.2], bag: '#5a4a3a', sweat: true })); eLantern(c, lx, ly + 4, 0.6, t, { sw: HAND(t) * 0.05 }); }), EW_TRACK, eFg(3, 0.3)], t);
  darkness(c, 0.58, [eLight(cam, 0.9, X + 60, 400, 420, 0.9), eLight(cam, 1.1, 379, 240, 380, 0.45)]); vignette(c, 0.45, 0.25, 0.75);
  hud(c, 'PEHLI RAAT  -  11:40 PM', 36, 28, { col: '#ffd23f', alpha: span(lt, 0.2, 0.5) });
}
function eRamArms(t) { return t < 18.85 ? [2.45, 0.05, 0.1, 0.3] : [1.5 + 0.1 * Math.sin((t - 18.85) * 6), 0.1, 0.1, 0.3]; }
function sRule(c, t) {
  const lt = t - TL.cut[4], cam = camAt([[0, 50, 0, 0.0], [4.6, -70, -6, 0.2]], lt);
  view(c, cam, [EW_SKY, EW_OUT, EW_INWALL, eIClock(1, 15, 54),
    { d: 0.9, live: (c, t) => {
      toon(c, Object.assign({}, E_RAM, { x: 470, y: IFL, s: 1.3, pose: 'point', t, eyes: 'normal', mouth: eTalk(t, 15.5, 23.9), look: [0.7, -0.3], arms: eRamArms(t) }));
      toon(c, Object.assign({}, E_ARYAN, { x: 840, y: IFL, s: 1.3, f: -1, pose: 'idle', t, eyes: 'wide', mouth: 'line', look: [0.6, -0.1], bag: false, sweat: true }));
    } }], t);
  darkness(c, 0.5, [eLight(cam, 1.15, 655, 215, 380, 0.4), eLight(cam, 0.9, 640, 420, 700, 0.7)]); vignette(c, 0.4, 0.25, 0.75);
  hud(c, 'NIYAM  -  UTHNA MAT', 40, 28, { col: '#ffd23f', alpha: span(t, 18.9, 19.15) * (1 - span(t, 19.8, 20.0)) });
}
function sLantern(c, t) {
  const lt = t - TL.cut[5], cam = camAt([[0, 30, 0, 0.0], [2.55, -10, 6, 0.1]], lt), s = 2.0, X = 400, Y = 640;
  const pull = ez.inout3(span(t, 21.45, 21.95)), a1 = lerp(1.45, 0.35, pull), a2 = lerp(0.1, 1.9, pull), [hx, hy] = eHand(s, a1, a2, X, Y);
  view(c, cam, [{ d: 3, live: (c) => { c.fillStyle = '#16201f'; c.fillRect(-300, -200, 1900, 800); c.fillStyle = '#10171a'; c.fillRect(-300, 590, 1900, 400); c.fillStyle = INK; c.fillRect(-300, 586, 1900, 5); } },
    { d: 0.3, live: (c, t) => toon(c, Object.assign({}, E_ARYAN, { x: 1020, y: 590, s: 1.2, f: -1, pose: 'look', t, eyes: 'scared', mouth: 'line', look: [-0.6, 0], bag: false, sweat: true })) },
    { d: 0.1, live: (c, t) => {
      toon(c, Object.assign({}, E_RAM, { x: X, y: Y, s, pose: 'torch', t, eyes: 'scared', mouth: eTalk(t, 20.0, 22.3), look: [0.6, 0.2], arms: [a1, a2, 0.1, 0.3], sweat: true }));
      eLantern(c, hx, hy + 6, 1.4, t, { col: 'green', sw: HAND(t) * 0.04, a: 1 - span(t, 21.7, 22.0) });
      if (pull > 0.5) { c.beginPath(); c.moveTo(X - 80, Y - 352); c.quadraticCurveTo(X + 48, Y - 304, hx + 72, Y - 336); c.lineTo(hx + 80, Y - 112); c.lineTo(X - 72, Y - 96); c.closePath(); c.globalAlpha = span(t, 21.7, 21.95); inked(c, '#6e5f54', 4); c.globalAlpha = 1; }
    } }], t);
  c.fillStyle = 'rgba(40,255,150,' + 0.1 * (1 - span(t, 21.7, 22.0)) + ')'; c.fillRect(0, 0, W, H);
  darkness(c, 0.58, [{ x: hx, y: hy + 60, r: 520, k: 0.6 * (1 - span(t, 21.7, 22.0)) + 0.1 }]); vignette(c, 0.5, 0.2, 0.7);
}
function sTicket(c, t) {
  const lt = t - TL.cut[6], cam = camAt([[0, 0, 0, 0.0], [1.55, 14, -6, 0.08]], lt), push = ez.inout3(span(t, 22.75, 23.3));
  const RX = 250, RY = 130, CW = 112, CH = 124, OPEN = { r: 1, k: 2 };
  view(c, cam, [{ d: 3, live: (c) => { c.fillStyle = '#1c1511'; c.fillRect(-300, -200, 1900, 1100); } },
    { d: 0.7, live: (c, t) => {
      c.beginPath(); c.roundRect(RX - 30, RY - 30, 6 * CW + 60, 3 * CH + 60, 14); inked(c, '#5a3d2a', 5);
      for (let r = 0; r < 3; r++) for (let k = 0; k < 6; k++) { const x = RX + k * CW, y = RY + r * CH, open = (r === OPEN.r && k === OPEN.k) ? 52 * (1 - push) : 0; c.beginPath(); c.roundRect(x, y, 104, 96, 6); inked(c, open ? '#3a281c' : '#6a4a34', 3.5); c.beginPath(); c.roundRect(x + 34, y + 36, 36, 12, 5); inked(c, '#c9a050', 2.5); c.fillStyle = 'rgba(0,0,0,0.25)'; c.fillRect(x + 6, y + 8, 92, 14); txt(c, String(1 + r * 6 + k).padStart(2, '0'), x + 14, y + 22, { f: MONO(12), c: '#e8d8a8' });
        if (open > 1) { c.beginPath(); c.roundRect(x, y + 96, 104, open, 4); inked(c, '#7a5a3e', 3); for (let i = 0; i < 4; i++) { c.beginPath(); c.rect(x + 10 + i * 5, y + 96 - 8 - i * 3, 70, 10); inked(c, i % 2 ? '#f0e6c8' : '#ece0bc', 2); } txt(c, 'BHIMPUR', x + 30, y + 100 + open * 0.55, { f: MONO(11), c: '#222', a: 'left' }); } }
    } },
    { d: 0.3, live: (c, t) => { const cx = RX + OPEN.k * CW + 52, cy = RY + OPEN.r * CH + 48, ex = cx + 162, ey = cy - 36, hx = lerp(ex + 350, ex, push), hy = lerp(ey + 20, ey, push); c.save(); handArt(c, hx, hy, 1.15, { rot: -PI / 2 - 0.15, sleeve: '#8a7a50', skin: '#b98a64', wound: false }); c.restore(); } }], t);
  darkness(c, 0.5, [{ x: 640, y: 300, r: 780, k: 0.7 }]); vignette(c, 0.5, 0.2, 0.7);
}
function sTracks(c, t) {
  const lt = t - TL.cut[7], cam = camAt([[0, 240, 0, 0.0], [2.2, 40, -8, 0.08]], lt);
  view(c, cam, [EW_SKY, EW_FAR, EW_MID, EW_ROOM, EW_PLAT((c, t) => { toon(c, Object.assign({}, E_ARYAN, { x: 880, y: FY, s: 1.15, pose: 'look', t, eyes: 'normal', mouth: 'line', look: [0.5, 0], bag: '#5a4a3a' })); }), EW_TRACK, eFg(5, 0.34)], t);
  darkness(c, 0.5, [eLight(cam, 1.1, 379, 240, 460, 0.7), eLight(cam, 1.1, 1090, 330, 420, 0.5), eLight(cam, 0.9, 900, 400, 340, 0.5)]); vignette(c, 0.4, 0.25, 0.75);
}
function sBell(c, t) {
  const lt = t - TL.cut[8], cam = camAt([[0, 30, 0, 0.0], [2.65, -10, -8, 0.1]], lt), u = t - TL.bell, ang = u > 0 ? 0.55 * Math.exp(-u * 1.4) * Math.sin(u * 8.5) : 0;
  view(c, cam, [EW_SKY, EW_OUT, EW_INWALL, eIClock(1, 15, 54),
    { d: 1.0, live: (c, t) => { eHangBell(c, 840, 70, 1.0, ang, t); } },
    { d: 0.9, live: (c, t) => { toon(c, Object.assign({}, E_ARYAN, { x: 480, y: IFL, s: 1.3, pose: 'look', t, eyes: u > -0.05 ? 'scared' : 'wide', mouth: u > 0 ? 'o' : 'line', look: [0.8, -0.5], bag: false, sweat: true })); if (u > 0 && u < 1.0) { waves(c, 840, 190, t, TL.bell, TL.bell + 0.9, 1); } } }], t);
  darkness(c, 0.5, [eLight(cam, 1.15, 655, 215, 320, 0.45), eLight(cam, 0.9, 520, 380, 600, 0.6)]); vignette(c, 0.4, 0.25, 0.75);
  hud(c, '1:15 AM', 40, 28, { col: '#ff6b6b', alpha: span(t, 27.2, 27.5) });
}
function sPA(c, t) {
  const lt = t - TL.cut[9], cam = camAt([[0, -30, 0, 0.0], [3.55, 40, -10, 0.1]], lt);
  view(c, cam, [EW_SKY, EW_FAR, EW_MID, EW_ROOM,
    EW_PLAT((c, t) => { toon(c, Object.assign({}, E_ARYAN, { x: 800, y: FY, s: 1.2, f: -1, pose: 'look', t, eyes: 'wide', mouth: 'line', look: [0.7, -0.9], bag: false, sweat: true })); eSpeaker(c, 360, 130, 0.85, t, { pole: 380 }); waves(c, 545, 165, t, 29.1, 32.2, 1); waves(c, 552, 165, t + 0.4, 29.3, 32.2, 1); }), EW_TRACK, eFg(6, 0.28)], t);
  darkness(c, 0.55, [eLight(cam, 1.1, 379, 240, 420, 0.6), eLight(cam, 0.9, 650, 300, 520, 0.5)]); vignette(c, 0.45, 0.25, 0.75);
  hud(c, 'ANNOUNCEMENT', 36, 28, { col: '#ffd23f', alpha: span(lt, 0.3, 0.6) * (1 - span(lt, 3.0, 3.4)) });
}
function sWindow(c, t) {
  const lt = t - TL.cut[10], cam = camAt([[0, 0, 0, 0.0], [2.4, 6, -4, 0.06]], lt), wipe = ez.out3(span(lt, 0.2, 1.1));
  const WIN = { x: 340, y: 40, w: 600, h: 370 };
  view(c, cam, [EW_SKY, EW_FAR, EW_MID, { d: 2.0, live: (c, t) => { c.save(); c.translate(0, -170); ePlatArt(c, -900, 2200, 520); eTrackArt(c, -900, 2200, 584); eSignalArt(c, 760, 520); c.restore(); } }, eFg(7, 0.3),
    { d: 1.0, cache: ['ew_winwall', -500, -100, 1800, 760, (c) => { c.save(); c.translate(0, -355); roomWallArt(c, -500, 1800, { x: WIN.x, y: WIN.y + 355, w: WIN.w, h: WIN.h }, { wall: '#34413f', wainscot: '#232d2c', floor: '#3a2d27' }); c.restore(); }] },
    { d: 0.9, live: (c, t) => { c.fillStyle = 'rgba(190,210,225,0.32)'; c.fillRect(WIN.x, WIN.y, WIN.w, WIN.h); } }], t);
  const G = eGlass(); const x = G.getContext('2d'); x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, W, H); x.fillStyle = 'rgba(205,220,232,0.5)'; x.fillRect(0, 0, W, H);
  x.fillStyle = 'rgba(255,255,255,0.35)'; const R = rng('drops'); for (let i = 0; i < 70; i++) { x.beginPath(); x.ellipse(R() * W, R() * H, 2 + R() * 3, 4 + R() * 9, 0, 0, TAU); x.fill(); }
  x.globalCompositeOperation = 'destination-out'; const wx = lerp(520, 660, wipe), wy = lerp(300, 220, wipe), g2 = x.createRadialGradient(wx, wy, 0, wx, wy, 230 * wipe + 10); g2.addColorStop(0, 'rgba(0,0,0,1)'); g2.addColorStop(0.8, 'rgba(0,0,0,0.95)'); g2.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g2; x.beginPath(); x.arc(wx, wy, 230 * wipe + 10, 0, TAU); x.fill();
  c.save(); c.globalAlpha = 0.9; c.beginPath(); c.rect(WIN.x - cam.x * 0.5, WIN.y, WIN.w, WIN.h); c.clip(); c.drawImage(G, 0, 0); c.restore();
  if (lt < 1.2) handArt(c, wx + 20, wy + 170, 0.7, { rot: 0.3 + Math.sin(lt * 14) * 0.15, sleeve: E_ARYAN.jacket, skin: E_ARYAN.skin, wound: false });
  toon(c, Object.assign({}, E_ARYAN, { x: 1110, y: IFL, s: 1.25, f: -1, pose: 'look', t, eyes: 'wide', mouth: 'line', look: [-0.8, -0.2], bag: false, sweat: true }));
  darkness(c, 0.5, [{ x: 640, y: 260, r: 620, k: 0.5 }]); vignette(c, 0.5, 0.25, 0.75);
}
function sSpeaker(c, t) {
  const lt = t - TL.cut[11], cam = camAt([[0, 30, 6, 0.0], [2.2, -10, -6, 0.14]], lt);
  view(c, cam, [{ d: 6, live: (c) => { c.fillStyle = lg(c, 0, 0, 0, 720, [[0, '#0a0f18'], [1, '#18222f']]); c.fillRect(-300, -300, 1900, 1300); } },
    { d: 0.6, live: (c, t) => { eSpeaker(c, 420, 200, 1.8, t, { sway: 0.8, pole: 260 }); } },
    { d: 0.9, live: (c, t) => { toon(c, Object.assign({}, E_ARYAN, { x: 1040, y: 600, s: 0.95, pose: 'look', t, eyes: 'wide', mouth: 'line', look: [-0.7, -0.8], bag: false })); } },
    { d: -0.15, live: (c, t) => fog(c, t, 430, 220, 0.2, 8) }], t);
  darkness(c, 0.5, [{ x: 600, y: 300, r: 640, k: 0.6 }]); vignette(c, 0.5, 0.2, 0.7);
}
function sLine(c, t) {
  const lt = t - TL.cut[12], z = lt * 0.5, VX = 640, VY = 330, SL = 0.86;
  c.fillStyle = lg(c, 0, 0, 0, 720, [[0, '#04060b'], [0.5, '#101a28'], [1, '#05070c']]); c.fillRect(0, 0, W, H);
  glow(c, VX, VY, 360, 'rgba(120,150,190,0.22)');
  c.fillStyle = '#0c1018'; c.beginPath(); c.moveTo(0, H); c.lineTo(0, VY + 50); c.lineTo(VX, VY); c.lineTo(W, VY + 50); c.lineTo(W, H); c.closePath(); c.fill();
  for (let i = 0; i < 26; i++) { const p = ((i - z * 3) % 26 + 26) % 26, k = Math.pow(p / 26, 2.2), y = lerp(VY, 800, k), hw = (y - VY) * SL * 1.5, th = lerp(1, 14, k); c.fillStyle = '#2a1e18'; c.fillRect(VX - hw, y, hw * 2, th); }
  c.strokeStyle = '#8a92a2'; c.lineWidth = 7; [-1, 1].forEach((sd) => { c.beginPath(); c.moveTo(VX, VY); c.lineTo(VX + sd * 520 * SL * 1.2, VY + 520 * 1.2); c.stroke(); });
  c.save(); c.translate(VX + 120, VY + 20); c.fillStyle = '#05070b'; c.fillRect(-4, -150, 8, 150); c.fillStyle = '#8a2a2a'; c.fillRect(-4, -150, 60, 10); c.fillStyle = '#16121a'; c.fillRect(-18, -100, 36, 40); c.restore();
  fog(c, t, 330, 200, 0.42, 9); fog(c, t + 20, 480, 200, 0.3, 10);
  darkness(c, 0.35, [{ x: VX, y: VY + 30, r: 560, k: 0.5 }]); vignette(c, 0.6, 0.2, 0.7);
  hud(c, 'LINE CLEAR?  NO LIGHT', 36, 28, { col: '#ff6b6b', alpha: span(lt, 0.2, 0.5) });
}
function sScare(c, t) {
  const lt = t - TL.cut[13], u = span(lt, 0.0, 0.5), s = lerp(0.25, 1.0, ez.out3(u)) + (lt > 0.5 ? (lt - 0.5) * 0.03 : 0);
  c.fillStyle = '#04070b'; c.fillRect(0, 0, W, H); glow(c, 640, 360, 760, 'rgba(120,150,195,0.4)'); fog(c, t, 380, 250, 0.45, 11);
  c.save(); shake(c, t, [TL.scare + 0.05, TL.scare + 0.25], 16, 0.5); eTrainFront(c, 640, 345 + (1 - u) * 60, s, t); c.restore();
  c.fillStyle = 'rgba(40,90,150,' + 0.2 * (1 - span(lt, 0.2, 1.2)) + ')'; c.fillRect(0, 0, W, H);
}
function sFinal(c, t) {
  const lt = t - TL.cut[14], cam = camAt([[0, 0, 0, 0.0], [1.65, 6, -6, 0.1]], lt);
  view(c, cam, [{ d: 3, live: (c) => { c.fillStyle = '#0a0f17'; c.fillRect(-300, -100, 1900, 900); } },
    { d: 1.0, live: (c, t) => { c.save(); c.globalAlpha = 0.28; eTrainFront(c, 1010, 330, 0.5, t); c.restore(); } },
    { d: 0, live: (c, t) => { toon(c, Object.assign({}, E_ARYAN, { x: 420, y: 640, s: 1.7, pose: 'pant', t, eyes: 'wide', mouth: 'o', look: [0.9, -0.2], blink: false, sweat: true })); } },
    { d: -0.15, live: (c, t) => fog(c, t, 430, 220, 0.2, 12) }], t);
  breath(c, 540, 250, t, TL.cut[14] + 0.1, TL.D); darkness(c, 0.5, [{ x: 440, y: 300, r: 560, k: 0.7 }]); vignette(c, 0.6, 0.15, 0.7);
}
const SCENES = [sOffice, sRegister, sArrive, sNight, sRule, sLantern, sTicket, sTracks, sBell, sPA, sWindow, sSpeaker, sLine, sScare, sFinal];
const CUTS = [{ t: 4.15, d: 0.001 }, { t: 9.4, d: 0.4, type: 'fade' }, { t: 12.45, d: 0.001 }, { t: 15.4, d: 0.35, type: 'fade' }, { t: 20.0, d: 0.001 }, { t: 22.55, d: 0.001 }, { t: 24.1, d: 0.35, type: 'fade' },
  { t: 26.3, d: 0.001 }, { t: 28.95, d: 0.001 }, { t: 32.5, d: 0.001 }, { t: 34.9, d: 0.001 }, { t: 37.1, d: 0.3, type: 'fade' }, { t: 38.72, d: 0.001 }, { t: 39.95, d: 0.001 }];

function explainer(ctx, t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none'; ctx.globalCompositeOperation = 'source-over';
  composite(ctx, t, SCENES, CUTS, (c) => { c.fillStyle = '#000'; c.fillRect(0, 0, W, H); });
  if (t >= TL.scare && t < TL.scare + 0.5) { const r = rng('gl' + Math.floor(t * 30)); for (let i = 0; i < 8; i++) { const y = r() * H, h = 10 + r() * 50; ctx.drawImage(ctx.canvas, 0, y, W, h, (r() - 0.5) * 120, y, W, h); } }
  ctx.setTransform(1, 0, 0, 1, 0, 0); vignette(ctx, 0.55, 0.3, 0.85); grain(ctx, t, 0.045);
  if (t >= TL.scare && t < TL.scare + 0.15) { ctx.fillStyle = '#fff'; ctx.globalAlpha = 0.7 * (1 - span(t, TL.scare, TL.scare + 0.15)); ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
  title(ctx, t); captions(ctx, t);
  const fb = span(t, TL.D - 0.4, TL.D); if (fb > 0) { ctx.fillStyle = '#000'; ctx.globalAlpha = fb; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
}

// =================================== SOUND SCORE ===================================
function eBellStrike(k, t, g) { [[392, 1], [784, 0.55], [1047, 0.38], [1568, 0.22], [2090, 0.12]].forEach(([f, a], i) => k.voice(t, { f, dur: 1.7 - i * 0.22, gain: 0.2 * g * a, a: 0.004, verb: 0.3, pan: 0.1 })); k.hiss(t, { dur: 0.06, filter: 'bandpass', ff: 2200, q: 1.2, gain: 0.25 * g }); k.voice(t, { f: [[0, 120], [0.2, 70]], dur: 0.4, gain: 0.2 * g }); }
function scoreSound(k) {
  k = gainKit(k, 1.7);
  const S = TL.scare;
  k.drone(0, 15.4, { note: 'A1', gain: 0.5 }); k.drone(15.4, S, { note: 'D1', gain: 0.6 }); k.drone(S + 0.3, TL.D, { note: 'F1', gain: 0.8 });
  k.hiss(0, { color: 'pink', dur: S, filter: 'bandpass', ff: [[0, 260], [20, 420], [S, 300]], q: 0.6, gain: 0.03, a: 3, hold: S - 6, bus: 'amb' });
  // office: clock ticks, lantern, pen scratch
  for (let t = 0.5; t < 9.3; t += 1) k.play('tick', t, { f: 2500, gain: 0.26, soft: true });
  for (let t = 5.8; t < 8.85; t += 0.11) k.hiss(t, { dur: 0.06, filter: 'bandpass', ff: 2100 + ((t * 977) % 700), q: 2, gain: 0.05, soft: true, pan: -0.2 + (t - 5.8) / 3 * 0.4 });
  k.voice(2.3, { f: [[0, 200], [0.3, 80]], dur: 0.35, gain: 0.1, soft: true }); k.play('click', 4.9, { gain: 0.4 });
  // gravel steps while he arrives
  for (let t = 9.7; t < 12.3; t += 0.47) { k.hiss(t, { color: 'brown', dur: 0.1, filter: 'lowpass', ff: 900, gain: 0.09, soft: true, pan: -0.1 }); k.hiss(t + 0.02, { dur: 0.05, filter: 'bandpass', ff: 3000, q: 1.5, gain: 0.035, soft: true }); }
  // the rules: lantern clink, a drawer, a thud
  k.voice(20.35, { f: 2400, dur: 0.25, gain: 0.05, a: 0.003, verb: 0.3, soft: true }); k.voice(20.5, { f: 3100, dur: 0.2, gain: 0.04, a: 0.003, verb: 0.3, soft: true });
  k.hiss(21.55, { dur: 0.4, filter: 'lowpass', ff: 700, gain: 0.1, a: 0.1, soft: true }); k.hiss(22.7, { dur: 0.5, filter: 'lowpass', ff: 600, gain: 0.12, a: 0.12, soft: true }); k.play('stamp', 23.3, { gain: 0.2 });
  k.voice(15.4, { f: [[0, 98], [3.0, 92]], dur: 3.4, gain: 0.04, a: 1.2, hold: 1.2, filter: 'lowpass', ff: 400, verb: 0.5 });
  // the bell at 1:15
  k.voice(TL.bell - 0.7, { type: 'sawtooth', f: [[0, 60], [0.7, 90]], dur: 0.8, gain: 0.02, a: 0.5, filter: 'lowpass', ff: 300 });
  eBellStrike(k, TL.bell, 0.5);
  // the dead PA: hiss + a soft two-tone before the voice, crackle under it
  k.play('ping', 28.55, { gain: 0.5, soft: true });
  k.hiss(28.9, { dur: 5.9, filter: 'bandpass', ff: 2400, q: 1.5, gain: 0.014, a: 0.3, hold: 5, soft: true, pan: 0.4 });
  for (let t = 29.3; t < 34.4; t += 0.37 + ((t * 31) % 0.3)) k.hiss(t, { dur: 0.02, filter: 'highpass', ff: 3500, gain: 0.04, soft: true, pan: 0.4 });
  // heartbeat while the speaker is shown dead
  for (let t = 34.9; t < S - 0.5; t += 0.9) { k.voice(t, { f: [[0, 80], [0.1, 42]], dur: 0.22, gain: 0.12, soft: true }); k.voice(t + 0.17, { f: [[0, 70], [0.1, 38]], dur: 0.2, gain: 0.08, soft: true }); }
  // the whistle (steam, two notes) rises from far away
  k.voice(S - 0.45, { type: 'sawtooth', f: [[0, 500], [0.25, 745], [2.0, 725]], dur: 2.1, gain: 0.07, a: 0.2, hold: 1.2, filter: 'bandpass', ff: 1500, q: 2.5, verb: 0.55, pan: [-0.3, 0.1] });
  k.voice(S - 0.45, { type: 'square', f: [[0, 380], [0.25, 560], [2.0, 545]], dur: 2.1, gain: 0.03, a: 0.2, hold: 1.2, filter: 'lowpass', ff: 1200, verb: 0.55 });
  k.voice(S - 1.2, { type: 'sawtooth', f: [[0, 120], [0.8, 190], [1.2, 140]], dur: 1.3, gain: 0.015, a: 0.3, filter: 'bandpass', ff: 700, q: 6, verb: 0.4 });
  k.play('riser', S - 1.5, { dur: 1.4, gain: 0.14 });
  k.play('stamp', S, { gain: 0.9 }); k.play('boom', S, { gain: 0.8 }); k.play('glitch', S, { gain: 0.5 });
  k.voice(S, { type: 'sawtooth', f: [[0, 700], [0.1, 2200], [0.5, 1400]], dur: 0.6, gain: 0.09, a: 0.003, filter: 'bandpass', ff: 2200, q: 1.2, verb: 0.3 });
  SND.chord(k, TL.D - 2.2, ['D3', 'F3', 'Ab3'], 0.6, 2.4);
}
