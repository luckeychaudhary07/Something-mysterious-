// =====================================================================================================
// Series M "Aakhri Phera", Part 3  (Horror Toon 2.5D, SM3)  engine BAHAR: the ledger page (clue 3: 300 bags billed, 40 used, Raghu the night guard)
// =====================================================================================================
// times come from caps.json (voice 44.1 s). 0-0.2 s = cover frame. The question and "Part 3, kal" are scope short.
const TL = { D: 45.1, cut: [0, 2.9, 5.6, 8.8, 11.8, 15.2, 17.7, 20.95, 24.4, 27.5, 28.85, 31.0, 33.4, 37.6, 39.4, 42.4], scare: 27.85 };
const TITLE = { t: [0.32, 2.6], l1: 'PART 3', l2: 'AAKHRI PHERA' };
// @CAPS
const RULES = [];
const END = null;
// @OPEN
// @USE sm3-kit

SAMPLE_CUES.push([0.4, 'graveyard_wind', { gain: 0.12, from: 1.0, dur: 10.0, fadeIn: 1.0, fadeOut: 1.6 }]);
SAMPLE_CUES.push([24.5, 'horror_swish', { gain: 0.22, hitAt: 0.99 }]);
SAMPLE_CUES.push([23.4, 'zombie_gasp', { gain: 0.16 }]);
SAMPLE_CUES.push([TL.scare, 'hit_drum', { gain: 0.75, hitAt: 0.03 }]);
SAMPLE_CUES.push([33.0, 'graveyard_wind', { gain: 0.1, from: 5.0, dur: 5.0, fadeIn: 0.5, fadeOut: 1.2 }]);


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

// ---------- Part 3: new props ----------
function tinBoxOpen(c, x, y, s, t, o = {}) {      // the rusty tin box with its lid: o.lid 0 (shut) .. 1 (wide open), o.glow = light from inside
  const lid = o.lid || 0, bob = Math.sin(t * 1.7 + (o.ph || 0)) * 3 * s + (lid > 0 && lid < 0.3 ? Math.sin(t * 40) * 1.5 * s : 0);
  c.save(); c.translate(x, y + bob); c.rotate(o.rot || 0); c.scale(s, s); c.lineJoin = c.lineCap = 'round';
  c.beginPath(); c.roundRect(-120, -70, 240, 110, 10); inked(c, '#7d8580', 5);
  c.strokeStyle = 'rgba(80,44,20,0.55)'; c.lineWidth = 9; [[-84, -10, 30], [26, 12, 44], [76, -20, 26]].forEach(([bx, by, r]) => { c.beginPath(); c.ellipse(bx, by, r, r * 0.55, 0.4, 0, TAU); c.stroke(); });
  [[-104, -34], [104, -34], [-104, 18], [104, 18]].forEach(([bx, by]) => { c.beginPath(); c.arc(bx, by, 6, 0, TAU); inked(c, '#4a4f4c', 2.5); });
  if (lid > 0) { c.beginPath(); c.ellipse(0, -70, 114, 16, 0, 0, TAU); c.fillStyle = '#050a0a'; c.fill(); if (o.glow) { glow(c, 0, -76, 150, 'rgba(255,240,190,' + (0.35 * o.glow) + ')', 0.9); c.beginPath(); c.roundRect(-70, -112, 140, 50, 6); inked(c, '#d9c79a', 3); } }
  c.save(); c.translate(-126, -70); c.rotate(-lid * 1.95); c.beginPath(); c.roundRect(0, -24, 252, 34, 10); inked(c, '#8e9690', 5); if (lid < 0.05) { c.beginPath(); c.roundRect(108, -16, 36, 40, 6); inked(c, '#b8923a', 3.5); } c.restore();
  c.restore();
}
function ledgerPage(c, x, y, s, t, o = {}) {      // an old ledger page (Latin letters): columns SAMAN / BORI / BILL, the row of cement, o.k1 o.k2 = reveal of the numbers, o.name = reveal of the shaky name
  c.save(); c.translate(x, y); c.rotate(o.rot || 0); c.scale(s, s); c.lineJoin = c.lineCap = 'round';
  c.beginPath(); c.roundRect(-250, -330, 500, 660, 8); inked(c, '#d9c79a', 6); c.strokeStyle = 'rgba(120,80,30,0.25)'; c.lineWidth = 14; [[-170, -250, 60], [150, 120, 80], [-60, 270, 70]].forEach(([bx, by, r]) => { c.beginPath(); c.ellipse(bx, by, r, r * 0.6, 0.5, 0, TAU); c.stroke(); });
  c.strokeStyle = 'rgba(120,60,40,0.55)'; c.lineWidth = 3; for (let i = 0; i < 12; i++) { c.beginPath(); c.moveTo(-232, -262 + i * 44); c.lineTo(232, -262 + i * 44); c.stroke(); }
  c.beginPath(); c.moveTo(-60, -300); c.lineTo(-60, 300); c.moveTo(110, -300); c.lineTo(110, 300); c.stroke();
  const ink = '#2a1a10';
  txt(c, 'BAHI KHATA', 0, -286, { f: TITLE_F(40), c: '#5a2a1a', a: 'center' });
  txt(c, 'SAMAN', -150, -230, { f: MONO(20), c: ink, a: 'center' }); txt(c, 'LAGI', 25, -230, { f: MONO(20), c: ink, a: 'center' }); txt(c, 'BILL', 170, -230, { f: MONO(20), c: ink, a: 'center' });
  [['CEMENT', '300', '300'], ['LOHA', '12', '8'], ['RET', '--', '--'], ['PAANI', '--', '--']].forEach(([a, b, d], i) => { const yy = -182 + i * 44; txt(c, a, -150, yy, { f: MONO(22), c: ink, a: 'center' }); if (a !== 'CEMENT') { txt(c, b, 25, yy, { f: MONO(22), c: ink, a: 'center' }); txt(c, d, 170, yy, { f: MONO(22), c: ink, a: 'center' }); } });
  const k1 = o.k1 == null ? 1 : o.k1, k2 = o.k2 == null ? 1 : o.k2;
  c.save(); c.globalAlpha = k1; txt(c, '300', 170, -182, { f: TITLE_F(40), c: '#7a1020', a: 'center' }); c.restore();
  c.save(); c.globalAlpha = k2; txt(c, '40', 25, -182, { f: TITLE_F(40), c: '#7a1020', a: 'center' }); if (k2 > 0.4) { c.strokeStyle = '#d02a3a'; c.lineWidth = 6; c.beginPath(); c.ellipse(25, -194, 50, 27, -0.1, 0, TAU * Math.min(1, (k2 - 0.4) / 0.6)); c.stroke(); } c.restore();
  if (o.name) { const a = o.name; c.save(); c.globalAlpha = Math.min(1, a * 1.4); ['RAGHU', 'CHAUKIDAR'].forEach((w, i) => { const R = rng('rg' + i); let xx = -200; for (let j = 0; j < w.length; j++) { const fs = i ? 44 : 62, lx = xx + (R() - 0.5) * 6; xx += textW(c, w[j], TITLE_F(fs)) + 4; const ly = 160 + i * 70 + Math.sin(t * 9 + j * 2) * 3 + (R() - 0.5) * 8; if (j / w.length <= a) txt(c, w[j], lx, ly, { f: TITLE_F(fs), c: '#7a1020', a: 'left', r: (R() - 0.5) * 0.3 }); } }); c.restore(); }
  c.restore();
}
function godownArt(c, x, base, s, lit, t) {       // the contractor's godown on the bank: shed, door, a window, cement sacks stacked in front
  c.save(); c.translate(x, base); c.scale(s, s); c.lineJoin = c.lineCap = 'round';
  c.beginPath(); c.rect(-260, -280, 520, 280); inked(c, '#2d3a36', 5); c.beginPath(); c.moveTo(-290, -280); c.lineTo(0, -380); c.lineTo(290, -280); c.closePath(); inked(c, '#1d2826', 5);
  c.beginPath(); c.rect(-70, -190, 140, 190); inked(c, '#1a201e', 4); c.beginPath(); c.roundRect(120, -220, 90, 70, 6); inked(c, lit ? '#ffd87a' : '#0d1413', 4); if (lit) { glow(c, 165, -185, 200, 'rgba(255,210,110,' + (0.55 + 0.08 * Math.sin(t * 13)) + ')', 1); glow(c, 0, -90, 230, 'rgba(255,210,110,0.4)', 1); }
  [[-240, -40], [-170, -40], [-205, -94]].forEach(([sx, sy]) => { c.beginPath(); c.roundRect(sx - 34, sy - 24, 68, 48, 9); inked(c, '#b8b3a0', 3.5); txt(c, 'THAKUR', sx, sy + 5, { f: MONO(11), c: '#5a2a1a', a: 'center' }); });
  [[190, -30], [250, -30], [220, -80]].forEach(([sx, sy]) => { c.beginPath(); c.roundRect(sx - 34, sy - 24, 68, 48, 9); inked(c, '#b8b3a0', 3.5); });
  c.restore();
}
const M_GUARD = { jacket: '#6b6a4c', pants: '#55563e', skin: '#5a3c2c', hair: '#0a0a0a', police: true, bag: false };
function guardMan(c, o) {         // Raghu the night guard: khaki, cap, stick; his legs vanish into the mist (o.mistY = screen y where the water-mist starts)
  toon(c, Object.assign({}, M_GUARD, { eyes: 'void', mouth: 'line', blink: false }, o));
}
function waterFront(c, y) { c.fillStyle = lg(c, 0, y, 0, y + 340, [[0, 'rgba(10,36,40,0.0)'], [0.12, '#0d2c30'], [1, '#050f12']]); c.fillRect(-900, y, 2600, 900); }
function ledgerLines(c, x, y, w) { c.strokeStyle = 'rgba(120,60,40,0.5)'; c.lineWidth = 3; for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(x, y + i * 40); c.lineTo(x + w, y + i * 40); c.stroke(); } }
function bgDark(c, top = '#07181c', bot = '#143a3a') { c.fillStyle = lg(c, 0, -700, 0, 1300, [[0, top], [1, bot]]); c.fillRect(-900, -700, 2600, 2400); }

// ---------- scenes ----------
function sBoxShut(c, t) {          // 0-2.9 the tin box on the floor of your boat, its lid rattles, the lantern is blue
  const cam = camAt([[0, 20, 20, 0.0], [2.9, -10, -40, 0.3]], t), lid = 0.12 * Math.max(0, Math.sin(t * 3.4)) + ez.in3(span(t, 1.6, 2.8)) * 0.4;
  mShot(c, cam, t, { x: 360, y: 960, s: 1.15, rock: 0.9, blue: 1, hero: { eyes: 'scared', look: [0.9, 0.3], mouth: 'o', arms: [0.9, -0.3, 0.8, -0.3] } },
    [{ d: 0.3, live: (c, t) => mist(c, t, 880, 400, 0.22, 3) }, { d: 0.45, live: (c, t) => tinBoxOpen(c, 452, 942, 0.6, t, { lid, glow: lid * 1.5 }) }]);
  tealNight(c, 0.34); const [lx, ly] = toScreen(cam, 0.5, ...mLanternPos({ x: 360, y: 960, s: 1.15 })); darkness(c, 0.46, [{ x: lx, y: ly + 40, r: 560, k: 0.95 }, { x: 440, y: 950, r: 300, k: 0.7 }]);
  vignette(c, 0.5, 0.2, 0.76); resultBar(c, t, { A: 'DABBA KHOLO', B: 'RUBI KO BHEJO' }, 0.25, 2.5);
}
function sLid(c, t) {              // 2.9-5.6 close on the box: the lid lifts by itself, light and a paper inside
  const lt = t - TL.cut[1], cam = camAt([[0, 0, 40, 0.0], [2.7, 0, -30, 0.32]], lt), lid = ez.out3(span(t, 3.2, 4.4));
  view(c, cam, [{ d: 3, live: (c) => bgDark(c, '#07181c', '#17433f') }, { d: 1, live: (c, t) => { c.fillStyle = lg(c, 0, 1000, 0, 1500, [[0, '#0d3436'], [1, '#050f12']]); c.fillRect(-900, 1000, 2600, 1200); c.fillStyle = INK; c.fillRect(-900, 996, 2600, 5); ripples(c, t, 1020, 1500, 10, 'mp3', 0.25); } },
    { d: 0.5, live: (c, t) => tinBoxOpen(c, 330, 960, 2.0, t, { lid, glow: lid }) }, { d: 0.1, live: (c, t) => { const u = ez.out3(span(t, 4.0, 5.0)); if (u > 0) { c.save(); c.globalAlpha = u; c.translate(330, 760 - 60 * u); c.rotate(-0.05); c.beginPath(); c.roundRect(-110, -70, 220, 160, 5); inked(c, '#d9c79a', 4); ledgerLines(c, -96, -40, 192); c.restore(); } } }], t);
  tealNight(c, 0.3); darkness(c, 0.4, [{ x: 330, y: 780, r: 520, k: 0.95 }]); popWord(c, 'KHULA!', 560, 440, t, 3.3, { px: 70, col: '#ffd98a', hold: 0.8, r: 0.08 }); vignette(c, 0.55, 0.2, 0.74);
}
function sTally3(c, t) {           // 5.6-8.8 the chalk marks: two crossed out, the third circled
  const lt = t - TL.cut[2], cam = camAt([[0, 0, 0, 0.0], [3.2, 0, -20, 0.22]], lt), k1 = ez.out3(span(t, 5.8, 6.2)), k2 = ez.out3(span(t, 6.3, 6.7)), k3 = ez.out3(span(t, 7.5, 8.1));
  view(c, cam, [{ d: 2, live: (c) => bgDark(c) },
    { d: 0.3, live: (c, t) => { c.beginPath(); c.roundRect(-300, 640, 1400, 420, 30); inked(c, MC.wood, 6); c.strokeStyle = MC.woodDk; c.lineWidth = 4; for (let i = 1; i < 6; i++) { c.beginPath(); c.moveTo(-300, 640 + i * 70); c.lineTo(1100, 640 + i * 70); c.stroke(); }
        c.lineCap = 'round'; c.strokeStyle = 'rgba(240,240,225,0.92)'; c.lineWidth = 13; for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(110 + i * 110, 730); c.lineTo(104 + i * 110, 900); c.stroke(); }
        c.strokeStyle = '#ff3347'; c.lineWidth = 11; [[60, k1], [170, k2]].forEach(([x0, k]) => { c.beginPath(); c.moveTo(x0, 700); c.lineTo(x0 + 120 * k, 700 + 230 * k); c.stroke(); });
        if (k3 > 0) { c.lineWidth = 8; c.beginPath(); c.ellipse(334, 815, 52 * k3 + 4, 124 * k3 + 4, 0, 0, TAU); c.stroke(); } lanternArt(c, 640, 470, 2.1, t, 1); } }], t);
  tealNight(c, 0.34); darkness(c, 0.46, [{ x: 360, y: 820, r: 500, k: 0.9 }, { x: 640, y: 470, r: 300, k: 0.6 }]);
  hud(c, 'RAAT 3 / 5', 40, 250, { col: '#ffd23f', alpha: span(t, 5.7, 5.9) }); vignette(c, 0.55, 0.2, 0.74);
}
function sLedger(c, t) {           // 8.8-11.8 the page out of the box, wet at the edges, Bahi Khata
  const lt = t - TL.cut[3], cam = camAt([[0, 0, 30, 0.0], [3.0, 0, -50, 0.34]], lt);
  view(c, cam, [{ d: 3, live: (c) => bgDark(c, '#07181c', '#10302f') }, { d: 0.5, live: (c, t) => ledgerPage(c, 360, 690, 1.3, t, { rot: -0.03, k1: 0, k2: 0 }) }], t);
  torchBeam(c, -80, 1400, -0.85, 1300, 0.7, 0.16); tealNight(c, 0.28); darkness(c, 0.4, [{ x: 360, y: 640, r: 560, k: 0.95 }]); vignette(c, 0.55, 0.2, 0.74);
}
function sNums(c, t) {             // 11.8-15.2 the row of cement: 300 on the bill, 40 used
  const lt = t - TL.cut[4], cam = camAt([[0, 0, 10, 0.05], [3.4, 0, -30, 0.3]], lt), k1 = ez.out3(span(t, 11.9, 12.5)), k2 = ez.out3(span(t, 14.0, 14.5));
  view(c, cam, [{ d: 3, live: (c) => bgDark(c, '#07181c', '#10302f') }, { d: 0.5, live: (c, t) => ledgerPage(c, 262, 900, 1.5, t, { rot: -0.03, k1, k2 }) }], t);
  torchBeam(c, -80, 1500, -0.85, 1300, 0.7, 0.16); tealNight(c, 0.26); darkness(c, 0.36, [{ x: 360, y: 700, r: 520, k: 0.95 }]);
  popWord(c, '300 BORI', 400, 420, t, 12.1, { px: 64, col: '#ffd98a', hold: 1.5, r: -0.05 }); popWord(c, 'LAGI 40!', 380, 440, t, 14.2, { px: 74, col: '#ff3347', hold: 0.9, r: 0.06 }); vignette(c, 0.55, 0.2, 0.74);
}
function sRubiF(c, t) {            // 15.2-17.7 Rubi: the bridge was built of sand
  const lt = t - TL.cut[5], cam = camAt([[0, ...aimAt(0.3, 330, 700, 0.0)], [2.5, ...aimAt(0.3, 335, 690, 0.22)]], lt);
  view(c, cam, [{ d: 3, live: (c) => { c.fillStyle = lg(c, 0, -700, 0, 1300, [[0, '#07181c'], [1, '#1f5450']]); c.fillRect(-900, -700, 2600, 2400); glow(c, 620, 520, 300, 'rgba(255,250,210,0.2)'); } },
    { d: 0, live: (c, t) => { torchBeam(c, 330 + 91 * 3.2, 1560 - 172 * 3.2, -2.6, 500, 0.5, 0.2); rubi(c, { x: 330, y: 1560, s: 3.3, t, eyes: 'scared', look: [0.2, 0.1], mouth: talk(t, 15.3, 17.3, 13), arms: [1.3, 0.3, 0.3, 0.3] }); } },
    { d: -0.05, live: (c, t) => { waterFront(c, 1230); } }], t);
  tealNight(c, 0.28); darkness(c, 0.38, [{ x: 360, y: 720, r: 450, k: 0.9 }]); vignette(c, 0.55, 0.18, 0.74);
}
function sPage(c, t) {             // 17.7-20.95 you lift the page into the torch light, your hands tremble
  const lt = t - TL.cut[6], cam = camAt([[0, 30, 20, 0.0], [3.2, -20, -40, 0.26]], lt), tr = Math.sin(t * 19) * 3;
  view(c, cam, [{ d: 3, live: (c) => bgDark(c, '#07181c', '#10302f') },
    { d: 0.5, live: (c, t) => { ledgerPage(c, 360 + tr, 760, 1.25, t, { rot: -0.05 + Math.sin(t * 5) * 0.01, name: 0 }); [[-190, 1], [190, -1]].forEach(([dx, sg]) => { c.save(); c.translate(360 + dx * 1.3 + tr, 1060); c.lineJoin = c.lineCap = 'round'; c.beginPath(); c.roundRect(-46, -90, 92, 200, 40); inked(c, '#6a4630', 4); c.beginPath(); c.roundRect(-30 * sg - 24, -96, 48, 70, 24); inked(c, '#6a4630', 4); c.restore(); }); } }], t);
  torchBeam(c, 700, 1500, -2.3, 1300, 0.9, 0.17); tealNight(c, 0.28); darkness(c, 0.4, [{ x: 360, y: 760, r: 540, k: 0.95 }]); vignette(c, 0.55, 0.2, 0.74);
}
function sName(c, t) {             // 20.95-24.4 the shaky letters at the bottom: RAGHU, CHAUKIDAR
  const lt = t - TL.cut[7], cam = camAt([[0, 0, 0, 0.0], [3.4, 0, -20, 0.22]], lt), a = ez.inout3(span(t, 21.2, 24.0));
  view(c, cam, [{ d: 3, live: (c) => bgDark(c, '#07181c', '#10302f') }, { d: 0.5, live: (c, t) => { ledgerPage(c, 360, 450, 1.2, t, { rot: 0.0, name: a, k1: 1, k2: 1 }); glow(c, 360, 690, 300, 'rgba(255,40,60,' + (0.16 * a) + ')', 1); } }], t);
  torchBeam(c, -80, 1500, -0.8, 1300, 0.6, 0.16); tealNight(c, 0.26); darkness(c, 0.4, [{ x: 360, y: 700, r: 540, k: 0.95 }]); vignette(c, 0.55, 0.2, 0.74);
}
function sWatch(c, t) {            // 24.4-27.5 the boat drifts, mist, a pale upright shape grows in it
  const lt = t - TL.cut[8], cam = camAt([[0, 30, 20, 0.0], [3.1, -30, 0, 0.22]], lt), g = ez.in3(span(t, 25.2, 27.4));
  mShot(c, cam, t, { x: 260, y: 1010, s: 0.95, rock: 0.5, blue: 1, hero: { eyes: 'scared', look: [0.9, 0], mouth: 'line' } },
    [{ d: 0.3, live: (c, t) => mist(c, t, 820, 420, 0.3, 4) }, { d: 0.45, live: (c, t) => { rubi(c, { x: 370, y: 1030, s: 0.66, pose: 'sit', t, eyes: 'scared', look: [0.8, 0], mouth: 'o', arms: [0.4, 0.2, 0.3, 0.2] }); } },
      { d: 0.6, live: (c, t) => { c.save(); c.globalAlpha = 0.45 * g; c.fillStyle = lg(c, 0, 640, 0, 930, [[0, 'rgba(190,230,220,0)'], [0.4, 'rgba(190,230,220,0.9)'], [1, 'rgba(190,230,220,0)']]); c.beginPath(); c.roundRect(540, 620, 64, 310, 28); c.fill(); c.restore(); if (g > 0.5) darkEyes(c, 572, 690, 1.6, t, (g - 0.5) * 1.6); } }]);
  tealNight(c, 0.36); const [lx, ly] = toScreen(cam, 0.5, ...mLanternPos({ x: 260, y: 1010, s: 0.95 })); darkness(c, 0.46, [{ x: lx, y: ly, r: 460, k: 0.9 }, { x: 570, y: 760, r: 300, k: 0.4 }]); vignette(c, 0.55, 0.2, 0.74);
}
function sMan(c, t) {              // 27.5-28.85 SCARE: the night guard stands on the water, no feet, dark eyes
  const S = TL.scare, lt = t - TL.cut[9], cam = camAt([[0, 0, 10, 0.05], [S - TL.cut[9], 0, 0, 0.1], [S - TL.cut[9] + 0.1, 0, 0, 0.3], [1.4, 0, -10, 0.34]], lt), k = ez.out3(span(t, S - 0.05, S + 0.25));
  c.save(); shake(c, t, [S + 0.02, S + 0.16], 18, 0.5);
  view(c, cam, [{ d: 3, live: (c) => { bgDark(c, '#07181c', '#1b4a48'); glow(c, 400, 620, 340, 'rgba(90,184,255,0.22)'); } },
    { d: 0, live: (c, t) => { c.save(); c.globalAlpha = k; guardMan(c, { x: 360, y: 1560, s: 2.9, t, pose: 'idle', arms: [0.2, 0.2, -0.1, 0.3] }); c.restore(); glow(c, 420, 930, 340, 'rgba(90,184,255,' + (0.28 * k) + ')', 1); } },
    { d: -0.05, live: (c, t) => { waterFront(c, 1190); mist(c, t, 1160, 260, 0.6, 9); } }], t);
  c.restore(); tealNight(c, 0.36); darkness(c, 0.4, [{ x: 360, y: 780, r: 480, k: 0.95 }]); vignette(c, 0.6, 0.16, 0.72);
}
function sDoobi3(c, t) {           // 28.85-31.0 the drowned woman: "the thirty-first is Raghu"
  const lt = t - TL.cut[10], cam = camAt([[0, ...aimAt(0.3, 340, 700, 0.0)], [2.15, ...aimAt(0.3, 330, 690, 0.2)]], lt);
  view(c, cam, [{ d: 3, live: (c) => { bgDark(c, '#07181c', '#1b4a48'); glow(c, 600, 500, 300, 'rgba(90,184,255,0.16)'); } },
    { d: 0, live: (c, t) => doobi(c, { x: 330, y: 1560, s: 3.2, t, look: [0.6, 0], mouth: talk(t, 28.95, 30.95, 11) }) },
    { d: -0.05, live: (c, t) => { waterFront(c, 1160); ripples(c, t, 1180, 1500, 10, 'mr4', 0.3); } }], t);
  tealNight(c, 0.3); darkness(c, 0.4, [{ x: 360, y: 700, r: 440, k: 0.9 }]); waves(c, 400, 880, t, 28.95, 30.95, -1); vignette(c, 0.55, 0.18, 0.74);
}
function sMan2(c, t) {             // 31.0-33.4 he stands on the water with his back to you, his arm points to the godown on the far bank
  const lt = t - TL.cut[11], cam = camAt([[0, 20, 0, 0.0], [2.4, -20, -10, 0.16]], lt), lit = t > 32.3;
  view(c, cam, [M_SKY, M_FAR, { d: 3.6, cache: ['m_god', -900, 380, 1700, 760, (c) => { c.fillStyle = '#0b2020'; c.fillRect(-900, 690, 2600, 60); }] },
    { d: 3.4, live: (c, t) => godownArt(c, 540, 700, 0.55, lit, t) }, M_WATER, { d: 0.9, live: (c, t) => ripples(c, t, 720, 1500, 24, 'mr6') },
    { d: 0.5, live: (c, t) => { silhouette(c, (x) => guardMan(x, { x: 210, y: 1230, s: 1.5, t, f: -1, pose: 'point', arms: [2.2, 0.05, 0.1, 0.3] }), '#020707', 1); glow(c, 210, 880, 200, 'rgba(90,184,255,0.18)', 1); waterFront(c, 1180); mist(c, t, 1130, 220, 0.5, 10); } }], t);
  tealNight(c, 0.36); darkness(c, 0.42, [{ x: 330, y: 840, r: 520, k: 0.8 }, { x: 540, y: 620, r: 260, k: 0.6 }]); vignette(c, 0.55, 0.2, 0.74);
}
function sGodown(c, t) {           // 33.4-37.6 the light goes on in the godown, a torch beam sweeps the water to your boat
  const lt = t - TL.cut[12], cam = camAt([[0, 0, 0, 0.0], [4.2, -20, -40, 0.3]], lt), lit = t > 33.9, ang = lerp(2.9, 2.55, ez.inout3(span(t, 35.0, 37.4)));
  view(c, cam, [M_SKY, M_FAR, { d: 3, live: (c, t) => { c.fillStyle = '#0b2020'; c.fillRect(-900, 860, 2600, 120); } }, { d: 2.6, live: (c, t) => godownArt(c, 470, 930, 1.3, lit, t) }, { d: 1.0, live: (c) => { c.fillStyle = lg(c, 0, 930, 0, 1500, [[0, '#0d3436'], [1, '#050f12']]); c.fillRect(-900, 930, 2600, 1300); c.fillStyle = INK; c.fillRect(-900, 926, 2600, 5); } },
    { d: 0.9, live: (c, t) => ripples(c, t, 950, 1500, 16, 'mr5') },
    { d: 0.7, live: (c, t) => { if (t > 35.0) { torchBeam(c, 430, 905, ang, 1500, ez.out3(span(t, 35.0, 35.4)), 0.13); } } }], t);
  mist(c, t, 880, 260, 0.3, 11); tealNight(c, 0.34); darkness(c, 0.42, [{ x: 470, y: 720, r: 420, k: 0.85 }]); vignette(c, 0.55, 0.2, 0.74);
}
function sTorch(c, t) {            // 37.6-39.4 the beam hits your boat; Rubi whispers
  const lt = t - TL.cut[13], cam = camAt([[0, 0, 0, 0.0], [1.8, -10, -10, 0.14]], lt), fl = 0.55 + 0.25 * Math.sin(t * 30);
  mShot(c, cam, t, { x: 330, y: 1000, s: 1.0, rock: 1.3, blue: 1, hero: { eyes: 'scared', look: [1, 0], mouth: 'o', arms: [1.5, 0.2, 1.3, 0.2] } }, [{ d: 0.45, live: (c, t) => { rubi(c, { x: 470, y: 1030, s: 0.74, pose: 'sit', t, eyes: 'scared', look: [0.9, 0], mouth: talk(t, 37.7, 39.1, 14), arms: [1.6, 0.4, 0.3, 0.2] }); } }]);
  c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = lg(c, W, 500, 0, 1000, [[0, 'rgba(255,250,220,' + (0.55 * fl) + ')'], [1, 'rgba(255,250,220,0)']]); c.beginPath(); c.moveTo(W + 40, 420); c.lineTo(0, 780); c.lineTo(0, 1220); c.lineTo(W + 40, 700); c.closePath(); c.fill(); c.restore();
  tealNight(c, 0.3); darkness(c, 0.3, [{ x: 360, y: 900, r: 560, k: 0.8 }]); vignette(c, 0.5, 0.2, 0.76);
}
function sQ(c, t) {                // 39.4-42.4 the vote: the page to the police / go to the godown
  const lt = t - TL.cut[14], half = (x0, fn) => { c.save(); c.beginPath(); c.rect(x0, 0, W / 2, H); c.clip(); fn(c); c.restore(); }, cam = camAt([[0, 0, 0, 0], [3.0, 0, -4, 0.06]], lt);
  half(0, (c) => { view(c, cam, [{ d: 3, live: (c) => bgDark(c, '#07181c', '#10302f') }, { d: 0.5, live: (c, t) => ledgerPage(c, 180, 640, 0.66, t, { rot: -0.04, k1: 1, k2: 1 }) }], t); tealNight(c, 0.3); });
  half(W / 2, (c) => { view(c, cam, [M_SKY, M_FAR, { d: 3, live: (c, t) => { c.fillStyle = '#0b2020'; c.fillRect(-900, 860, 2600, 120); } }, { d: 2.6, live: (c, t) => godownArt(c, 540, 930, 0.95, true, t) }, { d: 1.0, live: (c) => { c.fillStyle = lg(c, 0, 930, 0, 1500, [[0, '#0d3436'], [1, '#050f12']]); c.fillRect(-900, 930, 2600, 1300); } }, { d: 0.9, live: (c, t) => ripples(c, t, 950, 1500, 10, 'mr9') }], t); tealNight(c, 0.36); });
  c.beginPath(); c.moveTo(W / 2, -20); c.lineTo(W / 2, H + 20); stroke2(c, '#fff', 8); txt(c, 'KYA KAROGE?', W / 2, 300, { f: TITLE_F(64), c: '#ffd23f', a: 'center', st: INK, sw: 14, s: pop(t, 39.5, 0.3, 2) || 0.001 });
  choiceCards(c, t, 'PULIS|KO DO', 'GODAAM|PAR JAO', 39.7, 40.9, 1010); vignette(c, 0.4, 0.25, 0.8);
}
function sEnd(c, t) { sm3End(c, t, { t0: TL.cut[15], kicker: 'COMMENT MEIN BATAO', lines: ['PULIS', 'YA', 'GODAAM?'], btn: 'PART 4 KAL', bg: (c) => glow(c, W / 2, 640, 460, 'rgba(60,170,160,0.25)') }); }
const SCENES = [sBoxShut, sLid, sTally3, sLedger, sNums, sRubiF, sPage, sName, sWatch, sMan, sDoobi3, sMan2, sGodown, sTorch, sQ, sEnd];
const CUTS = TL.cut.slice(1).map((t, i) => (i === 8 ? { t, d: 0.14, type: 'whip', dir: 1 } : { t, d: 0.001 }));
const COVER = { a: 'TIN KE DIBBE', b: 'MEIN KYA?', part: 3, series: 'Aakhri Phera', dy: 0, draw: (c) => {
  bgDark(c, '#07181c', '#17433f'); c.fillStyle = lg(c, 0, 900, 0, 1500, [[0, '#0d3436'], [1, '#050f12']]); c.fillRect(-900, 900, 2600, 1300); c.fillStyle = INK; c.fillRect(-900, 896, 2600, 5);
  glow(c, 360, 640, 360, 'rgba(255,240,190,0.4)'); tinBoxOpen(c, 360, 900, 2.4, 1.0, { lid: 0.85, glow: 1 }); ledgerPage(c, 360, 610, 0.55, 1.0, { rot: -0.08, k1: 0, k2: 0 });
  paleFingers(c, 120, 1230, 0.9, 1.0); bangle(c, 560, 1180, 0.9, 1.0); } };

function explainer(ctx, t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none'; ctx.globalCompositeOperation = 'source-over';
  if (t < SM3_COVER_T - 0.001) { coverCard(ctx, COVER); return; }
  composite(ctx, t, SCENES, CUTS, (c) => { c.fillStyle = '#000'; c.fillRect(0, 0, W, H); });
  if (t >= TL.scare && t < TL.scare + 0.4) { const r = rng('gl' + Math.floor(t * 30)); for (let i = 0; i < 7; i++) { const y = r() * H, h = 10 + r() * 60; ctx.drawImage(ctx.canvas, 0, y, W, h, (r() - 0.5) * 80, y, W, h); } }
  ctx.setTransform(1, 0, 0, 1, 0, 0); if (t < TL.cut[15]) { ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = 'rgb(6,16,16)'; ctx.fillRect(0, 0, W, H); ctx.globalCompositeOperation = 'source-over'; } grain(ctx, t, 0.04);
  if (t >= TL.scare && t < TL.scare + 0.12) { ctx.fillStyle = '#fff'; ctx.globalAlpha = 0.65 * (1 - span(t, TL.scare, TL.scare + 0.12)); ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
  title(ctx, t); if (t < TL.cut[15]) captions(ctx, t);
}

// =================================== SOUND SCORE ===================================
function scoreSound(k) {
  k = gainKit(k, 1.7); const S = TL.scare;
  k.drone(0.3, 15.0, { note: 'A1', gain: 0.5 }); k.drone(15.0, TL.cut[8], { note: 'E1', gain: 0.62 }); k.drone(TL.cut[8], S, { note: 'D1', gain: 0.65 }); k.drone(S + 0.3, TL.D, { note: 'F1', gain: 0.8 });
  k.hiss(0.3, { color: 'pink', dur: 43, filter: 'bandpass', ff: [[0, 260], [20, 420], [42, 300]], q: 0.6, gain: 0.03, a: 1.5, hold: 39, bus: 'amb' });
  for (let t = 0.5; t < 2.8; t += 0.5) k.hiss(t, { color: 'brown', dur: 0.3, filter: 'lowpass', ff: 650, gain: 0.07, soft: true, a: 0.05 });      // the lid rattles
  k.hiss(3.3, { color: 'pink', dur: 1.2, filter: 'bandpass', ff: [[0, 600], [1.1, 2400]], q: 0.9, gain: 0.07, a: 0.2 });
  k.hiss(5.9, { color: 'pink', dur: 0.3, filter: 'bandpass', ff: 3200, q: 1.2, gain: 0.09 }); k.hiss(6.4, { color: 'pink', dur: 0.3, filter: 'bandpass', ff: 3000, q: 1.2, gain: 0.09 }); k.hiss(7.6, { color: 'pink', dur: 0.4, filter: 'bandpass', ff: 2800, q: 1.2, gain: 0.08 });
  k.play('tick', 9.2, { f: 2200, gain: 0.3 }); k.hiss(11.9, { color: 'pink', dur: 0.4, filter: 'bandpass', ff: 2400, q: 1, gain: 0.08 }); k.play('stamp', 14.1, { gain: 0.3 });
  k.voice(15.6, { f: [[0, 90], [0.6, 60]], dur: 0.8, gain: 0.06, a: 0.3, filter: 'lowpass', ff: 300, verb: 0.5 });
  for (let t = 18.0; t < 20.8; t += 0.16) k.hiss(t, { color: 'pink', dur: 0.05, filter: 'highpass', ff: 3000, gain: 0.025 });      // the page trembles
  k.voice(21.3, { f: [[0, 130], [2.4, 96]], dur: 2.6, gain: 0.05, a: 0.4, filter: 'lowpass', ff: 380, verb: 0.5 });
  k.voice(26.0, { f: [[0, 98], [1.4, 84]], dur: 1.6, gain: 0.05, a: 0.2, filter: 'lowpass', ff: 420, verb: 0.5 });
  for (let t = 26.2; t < S - 0.3; t += 0.8) { k.voice(t, { f: [[0, 80], [0.1, 42]], dur: 0.22, gain: 0.13, soft: true }); k.voice(t + 0.17, { f: [[0, 70], [0.1, 38]], dur: 0.2, gain: 0.09, soft: true }); }
  k.play('riser', S - 1.5, { dur: 1.45, gain: 0.15 }); k.play('stamp', S, { gain: 0.9 }); k.play('boom', S, { gain: 0.85 }); k.play('glitch', S, { gain: 0.45 });
  k.voice(S, { type: 'sawtooth', f: [[0, 640], [0.1, 2000], [0.5, 1300]], dur: 0.6, gain: 0.1, a: 0.003, filter: 'bandpass', ff: 2100, q: 1.2, verb: 0.3 });
  k.hiss(S, { color: 'brown', dur: 1.6, filter: 'lowpass', ff: 500, gain: 0.12, a: 0.05 });
  k.play('tick', 33.9, { f: 1800, gain: 0.4 }); k.voice(33.9, { f: [[0, 220], [0.2, 110]], dur: 0.3, gain: 0.18, soft: true });
  k.hiss(35.0, { color: 'brown', dur: 2.4, filter: 'lowpass', ff: 600, gain: 0.07, a: 0.3 });
  k.hiss(37.6, { color: 'pink', dur: 0.4, filter: 'bandpass', ff: 2600, q: 1, gain: 0.1 }); k.voice(37.6, { f: [[0, 120], [0.12, 52]], dur: 0.3, gain: 0.26 });
  k.play('tick', 39.5, { f: 3000, gain: 0.5 }); k.play('pop', 39.7, { f: 620, gain: 0.45 }); k.play('pop', 40.9, { f: 760, gain: 0.45 }); SND.chord(k, TL.cut[15], ['D3', 'F3', 'Ab3'], 0.6, 2.2);
}
