// =====================================================================================================
// Series M "Aakhri Phera", Part 4  (Horror Toon 2.5D, SM3)  engine BAHAR: Seth on the ghat (clue 4: the page is photographed on Rubi's phone, a hand holds Seth's ankle)
// =====================================================================================================
// times come from caps.json (voice 42.85 s). 0-0.2 s = cover frame. The question and "Part 4, kal" are scope short.
const TL = { D: 43.85, cut: [0, 2.7, 5.6, 8.8, 12.7, 17.55, 20.7, 22.45, 25.6, 27.2, 29.1, 30.7, 31.7, 32.55, 35.5, 38.2, 40.7], scare: 30.95 };
const CE = TL.cut[16];
const TITLE = { t: [0.32, 2.6], l1: 'PART 4', l2: 'AAKHRI PHERA' };
// @CAPS
const RULES = [];
const END = null;
// @OPEN
// @USE sm3-kit

SAMPLE_CUES.push([0.4, 'graveyard_wind', { gain: 0.12, from: 1.0, dur: 10.0, fadeIn: 1.0, fadeOut: 1.6 }]);
SAMPLE_CUES.push([26.8, 'horror_swish', { gain: 0.2, hitAt: 0.99 }]);
SAMPLE_CUES.push([31.6, 'zombie_gasp', { gain: 0.16 }]);
SAMPLE_CUES.push([TL.scare, 'hit_drum', { gain: 0.75, hitAt: 0.03 }]);
SAMPLE_CUES.push([34.0, 'graveyard_wind', { gain: 0.1, from: 5.0, dur: 5.0, fadeIn: 0.5, fadeOut: 1.2 }]);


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


// ---------- Part 4: new cast + props ----------
// M_SETH: the contractor: fat (drawn 1.36x wide), white kurta, white cap (topi), gold chain, thick moustache
const M_SETH = { jacket: '#ece6d4', pants: '#ece6d4', skin: '#9a6a48', hair: '#17110d', hairStyle: 'spiky', robe: true, bag: false, mustache: true };
function seth(c, o) {
  const s = o.s || 1, f = o.f || 1;
  c.save(); c.translate(o.x, o.y); c.scale(1.36, 1);
  toon(c, Object.assign({}, M_SETH, { eyes: 'normal', mouth: 'smile' }, o, { x: 0, y: 0 }));
  c.save(); c.scale(s * f, s); c.translate(0, o.pose === 'sit' ? 86 : 0); c.lineJoin = c.lineCap = 'round';
  c.beginPath(); c.moveTo(-44, -276); c.quadraticCurveTo(-40, -334, 12, -336); c.quadraticCurveTo(60, -334, 62, -276); c.quadraticCurveTo(10, -262, -44, -276); c.closePath(); inked(c, '#f4f0e4', 3.5);
  c.beginPath(); c.arc(8, -196, 30, 0.15, PI - 0.15); c.strokeStyle = '#1a1208'; c.lineWidth = 10; c.stroke(); c.strokeStyle = '#e0b030'; c.lineWidth = 6; c.stroke();
  c.beginPath(); c.arc(8, -163, 8, 0, TAU); inked(c, '#f0c840', 2.5);
  c.restore(); c.restore();
}
function ropeMan(c, o) {
  toon(c, Object.assign({ jacket: '#6a5a44', pants: '#35383f', skin: '#6a4630', hair: '#0a0a0a', bag: false, eyes: 'normal', mouth: 'line' }, o));
  const s = o.s || 1, f = o.f || 1; c.save(); c.translate(o.x, o.y); c.scale(s * f, s); c.lineJoin = c.lineCap = 'round';
  for (let i = 0; i < 4; i++) { c.beginPath(); c.ellipse(-8, -168 + i * 6, 42 - i * 3, 22, 0.35, 0, TAU); c.strokeStyle = '#b89860'; c.lineWidth = 7; c.stroke(); c.strokeStyle = INK; c.lineWidth = 1.6; c.stroke(); }
  c.restore();
}
function cashStack(c, x, y, s, rot = 0) {
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); c.lineJoin = 'round';
  for (let i = 0; i < 3; i++) { c.beginPath(); c.roundRect(-90, -30 - i * 28, 180, 52, 6); inked(c, i % 2 ? '#7fa86a' : '#92bb7c', 3.5); c.beginPath(); c.rect(-15, -30 - i * 28, 30, 52); inked(c, '#d8c890', 2.5); }
  c.restore();
}
// the ghat: stone wall and platform on the right, a stair going down to the left, bollard, lamp post (layer d ~0.8, in front of the water)
function ghatArt(c, t) {
  for (let i = 4; i >= 1; i--) { const x = 260 - i * 64, y = 820 + i * 36; c.beginPath(); c.rect(x, y, 1900, 1010 - y); inked(c, i % 2 ? '#3a4a44' : '#33413c', 4); }
  c.beginPath(); c.rect(260, 820, 1900, 190); inked(c, '#34423d', 5);
  c.strokeStyle = 'rgba(0,0,0,0.28)'; c.lineWidth = 3; for (let j = 0; j < 4; j++) { c.beginPath(); c.moveTo(260, 866 + j * 44); c.lineTo(2160, 866 + j * 44); c.stroke(); for (let i = 0; i < 26; i++) { const x = 260 + i * 78 + (j % 2) * 39; c.beginPath(); c.moveTo(x, 822 + j * 44); c.lineTo(x, 866 + j * 44); c.stroke(); } }
  c.beginPath(); c.rect(250, 796, 1910, 30); inked(c, '#4f625a', 5);
  c.beginPath(); c.roundRect(400, 746, 34, 54, 9); inked(c, '#2c322f', 4); c.beginPath(); c.ellipse(417, 748, 22, 8, 0, 0, TAU); inked(c, '#3c443f', 3);
  c.beginPath(); c.rect(1020, 430, 14, 370); inked(c, '#2a2f2c', 3); c.beginPath(); c.roundRect(1000, 400, 54, 42, 8); inked(c, '#ffe9a0', 3);
  glow(c, 1027, 420, 240, 'rgba(255,220,130,' + (0.5 + 0.05 * Math.sin(t * 11)) + ')', 1);
  c.fillStyle = 'rgba(6,26,30,0.55)'; c.fillRect(-900, 1004, 3200, 14);
}
function ghatLayer() { return { d: 0.8, live: (c, t) => ghatArt(c, t) }; }
// Seth's lower legs standing on the lowest step in the water: x,y = ankle line; grab 0..1 = the pale hand holds the left ankle
function sethLegs(c, x, y, s, t, grab = 0, o = {}) {
  c.save(); c.translate(x, y); c.scale(s, s); c.lineJoin = c.lineCap = 'round';
  c.beginPath(); c.roundRect(-190, -590, 380, 170, 34); inked(c, '#e4dec9', 4);
  [[-78, 0], [78, 0]].forEach(([lx], i) => { const w = o.shiver ? Math.sin(t * 40 + i) * 2 : 0;
    c.beginPath(); c.roundRect(lx - 50 + w, -450, 100, 450, 22); inked(c, '#ece6d4', 4); c.strokeStyle = 'rgba(0,0,0,0.18)'; c.lineWidth = 3; c.beginPath(); c.moveTo(lx + w, -400); c.lineTo(lx + w + 4, -20); c.stroke();
    c.beginPath(); c.roundRect(lx - 30 + w, 0, 60, 120, 26); inked(c, '#9a6a48', 4);
    c.beginPath(); c.ellipse(lx + 16 + w, 122, 66, 22, 0, 0, TAU); inked(c, '#2a1c12', 4); });
  c.restore();
}
function grabHand(c, x, y, s, t, k) {   // x,y = ankle line of the left leg: a pale wet hand out of the water closes round the calf
  if (k <= 0) return; const e = ez.out3(k), top = 92 + (1 - e) * 170, pale = '#c9dcd3';
  c.save(); c.translate(x, y); c.scale(s, s); c.lineJoin = c.lineCap = 'round';
  c.beginPath(); c.roundRect(-38, top, 76, 460, 34); inked(c, pale, 4.5);
  c.beginPath(); c.roundRect(-62, top - 66, 124, 100, 36); inked(c, pale, 4.5);
  for (let i = 0; i < 4; i++) { c.beginPath(); c.roundRect(-78, top - 70 + i * 22, 156, 19, 9.5); inked(c, pale, 3.5); }
  c.beginPath(); c.roundRect(-86, top - 6, 34, 64, 16); inked(c, pale, 3.5);
  bangle(c, 0, top + 44, 1.25, t);
  c.restore();
}
function waterOver(c, t, y, a = 0.55, seed = 'wo') {
  c.fillStyle = lg(c, 0, y, 0, y + 500, [[0, 'rgba(10,50,52,' + a + ')'], [1, 'rgba(4,16,20,' + Math.min(1, a + 0.35) + ')']]); c.fillRect(-900, y, 2600, 1400);
  c.fillStyle = 'rgba(190,235,225,0.5)'; c.fillRect(-900, y - 2, 2600, 4); ripples(c, t, y + 6, y + 420, 16, seed, 0.3);
}
function bubbles(c, t, x, y0, y1, n, seed = 'bb') {
  const R = rng(seed); c.save(); c.lineWidth = 3;
  for (let i = 0; i < n; i++) { const u = (R() + t * (0.4 + R() * 0.4)) % 1, y = y0 + (y1 - y0) * u, xx = x + (R() - 0.5) * 70 + Math.sin(t * 4 + i) * 6, r = 5 + R() * 11; c.globalAlpha = 0.85 * Math.sin(u * PI); c.beginPath(); c.arc(xx, y, r, 0, TAU); c.strokeStyle = 'rgba(200,245,240,0.9)'; c.stroke(); }
  c.restore();
}
function foldedPage(c, x, y, s, rot) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); c.beginPath(); c.roundRect(-36, -48, 72, 96, 4); inked(c, '#d9c79a', 3.5); c.strokeStyle = 'rgba(120,60,40,0.6)'; c.lineWidth = 2.5; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(-26, -30 + i * 20); c.lineTo(26, -30 + i * 20); c.stroke(); } c.restore(); }

// ---------- scenes ----------
function sOpen(c, t) {             // 0-2.7 the torch beam from the ghat lands on your boat, blue flame, Rubi beside you
  const cam = camAt([[0, 20, 10, 0.02], [2.7, -10, -10, 0.14]], t), fl = 0.6 + 0.2 * Math.sin(t * 27), sa = ez.out3(span(t, 1.3, 2.3));
  mShot(c, cam, t, { x: 330, y: 1030, s: 1.0, rock: 1.0, blue: 1, hero: { eyes: 'scared', look: [1, 0], mouth: 'o', arms: [1.5, 0.2, 1.3, 0.2] } },
    [ghatLayer(), { d: 0.45, live: (c, t) => { rubi(c, { x: 470, y: 1060, s: 0.74, pose: 'sit', t, eyes: 'scared', look: [0.9, 0], mouth: 'line', arms: [1.6, 0.4, 0.3, 0.2] }); } },
      { d: 0.7, live: (c, t) => { c.save(); c.globalAlpha = sa; silhouette(c, (x) => seth(x, { x: 640, y: 814, s: 1.1, t, f: -1, pose: 'idle' }), '#020707', 1); c.restore(); } },
      { d: 0.3, live: (c, t) => mist(c, t, 880, 400, 0.22, 3) }]);
  c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = lg(c, W, 700, 0, 1000, [[0, 'rgba(255,250,220,' + (0.6 * fl) + ')'], [1, 'rgba(255,250,220,0)']]); c.beginPath(); c.moveTo(W + 40, 700); c.lineTo(0, 900); c.lineTo(0, 1240); c.lineTo(W + 40, 780); c.closePath(); c.fill(); c.restore();
  tealNight(c, 0.32); darkness(c, 0.4, [{ x: 330, y: 930, r: 560, k: 0.9 }]); vignette(c, 0.5, 0.2, 0.76); resultBar(c, t, { A: 'PULIS KO DO', B: 'GODAAM PAR JAO' }, 0.25, 2.5);
}
function sSethDown(c, t) {         // 2.7-5.6 Seth walks out along the ghat, big and slow, a torch in his hand
  const lt = t - TL.cut[1], cam = camAt([[0, 40, 0, 0.0], [2.9, -10, -20, 0.2]], lt), sx = lerp(720, 470, ez.inout3(span(t, 2.7, 5.3)));
  mShot(c, cam, t, { x: 300, y: 1090, s: 0.85, rock: 0.5, blue: 1, hero: { eyes: 'scared', look: [0.9, 0], mouth: 'line' } },
    [ghatLayer(), { d: 0.7, live: (c, t) => { seth(c, { x: sx, y: 814, s: 1.3, t, f: -1, pose: 'walk', ph: t * 5.5 }); torchBeam(c, sx - 70, 700, 2.8, 760, 0.7, 0.14); } },
      { d: 0.3, live: (c, t) => mist(c, t, 900, 360, 0.25, 5) }]);
  tealNight(c, 0.34); darkness(c, 0.42, [{ x: sx, y: 640, r: 420, k: 0.85 }, { x: 300, y: 1000, r: 320, k: 0.6 }]); vignette(c, 0.55, 0.2, 0.74);
}
function sTally4(c, t) {           // 5.6-8.8 the chalk marks: three crossed out, the fourth circled
  const lt = t - TL.cut[2], cam = camAt([[0, 0, 0, 0.0], [3.2, 0, -20, 0.22]], lt), k1 = ez.out3(span(t, 5.7, 6.0)), k2 = ez.out3(span(t, 6.05, 6.35)), k3 = ez.out3(span(t, 6.4, 6.7)), k4 = ez.out3(span(t, 7.3, 7.9));
  view(c, cam, [{ d: 2, live: (c) => bgDark(c) },
    { d: 0.3, live: (c, t) => { c.beginPath(); c.roundRect(-300, 640, 1400, 420, 30); inked(c, MC.wood, 6); c.strokeStyle = MC.woodDk; c.lineWidth = 4; for (let i = 1; i < 6; i++) { c.beginPath(); c.moveTo(-300, 640 + i * 70); c.lineTo(1100, 640 + i * 70); c.stroke(); }
        c.lineCap = 'round'; c.strokeStyle = 'rgba(240,240,225,0.92)'; c.lineWidth = 13; for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(110 + i * 110, 730); c.lineTo(104 + i * 110, 900); c.stroke(); }
        c.strokeStyle = '#ff3347'; c.lineWidth = 11; [[60, k1], [170, k2], [280, k3]].forEach(([x0, k]) => { c.beginPath(); c.moveTo(x0, 700); c.lineTo(x0 + 120 * k, 700 + 230 * k); c.stroke(); });
        if (k4 > 0) { c.lineWidth = 8; c.beginPath(); c.ellipse(444, 815, 52 * k4 + 4, 124 * k4 + 4, 0, 0, TAU); c.stroke(); } lanternArt(c, 640, 470, 2.1, t, 1); } }], t);
  tealNight(c, 0.34); darkness(c, 0.46, [{ x: 400, y: 820, r: 520, k: 0.9 }, { x: 640, y: 470, r: 300, k: 0.6 }]);
  hud(c, 'RAAT 4 / 5', 40, 250, { col: '#ffd23f', alpha: span(t, 5.7, 5.9) }); vignette(c, 0.55, 0.2, 0.74);
}
function sMen(c, t) {              // 8.8-12.7 Seth and two men with a thick rope stand on the ghat above your boat
  const lt = t - TL.cut[3], cam = camAt([[0, 0, 20, 0.02], [3.9, -20, -20, 0.18]], lt);
  mShot(c, cam, t, { x: 320, y: 1110, s: 0.8, rock: 0.4, blue: 1, hero: { eyes: 'scared', look: [0.9, -0.4], mouth: 'line' } },
    [ghatLayer(), { d: 0.7, live: (c, t) => { ropeMan(c, { x: 330, y: 814, s: 1.05, t, f: 1, pose: 'idle' }); ropeMan(c, { x: 640, y: 814, s: 1.1, t, f: -1, pose: 'idle' }); seth(c, { x: 480, y: 818, s: 1.4, t, f: -1, pose: 'idle', mouth: 'smile' }); torchBeam(c, 420, 690, 2.0, 600, 0.55, 0.14); } },
      { d: 0.3, live: (c, t) => mist(c, t, 920, 340, 0.25, 6) }]);
  tealNight(c, 0.34); darkness(c, 0.42, [{ x: 480, y: 620, r: 470, k: 0.85 }, { x: 320, y: 1050, r: 300, k: 0.5 }]); vignette(c, 0.55, 0.2, 0.74);
}
function sDemand(c, t) {           // 12.7-17.55 Seth close: "give me the page, 10 lakh cash"
  const lt = t - TL.cut[4], cam = camAt([[0, ...aimAt(0.3, 390, 790, 0.0)], [4.8, ...aimAt(0.3, 385, 780, 0.2)]], lt), ck = ez.out3(span(t, 15.4, 15.9));
  view(c, cam, [{ d: 3, live: (c, t) => { bgDark(c, '#07181c', '#1f5450'); glow(c, 620, 420, 300, 'rgba(255,220,130,0.35)'); } },
    { d: 0, live: (c, t) => { seth(c, { x: 320, y: 1600, s: 3.0, t, eyes: 'normal', look: [0.5, 0.1], mouth: talk(t, 12.8, 15.5, 11), arms: [1.9, 0.5, 0.1, 0.3] }); if (ck > 0) cashStack(c, 560, 1130 + (1 - ck) * 70, 1.0, -0.12); } },
    { d: -0.05, live: (c, t) => waterFront(c, 1400) }], t);
  tealNight(c, 0.3); darkness(c, 0.38, [{ x: 380, y: 760, r: 470, k: 0.9 }]); popWord(c, 'DAS LAKH', 400, 410, t, 15.65, { px: 70, col: '#7fe07a', hold: 1.4, r: -0.05 }); vignette(c, 0.55, 0.18, 0.74);
}
function sHide(c, t) {             // 17.55-20.7 you hide the page in the knot of your lungi
  const lt = t - TL.cut[5], cam = camAt([[0, 10, 10, 0.05], [3.15, -20, -10, 0.28]], lt), u = ez.inout3(span(t, 17.7, 19.4)), bx = 540, by = 1040, sc = 1.5;
  mShot(c, cam, t, { x: bx, y: by, s: sc, rock: 0.5, blue: 1, hero: { eyes: 'scared', look: [0.2, 0.6], mouth: 'line', arms: [1.0, -0.2, 0.9, -0.3] } },
    [{ d: 0.45, live: (c, t) => { const x0 = bx - 150 * sc + 130, y0 = by - 170 * sc, x1 = bx - 150 * sc + 10, y1 = by - 30 * sc; if (u < 0.98) foldedPage(c, lerp(x0, x1, u), lerp(y0, y1, u), 0.85 - u * 0.3, lerp(-0.2, 0.4, u)); } },
      { d: 0.3, live: (c, t) => mist(c, t, 900, 360, 0.2, 7) }]);
  tealNight(c, 0.34); darkness(c, 0.42, [{ x: 360, y: 880, r: 520, k: 0.9 }]); vignette(c, 0.55, 0.2, 0.74);
}
function sBlue(c, t) {             // 20.7-22.45 the lantern flame is blue
  const lt = t - TL.cut[6], cam = camAt([[0, 0, 0, 0.0], [1.75, 0, -10, 0.2]], lt);
  view(c, cam, [{ d: 3, live: (c, t) => { bgDark(c, '#061216', '#12403f'); glow(c, 360, 560, 420, 'rgba(90,184,255,0.3)'); } },
    { d: 0.5, live: (c, t) => lanternArt(c, 360, 640, 3.4, t, 1, { gs: 1.4 }) }, { d: 0.2, live: (c, t) => mist(c, t, 900, 400, 0.3, 8) }], t);
  tealNight(c, 0.3); darkness(c, 0.4, [{ x: 360, y: 600, r: 460, k: 0.9 }]); popWord(c, 'NEELI LAU', 360, 330, t, 20.9, { px: 66, col: '#8fd0ff', hold: 1.0, r: 0.05 }); vignette(c, 0.55, 0.2, 0.74);
}
function sThreat(c, t) {           // 22.45-25.6 Seth, low camera, points at the river: "who spoke is in the water"
  const lt = t - TL.cut[7], cam = camAt([[0, ...aimAt(0.3, 380, 840, 0.04)], [3.15, ...aimAt(0.3, 380, 800, 0.2)]], lt);
  view(c, cam, [{ d: 3, live: (c, t) => { bgDark(c, '#07181c', '#1b4a48'); glow(c, 200, 400, 300, 'rgba(255,220,130,0.3)'); } },
    { d: 0, live: (c, t) => { seth(c, { x: 330, y: 1680, s: 3.2, t, eyes: 'normal', look: [0.2, 0.2], mouth: talk(t, 22.5, 25.5, 10), arms: [1.5, 0.1, 0.1, 0.3] }); } },
    { d: -0.05, live: (c, t) => waterFront(c, 1500) }], t);
  tealNight(c, 0.32); darkness(c, 0.4, [{ x: 380, y: 800, r: 470, k: 0.9 }]); vignette(c, 0.6, 0.16, 0.72);
}
function sGrin(c, t) {             // 25.6-27.2 "you too": his face, very close
  const lt = t - TL.cut[8], cam = camAt([[0, ...aimAt(0.3, 400, 800, 0.0)], [1.6, ...aimAt(0.3, 400, 790, 0.14)]], lt);
  view(c, cam, [{ d: 3, live: (c, t) => { bgDark(c, '#051014', '#0f3636'); glow(c, 560, 380, 260, 'rgba(90,184,255,0.22)'); } },
    { d: 0, live: (c, t) => { seth(c, { x: 300, y: 1740, s: 3.9, t, eyes: 'normal', look: [0.1, 0.1], mouth: 'smile', arms: [0.1, 0.2, 0.1, 0.3] }); } }], t);
  tealNight(c, 0.3); darkness(c, 0.36, [{ x: 380, y: 760, r: 440, k: 0.92 }]); vignette(c, 0.6, 0.14, 0.7);
}
function sRope(c, t) {             // 27.2-29.1 his hand flicks the rope off the bollard, your boat slides away
  const lt = t - TL.cut[9], cam = camAt([[0, 0, 0, 0.0], [1.9, 10, -10, 0.2]], lt), u = ez.in3(span(t, 27.95, 28.7)), hx = lerp(860, 470, ez.out3(span(t, 27.3, 27.95))) + u * 200;
  view(c, cam, [{ d: 3, live: (c, t) => bgDark(c, '#051014', '#0f3636') },
    { d: 0.6, live: (c, t) => { c.fillStyle = lg(c, 0, 1000, 0, 1500, [[0, '#0d3436'], [1, '#050f12']]); c.fillRect(-900, 1000, 2600, 1300); c.fillStyle = INK; c.fillRect(-900, 996, 2600, 5); ripples(c, t, 1020, 1500, 12, 'mr8', 0.25);
        c.beginPath(); c.rect(300, 930, 1400, 120); inked(c, '#34423d', 5); c.beginPath(); c.roundRect(470, 640, 110, 300, 30); inked(c, '#2c322f', 5); c.beginPath(); c.ellipse(525, 644, 72, 26, 0, 0, TAU); inked(c, '#3e4641', 4);
        const ex = lerp(60, -260, u), ey = lerp(1010, 1240, u); c.beginPath(); c.moveTo(508, 690); c.bezierCurveTo(400, 700 + 70 * u, ex + 200, ey - 120, ex, ey); stroke2(c, '#b89860', 10);
        if (u < 0.05) { c.beginPath(); c.ellipse(525, 720, 62, 16, 0, 0, TAU); c.strokeStyle = '#b89860'; c.lineWidth = 9; c.stroke(); }
        c.save(); c.translate(-140 - u * 220, 1120); c.scale(1.2, 1.2); boatFront(c); c.restore();
        c.save(); c.translate(hx, 560); c.lineJoin = c.lineCap = 'round'; c.beginPath(); c.roundRect(-24, -24, 300, 90, 40); inked(c, '#9a6a48', 5); c.beginPath(); c.roundRect(-86, -44, 100, 116, 34); inked(c, '#9a6a48', 5);
        [[-80, -30], [-72, 2], [-68, 34]].forEach(([fx, fy]) => { c.beginPath(); c.roundRect(fx - 24, fy - 12, 60, 26, 13); inked(c, '#9a6a48', 3.5); }); c.beginPath(); c.roundRect(-8, 50, 24, 36, 6); inked(c, '#f0c840', 3); c.restore(); } }], t);
  tealNight(c, 0.34); darkness(c, 0.4, [{ x: 480, y: 760, r: 520, k: 0.9 }]); vignette(c, 0.55, 0.2, 0.74);
}
function sUnder(c, t) {            // 29.1-30.7 his feet on the lowest step, the water around them is still, a bubble rises
  const lt = t - TL.cut[10], cam = camAt([[0, 0, 0, 0.0], [1.6, 0, -20, 0.16]], lt);
  view(c, cam, [{ d: 3, live: (c, t) => { bgDark(c, '#051014', '#0f3636'); } },
    { d: 0.5, live: (c, t) => { c.beginPath(); c.rect(-200, 890, 1500, 400); inked(c, '#34423d', 5); sethLegs(c, 380, 700, 1.0, t, 0, { shiver: true }); waterOver(c, t, 830, 0.55, 'wu'); bubbles(c, t, 302, 970, 830, 9, 'bu'); glow(c, 302, 930, 160, 'rgba(90,184,255,0.3)', 0.6 + 0.4 * Math.sin(t * 6)); } }], t);
  tealNight(c, 0.36); darkness(c, 0.4, [{ x: 380, y: 1000, r: 480, k: 0.9 }]); vignette(c, 0.55, 0.2, 0.74);
}
function sGrab(c, t) {             // 30.7-31.7 SCARE: a wet pale hand with a broken red bangle closes on his ankle
  const S = TL.scare, lt = t - TL.cut[11], g = span(t, S - 0.05, S + 0.22), cam = camAt([[0, 0, 0, 0.12], [S - TL.cut[11], 0, 0, 0.14], [S - TL.cut[11] + 0.1, 0, 10, 0.3], [1.0, 0, 0, 0.34]], lt);
  c.save(); shake(c, t, [S + 0.02, S + 0.16], 20, 0.5);
  view(c, cam, [{ d: 3, live: (c, t) => { bgDark(c, '#051014', '#0f3636'); } },
    { d: 0.5, live: (c, t) => { c.beginPath(); c.rect(-200, 890, 1500, 400); inked(c, '#34423d', 5); sethLegs(c, 380, 700, 1.0, t, 0, { shiver: true }); waterOver(c, t, 830, 0.5, 'wu'); grabHand(c, 302, 700, 1.0, t, g); glow(c, 302, 880, 240, 'rgba(90,184,255,' + (0.45 * g) + ')', 1); } }], t);
  c.restore(); tealNight(c, 0.34); darkness(c, 0.36, [{ x: 330, y: 960, r: 500, k: 0.95 }]); vignette(c, 0.6, 0.16, 0.72);
}
function sScream(c, t) {           // 31.7-32.55 his face: he screams
  const lt = t - TL.cut[12], cam = camAt([[0, ...aimAt(0.3, 400, 800, 0.06)], [0.85, ...aimAt(0.3, 400, 790, 0.2)]], lt);
  c.save(); shake(c, t, [31.72], 12, 0.4);
  view(c, cam, [{ d: 3, live: (c, t) => { bgDark(c, '#051014', '#0f3636'); glow(c, 400, 700, 420, 'rgba(90,184,255,0.3)'); } },
    { d: 0, live: (c, t) => { seth(c, { x: 300, y: 1740, s: 3.9, t, eyes: 'scared', look: [0, 0.6], mouth: 'o', arms: [0.1, 0.2, 0.1, 0.3] }); } }], t);
  c.restore(); tealNight(c, 0.3); darkness(c, 0.36, [{ x: 380, y: 760, r: 460, k: 0.95 }]); vignette(c, 0.6, 0.14, 0.7);
}
function sPhone(c, t) {            // 32.55-35.5 Rubi holds up her phone: the page is on it
  const lt = t - TL.cut[13], cam = camAt([[0, ...aimAt(0.3, 330, 720, 0.0)], [2.95, ...aimAt(0.3, 335, 700, 0.2)]], lt), pu = ez.out3(span(t, 32.6, 33.2));
  view(c, cam, [{ d: 3, live: (c) => { c.fillStyle = lg(c, 0, -700, 0, 1300, [[0, '#07181c'], [1, '#1f5450']]); c.fillRect(-900, -700, 2600, 2400); glow(c, 620, 520, 300, 'rgba(255,250,210,0.2)'); } },
    { d: 0, live: (c, t) => { rubi(c, { x: 300, y: 1560, s: 3.2, t, eyes: 'scared', look: [0.5, 0.1], mouth: talk(t, 32.65, 35.2, 13), arms: [2.0, 0.2, 0.3, 0.3] });
        c.save(); c.translate(lerp(520, 540, pu), lerp(1250, 930, pu)); c.rotate(-0.14); c.lineJoin = c.lineCap = 'round'; glow(c, 0, 0, 260, 'rgba(230,245,235,0.4)', 1);
        c.beginPath(); c.roundRect(-92, -170, 184, 340, 22); inked(c, '#15191c', 5); c.beginPath(); c.roundRect(-80, -152, 160, 304, 12); inked(c, '#e8efe8', 3);
        c.save(); c.beginPath(); c.roundRect(-80, -152, 160, 304, 12); c.clip(); ledgerPage(c, 0, 0, 0.3, t, { rot: 0, k1: 1, k2: 1, name: ez.out3(span(t, 33.4, 34.6)) }); c.restore(); c.restore(); } },
    { d: -0.05, live: (c, t) => { waterFront(c, 1230); } }], t);
  tealNight(c, 0.28); darkness(c, 0.36, [{ x: 400, y: 760, r: 520, k: 0.92 }]); vignette(c, 0.55, 0.18, 0.74);
}
function sNight(c, t) {            // 35.5-38.2 the boat drifts away, Seth sits on the ghat holding his ankle; tomorrow is the fifth night
  const lt = t - TL.cut[14], cam = camAt([[0, 0, 0, 0.2], [2.7, -20, 0, 0.0]], lt), bx = lerp(330, 190, span(t, 35.5, 38.2));
  mShot(c, cam, t, { x: bx, y: 1090, s: 0.85, rock: 0.5, blue: 1, hero: { eyes: 'tired', look: [-0.5, 0], mouth: 'line' } },
    [ghatLayer(), { d: 0.45, live: (c, t) => { rubi(c, { x: bx + 140, y: 1120, s: 0.62, pose: 'sit', t, eyes: 'scared', look: [0.9, 0], mouth: 'line', arms: [1.2, 0.3, 0.3, 0.2] }); } },
      { d: 0.7, live: (c, t) => { seth(c, { x: 560, y: 808, s: 1.15, t, f: -1, pose: 'sit', eyes: 'scared', look: [-0.5, 0.5], mouth: 'o', arms: [0.9, 0.7, 0.6, 0.5] }); } },
      { d: 0.3, live: (c, t) => mist(c, t, 900, 360, 0.3, 12) }]);
  tealNight(c, 0.36); darkness(c, 0.42, [{ x: bx, y: 960, r: 440, k: 0.8 }, { x: 560, y: 720, r: 300, k: 0.6 }]); vignette(c, 0.55, 0.2, 0.74);
  hud(c, 'KAL: RAAT 5', 40, 250, { col: '#ffd23f', alpha: span(t, 36.2, 36.4) });
}
function sQ(c, t) {                // 38.2-40.7 the vote: call Seth to the ghat / call the daroga
  const lt = t - TL.cut[15], half = (x0, fn) => { c.save(); c.beginPath(); c.rect(x0, 0, W / 2, H); c.clip(); fn(c); c.restore(); }, cam = camAt([[0, 0, 0, 0], [2.5, 0, -4, 0.06]], lt);
  half(0, (c) => { view(c, cam, [{ d: 3, live: (c) => { bgDark(c, '#07181c', '#1f5450'); glow(c, 100, 420, 260, 'rgba(255,220,130,0.3)'); } }, { d: 0.5, live: (c, t) => seth(c, { x: 150, y: 1190, s: 1.95, t, eyes: 'normal', look: [0.3, 0.2], mouth: 'smile', arms: [0.1, 0.2, 0.1, 0.3] }) }], t); tealNight(c, 0.3); });
  half(W / 2, (c) => { view(c, cam, [{ d: 3, live: (c) => { bgDark(c, '#07181c', '#1b3f4a'); glow(c, 640, 420, 260, 'rgba(120,170,255,0.25)'); } }, { d: 0.5, live: (c, t) => toon(c, { x: 540, y: 1190, s: 1.95, t, jacket: '#b8a070', pants: '#6b6a4c', skin: '#8a5c3c', hair: '#0a0a0a', police: true, mustache: true, bag: false, eyes: 'normal', look: [-0.3, 0.1], mouth: 'line', arms: [0.15, 0.2, 0.1, 0.3] }) }], t); tealNight(c, 0.34); });
  c.beginPath(); c.moveTo(W / 2, -20); c.lineTo(W / 2, H + 20); stroke2(c, '#fff', 8); txt(c, 'KYA KAROGE?', W / 2, 300, { f: TITLE_F(64), c: '#ffd23f', a: 'center', st: INK, sw: 14, s: pop(t, 38.3, 0.3, 2) || 0.001 });
  choiceCards(c, t, 'SETH KO|BULAO', 'DAROGA KO|BULAO', 38.5, 39.85, 1010); vignette(c, 0.4, 0.25, 0.8);
}
function sEnd(c, t) { sm3End(c, t, { t0: CE, kicker: 'COMMENT MEIN BATAO', lines: ['SETH', 'YA', 'DAROGA?'], btn: 'PART 5 KAL', bg: (c) => glow(c, W / 2, 640, 460, 'rgba(60,170,160,0.25)') }); }
const SCENES = [sOpen, sSethDown, sTally4, sMen, sDemand, sHide, sBlue, sThreat, sGrin, sRope, sUnder, sGrab, sScream, sPhone, sNight, sQ, sEnd];
const CUTS = TL.cut.slice(1).map((t, i) => (i === 8 ? { t, d: 0.14, type: 'whip', dir: 1 } : { t, d: 0.001 }));
const COVER = { a: 'SETH NE', b: 'PANNA MAANGA!', part: 4, series: 'Aakhri Phera', dy: 0, draw: (c) => {
  bgDark(c, '#07181c', '#1f5450'); glow(c, 600, 420, 360, 'rgba(255,220,130,0.4)'); glow(c, 110, 1100, 300, 'rgba(90,184,255,0.3)');
  seth(c, { x: 330, y: 1640, s: 3.3, t: 1.0, eyes: 'normal', look: [0.3, 0.1], mouth: 'smile', arms: [1.95, 0.5, 0.1, 0.3] }); cashStack(c, 610, 1190, 1.15, -0.12); lanternArt(c, 120, 1110, 1.5, 1.0, 1); } };

function explainer(ctx, t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none'; ctx.globalCompositeOperation = 'source-over';
  if (t < SM3_COVER_T - 0.001) { coverCard(ctx, COVER); return; }
  composite(ctx, t, SCENES, CUTS, (c) => { c.fillStyle = '#000'; c.fillRect(0, 0, W, H); });
  if (t >= TL.scare && t < TL.scare + 0.4) { const r = rng('gl' + Math.floor(t * 30)); for (let i = 0; i < 7; i++) { const y = r() * H, h = 10 + r() * 60; ctx.drawImage(ctx.canvas, 0, y, W, h, (r() - 0.5) * 80, y, W, h); } }
  ctx.setTransform(1, 0, 0, 1, 0, 0); if (t < CE) { ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = 'rgb(6,16,16)'; ctx.fillRect(0, 0, W, H); ctx.globalCompositeOperation = 'source-over'; } grain(ctx, t, 0.04);
  if (t >= TL.scare && t < TL.scare + 0.12) { ctx.fillStyle = '#fff'; ctx.globalAlpha = 0.65 * (1 - span(t, TL.scare, TL.scare + 0.12)); ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
  title(ctx, t); if (t < CE) captions(ctx, t);
}

// =================================== SOUND SCORE ===================================
function scoreSound(k) {
  k = gainKit(k, 1.7); const S = TL.scare;
  k.drone(0.3, 12.7, { note: 'A1', gain: 0.5 }); k.drone(12.7, 27.2, { note: 'E1', gain: 0.62 }); k.drone(27.2, S, { note: 'D1', gain: 0.65 }); k.drone(S + 0.3, TL.D, { note: 'F1', gain: 0.8 });
  k.hiss(0.3, { color: 'pink', dur: 42, filter: 'bandpass', ff: [[0, 260], [20, 420], [40, 300]], q: 0.6, gain: 0.03, a: 1.5, hold: 38, bus: 'amb' });
  k.hiss(0.5, { color: 'pink', dur: 0.5, filter: 'bandpass', ff: 2600, q: 1, gain: 0.08 });
  for (let t = 3.0; t < 5.3; t += 0.55) { k.voice(t, { f: [[0, 90], [0.1, 50]], dur: 0.2, gain: 0.16, soft: true }); }                  // heavy footsteps on stone
  k.play('tick', 5.85, { f: 2200, gain: 0.3 }); k.play('tick', 6.2, { f: 2200, gain: 0.3 }); k.play('tick', 6.55, { f: 2200, gain: 0.3 }); k.play('stamp', 7.5, { gain: 0.3 });
  k.hiss(8.9, { color: 'brown', dur: 1.2, filter: 'lowpass', ff: 500, gain: 0.07, a: 0.2 });
  k.hiss(15.6, { color: 'pink', dur: 0.3, filter: 'bandpass', ff: 3000, q: 1.2, gain: 0.08 });
  k.voice(18.6, { f: [[0, 220], [0.3, 140]], dur: 0.4, gain: 0.06, a: 0.05, filter: 'lowpass', ff: 500 });
  k.voice(21.0, { f: [[0, 90], [1.2, 70]], dur: 1.4, gain: 0.05, a: 0.3, filter: 'lowpass', ff: 320, verb: 0.5 });
  k.voice(22.6, { f: [[0, 70], [2.6, 58]], dur: 3.0, gain: 0.05, a: 0.4, filter: 'lowpass', ff: 300, verb: 0.5 });
  k.play('stamp', 25.7, { gain: 0.35 });
  for (let t = 27.4; t < 28.3; t += 0.15) k.hiss(t, { color: 'pink', dur: 0.08, filter: 'bandpass', ff: 1800 + (t - 27.4) * 800, q: 1.4, gain: 0.05 });      // the rope creaks and slides
  k.hiss(28.0, { color: 'brown', dur: 0.8, filter: 'lowpass', ff: 700, gain: 0.09, a: 0.05 });
  for (let t = 29.3; t < S - 0.2; t += 0.3) k.voice(t, { f: [[0, 400 + (t - 29.3) * 200], [0.08, 900]], dur: 0.1, gain: 0.05, soft: true });        // bubbles
  k.play('riser', S - 1.2, { dur: 1.15, gain: 0.15 }); k.play('stamp', S, { gain: 0.9 }); k.play('boom', S, { gain: 0.85 }); k.play('glitch', S, { gain: 0.45 });
  k.voice(S, { type: 'sawtooth', f: [[0, 640], [0.1, 2000], [0.5, 1300]], dur: 0.6, gain: 0.1, a: 0.003, filter: 'bandpass', ff: 2100, q: 1.2, verb: 0.3 });
  k.hiss(S, { color: 'brown', dur: 1.6, filter: 'lowpass', ff: 500, gain: 0.12, a: 0.05 });
  k.hiss(32.6, { color: 'pink', dur: 0.3, filter: 'bandpass', ff: 3400, q: 1.2, gain: 0.08 }); k.play('tick', 33.2, { f: 2600, gain: 0.3 });
  k.hiss(35.8, { color: 'brown', dur: 2.2, filter: 'lowpass', ff: 600, gain: 0.07, a: 0.3 });
  k.play('tick', 38.3, { f: 3000, gain: 0.5 }); k.play('pop', 38.5, { f: 620, gain: 0.45 }); k.play('pop', 39.85, { f: 760, gain: 0.45 }); SND.chord(k, CE, ['D3', 'F3', 'Ab3'], 0.6, 2.2);
}
