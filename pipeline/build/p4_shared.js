// ---- shared helpers for this series ----
const aim = (d, px, py, z) => [(px - W / 2) * (1 + d), (py - H / 2) * (1 + d), z];
const SKY = (key, o) => ({ d: 10, cache: [key, -400, -600, 1200, 1500, (c) => skyArt(c, -400, -600, 1200, 1500, o)] });
const HILLS = (key, base, col = P.far) => ({ d: 5, cache: [key, -500, 300, 1500, 1500, (c) => { hillsArt(c, -500, 1500, base, 150, col, key, 'rgba(180,160,255,0.25)'); const R = rng(key + 'l'); for (let i = 0; i < 14; i++) glow(c, -300 + R() * 1500, base - 20 + R() * 40, 10, 'rgba(255,190,90,0.7)'); }] });
function handPos(o, arms) { const s = o.s || 1, f = o.f || 1, sh = [4, -178], a1 = arms[0], a2 = arms[1]; const hx = sh[0] + Math.sin(a1) * 46 + Math.sin(a1 + a2) * 42, hy = sh[1] + Math.cos(a1) * 46 + Math.cos(a1 + a2) * 42; return [o.x + hx * s * f, o.y + hy * s]; }
function ball(c, x, y, r = 11) { c.beginPath(); c.arc(x, y, r, 0, TAU); inked(c, '#c8202a', 3); c.strokeStyle = '#f4e4c0'; c.lineWidth = 2; c.beginPath(); c.arc(x, y, r * 0.6, -0.9, 0.9); c.stroke(); }
function bubble(c, s2, x, y, t, t0, col = '#fff') { const p = pop(t, t0, 0.35, 2), a = out(t, 5.2, 0.3); if (p <= 0 || a <= 0) return; const w = textW(c, s2, CAP_F(22)) + 30, yy = y - (t - t0) * 14;
  c.save(); c.globalAlpha = a; c.translate(x, yy); c.scale(p, p); rr(c, -w / 2, -22, w, 44, 22); c.fillStyle = 'rgba(255,255,255,0.95)'; c.fill(); c.beginPath(); c.moveTo(-10, 20); c.lineTo(-18, 34); c.lineTo(2, 20); c.fill(); txt(c, s2, 0, 8, { f: CAP_F(22), c: '#16101c', a: 'center' }); c.restore(); }

// ---- Part 1 bedroom (friend's house) for the recap ----
const WIN = { x: 255, y: 300, w: 210, h: 250 };
const OUTSIDE = { d: 4, cache: ['out', -500, -400, 1300, 1500, (c) => { skyArt(c, -500, -400, 1300, 1500, { moon: [420, 360, 38], horizon: 700, stars: 120, seed: 'out' }); hillsArt(c, -500, 1300, 640, 70, '#231c44', 'outh'); deadTreeArt(c, 230, 660, 360, '#120e22', 'outt', 12); c.fillStyle = '#161226'; c.fillRect(-500, 640, 1800, 900); fenceArt(c, -500, 1300, 690, '#241c30'); }] };
const WALL = { d: 1, cache: ['wall', -500, -400, 1300, 1500, (c) => roomWallArt(c, -500, 1300, WIN, { frames: [[40, 360, 110, 140, '#5a7a9a'], [560, 380, 90, 110, '#9a5a5a']], door: [-300, 170] })] };
// ---- the lead's own room ----
const OUTDAY = { d: 4, cache: ['outday', -500, -400, 1300, 1500, (c) => { skyArt(c, -500, -400, 1300, 1500, { top: '#3a4a86', bot: '#f6b07a', horizon: 700, stars: 10, seed: 'day' }); glow(c, 380, 640, 260, 'rgba(255,210,150,0.6)'); hillsArt(c, -500, 1300, 650, 60, '#6a5a8a', 'dayh'); pinesArt(c, -500, 1300, 690, '#4a3e66', 'dayp', 90, 160, 50); c.fillStyle = '#3a3050'; c.fillRect(-500, 690, 1800, 900); }] };
const WALL2 = { d: 1, cache: ['wall2', -500, -400, 1300, 1500, (c) => roomWallArt(c, -500, 1300, WIN, { wall: '#34506a', wainscot: '#263a4e', floor: '#4a3a2e', frames: [[90, 380, 100, 120, '#c8a060'], [560, 360, 110, 140, '#6a9a7a']], door: [-40, 170] })] };
const BED2 = { d: 0.8, cache: ['bed2', 300, 800, 800, 1100, (c) => { c.beginPath(); c.roundRect(400, 940, 320, 90, 10); inked(c, '#5a3a2a', 4); mattressArt(c, 410, 900, 300); }] };

function nightLight(c, cam, win, d, k = 1, extra = []) { const [wx, wy, wr] = toScreen(cam, d, win.x + win.w / 2, win.y + win.h / 2); darkness(c, 0.64, [{ x: wx, y: wy, r: 240 * wr, k: 0.85 * k }, ...extra]); c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = 0.08; c.fillStyle = '#5a7aff'; c.fillRect(0, 0, W, H); c.restore(); }

function myRoom(c, cam, t, people, o = {}) {
  view(c, cam, [o.night ? OUTSIDE : OUTDAY, { d: 1.0, live: (c) => windowGlass(c, WIN, 0.1) }, WALL2, { d: 0.97, live: (c, t) => curtainsArt(c, WIN, o.curtain || 0, t, '#3e5a7a') }, BED2, { d: 0.6, live: people }], t);
  if (o.night) nightLight(c, cam, WIN, 1, 1, o.extra || []);
  else { const [wx, wy, wr] = toScreen(cam, 1, 360, 425); c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = 0.35; c.fillStyle = lg(c, wx, wy, wx + 120 * wr, wy + 700 * wr, [[0, 'rgba(255,200,140,0.6)'], [1, 'rgba(255,200,140,0)']]); c.beginPath(); c.moveTo(wx - 105 * wr, wy - 125 * wr); c.lineTo(wx + 105 * wr, wy - 125 * wr); c.lineTo(wx + 300 * wr, wy + 700 * wr); c.lineTo(wx - 60 * wr, wy + 700 * wr); c.closePath(); c.fill(); c.restore(); darkness(c, 0.18, [{ x: wx, y: wy, r: 500 * wr, k: 0.8 }]); }
}
const WIN2 = { x: 300, y: 640, w: 160, h: 190 };
function houseLight(c, cam, t) { const [wx, wy, wr] = toScreen(cam, 1.2, WIN2.x + 80, WIN2.y + 95), [px, py, pr] = toScreen(cam, 1.2, 420, 1300); darkness(c, 0.5, [{ x: wx, y: wy, r: 220 * wr, k: 0.8 }, { x: px, y: py, r: 260 * pr, k: 0.75 }]); }

// ---- day village road with the peepal tree ----
const DAYSKY = SKY('day3', { top: '#6a7aa8', bot: '#e8d2b0', horizon: 880, stars: 0, seed: 'day3', clouds: 6 });
const DAYHILLS = HILLS('hday3', 790, '#7a86a8');
const DAYVIL = { d: 2.2, cache: ['vil3d', -500, 300, 1900, 1300, (c) => { pinesArt(c, -500, 1900, 880, '#56608a', 'p3d', 140, 240, 60); houseArt(c, -120, 890, 200, 150, { windows: [[0.2, 0.35, false]], door: 0.55, wall: '#9a7a70', roof: '#5a4050' }); houseArt(c, 1100, 890, 210, 160, { windows: [[0.15, 0.3, false]], wall: '#8a8aa0', roof: '#4a4060' }); }] };
const DAYROAD = { d: 0.6, cache: ['roadday', -600, 850, 2600, 1500, (c) => roadArt(c, -600, 2600, 900)] };
const FHOUSE = { d: 0.8, cache: ['house3d', 0, 500, 900, 1100, (c) => { houseArt(c, 250, 960, 420, 300, { windows: [[0.1, 0.3, false], [0.75, 0.3, false]], wall: '#8a6a6a', roof: '#4a3040' }); c.beginPath(); c.rect(440, 730, 120, 230); inked(c, '#1a120e', 4); c.beginPath(); c.moveTo(560, 730); c.lineTo(600, 740); c.lineTo(600, 966); c.lineTo(560, 960); c.closePath(); inked(c, '#5a3a28', 3.5); }] };
const PEEPAL = { d: 0.9, cache: ['peepal3', 100, -300, 1100, 1100, (c) => peepalArt(c, 560, 1000, 640)] };
function gloom(c, a) { if (a <= 0) return; c.fillStyle = `rgba(20,14,40,${a})`; c.fillRect(0, 0, W, H); }
function leaves(c, t, n = 6) { for (let i = 0; i < n; i++) { const p = ((t * 0.18 + i / n) % 1), x = 120 + ((i * 137) % 520) + Math.sin(t * 2 + i) * 30, y = -40 + p * 1300; c.save(); c.translate(x, y); c.rotate(t * 2 + i); c.beginPath(); c.ellipse(0, 0, 10, 5, 0, 0, TAU); c.fillStyle = i % 2 ? '#3e7a4a' : '#8a7a3a'; c.fill(); c.restore(); } }
function talk(t, on) { return on && Math.sin(t * 14) > 0 ? 'o' : 'line'; }

function staffArt(c, x, y, len = 300) { c.beginPath(); c.moveTo(x, y - len * 0.25); c.lineTo(x + 6, y + len * 0.75); stroke2(c, '#7a5030', 8); c.beginPath(); c.moveTo(x - 4, y - len * 0.25); c.quadraticCurveTo(x + 16, y - len * 0.33, x + 10, y - len * 0.2); stroke2(c, '#7a5030', 6); }
function sadhuAt(c, t, o) { const so = Object.assign({ t, f: -1 }, SADHU, o); toon(c, so); if (o.staff !== false) { const [hx, hy] = handPos(so, so.arms || [0.12, 0.25, -0.1, 0.3]); staffArt(c, hx, hy, 300 * (so.s || 1)); } return so; }
function choiceScene(c, t, cam) {
  view(c, cam, [DAYSKY, DAYHILLS, PEEPAL, DAYROAD, { d: 0.6, live: (c, t) => { const toA = t < TL.optB; sadhuAt(c, t, { x: 560, y: 1050, s: 0.95, eyes: 'normal', look: [0.6, 0], mouth: 'line', arms: t > 81.2 && t < 85.3 ? [2.0, 0.6 + Math.sin(t * 3) * 0.3, -0.1, 0.3] : undefined });
      toon(c, Object.assign({ x: 300, y: 1060, s: 0.92, f: toA ? 1 : -1, t, eyes: 'wide', look: [0.8, 0], mouth: 'wobble', sweat: true }, LEAD3)); } }], t);
  gloom(c, 0.55); fog(c, t, 850, 300, 0.22, 19);
  [-1, 1].forEach((sd) => glow(c, 650 + sd * 10, 560, 14, 'rgba(255,40,40,0.8)', 0.5 + 0.5 * Math.sin(t * 2)));
}
