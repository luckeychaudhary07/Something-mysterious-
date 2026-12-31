// =====================================================================================================
// Series M "Aakhri Phera", Part 2  (Horror Toon 2.5D, SM3)  engine BAHAR: the fourth pillar (clue 2: sand, "Thakur Builders", the tin box)
// =====================================================================================================
// times come from caps.json (voice 43.9 s). 0-0.2 s = cover frame. The question and "Part 3, kal" are scope short.
const TL = { D: 44.9, cut: [0, 2.7, 5.6, 8.7, 11.1, 14.6, 17.0, 20.5, 22.6, 25.7, 28.9, 31.7, 34.1, 39.3, 42.6], scare: 30.45 };
const TITLE = { t: [0.32, 2.6], l1: 'PART 2', l2: 'AAKHRI PHERA' };
// @CAPS
const RULES = [];
const END = null;
// @OPEN
// @USE sm3-kit

SAMPLE_CUES.push([0.4, 'graveyard_wind', { gain: 0.12, from: 1.0, dur: 10.0, fadeIn: 1.0, fadeOut: 1.6 }]);
SAMPLE_CUES.push([4.9, 'horror_swish', { gain: 0.25, hitAt: 0.99 }]);
SAMPLE_CUES.push([24.0, 'zombie_gasp', { gain: 0.2 }]);
SAMPLE_CUES.push([TL.scare, 'hit_drum', { gain: 0.75, hitAt: 0.03 }]);
SAMPLE_CUES.push([36.0, 'graveyard_wind', { gain: 0.1, from: 5.0, dur: 5.0, fadeIn: 0.5, fadeOut: 1.2 }]);

// ---------- cast (series M: new cast, own colours) ----------
// M_TUM: the old ferryman, 62: thin dark body, bald (a white towel wound round the head), long white beard, vest and checked lungi
const M_TUM = { jacket: '#cfcfc0', pants: '#3b5a6a', skin: '#6a4630', hair: '#d8d0bc', hairStyle: 'curly', sleeves: 'short', beardLong: '#e8e8e0', bag: false };
// M_DOOBI: the drowned woman: pale green skin, wet green saree, black hair over one side of the face, broken red bangle
const M_DOOBI = { jacket: '#2f6a50', pants: '#2f6a50', shawl: '#1f4d3c', skin: '#b8c9c0', hair: '#0a1113', hairStyle: 'long', robe: true, bag: false };
const MC = { orange: '#ffb347', blue: '#5ab8ff', mist: '#2f6f66', wood: '#6a4528', woodDk: '#3d2615', rim: '#8a5c36', pale: '#b8c9c0' };
function doobi(c, o) {              // the drowned woman: toon + hair over the front (right) eye + wet drips
  toon(c, Object.assign({}, M_DOOBI, { eyes: 'void', mouth: 'line', blink: false }, o));
  const s = o.s || 1, f = o.f || 1, hx = 10, hy = -240, t = o.t || 0;
  c.save(); c.translate(o.x, o.y); c.scale(s * f, s); c.lineJoin = c.lineCap = 'round';
  c.beginPath(); c.moveTo(hx + 26, hy - 54); c.bezierCurveTo(hx + 56, hy - 46, hx + 64, hy - 6, hx + 56, hy + 36); c.bezierCurveTo(hx + 50, hy + 70, hx + 46, hy + 100, hx + 40 + Math.sin(t * 2) * 3, hy + 140); c.lineTo(hx + 34, hy + 104); c.bezierCurveTo(hx + 30, hy + 60, hx + 24, hy + 10, hx + 24, hy - 30); c.closePath(); inked(c, M_DOOBI.hair, 3);
  c.strokeStyle = 'rgba(160,220,210,0.25)'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(hx + 30, hy - 40); c.quadraticCurveTo(hx + 40, hy, hx + 36, hy + 60); c.stroke();
  const u = (t * 0.9) % 1; c.globalAlpha = 1 - u; c.beginPath(); c.arc(hx + 36, hy + 120 + u * 70, 4.5, 0, TAU); c.fillStyle = '#9fe0e6'; c.fill(); c.globalAlpha = 1;
  c.restore();
}

// ---------- sets ----------
const M_SKY = { d: 10, cache: ['m_sky', -900, -700, 1700, 700, (c) => skyArt(c, -900, -700, 1700, 700, { top: '#07181c', bot: '#245a56', horizon: 660, moon: [560, 190, 38], stars: 120, clouds: 3, seed: 'msky' })] };
const M_FAR = { d: 5, cache: ['m_far', -900, 380, 1700, 760, (c) => { hillsArt(c, -900, 1700, 690, 70, '#0e2a2a', 'mfar', '#1d4a48'); pinesArt(c, -900, 1700, 690, '#0a2020', 'mpine', 60, 130, 40); }] };
function bridgeArt(c, x0, base, sc, col = '#1a3a38') {       // the broken bridge: pillars 0..4, decks broken, pillar 3 (the fourth) cracked
  const sp = 150 * sc, pw = 44 * sc, ph = 190 * sc;
  for (let i = 0; i < 5; i++) { const x = x0 + i * sp; c.beginPath(); c.rect(x - pw / 2, base - ph, pw, ph + 30 * sc); inked(c, col, 3); c.strokeStyle = 'rgba(0,0,0,0.3)'; c.lineWidth = 2; for (let j = 1; j < 5; j++) { c.beginPath(); c.moveTo(x - pw / 2, base - ph + j * ph / 5); c.lineTo(x + pw / 2, base - ph + j * ph / 5); c.stroke(); } }
  c.beginPath(); c.rect(x0 - 70 * sc, base - ph - 22 * sc, sp * 1.62, 24 * sc); inked(c, col, 3);              // left deck
  c.beginPath(); c.moveTo(x0 + sp * 1.55, base - ph - 22 * sc); c.lineTo(x0 + sp * 1.95, base - ph + 40 * sc); c.lineTo(x0 + sp * 1.9, base - ph + 62 * sc); c.lineTo(x0 + sp * 1.5, base - ph + 2 * sc); c.closePath(); inked(c, col, 3);   // hanging piece
  c.beginPath(); c.rect(x0 + sp * 2.7, base - ph - 22 * sc, sp * 1.9, 24 * sc); inked(c, col, 3);           // right deck
  c.strokeStyle = '#2a4a46'; c.lineWidth = 3 * sc; [[1.6, 1.78], [2.7, 2.82]].forEach(([a, b], i) => { c.beginPath(); c.moveTo(x0 + sp * a, base - ph + 2 * sc); c.lineTo(x0 + sp * b + (i ? 4 : 0), base - ph + (i ? 40 : 54) * sc); c.stroke(); });   // rebar
  const kx = x0 + 3 * sp; c.strokeStyle = '#05100f'; c.lineWidth = 5 * sc; c.beginPath(); c.moveTo(kx - 4 * sc, base - ph + 20 * sc); c.lineTo(kx + 6 * sc, base - ph + 70 * sc); c.lineTo(kx - 6 * sc, base - ph + 110 * sc); c.lineTo(kx + 4 * sc, base - ph + 170 * sc); c.stroke();   // the crack
}
const M_BRIDGE = { d: 4.5, cache: ['m_bridge', -900, 380, 1700, 760, (c) => bridgeArt(c, 40, 680, 0.62, '#16302f')] };
function waterArt(c) { c.fillStyle = lg(c, 0, 640, 0, 2300, [[0, '#1d4b4a'], [0.12, '#123a3b'], [0.5, '#0a2428'], [1, '#050f12']]); c.fillRect(-900, 640, 2600, 1700); c.fillStyle = INK; c.fillRect(-900, 637, 2600, 5);
  const R = rng('mw'); c.strokeStyle = 'rgba(160,220,210,0.10)'; c.lineWidth = 3; for (let i = 0; i < 160; i++) { const y = 660 + Math.pow(R(), 1.7) * 1500, x = -900 + R() * 2600, w = 30 + (y - 640) * 0.25 * R() + 30; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + w / 2, y - 3, x + w, y); c.stroke(); }
  glow(c, 560, 700, 220, 'rgba(200,240,230,0.20)'); }
const M_WATER = { d: 1.0, cache: ['m_water', -900, 600, 1700, 2300, waterArt] };
function ripples(c, t, y0, y1, n, seed, a = 0.22) { const R = rng(seed); c.save(); c.lineWidth = 2.5; for (let i = 0; i < n; i++) { const u = (R() + t * (0.05 + R() * 0.05)) % 1, y = y0 + (y1 - y0) * (0.1 + 0.9 * u), x = -700 + R() * 2200 + Math.sin(t * 0.6 + i) * 14, w = 24 + (y - y0) * 0.35 * (0.5 + R()); c.strokeStyle = `rgba(190,235,225,${a * Math.sin(u * PI)})`; c.beginPath(); c.ellipse(x, y, w, w * 0.12, 0, 0, TAU); c.stroke(); } c.restore(); }
function mist(c, t, y, h, a = 0.3, seed = 1) { const R = rng('mist' + seed); c.save(); c.globalAlpha = a; for (let i = 0; i < 8; i++) { const sp = 8 + R() * 12, x = ((R() * 1800 + t * sp) % 2000) - 700, yy = y + R() * h, rw = 300 + R() * 300; c.fillStyle = rg(c, x, yy, 0, rw, [[0, 'rgba(150,215,205,0.5)'], [1, 'rgba(150,215,205,0)']]); c.beginPath(); c.ellipse(x, yy, rw, rw * 0.22, 0, 0, TAU); c.fill(); } c.restore(); }
function tealNight(c, a = 0.35) { c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = `rgba(70,150,140,${a})`; c.fillRect(0, 0, W, H); c.restore(); }

// the boat: local coordinates, floor of the boat y=0, hero sits at x=-150, bow (right) rises, the lantern hangs on a pole at the bow
function boatBack(c) { c.beginPath(); c.moveTo(-270, -56); c.quadraticCurveTo(0, -80, 320, -128); c.lineTo(300, -40); c.quadraticCurveTo(0, 0, -250, 10); c.closePath(); inked(c, '#24150c', 4); c.strokeStyle = MC.rim; c.lineWidth = 10; c.beginPath(); c.moveTo(-270, -56); c.quadraticCurveTo(0, -80, 320, -128); c.stroke(); }
function boatFront(c) {
  c.beginPath(); c.moveTo(-290, -52); c.quadraticCurveTo(0, -36, 330, -120); c.quadraticCurveTo(300, 20, 262, 44); c.quadraticCurveTo(0, 104, -250, 70); c.quadraticCurveTo(-296, 6, -290, -52); c.closePath(); inked(c, MC.wood, 5);
  c.strokeStyle = MC.woodDk; c.lineWidth = 3.5; for (let i = 1; i < 4; i++) { c.beginPath(); c.moveTo(-286 + i * 7, -52 + i * 28); c.quadraticCurveTo(0, -30 + i * 26, 322 - i * 20, -112 + i * 38); c.stroke(); }
  c.strokeStyle = MC.rim; c.lineWidth = 12; c.beginPath(); c.moveTo(-290, -52); c.quadraticCurveTo(0, -36, 330, -120); c.stroke();
  c.strokeStyle = 'rgba(255,255,255,0.10)'; c.lineWidth = 4; c.beginPath(); c.moveTo(-270, -60); c.quadraticCurveTo(0, -44, 320, -128); c.stroke();
}
function lanternArt(c, x, y, s, t, blue = 0, o = {}) {
  const fl = 1 + Math.sin(t * 17) * 0.05 + Math.sin(t * 9.3) * 0.04, col = blue > 0.5 ? MC.blue : MC.orange, gc = blue > 0.5 ? 'rgba(90,184,255,0.55)' : 'rgba(255,170,70,0.55)';
  glow(c, x, y, 260 * s * (o.gs || 1), gc, 0.9);
  c.save(); c.translate(x, y); c.scale(s, s); c.lineJoin = c.lineCap = 'round';
  c.beginPath(); c.arc(0, -56, 18, PI, TAU); c.strokeStyle = '#1a1a1a'; c.lineWidth = 5; c.stroke();
  c.beginPath(); c.moveTo(-22, -46); c.lineTo(22, -46); c.lineTo(15, -58); c.lineTo(-15, -58); c.closePath(); inked(c, '#2a2a2a', 3);
  c.beginPath(); c.roundRect(-22, -46, 44, 74, 8); inked(c, blue > 0.5 ? 'rgba(120,190,255,0.28)' : 'rgba(255,200,120,0.28)', 4);
  c.beginPath(); c.rect(-26, 24, 52, 12); inked(c, '#2a2a2a', 3); c.strokeStyle = '#1a1a1a'; c.lineWidth = 3; [-9, 9].forEach((bx) => { c.beginPath(); c.moveTo(bx, -46); c.lineTo(bx, 24); c.stroke(); });
  c.save(); c.translate(0, 22); c.scale(fl * 0.9, fl * (blue > 0.5 ? 1.15 : 1)); c.beginPath(); c.moveTo(0, -56); c.bezierCurveTo(16, -30, 16, -6, 0, 0); c.bezierCurveTo(-16, -6, -16, -30, 0, -56); c.fillStyle = col; c.fill(); c.beginPath(); c.moveTo(0, -30); c.bezierCurveTo(7, -18, 7, -6, 0, -2); c.bezierCurveTo(-7, -6, -7, -18, 0, -30); c.fillStyle = '#fff'; c.fill(); c.restore();
  c.restore();
}
// a wet pale hand: finger tips hooked over something; x,y = knuckles, k 0..1 how far it has come up
function paleFingers(c, x, y, s, t, o = {}) {
  c.save(); c.translate(x, y); c.scale(s, s); c.lineJoin = c.lineCap = 'round'; const sk = o.skin || MC.pale;
  [[-60, 0.1, 110], [-20, 0.03, 128], [20, -0.02, 124], [60, -0.1, 104]].forEach(([fx, a, L], i) => { c.save(); c.translate(fx, 0); c.rotate(a + Math.sin(t * 3 + i) * 0.015); c.beginPath(); c.roundRect(-17, -L, 34, L, 17); inked(c, sk, 4); c.beginPath(); c.arc(0, -L + 20, 4, 0, TAU); c.fillStyle = 'rgba(40,70,70,0.4)'; c.fill(); c.restore(); });
  c.restore();
}
function bangle(c, x, y, s, t) {      // the broken red bangle: two pieces and a splinter
  c.save(); c.translate(x, y); c.scale(s, s); c.lineCap = 'round';
  c.strokeStyle = '#d02a3a'; c.lineWidth = 15; c.beginPath(); c.ellipse(0, 0, 50, 17, 0, 0.2, PI * 0.88); c.stroke(); c.beginPath(); c.ellipse(0, 0, 50, 17, 0, PI * 1.05, PI * 1.8); c.stroke();
  c.strokeStyle = '#7a0f1e'; c.lineWidth = 5; c.beginPath(); c.ellipse(0, 3, 50, 17, 0, 0.3, PI * 0.8); c.stroke();
  c.strokeStyle = '#d02a3a'; c.lineWidth = 8; c.beginPath(); c.moveTo(46, -18); c.lineTo(62, -34); c.stroke(); glow(c, 62, -34, 26, 'rgba(255,200,200,0.5)', 0.6 + 0.4 * Math.sin(t * 5));
  c.restore();
}
function deadHand(c, x, y, s, t, k, o = {}) {    // a pale arm rising out of the water, hand open, fingers up
  if (k <= 0) return; const h = 230 * s * k, sk = o.skin || '#b3c6bd', w = 34 * s, sw = Math.sin(t * 2.1 + (o.ph || 0)) * 6 * s;
  c.save(); c.translate(x, y); c.lineJoin = c.lineCap = 'round';
  c.beginPath(); c.roundRect(-w / 2 + sw * 0.4, -h, w, h + 6, w / 2); inked(c, sk, 3.5);
  c.save(); c.translate(sw, -h); c.rotate(Math.sin(t * 1.7 + (o.ph || 0)) * 0.08); c.beginPath(); c.roundRect(-30 * s, -56 * s, 60 * s, 62 * s, 22 * s); inked(c, sk, 3.5);
  [[-26, -0.34, 56], [-9, -0.1, 70], [9, 0.1, 68], [26, 0.34, 54]].forEach(([fx, a, L]) => { c.save(); c.translate(fx * s, -50 * s); c.rotate(a); c.beginPath(); c.roundRect(-8 * s, -L * s, 16 * s, L * s, 8 * s); inked(c, sk, 3); c.restore(); });
  c.restore();
  if (o.bangle) bangle(c, sw * 0.3, -h * 0.55, 0.35 * s, t);
  c.beginPath(); c.ellipse(0, 4, 36 * s + 14, 9 * s + 4, 0, 0, TAU); c.strokeStyle = 'rgba(190,235,225,0.55)'; c.lineWidth = 3; c.stroke(); c.beginPath(); c.ellipse(0, 6, 56 * s + 22, 14 * s + 6, 0, 0, TAU); c.strokeStyle = 'rgba(190,235,225,0.25)'; c.stroke();
  c.restore();
}
// the whole boat shot (hero, oar, lantern): o = { x, y, s, rock, blue, hero:{...toon opts}, hand: 0..1 (pale fingers on the near rim at local x=hx) }
function mBoat(c, t, o = {}) {
  const s = o.s || 1, rk = (o.rock || 0) * Math.sin(t * 2.6), bob = Math.sin(t * 1.3) * 3 + (o.rock || 0) * Math.sin(t * 3.1) * 4;
  c.save(); c.translate(o.x, o.y + bob); c.rotate(rk * 0.045); c.scale(s, s);
  boatBack(c);
  c.beginPath(); c.moveTo(-50 + Math.sin(t * 1.6) * 18, 150); c.lineTo(-96, -130); stroke2(c, '#3a2a1c', 9);      // the oar
  if (o.hero !== false) toon(c, Object.assign({}, M_TUM, { x: -150, y: -8, pose: 'sit', t, f: 1, eyes: 'tired', look: [0.6, 0], mouth: 'line', arms: [1.15 + Math.sin(t * 1.6) * 0.1, -0.1, 1.05, -0.1] }, o.hero || {}));
  boatFront(c);
  c.beginPath(); c.moveTo(296, -118); c.lineTo(292, -330); stroke2(c, '#3a2a1c', 9); c.beginPath(); c.moveTo(292, -330); c.lineTo(250, -318); stroke2(c, '#3a2a1c', 7);
  lanternArt(c, 246, -280, 1.0, t, o.blue || 0);
  if (o.hand) { const k = ez.out3(o.hand); paleFingers(c, 40, -44 + (1 - k) * 90, 0.62, t); }
  c.restore();
}
const M_LANT = { x: 0, y: 0 };
function mLanternPos(o) { const s = o.s || 1; return [o.x + 246 * s, o.y - 280 * s]; }
function mShot(c, cam, t, bo, extra = []) { view(c, cam, [M_SKY, M_FAR, M_BRIDGE, M_WATER, { d: 0.9, live: (c, t) => ripples(c, t, 660, 1500, 26, 'mr1') }, { d: 0.5, live: (c, t) => mBoat(c, t, bo) }].concat(extra), t); }
// ---------- Part 2: new cast + props ----------
const M_RUBI = { jacket: '#e0742a', pants: '#e0742a', skin: '#a9744f', hair: '#16100c', hairStyle: 'long', robe: true, bag: false, sleeves: 'short' };
function rubi(c, o) {            // the tea-stall girl: orange frock, two plaits, swimming goggles pushed up on the forehead
  toon(c, Object.assign({}, M_RUBI, o));
  const s = o.s || 1, f = o.f || 1, hx = 10, hy = -240, t = o.t || 0;
  c.save(); c.translate(o.x, o.y); c.scale(s * f, s); c.lineJoin = c.lineCap = 'round';
  [[-50, -1], [54, 1]].forEach(([dx, sg], i) => { const ex = hx + dx + sg * 14 + Math.sin(t * 2 + i) * 5; c.beginPath(); c.moveTo(hx + dx * 0.9, hy - 4); c.bezierCurveTo(hx + dx + sg * 22, hy + 30, hx + dx + sg * 24, hy + 80, ex, hy + 124); stroke2(c, '#16100c', 15); c.beginPath(); c.arc(ex, hy + 130, 7, 0, TAU); inked(c, '#e0742a', 2.5); });
  c.beginPath(); c.roundRect(hx - 12, hy - 62, 32, 20, 9); inked(c, 'rgba(150,220,235,0.6)', 3.5); c.beginPath(); c.roundRect(hx + 22, hy - 62, 32, 20, 9); inked(c, 'rgba(150,220,235,0.6)', 3.5);
  c.restore();
}
function torchBeam(c, x, y, ang, len, a = 1, spread = 0.13) {
  c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha *= a;
  const ex = x + Math.cos(ang) * len, ey = y + Math.sin(ang) * len;
  c.fillStyle = lg(c, x, y, ex, ey, [[0, 'rgba(255,250,210,0.5)'], [1, 'rgba(255,250,210,0)']]);
  c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(ang - spread) * len, y + Math.sin(ang - spread) * len); c.lineTo(x + Math.cos(ang + spread) * len, y + Math.sin(ang + spread) * len); c.closePath(); c.fill();
  c.restore(); glow(c, x, y, 60, 'rgba(255,250,200,0.8)', a);
}
function torchBody(c, x, y, ang) { c.save(); c.translate(x, y); c.rotate(ang); c.beginPath(); c.roundRect(-34, -9, 40, 18, 5); inked(c, '#555a60', 3); c.beginPath(); c.roundRect(4, -12, 14, 24, 4); inked(c, '#d8d8c8', 3); c.restore(); }
function tinBox(c, x, y, s, t, o = {}) {      // a rusty tin box with a brass latch
  const bob = Math.sin(t * 1.7 + (o.ph || 0)) * 4 * s; c.save(); c.translate(x, y + bob); c.rotate((o.rot || 0) + Math.sin(t * 1.2) * 0.02); c.scale(s, s); c.lineJoin = c.lineCap = 'round';
  c.beginPath(); c.roundRect(-120, -70, 240, 110, 10); inked(c, '#7d8580', 5); c.beginPath(); c.roundRect(-126, -92, 252, 34, 10); inked(c, '#8e9690', 5);
  c.strokeStyle = 'rgba(80,44,20,0.55)'; c.lineWidth = 9; [[-84, -34, 30], [26, -8, 44], [76, -46, 26]].forEach(([bx, by, r]) => { c.beginPath(); c.ellipse(bx, by, r, r * 0.55, 0.4, 0, TAU); c.stroke(); });
  [[-104, -34], [104, -34], [-104, 18], [104, 18]].forEach(([bx, by]) => { c.beginPath(); c.arc(bx, by, 6, 0, TAU); inked(c, '#4a4f4c', 2.5); });
  c.beginPath(); c.roundRect(-18, -62, 36, 40, 6); inked(c, '#b8923a', 3.5); c.beginPath(); c.arc(0, -44, 5, 0, TAU); c.fillStyle = '#2a1a0a'; c.fill();
  c.restore();
}
function sandFall(c, t, x0, y0, y1, n, a = 1, spread = 14, seed = 'sd') {
  const R = rng(seed); c.save(); c.globalAlpha = a;
  for (let i = 0; i < n; i++) { const u = (R() + t * (0.55 + R() * 0.5)) % 1, y = y0 + (y1 - y0) * u, x = x0 + (R() - 0.5) * spread * (0.4 + u * 1.4) + Math.sin(t * 3 + i) * 2; c.beginPath(); c.arc(x, y, 2.5 + R() * 3.5, 0, TAU); c.fillStyle = R() > 0.5 ? '#d2b278' : '#b89860'; c.fill(); }
  c.restore();
}
function pillarClose(c, t, o = {}) {      // a close view of the fourth pillar: concrete, a crack, sand pouring out of it, black water below
  c.fillStyle = lg(c, 0, -700, 0, 1500, [[0, '#07181c'], [1, '#143a3a']]); c.fillRect(-900, -700, 2600, 2900);
  [[-560, '#2c3d3a'], [780, '#2c3d3a'], [70, '#41544f']].forEach(([px, col]) => { c.beginPath(); c.rect(px, -700, 580, 1830); inked(c, col, 5); });
  c.strokeStyle = 'rgba(0,0,0,0.28)'; c.lineWidth = 3; for (let j = 0; j < 12; j++) { [-560, 70, 780].forEach((px) => { c.beginPath(); c.moveTo(px, -520 + j * 170); c.lineTo(px + 580, -520 + j * 170); c.stroke(); }); }
  const R = rng('pil'); for (let i = 0; i < 46; i++) { c.fillStyle = `rgba(14,34,30,${0.1 + R() * 0.2})`; c.fillRect(80 + R() * 540, -600 + R() * 1700, 5 + R() * 18, 40 + R() * 170); }
  const w = 9 + (o.crack || 0) * 26; c.save(); c.lineJoin = c.lineCap = 'round'; c.strokeStyle = '#020808'; c.lineWidth = w; c.beginPath(); c.moveTo(344, -140); c.lineTo(376, 160); c.lineTo(332, 470); c.lineTo(382, 760); c.lineTo(346, 1090); c.stroke(); c.restore();
  if (o.sand) { sandFall(c, t, 352, 330, 1090, 70, o.sand, 26, 'sa'); sandFall(c, t, 360, 640, 1090, 40, o.sand, 20, 'sb'); }
  c.fillStyle = lg(c, 0, 1090, 0, 1500, [[0, '#0d3436'], [1, '#050f12']]); c.fillRect(-900, 1090, 2600, 1200); c.fillStyle = INK; c.fillRect(-900, 1086, 2600, 5);
  if (o.sand) { c.beginPath(); c.ellipse(360, 1112, 80 + 70 * o.sand, 20, 0, 0, TAU); c.fillStyle = '#c8a96c'; c.fill(); c.strokeStyle = INK; c.lineWidth = 3; c.stroke(); }
  ripples(c, t, 1100, 1700, 14, 'mp1', 0.25);
}

// ---------- scenes ----------
function sRow(c, t) {              // 0-2.7 you row with all your strength: a pale hand holds the rim
  const cam = camAt([[0, 30, 10, 0.0], [2.7, -20, 0, 0.2]], t), sw = Math.sin(t * 7);
  mShot(c, cam, t, { x: 360, y: 960, s: 1.1, rock: 1.2, blue: 1, hand: 1, hero: { eyes: 'scared', mouth: 'o', look: [0.5, 0], arms: [1.15 + sw * 0.35, -0.1, 1.05 + sw * 0.3, -0.1] } }, [{ d: 0.3, live: (c, t) => mist(c, t, 880, 400, 0.22, 2) }]);
  tealNight(c, 0.34); const [lx, ly] = toScreen(cam, 0.5, ...mLanternPos({ x: 360, y: 960, s: 1.1 })); darkness(c, 0.46, [{ x: lx, y: ly + 40, r: 560, k: 0.95 }, { x: 360, y: 1000, r: 380, k: 0.5 }]);
  popWord(c, 'CHHAP', 560, 760, t, 0.9, { px: 56, col: '#fff', hold: 0.4, r: 0.1 }); vignette(c, 0.5, 0.2, 0.76);
  resultBar(c, t, { A: 'UTHA LO', B: 'CHAPPU CHALAO' }, 0.25, 2.0);
}
function sTurn(c, t) {             // 2.7-5.6 the boat swings round by itself, the broken bridge comes closer
  const lt = t - TL.cut[1], cam = camAt([[0, -70, 30, 0.0], [2.9, 60, 40, 0.3]], lt), tr = Math.sin(lt * 1.4) * 0.5;
  view(c, cam, [M_SKY, M_FAR, M_WATER, { d: 0.97, cache: ['m_bridge2', -900, 300, 1700, 900, (c) => bridgeArt(c, -190, 830, 1.0, '#1a3b39')] }, { d: 0.9, live: (c, t) => ripples(c, t, 840, 1500, 18, 'mr7') },
    { d: 0.5, live: (c, t) => { mBoat(c, t, { x: 330 + lt * 14, y: 1090, s: 0.58, rock: 1.0 + tr, blue: 1, hero: { eyes: 'scared', mouth: 'o', arms: [1.15 + Math.sin(t * 7) * 0.3, -0.1, 1.0, -0.1] } }); } },
    { d: 1.2, live: (c, t) => { glow(c, 410, 760, 160, 'rgba(120,255,200,' + (0.3 + 0.15 * Math.sin(t * 4)) + ')'); } }], t);
  mist(c, t, 850, 300, 0.3, 6); tealNight(c, 0.4); darkness(c, 0.4, [{ x: 400, y: 740, r: 460, k: 0.8 }, { x: 330, y: 1000, r: 260, k: 0.6 }]); vignette(c, 0.55, 0.2, 0.74);
}
function sTally(c, t) {            // 5.6-8.7 the chalk marks of the five nights on the plank: one is crossed out
  const lt = t - TL.cut[2], cam = camAt([[0, 0, 0, 0.0], [3.1, 0, -20, 0.22]], lt), k1 = ez.out3(span(t, 5.9, 6.4)), k2 = ez.out3(span(t, 7.5, 8.1));
  view(c, cam, [{ d: 2, live: (c) => { c.fillStyle = lg(c, 0, -700, 0, 1300, [[0, '#07181c'], [1, '#143a3a']]); c.fillRect(-900, -700, 2600, 2400); } },
    { d: 0.3, live: (c, t) => { c.beginPath(); c.roundRect(-300, 640, 1400, 420, 30); inked(c, MC.wood, 6); c.strokeStyle = MC.woodDk; c.lineWidth = 4; for (let i = 1; i < 6; i++) { c.beginPath(); c.moveTo(-300, 640 + i * 70); c.lineTo(1100, 640 + i * 70); c.stroke(); }
        c.lineCap = 'round'; c.strokeStyle = 'rgba(240,240,225,0.92)'; c.lineWidth = 13; for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(110 + i * 110, 730); c.lineTo(104 + i * 110, 900); c.stroke(); }
        c.strokeStyle = '#ff3347'; c.lineWidth = 11; c.beginPath(); c.moveTo(60, 700); c.lineTo(60 + 120 * k1, 700 + 230 * k1); c.stroke();
        if (k2 > 0) { c.lineWidth = 8; c.beginPath(); c.ellipse(224, 815, 52 * k2 + 4, 124 * k2 + 4, 0, 0, TAU); c.stroke(); } lanternArt(c, 640, 470, 2.1, t, 1); } }], t);
  tealNight(c, 0.34); darkness(c, 0.46, [{ x: 360, y: 820, r: 500, k: 0.9 }, { x: 640, y: 470, r: 300, k: 0.6 }]);
  hud(c, 'RAAT 2 / 5', 40, 250, { col: '#ffd23f', alpha: span(t, 5.8, 6.0) }); vignette(c, 0.55, 0.2, 0.74);
}
function sPillar(c, t) {           // 8.7-11.1 the fourth pillar, the crack
  const lt = t - TL.cut[3], cam = camAt([[0, 0, 40, 0.0], [2.4, 0, -20, 0.34]], lt);
  view(c, cam, [{ d: 0.5, live: (c, t) => pillarClose(c, t, { crack: 0.3 }) }], t);
  tealNight(c, 0.36); darkness(c, 0.4, [{ x: 360, y: 520, r: 560, k: 0.9 }]); vignette(c, 0.55, 0.2, 0.74);
}
function sSand(c, t) {             // 11.1-14.6 sand, not cement, pours out of the crack
  const lt = t - TL.cut[4], cam = camAt([[0, 0, 30, 0.08], [3.5, 0, -90, 0.5]], lt);
  view(c, cam, [{ d: 0.5, live: (c, t) => pillarClose(c, t, { crack: 0.65, sand: 1 }) }], t);
  tealNight(c, 0.34); darkness(c, 0.4, [{ x: 360, y: 640, r: 520, k: 0.95 }]); popWord(c, 'RET!', 560, 700, t, 11.9, { px: 74, col: '#ffd98a', hold: 0.9, r: 0.08 }); vignette(c, 0.55, 0.2, 0.74);
}
function waterFront(c, y) { c.fillStyle = lg(c, 0, y, 0, y + 340, [[0, 'rgba(10,36,40,0.0)'], [0.12, '#0d2c30'], [1, '#050f12']]); c.fillRect(-900, y, 2600, 900); }
function sSwim(c, t) {             // 14.6-17.0 Rubi swims up with a torch
  const lt = t - TL.cut[5], cam = camAt([[0, ...aimAt(0.3, 330, 700, 0.0)], [2.4, ...aimAt(0.3, 340, 690, 0.22)]], lt), sp = t > 14.7 && t < 16.8, tx = 330 + 91 * 3.2, ty = 1560 - 172 * 3.2;
  view(c, cam, [{ d: 3, live: (c) => { c.fillStyle = lg(c, 0, -700, 0, 1300, [[0, '#07181c'], [1, '#1b4a48']]); c.fillRect(-900, -700, 2600, 2400); } }, { d: 2, cache: ['m_far2', -900, 380, 1700, 760, (c) => hillsArt(c, -900, 1700, 700, 60, '#0e2a2a', 'mfar2', '#1d4a48')] },
    { d: 0, live: (c, t) => { torchBeam(c, tx, ty, -0.45, 1100, 1, 0.16); rubi(c, { x: 330, y: 1560, s: 3.2, t, look: [0.6, 0], mouth: talk(t, 14.7, 16.8, 11), arms: [1.45, 0.1, 0.1, 0.3] }); torchBody(c, tx - 6, ty, -0.45); } },
    { d: -0.05, live: (c, t) => { waterFront(c, 1180); ripples(c, t, 1200, 1500, 10, 'mr4', 0.3); } }], t);
  tealNight(c, 0.28); darkness(c, 0.36, [{ x: 360, y: 760, r: 480, k: 0.9 }]); waves(c, 400, 900, t, 14.7, 16.8, -1); vignette(c, 0.55, 0.18, 0.74);
}
function sRubiBoat(c, t) {         // 17.0-20.5 she comes alongside the boat, torch in her hand
  const lt = t - TL.cut[6], cam = camAt([[0, 10, 0, 0.0], [3.5, -30, -10, 0.2]], lt), ang = lerp(-0.4, -2.4, ez.inout3(span(t, 19.4, 20.3))), rx = 600, ry = 1250, rs = 1.25;
  mShot(c, cam, t, { x: 230, y: 1010, s: 0.95, rock: 0.5, blue: 1, hero: { eyes: 'scared', look: [0.8, 0], mouth: 'line' } }, [{ d: 0.45, live: (c, t) => { const tx = rx - 91 * rs, ty = ry - 172 * rs; torchBeam(c, tx, ty, ang < -1.57 ? ang : -2.7, 700, 1, 0.15); rubi(c, { x: rx, y: ry, s: rs, f: -1, t, look: [0.5, 0], mouth: talk(t, 17.1, 20.4, 11), arms: [1.45, 0.1, 0.1, 0.3] }); torchBody(c, tx + 6, ty, Math.PI + 0.3); waterFront(c, ry - 120); ripples(c, t, ry - 100, ry + 200, 10, 'mr11', 0.3); } }]);
  tealNight(c, 0.36); const [lx, ly] = toScreen(cam, 0.5, ...mLanternPos({ x: 230, y: 1010, s: 0.95 })); darkness(c, 0.46, [{ x: lx, y: ly, r: 480, k: 0.9 }, { x: rx, y: ry - 200, r: 320, k: 0.7 }]); vignette(c, 0.55, 0.2, 0.74);
}
function sRubiFace(c, t) {         // 20.5-22.6 close on Rubi: her mother was on that bus
  const lt = t - TL.cut[7], cam = camAt([[0, ...aimAt(0.3, 330, 700, 0.02)], [2.1, ...aimAt(0.3, 335, 690, 0.2)]], lt);
  view(c, cam, [{ d: 3, live: (c) => { c.fillStyle = lg(c, 0, -700, 0, 1300, [[0, '#07181c'], [1, '#1f5450']]); c.fillRect(-900, -700, 2600, 2400); glow(c, 620, 520, 300, 'rgba(255,250,210,0.2)'); } },
    { d: 0, live: (c, t) => { rubi(c, { x: 330, y: 1560, s: 3.3, t, eyes: 'sad', look: [0.5, 0.1], mouth: talk(t, 20.65, 22.3, 12), arms: [0.5, 0.4, 0.3, 0.3] }); } },
    { d: -0.05, live: (c, t) => { waterFront(c, 1230); } }], t);
  tealNight(c, 0.28); darkness(c, 0.38, [{ x: 360, y: 720, r: 450, k: 0.9 }]); vignette(c, 0.55, 0.18, 0.74);
}
function sPlate(c, t) {            // 22.6-25.7 the rusty plate on the pillar: THAKUR BUILDERS
  const lt = t - TL.cut[8], cam = camAt([[0, 0, 60, 0.0], [3.1, 0, 20, 0.4]], lt);
  view(c, cam, [{ d: 1, live: (c, t) => pillarClose(c, t, { crack: 0.5 }) },
    { d: 0.7, live: (c, t) => { c.save(); c.translate(360, 590); c.rotate(-0.03); c.beginPath(); c.roundRect(-262, -118, 524, 236, 12); inked(c, '#6e4a2a', 6); c.strokeStyle = 'rgba(40,20,8,0.5)'; c.lineWidth = 8; [[-180, -70, 90], [120, 60, 120], [200, -80, 60]].forEach(([bx, by, r]) => { c.beginPath(); c.ellipse(bx, by, r, r * 0.4, 0.3, 0, TAU); c.stroke(); });
        [[-236, -92], [236, -92], [-236, 92], [236, 92]].forEach(([bx, by]) => { c.beginPath(); c.arc(bx, by, 9, 0, TAU); inked(c, '#3a2a1a', 3); });
        txt(c, 'THAKUR', 0, -8, { f: fitF(c, 'THAKUR', 92, 440), c: '#ecdca8', a: 'center', st: INK, sw: 9 }); txt(c, 'BUILDERS', 0, 82, { f: fitF(c, 'BUILDERS', 82, 440), c: '#ecdca8', a: 'center', st: INK, sw: 9 }); c.restore(); } }], t);
  torchBeam2(c, t); tealNight(c, 0.32); darkness(c, 0.42, [{ x: 360, y: 590, r: 520, k: 0.95 }]); vignette(c, 0.55, 0.2, 0.74);
}
function torchBeam2(c, t) { torchBeam(c, -40, 1300, -0.95 + Math.sin(t * 2) * 0.03, 1100, 0.8, 0.14); }
function sBox(c, t) {              // 25.7-28.9 behind the pillar, in the water, a tin box
  const lt = t - TL.cut[9], cam = camAt([[0, 0, 0, 0.0], [3.2, -10, -30, 0.3]], lt), bx = 470, by = 930;
  view(c, cam, [{ d: 3, live: (c) => { c.fillStyle = lg(c, 0, -700, 0, 1300, [[0, '#07181c'], [1, '#143a3a']]); c.fillRect(-900, -700, 2600, 2400); } },
    { d: 1, live: (c, t) => { c.beginPath(); c.rect(-260, 260, 340, 640); inked(c, '#2c3d3a', 5); c.fillStyle = lg(c, 0, 840, 0, 1500, [[0, '#0d3436'], [1, '#050f12']]); c.fillRect(-900, 840, 2600, 1100); c.fillStyle = INK; c.fillRect(-900, 836, 2600, 5); ripples(c, t, 860, 1500, 20, 'mp2', 0.28); } },
    { d: 0.5, live: (c, t) => { glow(c, bx, by - 10, 200, 'rgba(255,250,210,0.25)'); tinBox(c, bx, by + 10, 1.35, t); c.beginPath(); c.ellipse(bx, by + 52, 190, 24, 0, 0, TAU); c.strokeStyle = 'rgba(190,235,225,0.5)'; c.lineWidth = 3; c.stroke(); } }], t);
  torchBeam(c, -60, 1450, -0.5, 1200, 1, 0.12); mist(c, t, 800, 250, 0.25, 7); tealNight(c, 0.3); darkness(c, 0.42, [{ x: bx, y: by - 30, r: 440, k: 0.95 }]); vignette(c, 0.55, 0.2, 0.74);
}
function sCrack(c, t) {            // 28.9-31.7 SCARE: the crack opens, a wet hand with the red bangle comes out
  const S = TL.scare, lt = t - TL.cut[10], cam = camAt([[0, 0, -60, 0.1], [S - TL.cut[10], 0, -90, 0.16], [S - TL.cut[10] + 0.1, 0, -60, 0.4], [2.8, 0, -80, 0.44]], lt), k = ez.out3(span(t, S - 0.05, S + 0.3)), op = ez.inout3(span(t, 29.2, S));
  c.save(); shake(c, t, [S + 0.02, S + 0.16], 18, 0.5);
  view(c, cam, [{ d: 1, live: (c, t) => pillarClose(c, t, { crack: 0.5 + op * 0.9, sand: 0.4 }) }, { d: 0.7, live: (c, t) => darkEyes(c, 354, 470, 3.2, t, ez.inout3(span(t, 29.8, 30.3)) * 0.9) },
    { d: 0.2, live: (c, t) => deadHand(c, 360, 1060, 2.3, t, k, { ph: 1, bangle: true }) }], t);
  c.restore(); tealNight(c, 0.36); darkness(c, 0.4, [{ x: 360, y: 700, r: 500, k: 0.95 }]); vignette(c, 0.6, 0.16, 0.72);
}
function sPush(c, t) {             // 31.7-34.1 the box slides across the water to your boat, pushed from below
  const lt = t - TL.cut[11], u = ez.inout3(span(t, 31.9, 33.6)), bx = lerp(660, 345, u), cam = camAt([[0, 20, 0, 0.0], [2.4, -10, -10, 0.14]], lt);
  view(c, cam, [M_SKY, M_FAR, M_WATER, { d: 0.9, live: (c, t) => ripples(c, t, 660, 1500, 24, 'mr6') },
    { d: 0.8, live: (c, t) => { deadHand(c, bx + 150, 1090, 0.75, t, ez.out3(span(t, 31.8, 32.2)), { ph: 3 }); tinBox(c, bx, 1010, 0.9, t, { rot: -0.1 }); } },
    { d: 0.5, live: (c, t) => mBoat(c, t, { x: 170, y: 1010, s: 0.7, rock: t > 33.55 ? 1.6 : 0.4, blue: 1, hero: { eyes: 'scared', look: [0.9, 0.1], mouth: 'o', arms: [1.5, 0.2, 1.3, 0.2] } }) }], t);
  c.save(); shake(c, t, [33.6], 10, 0.3); c.restore(); mist(c, t, 900, 300, 0.25, 8); tealNight(c, 0.36); darkness(c, 0.45, [{ x: bx, y: 960, r: 460, k: 0.9 }, { x: 170, y: 900, r: 300, k: 0.5 }]); vignette(c, 0.55, 0.2, 0.74);
}
function sDoobi2(c, t) {           // 34.1-39.3 the drowned woman: "one clue every night" (the box in the front)
  const lt = t - TL.cut[12], cam = camAt([[0, ...aimAt(0.3, 340, 700, 0.0)], [5.2, ...aimAt(0.3, 330, 690, 0.24)]], lt), sp = (t > 34.2 && t < 35.75) || (t > 37.5 && t < 39.0);
  view(c, cam, [{ d: 3, live: (c) => { c.fillStyle = lg(c, 0, -700, 0, 1300, [[0, '#07181c'], [1, '#1b4a48']]); c.fillRect(-900, -700, 2600, 2400); glow(c, 600, 500, 300, 'rgba(255,170,70,0.18)'); } },
    { d: 0, live: (c, t) => doobi(c, { x: 330, y: 1560, s: 3.2, t, look: [0.6, 0], mouth: talk(t, 34.2, 39.0, 11) === 'o' && sp ? 'o' : 'line' }) },
    { d: -0.05, live: (c, t) => { waterFront(c, 1160); ripples(c, t, 1180, 1500, 10, 'mr4', 0.3); tinBox(c, 520, 1250, 1.3, t, { ph: 2 }); } }], t);
  tealNight(c, 0.3); darkness(c, 0.4, [{ x: 360, y: 700, r: 440, k: 0.9 }]); waves(c, 400, 880, t, 34.2, 39.0, -1); vignette(c, 0.55, 0.18, 0.74);
}
function sQ(c, t) {                // 39.3-42.6 the vote: open the box / send Rubi home
  const lt = t - TL.cut[13], half = (x0, fn) => { c.save(); c.beginPath(); c.rect(x0, 0, W / 2, H); c.clip(); fn(c); c.restore(); }, cam = camAt([[0, 0, 0, 0], [3.3, 0, -4, 0.06]], lt);
  half(0, (c) => { view(c, cam, [M_SKY, M_FAR, M_WATER, { d: 0.9, live: (c, t) => ripples(c, t, 660, 1500, 16, 'mr8') }, { d: 0.5, live: (c, t) => { mBoat(c, t, { x: 180, y: 800, s: 0.6, blue: 1, hero: { eyes: 'scared', mouth: 'o', arms: [1.9, 0.2, 1.7, 0.2] } }); tinBox(c, 200, 700, 0.5, t); } }], t); tealNight(c, 0.36); });
  half(W / 2, (c) => { view(c, cam, [M_SKY, M_FAR, M_WATER, { d: 0.9, live: (c, t) => ripples(c, t, 660, 1500, 16, 'mr9') }, { d: 0.5, live: (c, t) => { const rx = 560 + Math.sin(t * 1.5) * 6; torchBeam(c, rx - 40, 880, -0.5, 500, 1, 0.14); rubi(c, { x: rx, y: 1000, s: 0.95, t, eyes: 'scared', look: [0.5, 0], mouth: 'o', arms: [1.45, 0.1, 0.1, 0.3] }); waterFront(c, 880); } }], t); tealNight(c, 0.36); });
  c.beginPath(); c.moveTo(W / 2, -20); c.lineTo(W / 2, H + 20); stroke2(c, '#fff', 8); txt(c, 'KYA KAROGE?', W / 2, 300, { f: TITLE_F(64), c: '#ffd23f', a: 'center', st: INK, sw: 14, s: pop(t, 39.4, 0.3, 2) || 0.001 });
  choiceCards(c, t, 'DABBA|KHOLO', 'RUBI KO|BHEJO', 39.6, 40.9, 1010); vignette(c, 0.4, 0.25, 0.8);
}
function sEnd(c, t) { sm3End(c, t, { t0: TL.cut[14], kicker: 'COMMENT MEIN BATAO', lines: ['DABBA', 'YA', 'RUBI?'], btn: 'PART 3 KAL', bg: (c) => glow(c, W / 2, 640, 460, 'rgba(60,170,160,0.25)') }); }
const SCENES = [sRow, sTurn, sTally, sPillar, sSand, sSwim, sRubiBoat, sRubiFace, sPlate, sBox, sCrack, sPush, sDoobi2, sQ, sEnd];
const CUTS = TL.cut.slice(1).map((t, i) => (i === 9 ? { t, d: 0.14, type: 'whip', dir: 1 } : { t, d: 0.001 }));
const COVER = { a: 'PUL KE KHAMBE', b: 'MEIN RET!', part: 2, series: 'Aakhri Phera', dy: 0, draw: (c) => {
  pillarClose(c, 1.0, { crack: 0.9, sand: 1 }); glow(c, 360, 560, 340, 'rgba(90,184,255,0.3)'); darkEyes(c, 354, 560, 3.6, 1.0, 1);
  paleFingers(c, 300, 860, 1.15, 1.0); bangle(c, 300, 990, 1.1, 1.0); } };

function explainer(ctx, t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none'; ctx.globalCompositeOperation = 'source-over';
  if (t < SM3_COVER_T - 0.001) { coverCard(ctx, COVER); return; }
  composite(ctx, t, SCENES, CUTS, (c) => { c.fillStyle = '#000'; c.fillRect(0, 0, W, H); });
  if (t >= TL.scare && t < TL.scare + 0.4) { const r = rng('gl' + Math.floor(t * 30)); for (let i = 0; i < 7; i++) { const y = r() * H, h = 10 + r() * 60; ctx.drawImage(ctx.canvas, 0, y, W, h, (r() - 0.5) * 80, y, W, h); } }
  ctx.setTransform(1, 0, 0, 1, 0, 0); if (t < TL.cut[14]) { ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = 'rgb(6,16,16)'; ctx.fillRect(0, 0, W, H); ctx.globalCompositeOperation = 'source-over'; } grain(ctx, t, 0.04);
  if (t >= TL.scare && t < TL.scare + 0.12) { ctx.fillStyle = '#fff'; ctx.globalAlpha = 0.65 * (1 - span(t, TL.scare, TL.scare + 0.12)); ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
  title(ctx, t); if (t < TL.cut[14]) captions(ctx, t);
}

// =================================== SOUND SCORE ===================================
function scoreSound(k) {
  k = gainKit(k, 1.7); const S = TL.scare;
  k.drone(0.3, 14.0, { note: 'A1', gain: 0.5 }); k.drone(14.0, TL.cut[10], { note: 'E1', gain: 0.62 }); k.drone(TL.cut[10], S, { note: 'D1', gain: 0.65 }); k.drone(S + 0.3, TL.D, { note: 'F1', gain: 0.8 });
  k.hiss(0.3, { color: 'pink', dur: 43, filter: 'bandpass', ff: [[0, 260], [20, 420], [42, 300]], q: 0.6, gain: 0.03, a: 1.5, hold: 39, bus: 'amb' });
  for (let t = 0.5; t < 2.6; t += 0.55) k.hiss(t, { color: 'brown', dur: 0.3, filter: 'lowpass', ff: 650, gain: 0.06, soft: true, a: 0.05 });
  k.voice(0.9, { f: [[0, 150], [0.07, 66]], dur: 0.14, gain: 0.2, soft: true });
  k.hiss(5.9, { color: 'pink', dur: 0.3, filter: 'bandpass', ff: 3200, q: 1.2, gain: 0.09 }); k.hiss(7.5, { color: 'pink', dur: 0.4, filter: 'bandpass', ff: 3000, q: 1.2, gain: 0.09 });
  k.hiss(11.2, { color: 'pink', dur: 3.2, filter: 'bandpass', ff: [[0, 2200], [3, 3200]], q: 0.8, gain: 0.05, a: 0.4, hold: 2.4 });
  k.hiss(14.6, { color: 'pink', dur: 0.5, filter: 'bandpass', ff: [[0, 900], [0.4, 2400]], q: 1, gain: 0.1 });
  k.voice(16.0, { f: [[0, 70], [0.5, 50]], dur: 0.9, gain: 0.07, a: 0.3, filter: 'lowpass', ff: 300, verb: 0.5 });
  k.play('tick', 22.7, { f: 2400, gain: 0.4 }); k.voice(22.7, { f: [[0, 120], [0.3, 70]], dur: 0.5, gain: 0.12, soft: true });
  k.voice(27.2, { f: [[0, 98], [1.1, 88]], dur: 1.4, gain: 0.05, a: 0.2, filter: 'lowpass', ff: 420, verb: 0.5 });
  for (let t = 29.0; t < S - 0.3; t += 0.8) { k.voice(t, { f: [[0, 80], [0.1, 42]], dur: 0.22, gain: 0.13, soft: true }); k.voice(t + 0.17, { f: [[0, 70], [0.1, 38]], dur: 0.2, gain: 0.09, soft: true }); }
  k.play('riser', S - 1.5, { dur: 1.45, gain: 0.15 }); k.play('stamp', S, { gain: 0.9 }); k.play('boom', S, { gain: 0.85 }); k.play('glitch', S, { gain: 0.45 });
  k.voice(S, { type: 'sawtooth', f: [[0, 640], [0.1, 2000], [0.5, 1300]], dur: 0.6, gain: 0.1, a: 0.003, filter: 'bandpass', ff: 2100, q: 1.2, verb: 0.3 });
  k.hiss(S, { color: 'brown', dur: 1.6, filter: 'lowpass', ff: 500, gain: 0.12, a: 0.05 });
  k.hiss(31.9, { color: 'brown', dur: 1.7, filter: 'lowpass', ff: 700, gain: 0.07, a: 0.2 }); k.voice(33.6, { f: [[0, 120], [0.12, 52]], dur: 0.3, gain: 0.26 });
  k.play('tick', 39.4, { f: 3000, gain: 0.5 }); k.play('pop', 39.6, { f: 620, gain: 0.45 }); k.play('pop', 40.9, { f: 760, gain: 0.45 }); SND.chord(k, TL.cut[14], ['D3', 'F3', 'Ab3'], 0.6, 2.2);
}
