// =====================================================================================================
// Series M "Aakhri Phera", Part 1  (Horror Toon 2.5D, SM3: 2 videos a day, YouTube + Instagram)  engine BAHAR
// =====================================================================================================
// times come from caps.json (voice 44.5 s). 0-0.2 s = cover frame. The question and "Part 2, kal" are scope short.
const TL = { D: 45.3, cut: [0, 2.6, 4.8, 8.7, 11.5, 14.1, 16.9, 21.2, 25.5, 28.05, 31.2, 33.85, 35.85, 37.8, 40.0, 43.1], blue: 10.3, scare: 34.1 };
const TITLE = { t: [0.32, 2.6], l1: 'PART 1', l2: 'AAKHRI PHERA' };
// @CAPS
const RULES = [];
const END = null;
// @USE sm3-kit

SAMPLE_CUES.push([0.4, 'graveyard_wind', { gain: 0.12, from: 1.0, dur: 10.0, fadeIn: 1.0, fadeOut: 1.6 }]);
SAMPLE_CUES.push([TL.blue - 0.1, 'horror_swish', { gain: 0.3, hitAt: 0.99 }]);
SAMPLE_CUES.push([28.3, 'zombie_gasp', { gain: 0.22 }]);
SAMPLE_CUES.push([TL.scare, 'hit_drum', { gain: 0.75, hitAt: 0.03 }]);
SAMPLE_CUES.push([37.0, 'graveyard_wind', { gain: 0.1, from: 5.0, dur: 5.0, fadeIn: 0.5, fadeOut: 1.2 }]);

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

// ---------- scenes ----------
function sBoat(c, t) {              // 0-2.6 HOOK: the boat at midnight, a hand takes the rim
  const lt = t, cam = camAt([[0, 40, 10, 0.0], [2.6, -10, 0, 0.22]], lt), hk = span(t, 1.55, 1.85);
  mShot(c, cam, t, { x: 360, y: 960, s: 1.1, rock: hk > 0 ? 1.4 : 0, hand: hk }, [{ d: 0.3, live: (c, t) => mist(c, t, 880, 400, 0.22, 2) }]);
  tealNight(c, 0.3); const [lx, ly] = toScreen(cam, 0.5, ...mLanternPos({ x: 360, y: 960, s: 1.1 })); darkness(c, 0.42, [{ x: lx, y: ly + 40, r: 560, k: 0.95 }, { x: 360, y: 1000, r: 380, k: 0.5 }]);
  hud(c, 'RAAT 12:00 BAJE', 40, 250, { col: '#ffd23f', alpha: span(t, 0.8, 1.0) }); popWord(c, 'THAP', 520, 760, t, 1.78, { px: 56, col: '#fff', hold: 0.4, r: -0.1 }); vignette(c, 0.5, 0.2, 0.76);
}
function gripRim(c, t, o = {}) {      // close-up of the near rim of the boat with a hand coming over it
  const k = ez.out3(span(t - (o.t0 || 0), 0, 0.22)), yy = o.y || 800;
  c.fillStyle = lg(c, 0, -700, 0, 1300, [[0, '#0a2224'], [1, '#143a3a']]); c.fillRect(-900, -700, 2600, 2400); glow(c, 600, 380, 460, 'rgba(255,170,70,0.35)');
  c.beginPath(); c.roundRect(-300, yy, 1400, 120, 56); inked(c, MC.rim, 5); c.fillStyle = MC.wood; c.fillRect(-300, yy + 90, 1400, 900); c.strokeStyle = MC.woodDk; c.lineWidth = 4; for (let i = 1; i < 7; i++) { c.beginPath(); c.moveTo(-300, yy + 90 + i * 110); c.lineTo(1100, yy + 90 + i * 110); c.stroke(); }
  c.fillStyle = INK; c.fillRect(-300, yy + 112, 1400, 5);
  const ox = o.x || 360;
  if (o.arm) { c.beginPath(); c.roundRect(ox - 52, yy + 90, 104, 900, 40); inked(c, MC.pale, 5); c.strokeStyle = 'rgba(255,255,255,0.18)'; c.lineWidth = 6; c.beginPath(); c.moveTo(ox - 24, yy + 120); c.lineTo(ox - 24, yy + 800); c.stroke(); if (o.bang) bangle(c, ox, yy + 300 + Math.sin(t * 1.2) * 3, 1.45, t); }
  paleFingers(c, ox + 6, yy + 70 + (1 - k) * 160, 1.38, t);
  for (let i = 0; i < 4; i++) { const u = ((t * 1.3) + i * 0.27) % 1; c.globalAlpha = 1 - u; c.beginPath(); c.ellipse(ox - 78 + i * 52, yy + 60 + u * 340, 5, 9, 0, 0, TAU); c.fillStyle = '#a8e6ea'; c.fill(); } c.globalAlpha = 1;
}
function sGrip(c, t) {             // 2.6-4.8 the wet fingers over the rim
  const lt = t - TL.cut[1], cam = camAt([[0, 0, 0, 0.0], [2.2, 0, -20, 0.26]], lt);
  view(c, cam, [{ d: 0.3, live: (c, t) => gripRim(c, t, { t0: 2.62, x: 380 }) }], t);
  tealNight(c, 0.3); darkness(c, 0.4, [{ x: 400, y: 760, r: 520, k: 0.95 }]); popWord(c, 'THAP', 150, 600, t, 2.66, { px: 60, col: '#fff', hold: 0.3, r: 0.1 }); vignette(c, 0.55, 0.2, 0.74);
}
function sBangle(c, t) {           // 4.8-8.7 the arm in the water and the broken red bangle
  const lt = t - TL.cut[2], cam = camAt([[0, 0, 40, 0.28], [1.7, 0, 40, 0.3], [2.8, 0, -150, 0.34], [3.9, 6, -170, 0.4]], lt);
  view(c, cam, [{ d: 0.3, live: (c, t) => gripRim(c, 9, { t0: 0, x: 380, arm: true, bang: true }) }], t);
  tealNight(c, 0.3); darkness(c, 0.4, [{ x: 400, y: 700, r: 560, k: 0.95 }]); vignette(c, 0.55, 0.2, 0.74);
}
function sLantern(c, t) {          // 8.7-11.5 the flame turns blue
  const lt = t - TL.cut[3], b = t >= TL.blue ? 1 : 0, cam = camAt([[0, 0, 0, 0.0], [2.8, 0, -10, 0.3]], lt), fl = t >= TL.blue ? 1 - span(t, TL.blue, TL.blue + 0.16) : 0;
  view(c, cam, [{ d: 2, live: (c) => { c.fillStyle = lg(c, 0, -700, 0, 1300, [[0, '#07181c'], [1, '#143a3a']]); c.fillRect(-900, -700, 2600, 2400); } },
    { d: 1, live: (c, t) => { c.fillStyle = '#0b2124'; c.fillRect(-900, 980, 2600, 800); c.beginPath(); c.moveTo(-900, 980); c.lineTo(1700, 980); c.lineWidth = 6; c.strokeStyle = INK; c.stroke(); ripples(c, t, 1000, 1500, 14, 'mr2', 0.2); } },
    { d: 0.4, live: (c, t) => { c.beginPath(); c.moveTo(360, 1300); c.lineTo(360, 560); stroke2(c, '#3a2a1c', 22); lanternArt(c, 360, 640, 3.1, t, b, { gs: 1.2 }); } }], t);
  tealNight(c, b ? 0.4 : 0.3); darkness(c, b ? 0.52 : 0.4, [{ x: 360, y: 640, r: b ? 560 : 620, k: 0.9 }]);
  if (fl > 0) { c.fillStyle = 'rgba(150,210,255,' + 0.55 * fl + ')'; c.fillRect(0, 0, W, H); } vignette(c, 0.5, 0.2, 0.74);
}
function sTum(c, t) {              // 11.5-14.1 you: the old boatman
  const lt = t - TL.cut[4], cam = camAt([[0, ...aimAt(0.4, 330, 640, 0.02)], [2.6, ...aimAt(0.4, 340, 630, 0.22)]], lt);
  view(c, cam, [{ d: 3, live: (c) => { c.fillStyle = lg(c, 0, -700, 0, 1300, [[0, '#07181c'], [1, '#1b4a48']]); c.fillRect(-900, -700, 2600, 2400); } }, { d: 2, cache: ['m_far2', -900, 380, 1700, 760, (c) => hillsArt(c, -900, 1700, 700, 60, '#0e2a2a', 'mfar2', '#1d4a48')] },
    { d: 0, live: (c, t) => toon(c, Object.assign({}, M_TUM, { x: 300, y: 1420, s: 3.1, t, eyes: 'tired', look: [0.7, 0], mouth: 'line', arms: [0.5, 0.4, 0.3, 0.3] })) }], t);
  tealNight(c, 0.28); darkness(c, 0.42, [{ x: 560, y: 560, r: 560, k: 0.9 }, { x: 330, y: 660, r: 420, k: 0.55 }]); glow(c, 640, 560, 260, 'rgba(255,170,70,0.25)'); vignette(c, 0.55, 0.18, 0.74);
}
function sGhat(c, t) {             // 14.1-16.9 the empty ghat; far out in the water something surfaces
  const lt = t - TL.cut[5], cam = camAt([[0, -60, 0, 0.0], [2.8, 40, -10, 0.22]], lt), hs = ez.inout3(span(t, 15.0, 16.4));
  view(c, cam, [M_SKY, M_FAR, { d: 2.2, cache: ['m_ghat', -900, 380, 1700, 1000, (c) => {
      c.fillStyle = '#123333'; c.fillRect(-900, 700, 2600, 400); c.fillStyle = INK; c.fillRect(-900, 697, 2600, 5);
      for (let i = 0; i < 8; i++) { c.beginPath(); c.rect(-900 + i * 70, 700 + i * 36, 840 - i * 70, 40); inked(c, i % 2 ? '#1f4442' : '#27504d', 3); }
      hutArt(c, 190, 700, 300, 210); c.beginPath(); c.rect(70, 560, 240, 120); inked(c, '#3b3a30', 4); c.strokeStyle = '#1b1b18'; c.lineWidth = 3; for (let i = 1; i < 6; i++) { c.beginPath(); c.moveTo(70, 560 + i * 20); c.lineTo(310, 560 + i * 20); c.stroke(); }
      c.beginPath(); c.moveTo(250, 560); c.lineTo(250, 610); stroke2(c, '#1b1b18', 4); c.beginPath(); c.arc(250, 620, 10, 0, TAU); inked(c, '#4a4a40', 3);
      lampArt(c, 530, 760, 300); }] }, M_WATER,
    { d: 0.9, live: (c, t) => { ripples(c, t, 760, 1400, 22, 'mr3'); const hy = lerp(900, 840, hs); if (hs > 0) { c.save(); c.globalAlpha = Math.min(1, hs * 1.6); c.beginPath(); c.ellipse(500, hy, 24, 20, 0, 0, TAU); inked(c, '#0a1113', 3); c.beginPath(); c.ellipse(500, hy + 18, 30, 7, 0, 0, TAU); c.strokeStyle = 'rgba(190,235,225,0.5)'; c.lineWidth = 3; c.stroke(); c.restore(); } } },
    { d: 0.5, live: (c, t) => mBoat(c, t, { x: 250, y: 1130, s: 0.62 }) }], t);
  mist(c, t, 800, 300, 0.3, 3); tealNight(c, 0.32); const [lx, ly] = toScreen(cam, 0.5, 250 + 246 * 0.62, 1130 - 280 * 0.62); darkness(c, 0.48, [{ x: lx, y: ly, r: 420, k: 0.9 }, { x: 540, y: 560, r: 240, k: 0.3 }]); vignette(c, 0.55, 0.2, 0.74);
}
function sDoobi(c, t) {            // 16.9-21.2 she asks to be taken across
  const lt = t - TL.cut[6], cam = camAt([[0, ...aimAt(0.3, 340, 700, 0.0)], [4.3, ...aimAt(0.3, 330, 690, 0.24)]], lt), sp = (t > 16.95 && t < 18.3) || (t > 18.66 && t < 21.1);
  view(c, cam, [{ d: 3, live: (c) => { c.fillStyle = lg(c, 0, -700, 0, 1300, [[0, '#07181c'], [1, '#1b4a48']]); c.fillRect(-900, -700, 2600, 2400); glow(c, 600, 500, 300, 'rgba(255,170,70,0.18)'); } },
    { d: 0, live: (c, t) => doobi(c, { x: 330, y: 1560, s: 3.2, t, look: [0.6, 0], mouth: talk(t, 16.95, 21.1, 11) === 'o' && sp ? 'o' : 'line' }) },
    { d: -0.05, live: (c, t) => { c.fillStyle = lg(c, 0, 1160, 0, 1500, [[0, 'rgba(10,36,40,0.0)'], [0.12, '#0d2c30'], [1, '#050f12']]); c.fillRect(-900, 1160, 2600, 800); ripples(c, t, 1180, 1500, 10, 'mr4', 0.3); } }], t);
  tealNight(c, 0.3); darkness(c, 0.4, [{ x: 360, y: 700, r: 440, k: 0.9 }]); waves(c, 400, 880, t, 16.95, 21.1, -1); vignette(c, 0.55, 0.18, 0.74);
}
function ruleText(c, t, s, y, t0, col, px = 58) { const p = pop(t, t0, 0.3, 2.4); if (p <= 0) return; txt(c, s, W / 2, y, { f: fitF(c, s, px, 640), c: col, a: 'center', st: INK, sw: 12, s: p }); }
function sRule(c, t) {             // 21.2-25.5 the rule
  const lt = t - TL.cut[7], cam = camAt([[0, 20, 0, 0.0], [4.2, -10, -10, 0.2]], lt);
  mShot(c, cam, t, { x: 330, y: 1060, s: 1.0, blue: 1, hand: 1, hero: { eyes: 'scared', look: [0.7, 0], mouth: 'o' } }, [{ d: 0.3, live: (c, t) => mist(c, t, 900, 400, 0.2, 4) }]);
  tealNight(c, 0.42); const [lx, ly] = toScreen(cam, 0.5, ...mLanternPos({ x: 330, y: 1060, s: 1.0 })); darkness(c, 0.5, [{ x: lx, y: ly, r: 520, k: 0.9 }]); glow(c, lx, ly, 200, 'rgba(90,184,255,0.3)');
  ruleText(c, t, 'LAU NEELI HO,', 380, 21.5, '#ffffff'); ruleText(c, t, 'TO KISI KO MAT UTHANA', 466, 23.9, '#ff3347', 50); vignette(c, 0.55, 0.2, 0.74);
}
function sWater(c, t) {            // 25.5-28.05 you hold the lantern over the water: a second face next to your reflection
  const lt = t - TL.cut[8], ap = ez.inout3(span(t, 26.5, 27.9)), cam = camAt([[0, 0, 0, 0.0], [2.5, 0, 10, 0.16]], lt);
  view(c, cam, [{ d: 1, live: (c, t) => { c.fillStyle = lg(c, 0, -700, 0, 1400, [[0, '#0a2428'], [0.5, '#0d3436'], [1, '#050f12']]); c.fillRect(-900, -700, 2600, 2400); ripples(c, t, 100, 1250, 40, 'mr5', 0.28); } },
    { d: 0.6, live: (c, t) => { c.save(); c.beginPath(); c.arc(360, 700, 270, 0, TAU); c.clip(); c.fillStyle = '#0c3033'; c.fillRect(0, 400, 720, 700); glow(c, 360, 520, 300, 'rgba(255,190,100,0.28)');
        c.save(); c.globalAlpha = 0.7; c.translate(Math.sin(t * 3) * 3, 0); toon(c, Object.assign({}, M_TUM, { x: 300, y: 1130, s: 2.0, t, eyes: 'scared', look: [0, 0.3], mouth: 'o', arms: [0.5, 0.4, 0.3, 0.3] })); c.restore();
        if (ap > 0) { c.save(); c.globalAlpha = ap * 0.85; doobi(c, { x: 520, y: 1330 - 120 * ap, s: 1.9, t, f: -1, look: [0.3, 0] }); c.restore(); }
        c.strokeStyle = 'rgba(190,235,225,0.22)'; c.lineWidth = 3; for (let i = 0; i < 6; i++) { const u = (t * 0.4 + i / 6) % 1; c.beginPath(); c.ellipse(360, 700, 30 + u * 250, 24 + u * 210, 0, 0, TAU); c.stroke(); } c.restore();
        c.beginPath(); c.arc(360, 700, 272, 0, TAU); c.strokeStyle = 'rgba(255,190,100,0.5)'; c.lineWidth = 6; c.stroke(); } }], t);
  tealNight(c, 0.3); darkness(c, 0.46, [{ x: 360, y: 700, r: 520, k: 0.9 }]); vignette(c, 0.55, 0.2, 0.74);
}
function sFace(c, t) {             // 28.05-31.2 the face under the water: half covered by hair
  const lt = t - TL.cut[9], rise = ez.out3(span(lt, 0, 0.5)), cam = camAt([[0, 0, 0, 0.02], [3.1, 0, -20, 0.3]], lt), lk = lerp(-0.6, 0.9, ez.inout3(span(t, 29.6, 30.4)));
  view(c, cam, [{ d: 2, live: (c, t) => { c.fillStyle = lg(c, 0, -700, 0, 1400, [[0, '#0d3436'], [1, '#06161a']]); c.fillRect(-900, -700, 2600, 2400); for (let i = 0; i < 14; i++) { const u = (t * 0.25 + i * 0.13) % 1; c.beginPath(); c.arc(60 + (i * 83) % 640, 1300 - u * 1100, 5 + (i % 4) * 3, 0, TAU); c.strokeStyle = 'rgba(190,235,225,0.35)'; c.lineWidth = 2.5; c.stroke(); } } },
    { d: 0, live: (c, t) => { c.save(); c.globalAlpha = rise; for (let i = 0; i < 7; i++) { c.beginPath(); c.moveTo(330 + (i - 3) * 38, 600); c.bezierCurveTo(330 + (i - 3) * 70 + Math.sin(t * 1.3 + i) * 40, 900, 330 + (i - 3) * 90 + Math.sin(t * 1.1 + i * 2) * 50, 1250, 330 + (i - 3) * 110, 1500); stroke2(c, '#0a1113', 20); } c.restore(); doobi(c, { x: 330, y: 1560 + (1 - rise) * 120, s: 3.6, t, look: [lk, 0] }); } }], t);
  c.save(); c.globalCompositeOperation = 'screen'; c.fillStyle = 'rgba(30,110,110,0.20)'; c.fillRect(0, 0, W, H); c.restore(); tealNight(c, 0.34); darkness(c, 0.4, [{ x: 360, y: 660, r: 460, k: 1 }]); vignette(c, 0.6, 0.16, 0.72);
}
function sRock(c, t) {             // 31.2-33.85 the boat shakes; fingertips come up all round
  const lt = t - TL.cut[10], sh = 1 + lt * 0.8, cam = camAt([[0, 20, 0, 0.0], [2.65, -10, 0, 0.12]], lt);
  mShot(c, cam, t, { x: 360, y: 1030, s: 0.95, rock: sh * 2.2, blue: 1, hero: { eyes: 'scared', look: [0.9, 0.1], mouth: 'o', sweat: true } }, [{ d: 0.8, live: (c, t) => { [[90, 1080], [610, 1130], [200, 1260], [520, 1280], [660, 1030]].forEach(([x, y], i) => { const k = ez.out3(span(t, 32.3 + i * 0.22, 33.6 + i * 0.1)) * 0.28; deadHand(c, x, y, 0.8, t, k, { ph: i }); }); } }, { d: 0.3, live: (c, t) => mist(c, t, 900, 400, 0.2, 5) }]);
  c.save(); shake(c, t, [31.4, 32.6, 33.4], 8, 0.5); c.restore(); tealNight(c, 0.4); const [lx, ly] = toScreen(cam, 0.5, ...mLanternPos({ x: 360, y: 1030, s: 0.95 })); darkness(c, 0.5, [{ x: lx, y: ly, r: 520, k: 0.9 }]); glow(c, lx, ly, 200, 'rgba(90,184,255,0.3)'); vignette(c, 0.55, 0.2, 0.74);
}
const HANDS = (() => { const R = rng('mhands'), a = []; for (let r = 0; r < 5; r++) for (let i = 0; i < 7; i++) { if (a.length >= 31) break; a.push([-60 + (i + (r % 2) * 0.5) * 120 + (R() - 0.5) * 50, 780 + r * 130 + (R() - 0.5) * 30, 0.5 + r * 0.17, R() * 0.28 + r * 0.02, R() * 6]); } return a; })();
function sHands(c, t) {            // 33.85-35.85 SCARE: 31 hands
  const S = TL.scare, lt = t - TL.cut[11], cam = camAt([[0, 0, 0, 0.0], [S - TL.cut[11], 0, 0, 0.06], [S - TL.cut[11] + 0.12, 0, -16, 0.2], [2.0, 0, -20, 0.26]], lt);
  c.save(); shake(c, t, [S + 0.02, S + 0.14], 20, 0.5);
  view(c, cam, [M_SKY, M_FAR, M_WATER, { d: 0.9, live: (c, t) => ripples(c, t, 660, 1500, 24, 'mr6') },
    { d: 0.8, live: (c, t) => { HANDS.forEach(([x, y, s, dl, ph], i) => { if (y > 1100) return; deadHand(c, x, y, s, t, ez.out3(span(t, S - 0.12 + dl * 0.3, S + 0.4 + dl * 0.3)), { ph, bangle: i === 7 }); }); } },
    { d: 0.5, live: (c, t) => mBoat(c, t, { x: 360, y: 1010, s: 0.8, rock: 1.5, blue: 1, hero: { eyes: 'scared', mouth: 'o', look: [0, 0.2] } }) },
    { d: 0.2, live: (c, t) => { HANDS.forEach(([x, y, s, dl, ph]) => { if (y <= 1100) return; deadHand(c, x, y + 100, s * 0.95, t, ez.out3(span(t, S - 0.12 + dl * 0.3, S + 0.4 + dl * 0.3)), { ph }); }); } }], t);
  c.restore(); tealNight(c, 0.36); const [lx, ly] = toScreen(cam, 0.5, ...mLanternPos({ x: 360, y: 1010, s: 0.8 })); darkness(c, 0.46, [{ x: lx, y: ly, r: 560, k: 0.9 }, { x: 360, y: 900, r: 480, k: 0.5 }]); vignette(c, 0.6, 0.16, 0.72);
}
function sWoman2(c, t) {           // 35.85-37.8 "iktees hain hum"
  const lt = t - TL.cut[12], sp = t > 35.85 && t < 37.4, cam = camAt([[0, ...aimAt(0.3, 330, 690, 0.02)], [2.0, ...aimAt(0.3, 335, 680, 0.2)]], lt);
  view(c, cam, [{ d: 3, live: (c) => { c.fillStyle = lg(c, 0, -700, 0, 1300, [[0, '#07181c'], [1, '#1b4a48']]); c.fillRect(-900, -700, 2600, 2400); const R = rng('mheads'); for (let i = 0; i < 18; i++) { const x = -300 + (i % 9) * 150 + (i > 8 ? 70 : 0), y = 760 + (i > 8 ? 130 : 0) + R() * 20; c.beginPath(); c.ellipse(x, y, 34, 38, 0, 0, TAU); c.fillStyle = '#0a1113'; c.fill(); c.beginPath(); c.ellipse(x, y - 3, 16, 12, 0, 0, TAU); c.fillStyle = 'rgba(210,235,225,0.55)'; c.fill(); } } },
    { d: 1, live: (c, t) => { [[40, 1000], [210, 1060], [510, 1040], [670, 990]].forEach(([x, y], i) => deadHand(c, x, y + 120, 1.0, t, 1, { ph: i * 2 })); } },
    { d: 0, live: (c, t) => doobi(c, { x: 340, y: 1560, s: 3.3, t, look: [0.6, 0], mouth: sp && Math.sin(t * 12) > -0.2 ? 'o' : 'line' }) },
    { d: -0.05, live: (c, t) => { c.fillStyle = lg(c, 0, 1200, 0, 1500, [[0, 'rgba(10,36,40,0)'], [0.15, '#0d2c30'], [1, '#050f12']]); c.fillRect(-900, 1200, 2600, 800); } }], t);
  tealNight(c, 0.3); darkness(c, 0.42, [{ x: 360, y: 700, r: 440, k: 0.9 }]); waves(c, 420, 880, t, 35.85, 37.4, -1); vignette(c, 0.55, 0.18, 0.74);
}
function sBridge(c, t) {           // 37.8-40.0 the broken bridge, the cracked fourth pillar
  const lt = t - TL.cut[13], cam = camAt([[0, -80, 30, 0.0], [2.2, 40, 40, 0.36]], lt);
  view(c, cam, [M_SKY, M_FAR, M_WATER, { d: 0.97, cache: ['m_bridge2', -900, 300, 1700, 900, (c) => bridgeArt(c, -190, 830, 1.0, '#1a3b39')] }, { d: 0.9, live: (c, t) => ripples(c, t, 840, 1500, 18, 'mr7') },
    { d: 0.5, live: (c, t) => { mBoat(c, t, { x: 260, y: 1080, s: 0.55, blue: 1, hero: { eyes: 'scared' } }); } }, { d: 1.2, live: (c, t) => { glow(c, 410, 760, 160, 'rgba(120,255,200,' + (0.35 + 0.15 * Math.sin(t * 4)) + ')'); } }], t);
  mist(c, t, 850, 300, 0.3, 6); tealNight(c, 0.4); darkness(c, 0.4, [{ x: 400, y: 740, r: 460, k: 0.8 }, { x: 260, y: 1000, r: 260, k: 0.6 }]); vignette(c, 0.55, 0.2, 0.74);
}
function sQ(c, t) {                // 40.0-43.1 the vote
  const lt = t - TL.cut[14], half = (x0, fn) => { c.save(); c.beginPath(); c.rect(x0, 0, W / 2, H); c.clip(); fn(c); c.restore(); }, cam = camAt([[0, 0, 0, 0], [3, 0, -4, 0.06]], lt);
  half(0, (c) => { view(c, cam, [M_SKY, M_FAR, M_WATER, { d: 0.9, live: (c, t) => ripples(c, t, 660, 1500, 16, 'mr8') }, { d: 0.5, live: (c, t) => {  mBoat(c, t, { x: 180, y: 800, s: 0.6, blue: 1, hand: 1, hero: { eyes: 'scared', mouth: 'o', arms: [1.9, 0.2, 1.7, 0.2] } }); } }], t); tealNight(c, 0.36); });
  half(W / 2, (c) => { view(c, cam, [M_SKY, M_FAR, M_WATER, { d: 0.9, live: (c, t) => ripples(c, t, 660, 1500, 16, 'mr9') }, { d: 0.5, live: (c, t) => { c.save(); c.translate(Math.sin(t * 6) * 3, 0); mBoat(c, t, { x: 540, y: 800, s: 0.6, rock: 1, blue: 1, hero: { eyes: 'scared', mouth: 'o', arms: [0.8 + Math.sin(t * 9) * 0.5, 0.2, 0.8, 0.2] } }); c.restore(); } }], t); tealNight(c, 0.36); });
  c.beginPath(); c.moveTo(W / 2, -20); c.lineTo(W / 2, H + 20); stroke2(c, '#fff', 8); txt(c, 'KYA KAROGE?', W / 2, 300, { f: TITLE_F(64), c: '#ffd23f', a: 'center', st: INK, sw: 14, s: pop(t, 40.1, 0.3, 2) || 0.001 });
  choiceCards(c, t, 'UTHA|LO', 'CHAPPU|CHALAO', 40.7, 41.95, 1010); vignette(c, 0.4, 0.25, 0.8);
}
function sEnd(c, t) { sm3End(c, t, { t0: TL.cut[15], kicker: 'COMMENT MEIN BATAO', lines: ['UTHA LO', 'YA', 'CHAPPU?'], btn: 'PART 2 KAL', bg: (c) => glow(c, W / 2, 640, 460, 'rgba(60,170,160,0.25)') }); }
const SCENES = [sBoat, sGrip, sBangle, sLantern, sTum, sGhat, sDoobi, sRule, sWater, sFace, sRock, sHands, sWoman2, sBridge, sQ, sEnd];
const CUTS = TL.cut.slice(1).map((t, i) => (i === 10 ? { t, d: 0.14, type: 'whip', dir: 1 } : { t, d: 0.001 }));
const COVER = { a: 'NAAV PAR', b: 'KISKA HAATH?', part: 1, series: 'Aakhri Phera', dy: 0, draw: (c) => {
  c.fillStyle = lg(c, 0, -80, 0, H + 80, [[0, '#07181c'], [1, '#1b4a48']]); c.fillRect(0, -80, W, H + 160); glow(c, 600, 560, 380, 'rgba(90,184,255,0.35)');
  doobi(c, { x: 330, y: 1530, s: 4.1, t: 1.0, look: [0.4, 0] });
  c.beginPath(); c.roundRect(-300, 860, 1400, 130, 56); inked(c, MC.rim, 5); c.fillStyle = MC.wood; c.fillRect(-300, 940, 1400, 500); c.fillStyle = INK; c.fillRect(-300, 958, 1400, 5);
  paleFingers(c, 220, 905, 1.1, 1.0); bangle(c, 220, 1040, 1.1, 1.0); lanternArt(c, 600, 700, 1.7, 1.0, 1); } };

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
  k.drone(0.3, 14.0, { note: 'A1', gain: 0.5 }); k.drone(14.0, 31.2, { note: 'E1', gain: 0.62 }); k.drone(31.2, S, { note: 'D1', gain: 0.65 }); k.drone(S + 0.3, TL.D, { note: 'F1', gain: 0.8 });
  k.hiss(0.3, { color: 'pink', dur: 43, filter: 'bandpass', ff: [[0, 260], [20, 420], [42, 300]], q: 0.6, gain: 0.03, a: 1.5, hold: 39, bus: 'amb' });
  for (let t = 0.6; t < 2.5; t += 0.9) k.hiss(t, { color: 'brown', dur: 0.3, filter: 'lowpass', ff: 650, gain: 0.05, soft: true, a: 0.05 });         // oar
  k.voice(2.66, { f: [[0, 160], [0.08, 70]], dur: 0.16, gain: 0.28 }); k.hiss(2.66, { color: 'brown', dur: 0.1, filter: 'lowpass', ff: 900, gain: 0.18 });
  k.voice(1.78, { f: [[0, 150], [0.07, 66]], dur: 0.14, gain: 0.2, soft: true });
  [5.4, 6.3, 7.1, 8.0].forEach((t) => k.voice(t, { f: [[0, 1500], [0.05, 650]], dur: 0.06, gain: 0.05, soft: true, a: 0.002, verb: 0.3 }));
  k.hiss(TL.blue - 0.05, { color: 'pink', dur: 0.4, filter: 'bandpass', ff: [[0, 700], [0.3, 2600]], q: 1, gain: 0.12 }); k.play('click', TL.blue, { gain: 0.5 }); k.voice(TL.blue, { f: [[0, 90], [0.4, 46]], dur: 0.6, gain: 0.2 });
  k.voice(16.0, { f: [[0, 70], [0.5, 50]], dur: 0.9, gain: 0.07, a: 0.3, filter: 'lowpass', ff: 300, verb: 0.5 });
  k.voice(21.5, { f: [[0, 98], [1.1, 88]], dur: 1.4, gain: 0.05, a: 0.2, filter: 'lowpass', ff: 420, verb: 0.5 });
  k.play('pop', 21.5, { f: 520, gain: 0.3 }); k.play('pop', 23.9, { f: 440, gain: 0.3 });
  for (let t = 31.3; t < S - 0.3; t += 0.8) { k.voice(t, { f: [[0, 80], [0.1, 42]], dur: 0.22, gain: 0.13, soft: true }); k.voice(t + 0.17, { f: [[0, 70], [0.1, 38]], dur: 0.2, gain: 0.09, soft: true }); }
  k.play('riser', S - 1.5, { dur: 1.45, gain: 0.15 }); k.play('stamp', S, { gain: 0.9 }); k.play('boom', S, { gain: 0.85 }); k.play('glitch', S, { gain: 0.45 });
  k.voice(S, { type: 'sawtooth', f: [[0, 640], [0.1, 2000], [0.5, 1300]], dur: 0.6, gain: 0.1, a: 0.003, filter: 'bandpass', ff: 2100, q: 1.2, verb: 0.3 });
  k.hiss(S, { color: 'brown', dur: 1.6, filter: 'lowpass', ff: 500, gain: 0.12, a: 0.05 });
  k.play('tick', 39.6, { f: 3000, gain: 0.5 }); k.play('pop', 40.7, { f: 620, gain: 0.45 }); k.play('pop', 41.95, { f: 760, gain: 0.45 }); SND.chord(k, TL.cut[15], ['D3', 'F3', 'Ab3'], 0.6, 2.2);
}
