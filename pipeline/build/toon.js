
// =====================================================================================================
// STYLE: Horror Toon 2.5D   (your own style)
// Flat 2D cartoon art with ink outlines, painted onto layers at different depths. A perspective camera
// trucks, pushes and tilts through those layers, so the 2D art moves with real 3D parallax.
// Night palette, glows, torch darkness, fog. Small word-by-word captions. RULE chips. Quiet horror sound.
// Every frame is a pure function of t. All randomness is seeded.
//
// THE KIT
//   view(c, cam, layers, t)        draws depth layers through the camera  (layer: {d, cache:[key,x0,y0,x1,y1,fn], live:(c,t)=>{}})
//   camAt(keys, t)                 camera track: keys [[t, x, y, z]]  (z > 0 pushes in)
//   toScreen(cam, d, px, py)       where a point on layer d lands on screen (for lights, labels, glows)
//   toon(c, o)                     cartoon person: {x,y,s,f,pose, ph, eyes, look:[x,y], jacket, pants, skin, hair, hairStyle, sleeves, hood, bag, sweat, mouth}
//                                    pose:  'idle'|'walk'|'run'|'cover'|'pant'|'look'|'torch'|'point'|'sit'|'sitpoint'|'laugh'
//                                    eyes:  'normal'|'wide'|'scared'|'shut'|'void'|'tired'   mouth: 'line'|'o'|'pant'|'smile'|'grin'|'laugh'|'grit'|'wobble'|'none'
//                                    blood: true (a drip from the mouth corner)
//                                    hairStyle: 'spiky'|'curly'|'long'|'bun'|'jata'   sleeves: 'long'|'short'   hood: true   beard / mustache / glasses: true
//                                    eyes 'angry'
//                                    police: true (khaki cap, belt, badge, epaulettes)  shades: true  tear: true  eyes 'sad'
//                                    robe: true (long kurta / saffron robe)  shawl: colour  mala: colour  tilak: true  beardLong: colour  alpha: 0..1  glowCol: colour (spirit)
//                                    arms: [frontShoulder, frontElbow, backShoulder, backElbow] overrides the pose's arms (radians, 0 = hanging down, + = forward)
//   lying(c, x, y, o)              the same person lying on their back (feet at x,y, head to the left)
//   dblFace(c, x, y, s, t, o)      a person's face turned evil (pale skin, void eyes, wide grin) for scares
//   ghost(c, o)                    chudail: {x,y,s,t,beckon,feetBack,sit,eyes}
//   ghostFace(c, x, y, s, t)       jump-scare close-up
//   sets: skyLayer, hillsArt, pinesArt, houseArt, fenceArt, roadArt, lampArt, wellArt, caneArt, bigTreeArt, mudArt, grassFg
//   darkness(c, a, lights)         night overlay with light holes  ({x,y,r} or {cone:1,x,y,ang,len,spread})
//   fog(c, t, y, h, a, seed)       drifting fog band      glow(c, x, y, r, col, a)     waves(c, x, y, t, t0, t1)
//   captions(c, t)  title(c, t)  ruleChip(c, t)  endCard(c, t)  hud(c, ...)
// =====================================================================================================
const INK = '#140f1c';
const P = { skyTop: '#0e0b22', skyBot: '#3a2a5c', moon: '#f4ecd2', far: '#2b2352', mid: '#1c1734', near: '#151126', ground: '#2a2336', path: '#3a3045', grass: '#1d3530', grassDk: '#0e1a17',
  jacket: '#e3a424', pants: '#2b3350', skin: '#e2a77c', hair: '#2a1a14', bag: '#3f6b4a', ghost: '#e9e6f0', blood: '#e0283a', yellow: '#ffd23f', warm: '#ffc65c', cane: '#2f5a3a', caneDk: '#1b3524' };
const TITLE_F = (px) => `400 ${px}px "Archivo Black", "Arial Black", sans-serif`, CAP_F = (px) => `900 ${px}px "Nunito", "Arial Rounded MT Bold", sans-serif`, MONO = (px, w = 700) => `${w} ${px}px "JetBrains Mono", ui-monospace, monospace`;
const PI = Math.PI, FL = noise1('flick'), HAND = noise1('hand'), SWAY = noise1('sway'), BRZ = noise1('breeze');

// ======================= 2.5D CAMERA =======================
const CACHE = {};
function cached(key, x0, y0, x1, y1, fn, k = 1.25) {
  if (!CACHE[key]) { const w = x1 - x0, h = y1 - y0, L = CM.layer(Math.ceil(w * k), Math.ceil(h * k)), x = L.getContext('2d'); x.scale(k, k); x.translate(-x0, -y0); x.lineJoin = x.lineCap = 'round'; fn(x); CACHE[key] = { L, x0, y0, w, h }; }
  return CACHE[key];
}
function camAt(keys, t) { const [x, y, z] = track(keys, t); return { x: x + HAND(t * 1.3) * 6, y: y + HAND(t * 1.7 + 30) * 5, z }; }
const relOf = (cam, d) => { const s0 = 1 / (1 + d), s = 1 / Math.max(0.05, 1 + d - cam.z); return [s / s0, s]; };
function toScreen(cam, d, px, py) { const [rel, s] = relOf(cam, d); return [W / 2 + (px - W / 2) * rel - cam.x * s, H / 2 + (py - H / 2) * rel - cam.y * s, rel]; }
function view(c, cam, layers, t) {
  for (const L of layers.slice().sort((a, b) => b.d - a.d)) {
    const [rel, s] = relOf(cam, L.d); c.save(); c.transform(rel, 0, 0, rel, W / 2 - (W / 2) * rel - cam.x * s, H / 2 - (H / 2) * rel - cam.y * s);
    if (L.cache) { const C = cached(...L.cache); c.drawImage(C.L, C.x0, C.y0, C.w, C.h); }
    if (L.live) { c.lineJoin = c.lineCap = 'round'; L.live(c, t); }
    c.restore();
  }
}

// ======================= DRAWING BASICS =======================
function inked(c, fill, w = 3.5) { c.fillStyle = fill; c.fill(); c.strokeStyle = INK; c.lineWidth = w; c.stroke(); }
function stroke2(c, col, w) { c.strokeStyle = INK; c.lineWidth = w + 7; c.stroke(); c.strokeStyle = col; c.lineWidth = w; c.stroke(); }
function glow(c, x, y, r, col, a = 1) { c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha *= a; c.fillStyle = rg(c, x, y, 0, r, [[0, col], [1, 'rgba(0,0,0,0)']]); c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); c.restore(); }
function skyArt(c, x0, y0, x1, y1, o = {}) {
  c.fillStyle = lg(c, 0, y0, 0, o.horizon || 900, [[0, o.top || P.skyTop], [1, o.bot || P.skyBot]]); c.fillRect(x0, y0, x1 - x0, y1 - y0);
  const R = rng(o.seed || 'stars'); for (let i = 0; i < (o.stars || 160); i++) { const x = x0 + R() * (x1 - x0), y = y0 + R() * ((o.horizon || 900) - y0) * 0.85, r = R() < 0.1 ? 1.8 : 0.9; c.globalAlpha = 0.35 + R() * 0.6; c.fillStyle = '#fff'; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); } c.globalAlpha = 1;
  if (o.moon) { const [mx, my, mr] = o.moon; glow(c, mx, my, mr * 5, 'rgba(200,190,255,0.25)'); glow(c, mx, my, mr * 2.2, 'rgba(255,245,215,0.35)');
    c.beginPath(); c.arc(mx, my, mr, 0, TAU); c.fillStyle = P.moon; c.fill(); c.fillStyle = 'rgba(160,150,130,0.35)'; [[-0.3, -0.2, 0.22], [0.25, 0.15, 0.16], [-0.05, 0.4, 0.12], [0.35, -0.35, 0.1]].forEach(([a, b, r]) => { c.beginPath(); c.arc(mx + a * mr, my + b * mr, r * mr, 0, TAU); c.fill(); }); }
  if (o.clouds) { const R2 = rng('cl' + (o.seed || '')); for (let i = 0; i < o.clouds; i++) { const cx = x0 + R2() * (x1 - x0), cy = y0 + 150 + R2() * 350; c.fillStyle = 'rgba(90,70,140,0.35)'; for (let j = 0; j < 4; j++) { c.beginPath(); c.ellipse(cx + j * 40 - 60, cy + (j % 2) * 8, 70, 18, 0, 0, TAU); c.fill(); } } }
}
function hillsArt(c, x0, x1, base, amp, col, seed, rim) {
  const n = noise1(seed); c.beginPath(); c.moveTo(x0, base + 900); for (let x = x0; x <= x1; x += 10) c.lineTo(x, base - amp * (0.55 + 0.45 * n(x * 0.004)) - amp * 0.25 * n(x * 0.017 + 9)); c.lineTo(x1, base + 900); c.closePath(); c.fillStyle = col; c.fill();
  if (rim) { c.strokeStyle = rim; c.lineWidth = 2.5; c.stroke(); }
}
function pinesArt(c, x0, x1, base, col, seed, hmin = 120, hmax = 260, gap = 45) {
  const R = rng(seed); c.fillStyle = col; for (let x = x0; x < x1; x += gap * (0.5 + R())) { const h = hmin + R() * (hmax - hmin), w = h * 0.38;
    c.fillRect(x - 4, base - h * 0.2, 8, h * 0.2 + 30); for (let k = 0; k < 4; k++) { const yy = base - h * 0.15 - k * h * 0.22, ww = w * (1 - k * 0.2); c.beginPath(); c.moveTo(x - ww / 2, yy); c.lineTo(x, yy - h * 0.38); c.lineTo(x + ww / 2, yy); c.closePath(); c.fill(); } }
}
function deadTreeArt(c, x, y, h, col, seed, w = 16) {
  const R = rng(seed); const br = (x0, y0, a, len, wd, dep) => { const x1 = x0 + Math.sin(a) * len, y1 = y0 - Math.cos(a) * len; c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo((x0 + x1) / 2 + (R() - 0.5) * len * 0.3, (y0 + y1) / 2, x1, y1); c.strokeStyle = col; c.lineWidth = wd; c.stroke();
    if (dep > 0) { const n = dep > 2 ? 2 : 3; for (let i = 0; i < n; i++) br(x1, y1, a + (R() - 0.5) * 1.6, len * (0.6 + R() * 0.2), wd * 0.62, dep - 1); } };
  br(x, y, 0, h * 0.42, w, 4);
}
function houseArt(c, x, base, w, h, o = {}) {
  const wall = o.wall || '#4a3a55', roof = o.roof || '#2c2238';
  c.beginPath(); c.rect(x, base - h, w, h); inked(c, wall); c.fillStyle = 'rgba(0,0,0,0.18)'; c.fillRect(x + w * 0.62, base - h, w * 0.38, h);
  c.beginPath(); c.moveTo(x - 18, base - h); c.lineTo(x + w * 0.5, base - h - h * 0.62); c.lineTo(x + w + 18, base - h); c.closePath(); inked(c, roof);
  for (let i = 0; i < 6; i++) { c.strokeStyle = 'rgba(0,0,0,0.25)'; c.lineWidth = 2; c.beginPath(); c.moveTo(x + w * 0.5 - i * w * 0.09, base - h - h * 0.62 + i * h * 0.1); c.lineTo(x + w * 0.5 + i * w * 0.09, base - h - h * 0.62 + i * h * 0.1); c.stroke(); }
  (o.windows || [[0.2, 0.35, true]]).forEach(([fx, fy, lit]) => { const wx = x + w * fx, wy = base - h + h * fy, ww = w * 0.22, wh = h * 0.28; if (lit) glow(c, wx + ww / 2, wy + wh / 2, ww * 1.6, 'rgba(255,190,90,0.35)'); c.beginPath(); c.rect(wx, wy, ww, wh); inked(c, lit ? P.warm : '#1a1626', 3); c.strokeStyle = INK; c.lineWidth = 2.5; c.beginPath(); c.moveTo(wx + ww / 2, wy); c.lineTo(wx + ww / 2, wy + wh); c.moveTo(wx, wy + wh / 2); c.lineTo(wx + ww, wy + wh / 2); c.stroke(); });
  if (o.door) { c.beginPath(); c.rect(x + w * o.door, base - h * 0.5, w * 0.2, h * 0.5); inked(c, '#2a1d18', 3); }
}
function fenceArt(c, x0, x1, base, col = '#3a2c2a') {
  for (let x = x0; x < x1; x += 70) { c.beginPath(); c.rect(x, base - 70, 10, 75); inked(c, col, 2.5); }
  [base - 55, base - 25].forEach((y) => { c.beginPath(); c.rect(x0, y, x1 - x0, 8); inked(c, col, 2.5); });
}
function grassTufts(c, x0, x1, y, col, seed, n = 60, hh = 22) { const R = rng(seed); c.strokeStyle = col; c.lineWidth = 3; for (let i = 0; i < n; i++) { const x = x0 + R() * (x1 - x0), yy = y + R() * 30; for (let k = -1; k <= 1; k++) { c.beginPath(); c.moveTo(x, yy); c.quadraticCurveTo(x + k * 4, yy - hh * 0.6, x + k * 9, yy - hh * (0.6 + R() * 0.6)); c.stroke(); } } }
function roadArt(c, x0, x1, top, o = {}) {
  c.fillStyle = lg(c, 0, top, 0, top + 420, [[0, P.ground], [1, '#18131f']]); c.fillRect(x0, top, x1 - x0, 1600);
  c.fillStyle = P.path; c.beginPath(); c.moveTo(x0, top + 70); c.lineTo(x1, top + 70); c.lineTo(x1, top + 190); c.lineTo(x0, top + 190); c.fill(); c.strokeStyle = 'rgba(0,0,0,0.3)'; c.lineWidth = 3; c.stroke();
  const R = rng('peb' + top); c.fillStyle = 'rgba(255,255,255,0.08)'; for (let i = 0; i < 120; i++) { c.beginPath(); c.ellipse(x0 + R() * (x1 - x0), top + 60 + R() * 300, 3 + R() * 6, 2 + R() * 3, 0, 0, TAU); c.fill(); }
  grassTufts(c, x0, x1, top - 10, P.grass, 'tuft' + top, (x1 - x0) / 18);
}
function lampArt(c, x, base, h = 330) { c.beginPath(); c.rect(x - 7, base - h, 14, h); inked(c, '#2b2533', 3); c.beginPath(); c.rect(x - 7, base - h, 60, 10); inked(c, '#2b2533', 3); c.beginPath(); c.rect(x + 36, base - h + 8, 26, 22); inked(c, '#3a3340', 3); }
function lampGlow(c, x, base, t, h = 330, seed = 1) { const f = FL(t * 6 + seed * 10), on = f > -0.55 ? 1 : 0.15, lx = x + 49, ly = base - h + 32;
  c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = 0.22 * on; c.fillStyle = lg(c, 0, ly, 0, base + 40, [[0, 'rgba(255,200,110,0.9)'], [1, 'rgba(255,200,110,0)']]); c.beginPath(); c.moveTo(lx - 12, ly); c.lineTo(lx + 12, ly); c.lineTo(lx + 150, base + 40); c.lineTo(lx - 150, base + 40); c.closePath(); c.fill(); c.restore();
  glow(c, lx, ly, 120, 'rgba(255,200,110,0.55)', on); c.fillStyle = on > 0.5 ? '#fff3cf' : '#5a4a3a'; c.beginPath(); c.arc(lx, ly + 2, 8, 0, TAU); c.fill(); }
function wellArt(c, x, base) {
  c.beginPath(); c.rect(x - 95, base - 105, 190, 105); inked(c, '#5a5566'); c.strokeStyle = 'rgba(0,0,0,0.35)'; c.lineWidth = 2;
  for (let r = 0; r < 4; r++) for (let k = 0; k < 5; k++) { c.strokeRect(x - 95 + k * 38 + (r % 2) * 19, base - 105 + r * 26, 38, 26); }
  c.beginPath(); c.ellipse(x, base - 105, 98, 22, 0, 0, TAU); inked(c, '#6a6576'); c.beginPath(); c.ellipse(x, base - 103, 80, 15, 0, 0, TAU); c.fillStyle = '#07050c'; c.fill();
  [-1, 1].forEach((sd) => { c.beginPath(); c.rect(x + sd * 88 - 7, base - 260, 14, 160); inked(c, '#3d2b20', 3); }); c.beginPath(); c.rect(x - 100, base - 268, 200, 12); inked(c, '#3d2b20', 3);
  c.strokeStyle = '#1d1712'; c.lineWidth = 2; c.beginPath(); c.moveTo(x + 10, base - 258); c.lineTo(x + 10, base - 170); c.stroke(); c.beginPath(); c.rect(x - 4, base - 175, 28, 26); inked(c, '#5a3d2a', 2.5);
}
function caneArt(c, x0, x1, base, seed, o = {}) {
  const R = rng(seed), gap = o.gap || 34, hmin = o.hmin || 380, hmax = o.hmax || 560, col = o.col || P.cane, dk = o.dk || P.caneDk;
  for (let x = x0; x < x1; x += gap * (0.6 + R() * 0.8)) { const h = hmin + R() * (hmax - hmin), lean = (R() - 0.5) * 0.12, tx = x + Math.sin(lean) * h;
    c.beginPath(); c.moveTo(x, base + 20); c.lineTo(tx, base - h); stroke2(c, R() > 0.5 ? col : dk, 7);
    for (let k = 0; k < 5; k++) { const u = 0.3 + k * 0.14 + R() * 0.05, lx = lerp(x, tx, u), ly = lerp(base, base - h, u), sd = (k + (R() > 0.5 ? 1 : 0)) % 2 ? 1 : -1, L = 70 + R() * 70;
      c.beginPath(); c.moveTo(lx, ly); c.quadraticCurveTo(lx + sd * L * 0.6, ly - L * 0.5, lx + sd * L, ly + L * 0.15); c.strokeStyle = INK; c.lineWidth = 12; c.stroke(); c.strokeStyle = R() > 0.4 ? col : '#3e7048'; c.lineWidth = 7; c.stroke(); } }
}
function bigTreeArt(c, x, base) {
  const col = '#2a1f2e', R = rng('bigtree');
  c.beginPath(); c.moveTo(x - 70, base + 10); c.bezierCurveTo(x - 50, base - 400, x - 40, base - 900, x - 30, base - 1400); c.lineTo(x + 35, base - 1400); c.bezierCurveTo(x + 45, base - 900, x + 60, base - 400, x + 90, base + 10); c.closePath(); inked(c, col, 5);
  c.strokeStyle = 'rgba(0,0,0,0.35)'; c.lineWidth = 3; for (let i = 0; i < 12; i++) { const yy = base - R() * 1300; c.beginPath(); c.moveTo(x - 20 + R() * 30, yy); c.lineTo(x - 10 + R() * 30, yy - 60 - R() * 80); c.stroke(); }
  const branch = (y, dir, len, wd) => { c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + dir * len * 0.5, y - 40, x + dir * len, y - 90); stroke2(c, col, wd); for (let k = 0; k < 3; k++) { const u = 0.4 + k * 0.2, bx = x + dir * len * u, by = y - 40 * u - 20; c.beginPath(); c.moveTo(bx, by); c.quadraticCurveTo(bx + dir * 40, by - 60, bx + dir * (60 + R() * 60), by - 110 - R() * 60); stroke2(c, col, wd * 0.35); } };
  branch(base - 1080, -1, 420, 34); branch(base - 1250, 1, 360, 26); branch(base - 820, 1, 300, 22); branch(base - 1350, -1, 280, 20);
  c.beginPath(); c.moveTo(x - 10, base - 1080); c.quadraticCurveTo(x - 220, base - 1110, x - 470, base - 1090); stroke2(c, col, 30); // ghost's branch (horizontal)
}
function mudArt(c, x0, y0, x1, y1) {
  c.fillStyle = '#2b2219'; c.fillRect(x0, y0, x1 - x0, y1 - y0); const R = rng('mud');
  for (let i = 0; i < 900; i++) { c.fillStyle = R() > 0.5 ? 'rgba(255,230,200,0.05)' : 'rgba(0,0,0,0.18)'; c.beginPath(); c.ellipse(x0 + R() * (x1 - x0), y0 + R() * (y1 - y0), 4 + R() * 16, 2 + R() * 8, R() * 3, 0, TAU); c.fill(); }
  for (let i = 0; i < 40; i++) { const x = x0 + R() * (x1 - x0), y = y0 + R() * (y1 - y0); c.save(); c.translate(x, y); c.rotate(R() * 6); c.beginPath(); c.ellipse(0, 0, 18, 8, 0, 0, TAU); inked(c, R() > 0.5 ? '#5a3d22' : '#6b4a26', 2); c.restore(); }
  grassTufts(c, x0, x1, y0 + 40, '#3a4a2a', 'mudg1', 30, 30);
}
function footprint(c, x, y, ang, back, s = 1) {
  c.save(); c.translate(x, y); c.rotate(ang + (back ? PI : 0)); c.scale(s, s); c.fillStyle = 'rgba(10,6,4,0.75)';
  c.beginPath(); c.ellipse(0, 6, 20, 38, 0, 0, TAU); c.fill(); [[-14, -38, 7], [-4, -44, 6], [6, -42, 5.5], [14, -36, 5], [20, -27, 4.5]].forEach(([a, b, r]) => { c.beginPath(); c.arc(a, b, r, 0, TAU); c.fill(); }); c.restore();
}


// ---------- interior set: a bedroom wall with a real window hole (the outside is its own deeper layer) ----------
function roomWallArt(c, x0, x1, win, o = {}) {
  c.fillStyle = o.wall || '#3a2e52'; c.fillRect(x0, -400, x1 - x0, 1900);
  c.fillStyle = 'rgba(0,0,0,0.12)'; for (let x = x0; x < x1; x += 90) c.fillRect(x, -400, 6, 1340);
  c.fillStyle = o.wainscot || '#2c2340'; c.fillRect(x0, 760, x1 - x0, 180); c.fillStyle = INK; c.fillRect(x0, 756, x1 - x0, 6);
  c.fillStyle = o.floor || '#3b2a2a'; c.fillRect(x0, 940, x1 - x0, 600); c.strokeStyle = 'rgba(0,0,0,0.3)'; c.lineWidth = 3; for (let y = 970; y < 1500; y += 46) { c.beginPath(); c.moveTo(x0, y); c.lineTo(x1, y); c.stroke(); }
  c.fillStyle = INK; c.fillRect(x0, 936, x1 - x0, 6);
  (o.frames || []).forEach(([fx, fy, fw, fh, col]) => { c.beginPath(); c.rect(fx, fy, fw, fh); inked(c, '#5a4030', 4); c.fillStyle = col; c.fillRect(fx + 10, fy + 10, fw - 20, fh - 20); });
  if (o.door) { const [dx, dw] = o.door; c.beginPath(); c.rect(dx, 560, dw, 380); inked(c, '#4a3328', 4); c.beginPath(); c.rect(dx + 18, 590, dw - 36, 140); c.strokeStyle = 'rgba(0,0,0,0.3)'; c.stroke(); c.beginPath(); c.arc(dx + dw - 24, 760, 7, 0, TAU); c.fillStyle = '#c9a050'; c.fill(); }
  c.save(); c.globalCompositeOperation = 'destination-out'; c.fillRect(win.x, win.y, win.w, win.h); c.restore();
  c.beginPath(); c.rect(win.x - 14, win.y - 14, win.w + 28, win.h + 28); c.rect(win.x, win.y, win.w, win.h); c.fillStyle = '#4a3427'; c.fill('evenodd'); c.strokeStyle = INK; c.lineWidth = 4; c.strokeRect(win.x - 14, win.y - 14, win.w + 28, win.h + 28); c.strokeRect(win.x, win.y, win.w, win.h);
  c.beginPath(); c.rect(win.x - 30, win.y + win.h + 10, win.w + 60, 18); inked(c, '#4a3427', 4);
  c.fillStyle = '#4a3427'; c.fillRect(win.x + win.w / 2 - 5, win.y, 10, win.h); c.fillRect(win.x, win.y + win.h / 2 - 5, win.w, 10);
  c.strokeStyle = INK; c.lineWidth = 3; c.strokeRect(win.x + win.w / 2 - 5, win.y, 10, win.h); c.strokeRect(win.x, win.y + win.h / 2 - 5, win.w, 10);
  c.beginPath(); c.rect(win.x - 60, win.y - 40, win.w + 120, 10); inked(c, '#222', 3);
}
function windowGlass(c, win, a = 0.12) { c.save(); c.fillStyle = `rgba(160,190,255,${a})`; c.fillRect(win.x, win.y, win.w, win.h); c.strokeStyle = 'rgba(255,255,255,0.18)'; c.lineWidth = 6; c.beginPath(); c.moveTo(win.x + 20, win.y + 70); c.lineTo(win.x + 70, win.y + 20); c.moveTo(win.x + win.w / 2 + 20, win.y + win.h / 2 + 70); c.lineTo(win.x + win.w / 2 + 70, win.y + win.h / 2 + 20); c.stroke(); c.restore(); }
function curtainsArt(c, win, close, t, col = '#7a2a3a') {
  [-1, 1].forEach((sd) => { const wOpen = 70, wClose = win.w / 2 + 40, w = lerp(wOpen, wClose, close), x = sd < 0 ? win.x - 60 : win.x + win.w + 60 - w, sway = BRZ(t * 0.6 + sd) * 4;
    c.beginPath(); c.moveTo(x, win.y - 34); c.lineTo(x + w, win.y - 34); c.quadraticCurveTo(x + w + sway, win.y + win.h * 0.6, x + w + (sd < 0 ? 10 : -10) + sway, win.y + win.h + 70); c.lineTo(x - (sd < 0 ? 0 : 0), win.y + win.h + 70); c.closePath(); inked(c, col, 4);
    c.strokeStyle = 'rgba(0,0,0,0.25)'; c.lineWidth = 4; for (let k = 1; k < 4; k++) { const fx = x + w * k / 4; c.beginPath(); c.moveTo(fx, win.y - 30); c.lineTo(fx + sway * 0.5, win.y + win.h + 66); c.stroke(); } });
}
function mattressArt(c, x, top, w, col = '#d9d2c4') { c.beginPath(); c.roundRect(x, top, w, 56, 14); inked(c, col, 4); c.fillStyle = 'rgba(0,0,0,0.12)'; c.fillRect(x + 6, top + 36, w - 12, 14); c.beginPath(); c.roundRect(x + 10, top - 26, 90, 34, 14); inked(c, '#efe8da', 3.5); }
function blanketArt(c, x, top, w, col) { c.beginPath(); c.moveTo(x, top + 8); c.quadraticCurveTo(x + w * 0.5, top - 40, x + w, top - 6); c.lineTo(x + w + 6, top + 50); c.lineTo(x - 4, top + 50); c.closePath(); inked(c, col, 4); c.strokeStyle = 'rgba(255,255,255,0.12)'; c.lineWidth = 4; c.beginPath(); c.moveTo(x + 20, top + 20); c.quadraticCurveTo(x + w * 0.5, top - 12, x + w - 20, top + 14); c.stroke(); }
function tableLampArt(c, x, floor) { c.beginPath(); c.rect(x - 50, floor - 110, 100, 110); inked(c, '#4a3328', 4); c.beginPath(); c.rect(x - 5, floor - 175, 10, 65); inked(c, '#333', 3); c.beginPath(); c.moveTo(x - 38, floor - 175); c.lineTo(x + 38, floor - 175); c.lineTo(x + 24, floor - 225); c.lineTo(x - 24, floor - 225); c.closePath(); inked(c, '#e8d2a0', 3.5); }


// ---------- props: a hand with a wound, an old broken car, a two-storey house front ----------
function handArt(c, x, y, s, o = {}) {
  const sk = o.skin || P.skin; c.save(); c.translate(x, y); c.rotate(o.rot || 0); c.scale(s, s); c.lineJoin = c.lineCap = 'round';
  c.beginPath(); c.roundRect(-40, 60, 80, 120, 20); inked(c, o.sleeve || P.jacket, 4);
  [[-48, -8, 0.0, 70], [-18, -40, 0, 92], [12, -44, 0, 98], [42, -30, 0, 84]].forEach(([fx, fy, a, L]) => { c.beginPath(); c.roundRect(fx - 13, fy - L * 0.55, 28, L, 14); inked(c, sk, 4); });
  c.beginPath(); c.roundRect(-64, -40, 128, 130, 40); inked(c, sk, 4);
  c.save(); c.translate(-70, 40); c.rotate(-0.7); c.beginPath(); c.roundRect(-16, -60, 30, 74, 15); inked(c, sk, 4); c.restore();
  c.strokeStyle = 'rgba(120,60,40,0.35)'; c.lineWidth = 3; c.beginPath(); c.moveTo(-40, 10); c.quadraticCurveTo(0, 30, 40, 0); c.moveTo(-30, 50); c.quadraticCurveTo(10, 60, 44, 40); c.stroke();
  if (o.wound !== false) { const w = o.wound == null ? 1 : o.wound; c.globalAlpha = w; c.beginPath(); c.moveTo(-36, -10); c.lineTo(-18, -2); c.lineTo(-6, -12); c.lineTo(10, 2); c.lineTo(26, -6); c.lineTo(38, 8); c.lineTo(26, 4); c.lineTo(10, 10); c.lineTo(-6, -4); c.lineTo(-18, 6); c.closePath(); inked(c, '#8a1020', 2.5);
    c.beginPath(); c.moveTo(-28, -6); c.lineTo(30, 2); c.strokeStyle = '#e0283a'; c.lineWidth = 3; c.stroke(); c.globalAlpha = 1;
    if (o.drop) { const u = o.drop; c.beginPath(); c.moveTo(4, 8 + u * 60); c.bezierCurveTo(14, 26 + u * 60, 12, 36 + u * 60, 4, 38 + u * 60); c.bezierCurveTo(-4, 36 + u * 60, -6, 26 + u * 60, 4, 8 + u * 60); inked(c, '#c0182a', 2); }
    if (o.shine) glow(c, 10, -2, 30, 'rgba(255,120,120,0.5)', o.shine);
    if (o.veins) { c.save(); c.globalAlpha = o.veins; c.strokeStyle = '#3a1640'; c.lineWidth = 3.5; const R = rng('veins'); for (let i = 0; i < 9; i++) { let vx = -30 + R() * 60, vy = (R() - 0.5) * 16; c.beginPath(); c.moveTo(vx, vy); for (let k = 0; k < 4; k++) { vx += (R() - 0.5) * 40; vy += (R() > 0.5 ? 1 : -1) * (14 + R() * 20); c.lineTo(vx, vy); } c.stroke(); } c.restore(); } }
  c.restore();
}
function carArt(c, x, base, o = {}) {
  const body = o.body || '#5b7672', rust = '#8a4a2a';
  c.beginPath(); c.moveTo(x + 40, base - 150); c.lineTo(x + 120, base - 240); c.lineTo(x + 330, base - 240); c.lineTo(x + 390, base - 150); c.closePath(); inked(c, body, 4);
  c.beginPath(); c.roundRect(x, base - 160, 440, 110, 30); inked(c, body, 4);
  c.fillStyle = 'rgba(0,0,0,0.18)'; c.fillRect(x + 6, base - 92, 428, 30);
  const R = rng('rust' + x); c.fillStyle = rust; for (let i = 0; i < (o.clean ? 0 : 9); i++) { c.beginPath(); c.ellipse(x + 30 + R() * 380, base - 150 + R() * 90, 10 + R() * 22, 6 + R() * 10, R() * 3, 0, TAU); c.fill(); }
  c.beginPath(); c.moveTo(x + 136, base - 228); c.lineTo(x + 220, base - 228); c.lineTo(x + 220, base - 158); c.lineTo(x + 70, base - 158); c.closePath(); inked(c, '#0a0810', 3.5);
  c.beginPath(); c.moveTo(x + 232, base - 228); c.lineTo(x + 322, base - 228); c.lineTo(x + 372, base - 158); c.lineTo(x + 232, base - 158); c.closePath(); c.fillStyle = '#06050a'; c.fill(); c.strokeStyle = INK; c.lineWidth = 3.5; c.stroke();
  if (o.clean) { c.beginPath(); c.moveTo(x + 232, base - 228); c.lineTo(x + 322, base - 228); c.lineTo(x + 372, base - 158); c.lineTo(x + 232, base - 158); c.closePath(); c.fillStyle = '#2a3a4a'; c.fill(); c.strokeStyle = INK; c.lineWidth = 3.5; c.stroke(); (o.heads || []).forEach(([hx, hr, col]) => { c.beginPath(); c.arc(x + hx, base - 168 - hr, hr, PI, TAU); c.fillStyle = col || '#141018'; c.fill(); }); }
  if (!o.clean) { c.fillStyle = 'rgba(190,210,230,0.45)'; c.strokeStyle = INK; c.lineWidth = 2; [[[232, 228], [262, 228], [246, 200]], [[322, 228], [300, 228], [318, 196]], [[372, 158], [346, 158], [360, 182]], [[232, 158], [258, 158], [240, 176]]].forEach((tri) => { c.beginPath(); tri.forEach(([px, py], i) => (i ? c.lineTo(x + px, base - py) : c.moveTo(x + px, base - py))); c.closePath(); c.fill(); c.stroke(); }); }
  c.strokeStyle = 'rgba(190,210,230,0.3)'; c.lineWidth = 3; c.beginPath(); c.moveTo(x + 150, base - 215); c.lineTo(x + 180, base - 190); c.stroke();
  c.beginPath(); c.roundRect(x + 8, base - 132, 26, 18, 6); inked(c, '#e8d8a0', 3);
  [[90, 1], [350, o.clean ? 1 : 0.55]].forEach(([wx, sq]) => { c.beginPath(); c.ellipse(x + wx, base - 46 * sq, 46, 46 * sq, 0, 0, TAU); inked(c, '#1a1620', 4); c.beginPath(); c.ellipse(x + wx, base - 46 * sq, 20, 20 * sq, 0, 0, TAU); inked(c, '#6a6a72', 3); });
  c.strokeStyle = 'rgba(0,0,0,0.35)'; c.lineWidth = 3; c.beginPath(); c.moveTo(x + 220, base - 150); c.lineTo(x + 220, base - 60); c.stroke();
  if (o.clean && o.lights) { glow(c, x + 21, base - 123, 120, 'rgba(255,240,180,0.6)'); }
  if (!o.clean) grassTufts(c, x - 20, x + 460, base - 6, '#2c4a30', 'cartuft' + x, 18, 34);
}
function houseFrontArt(c, x, base, w, h, win, o = {}) {
  c.beginPath(); c.rect(x, base - h, w, h); inked(c, o.wall || '#4f4060'); c.fillStyle = 'rgba(0,0,0,0.15)'; c.fillRect(x + w * 0.7, base - h, w * 0.3, h);
  c.beginPath(); c.moveTo(x - 30, base - h); c.lineTo(x + w / 2, base - h - 170); c.lineTo(x + w + 30, base - h); c.closePath(); inked(c, o.roof || '#2b2033');
  c.beginPath(); c.rect(x - 10, base - h * 0.5 - 10, w + 20, 18); inked(c, '#3a2e44', 3);
  (o.windows || []).forEach(([wx, wy, ww, wh, lit]) => { if (lit) glow(c, wx + ww / 2, wy + wh / 2, ww * 1.3, 'rgba(255,190,90,0.3)'); c.beginPath(); c.rect(wx, wy, ww, wh); inked(c, lit ? P.warm : '#151020', 3.5); c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.moveTo(wx + ww / 2, wy); c.lineTo(wx + ww / 2, wy + wh); c.stroke(); });
  if (win) { c.save(); c.globalCompositeOperation = 'destination-out'; c.fillRect(win.x, win.y, win.w, win.h); c.restore(); c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.rect(win.x - 12, win.y - 12, win.w + 24, win.h + 24); c.rect(win.x, win.y, win.w, win.h); c.fillStyle = '#4a3427'; c.fill('evenodd'); c.strokeRect(win.x - 12, win.y - 12, win.w + 24, win.h + 24); c.fillStyle = '#4a3427'; c.fillRect(win.x + win.w / 2 - 5, win.y, 10, win.h); c.strokeRect(win.x + win.w / 2 - 5, win.y, 10, win.h); }
  if (o.door) { const [dx, dw] = o.door; c.beginPath(); c.rect(dx, base - 230, dw, 230); inked(c, '#3a2318', 4); c.strokeStyle = 'rgba(0,0,0,0.35)'; c.lineWidth = 3; c.strokeRect(dx + 16, base - 210, dw - 32, 80); c.strokeRect(dx + 16, base - 116, dw - 32, 90); c.beginPath(); c.arc(dx + dw - 20, base - 115, 6, 0, TAU); c.fillStyle = '#c9a050'; c.fill();
    c.beginPath(); c.rect(dx - 40, base - 270, dw + 80, 16); inked(c, '#2b2033', 3); c.beginPath(); c.rect(dx - 34, base + 4, dw + 68, 22); inked(c, '#4a4452', 3); c.beginPath(); c.rect(dx + dw + 22, base - 240, 22, 30); inked(c, '#3a3340', 3); }
}
function pollCard(c, t, t0, rows, y, o = {}) {
  const p = ez.outExpo(span(t, t0, t0 + 0.5)), al = o.out ? out(t, o.out, 0.35) : 1; if (p <= 0 || al <= 0) return; const w = 560, x0 = W / 2 - w / 2, h = 70 + rows.length * 74;
  c.save(); c.globalAlpha = al * Math.min(1, p * 1.5); c.translate(0, (1 - p) * 40); c.shadowColor = 'rgba(0,0,0,0.6)'; c.shadowBlur = 24; rr(c, x0, y, w, h, 18); c.fillStyle = 'rgba(14,10,22,0.92)'; c.fill(); c.shadowColor = 'transparent'; c.strokeStyle = 'rgba(255,255,255,0.12)'; c.lineWidth = 2; c.stroke();
  txt(c, o.head || 'PART 1 RESULT', x0 + 24, y + 42, { f: MONO(18), c: '#ff4b5c', ls: 2 });
  rows.forEach(([L, label, pct, col], i) => { const yy = y + 66 + i * 74, fill = ez.out3(span(t, t0 + 0.4 + i * 0.15, t0 + 1.4 + i * 0.15)) * pct / 100, win = pct >= 50;
    rr(c, x0 + 20, yy, w - 40, 56, 10); c.fillStyle = 'rgba(255,255,255,0.06)'; c.fill(); rr(c, x0 + 20, yy, (w - 40) * Math.max(0.02, fill), 56, 10); c.fillStyle = col; c.globalAlpha *= win ? 1 : 0.55; c.fill(); c.globalAlpha = al * Math.min(1, p * 1.5);
    txt(c, L + ' · ' + label, x0 + 38, yy + 37, { f: TITLE_F(24), c: '#fff', st: INK, sw: 5 }); txt(c, Math.round(fill * 100) + '%', x0 + w - 38, yy + 38, { f: TITLE_F(28), c: '#fff', a: 'right', st: INK, sw: 5 });
    if (win && fill * 100 >= pct - 0.5) { const q = pop(t, t0 + 1.5 + i * 0.15, 0.4, 2.5); c.save(); c.translate(x0 + w - 18, yy + 4); c.scale(q, q); c.beginPath(); c.arc(0, 0, 16, 0, TAU); c.fillStyle = '#3ad07a'; c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 4; c.beginPath(); c.moveTo(-7, 0); c.lineTo(-2, 6); c.lineTo(8, -6); c.stroke(); c.restore(); } });
  c.restore();
}
function popWord(c, s, x, y, t, t0, o = {}) { const p = pop(t, t0, 0.3, 2.4), a = out(t, t0 + (o.hold || 0.6), 0.3); if (p <= 0 || a <= 0) return; txt(c, s, x + (o.shake ? TREM(t * 30) * 4 : 0), y, { f: TITLE_F(o.px || 52), c: o.col || '#fff', a: 'center', r: o.r || 0, s: p, alpha: a, st: INK, sw: 10 }); }
const TREM = noise1('trem');


// ---------- props: phone, diya, peepal tree, polaroid, red thread ----------
function phoneArt(c, x, y, s, o = {}) {
  const t = o.t || 0; c.save(); c.translate(x, y); c.rotate(o.rot || 0); c.scale(s, s);
  c.beginPath(); c.roundRect(-60, -110, 120, 220, 18); inked(c, '#1a1a22', 4); c.beginPath(); c.roundRect(-50, -96, 100, 192, 10); c.fillStyle = o.screen === 'off' ? '#0a0a10' : '#1e2a4a'; c.fill();
  if (o.screen !== 'off') { glow(c, 0, 0, 120, 'rgba(140,180,255,0.35)'); c.fillStyle = '#fff'; c.font = MONO(10); c.textAlign = 'left'; c.fillText('02:13', -42, -80); }
  if (o.screen === 'calling') { const p = (t * 1.5) % 1; c.strokeStyle = `rgba(120,255,160,${1 - p})`; c.lineWidth = 3; c.beginPath(); c.arc(0, -20, 18 + p * 20, 0, TAU); c.stroke(); c.beginPath(); c.arc(0, -20, 16, 0, TAU); c.fillStyle = '#3ad07a'; c.fill(); txt(c, 'Calling', 0, 30, { f: CAP_F(14), c: '#cfe0ff', a: 'center' }); txt(c, o.name || 'DOST', 0, 52, { f: TITLE_F(15), c: '#fff', a: 'center' }); }
  if (o.screen === 'nonet') { [0, 1, 2, 3].forEach((i) => { c.fillStyle = 'rgba(255,255,255,0.25)'; c.fillRect(-26 + i * 14, -6 - i * 9, 9, 10 + i * 9); }); c.strokeStyle = '#ff4b5c'; c.lineWidth = 5; c.beginPath(); c.moveTo(-30, -40); c.lineTo(30, 10); c.moveTo(30, -40); c.lineTo(-30, 10); c.stroke(); txt(c, 'NO', 0, 44, { f: TITLE_F(18), c: '#ff4b5c', a: 'center' }); txt(c, 'NETWORK', 0, 66, { f: TITLE_F(16), c: '#ff4b5c', a: 'center' }); }
  c.restore();
}
function diyaArt(c, x, y, s, t, lit = 1, seed = 0) {
  c.save(); c.translate(x, y); c.scale(s, s); c.beginPath(); c.moveTo(-30, -6); c.quadraticCurveTo(0, 30, 34, -6); c.lineTo(46, -14); c.lineTo(30, -8); c.quadraticCurveTo(0, -2, -30, -6); c.closePath(); inked(c, '#b4602a', 3);
  if (lit > 0) { const fl = 1 + FL(t * 9 + seed) * 0.12; glow(c, 34, -40, 70 * lit, 'rgba(255,170,60,0.55)'); c.save(); c.globalAlpha *= lit; c.translate(34, -16); c.scale(fl, fl); c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(12, -14, 0, -38); c.quadraticCurveTo(-12, -14, 0, 0); c.fillStyle = '#ffcf5a'; c.fill(); c.beginPath(); c.moveTo(0, -2); c.quadraticCurveTo(5, -10, 0, -22); c.quadraticCurveTo(-5, -10, 0, -2); c.fillStyle = '#fff4c0'; c.fill(); c.restore(); }
  else { const sm = Math.min(1, -lit); c.save(); c.globalAlpha *= 0.4 * (1 - sm); c.strokeStyle = '#ccc'; c.lineWidth = 3; c.beginPath(); c.moveTo(34, -16); c.quadraticCurveTo(44, -40 - sm * 40, 30, -70 - sm * 60); c.stroke(); c.restore(); }
  c.restore();
}
function peepalArt(c, x, base, h = 640) {
  const col = '#4a3426'; c.beginPath(); c.moveTo(x - 60, base); c.bezierCurveTo(x - 40, base - h * 0.4, x - 30, base - h * 0.6, x - 70, base - h * 0.8); c.lineTo(x + 70, base - h * 0.8); c.bezierCurveTo(x + 40, base - h * 0.6, x + 50, base - h * 0.4, x + 80, base); c.closePath(); inked(c, col, 4);
  c.strokeStyle = 'rgba(0,0,0,0.3)'; c.lineWidth = 3; [[-20, 0.15], [10, 0.3], [-5, 0.5]].forEach(([dx, u]) => { c.beginPath(); c.moveTo(x + dx, base - h * u); c.lineTo(x + dx + 6, base - h * u - 70); c.stroke(); });
  for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(x - 50 + i * 20, base - h * 0.3 - i * 4); c.quadraticCurveTo(x - 46 + i * 20, base - h * 0.29 + 6, x - 30 + i * 20, base - h * 0.3 - i * 4); c.strokeStyle = i % 2 ? '#d0302a' : '#f2c040'; c.lineWidth = 4; c.stroke(); }
  const R = rng('peepal' + x); [[0, -1.0, 260], [-170, -0.85, 200], [170, -0.86, 210], [-90, -1.12, 190], [100, -1.12, 200], [0, -1.25, 170]].forEach(([dx, fy, r]) => { c.beginPath(); c.arc(x + dx, base + h * fy, r, 0, TAU); inked(c, '#2e5a3a', 4); });
  for (let i = 0; i < 70; i++) { const a = R() * TAU, rr2 = R() * 300; c.fillStyle = R() > 0.5 ? '#3e7a4a' : '#24482e'; c.beginPath(); c.ellipse(x + Math.cos(a) * rr2, base - h * 1.06 + Math.sin(a) * rr2 * 0.6, 16, 9, a, 0, TAU); c.fill(); }
  c.beginPath(); c.roundRect(x + 110, base - 90, 70, 90, 30); inked(c, '#8a8a90', 3); c.beginPath(); c.roundRect(x + 128, base - 70, 34, 50, 16); inked(c, '#d0582a', 2.5);
}
function polaroid(c, x, y, w, h, rot, fn, a = 1) { c.save(); c.globalAlpha *= a; c.translate(x, y); c.rotate(rot); c.shadowColor = 'rgba(0,0,0,0.5)'; c.shadowBlur = 20; c.fillStyle = '#f4ecd8'; c.fillRect(-w / 2 - 14, -h / 2 - 14, w + 28, h + 60); c.shadowColor = 'transparent'; c.save(); c.beginPath(); c.rect(-w / 2, -h / 2, w, h); c.clip(); c.translate(-w / 2, -h / 2); fn(c); c.restore(); c.strokeStyle = INK; c.lineWidth = 3; c.strokeRect(-w / 2, -h / 2, w, h); c.restore(); }
function redThread(c, x0, y0, x1, y1, t, prog) { if (prog <= 0) return; c.save(); c.globalCompositeOperation = 'lighter'; const n = 40; c.beginPath(); for (let i = 0; i <= n * prog; i++) { const u = i / n, x = lerp(x0, x1, u), y = lerp(y0, y1, u) + Math.sin(u * PI) * -80 + Math.sin(u * 14 + t * 6) * 6; i ? c.lineTo(x, y) : c.moveTo(x, y); } c.strokeStyle = 'rgba(255,40,60,0.35)'; c.lineWidth = 14; c.stroke(); c.strokeStyle = '#ff3a4a'; c.lineWidth = 4; c.stroke(); c.restore(); }


// ---------- Part 4 props: hut, crystal ball, truck, chip, case file, evidence board ----------
function hutArt(c, x, base, w = 340, h = 220) {
  c.beginPath(); c.rect(x, base - h, w, h); inked(c, '#8a6a4a', 4); c.fillStyle = 'rgba(0,0,0,0.12)'; const R = rng('mud' + x); for (let i = 0; i < 30; i++) { c.beginPath(); c.ellipse(x + R() * w, base - R() * h, 8 + R() * 14, 4 + R() * 6, 0, 0, TAU); c.fill(); }
  c.beginPath(); c.moveTo(x - 50, base - h + 20); c.lineTo(x + w / 2, base - h - 190); c.lineTo(x + w + 50, base - h + 20); c.closePath(); inked(c, '#c8a050', 4); c.strokeStyle = 'rgba(90,60,20,0.45)'; c.lineWidth = 3; for (let i = 0; i < 18; i++) { const u = i / 17; c.beginPath(); c.moveTo(x + w / 2, base - h - 186); c.lineTo(lerp(x - 46, x + w + 46, u), base - h + 18); c.stroke(); }
  c.beginPath(); c.rect(x + w * 0.38, base - 160, w * 0.26, 160); inked(c, '#1a0e08', 3.5); glow(c, x + w * 0.51, base - 80, 90, 'rgba(255,150,60,0.45)');
  c.beginPath(); c.moveTo(x + w * 0.8, base - h + 40); c.lineTo(x + w * 0.8, base - h + 80); c.strokeStyle = '#3a2a1a'; c.lineWidth = 3; c.stroke(); c.beginPath(); c.roundRect(x + w * 0.8 - 12, base - h + 80, 24, 30, 5); inked(c, '#ffcf6a', 2.5);
}
function lanternGlow(c, x, y, t) { glow(c, x, y, 140, 'rgba(255,180,80,0.5)', 0.85 + 0.15 * FL(t * 7)); }
function hutInsideArt(c, x0, x1) {
  c.fillStyle = '#5a3e2a'; c.fillRect(x0, -400, x1 - x0, 1900); const R = rng('hutwall'); c.fillStyle = 'rgba(0,0,0,0.15)'; for (let i = 0; i < 90; i++) { c.beginPath(); c.ellipse(x0 + R() * (x1 - x0), -300 + R() * 1300, 12 + R() * 22, 6 + R() * 10, 0, 0, TAU); c.fill(); }
  c.fillStyle = '#3a2618'; c.fillRect(x0, 940, x1 - x0, 600); c.fillStyle = INK; c.fillRect(x0, 936, x1 - x0, 6);
  c.beginPath(); c.roundRect(60, 960, 600, 60, 10); inked(c, '#8a5a2a', 3); c.strokeStyle = 'rgba(0,0,0,0.2)'; for (let i = 0; i < 12; i++) { c.beginPath(); c.moveTo(70 + i * 50, 965); c.lineTo(70 + i * 50, 1015); c.stroke(); }
  c.beginPath(); c.moveTo(620, 380); c.lineTo(620, 940); stroke2(c, '#7a7a82', 6); c.beginPath(); c.moveTo(590, 400); c.quadraticCurveTo(592, 360, 600, 350); c.moveTo(620, 400); c.lineTo(620, 340); c.moveTo(650, 400); c.quadraticCurveTo(648, 360, 640, 350); c.moveTo(588, 402); c.lineTo(652, 402); stroke2(c, '#9a9aa2', 5);
  for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(70 + i * 40, 300); c.lineTo(70 + i * 40, 360 + (i % 2) * 20); c.strokeStyle = '#4a3a1a'; c.lineWidth = 2; c.stroke(); c.beginPath(); c.ellipse(70 + i * 40, 372 + (i % 2) * 20, 12, 18, 0, 0, TAU); inked(c, i % 2 ? '#5a7a3a' : '#7a6a2a', 2); }
  c.beginPath(); c.rect(40, 290, 200, 10); inked(c, '#4a3020', 2.5);
}
function crystalBall(c, x, y, r, t, k = 1) {
  c.beginPath(); c.moveTo(x - r * 0.8, y + r * 0.95); c.lineTo(x + r * 0.8, y + r * 0.95); c.lineTo(x + r * 0.55, y + r * 0.7); c.lineTo(x - r * 0.55, y + r * 0.7); c.closePath(); inked(c, '#6a4228', 3);
  glow(c, x, y, r * 2.4, 'rgba(150,120,255,0.35)', k); c.beginPath(); c.arc(x, y, r, 0, TAU); c.fillStyle = rg(c, x - r * 0.3, y - r * 0.3, r * 0.1, r, [[0, '#d8d0ff'], [0.5, '#7a6ad0'], [1, '#2a2060']]); c.fill(); c.strokeStyle = INK; c.lineWidth = 4; c.stroke();
  c.save(); c.beginPath(); c.arc(x, y, r * 0.95, 0, TAU); c.clip(); c.globalCompositeOperation = 'lighter'; for (let i = 0; i < 3; i++) { c.beginPath(); c.ellipse(x + Math.sin(t * 0.9 + i * 2) * r * 0.3, y + Math.cos(t * 0.7 + i) * r * 0.25, r * 0.6, r * 0.18, t * 0.5 + i, 0, TAU); c.fillStyle = `rgba(200,180,255,${0.18 * k})`; c.fill(); } c.restore();
  c.beginPath(); c.ellipse(x - r * 0.35, y - r * 0.4, r * 0.22, r * 0.12, -0.6, 0, TAU); c.fillStyle = 'rgba(255,255,255,0.7)'; c.fill();
}
function truckArt(c, x, base, o = {}) {
  const col = o.col || '#6a2a2a', f = o.f || -1; c.save(); c.translate(x, base); c.scale(f, 1);
  c.beginPath(); c.roundRect(-40, -330, 420, 260, 10); inked(c, '#4a4048', 4); c.strokeStyle = 'rgba(0,0,0,0.25)'; c.lineWidth = 3; for (let i = 1; i < 6; i++) { c.beginPath(); c.moveTo(-40 + i * 70, -326); c.lineTo(-40 + i * 70, -74); c.stroke(); }
  c.beginPath(); c.moveTo(-60, -70); c.lineTo(-60, -280); c.lineTo(-200, -280); c.lineTo(-250, -170); c.lineTo(-250, -70); c.closePath(); inked(c, col, 4);
  c.beginPath(); c.moveTo(-80, -260); c.lineTo(-190, -260); c.lineTo(-225, -180); c.lineTo(-80, -180); c.closePath(); inked(c, '#141820', 3);
  c.beginPath(); c.rect(-262, -130, 40, 50); inked(c, '#2a2a2e', 3);
  [-180, 60, 300].forEach((wx) => { c.beginPath(); c.arc(wx, -40, 44, 0, TAU); inked(c, '#16141a', 4); c.beginPath(); c.arc(wx, -40, 18, 0, TAU); inked(c, '#6a6a72', 3); });
  if (o.lights) { glow(c, -258, -150, 220, 'rgba(255,240,190,0.75)'); c.beginPath(); c.arc(-252, -150, 14, 0, TAU); c.fillStyle = '#fff8d8'; c.fill(); }
  c.restore();
}
function chipArt(c, x, y, s, t, k = 1) { c.save(); c.translate(x, y); c.scale(s, s); glow(c, 0, 0, 90, 'rgba(120,220,255,0.45)', k * (0.7 + 0.3 * Math.sin(t * 5))); c.beginPath(); c.moveTo(-40, -50); c.lineTo(22, -50); c.lineTo(40, -32); c.lineTo(40, 50); c.lineTo(-40, 50); c.closePath(); inked(c, '#1c2a3a', 3.5); for (let i = 0; i < 5; i++) { c.beginPath(); c.rect(-30 + i * 13, -44, 8, 18); c.fillStyle = '#e0b040'; c.fill(); } c.beginPath(); c.rect(-26, 0, 52, 30); c.fillStyle = '#e8e8f0'; c.fill(); txt(c, 'SD', 0, 22, { f: TITLE_F(18), c: '#1c2a3a', a: 'center' }); c.restore(); }
function caseFile(c, x, y, s, t, o = {}) {
  c.save(); c.translate(x, y); c.rotate(o.rot || 0); c.scale(s, s); c.beginPath(); c.roundRect(-170, -120, 120, 40, 8); inked(c, '#c8a060', 3); c.beginPath(); c.roundRect(-180, -100, 360, 240, 10); inked(c, '#d8b070', 4);
  txt(c, 'CONFIDENTIAL', -150, -56, { f: MONO(18), c: '#7a3a20' }); c.strokeStyle = 'rgba(0,0,0,0.25)'; c.lineWidth = 3; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(-150, -20 + i * 26); c.lineTo(i % 2 ? 40 : 90, -20 + i * 26); c.stroke(); }
  if (o.photo) { c.beginPath(); c.rect(70, -60, 90, 110); inked(c, '#2a2a30', 3); c.beginPath(); c.arc(115, -20, 22, 0, TAU); c.fillStyle = '#0a0a0e'; c.fill(); c.beginPath(); c.roundRect(83, 4, 64, 46, 10); c.fillStyle = '#0a0a0e'; c.fill(); txt(c, '?', 115, -10, { f: TITLE_F(26), c: '#e0283a', a: 'center' }); }
  const st = o.stamp == null ? 1 : o.stamp; if (st > 0) { c.save(); c.translate(-10, 100); c.rotate(-0.18); c.scale(lerp(2.4, 1, ez.out3(Math.min(1, st))), lerp(2.4, 1, ez.out3(Math.min(1, st)))); c.globalAlpha *= Math.min(1, st * 2); c.strokeStyle = '#d0182a'; c.lineWidth = 6; c.strokeRect(-120, -34, 240, 64); txt(c, o.stampText || 'TASKARI', 0, 14, { f: TITLE_F(40), c: '#d0182a', a: 'center' }); c.restore(); }
  c.restore();
}
function drugBag(c, x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); c.beginPath(); c.moveTo(-40, -50); c.lineTo(40, -50); c.lineTo(46, 50); c.lineTo(-46, 50); c.closePath(); inked(c, '#e8e8ee', 3.5); c.beginPath(); c.rect(-40, -50, 80, 12); inked(c, '#d0182a', 2.5); for (let i = 0; i < 5; i++) { c.save(); c.translate(-22 + (i % 3) * 22, 0 + Math.floor(i / 3) * 24); c.rotate(i); c.beginPath(); c.roundRect(-10, -5, 20, 10, 5); inked(c, i % 2 ? '#e0603a' : '#3a8ad0', 2); c.restore(); } c.restore(); }
function evidenceBoard(c, x, y, s, t, prog) {
  c.save(); c.translate(x, y); c.scale(s, s); c.beginPath(); c.roundRect(-260, -200, 520, 400, 12); inked(c, '#a87a4a', 5); c.fillStyle = 'rgba(0,0,0,0.12)'; const R = rng('cork'); for (let i = 0; i < 80; i++) { c.fillRect(-250 + R() * 500, -190 + R() * 380, 3, 3); }
  const pins = [[-170, -110], [120, -120], [-140, 80], [150, 70], [0, -10]], n = Math.ceil(prog * pins.length);
  c.strokeStyle = '#e0283a'; c.lineWidth = 3; c.beginPath(); for (let i = 0; i < n; i++) { const [px, py] = pins[i]; i ? c.lineTo(px, py) : c.moveTo(px, py); } c.stroke();
  pins.slice(0, n).forEach(([px, py], i) => { c.save(); c.translate(px, py); c.rotate((i % 2 ? 0.08 : -0.06)); c.fillStyle = '#f4ecd8'; c.fillRect(-56, -44, 112, 96); c.fillStyle = ['#2a2a34', '#3a2a2a', '#2a3a3a', '#34302a', '#1a1a20'][i]; c.fillRect(-48, -36, 96, 70); if (i === 4) { c.beginPath(); c.arc(0, -10, 16, 0, TAU); c.fillStyle = '#0a0a0e'; c.fill(); c.beginPath(); c.roundRect(-22, 8, 44, 26, 8); c.fill(); } else { c.beginPath(); c.rect(-30, -14, 60, 34); c.fillStyle = 'rgba(160,120,80,0.6)'; c.fill(); } c.beginPath(); c.arc(0, -44, 6, 0, TAU); c.fillStyle = '#e0283a'; c.fill(); c.restore(); });
  c.restore();
}


// ---------- Part 5 props: bank, locker wall, key, framed photo, signpost ----------
function bankArt(c, x, base, w = 520, h = 420) {
  c.beginPath(); c.rect(x, base - h, w, h); inked(c, '#cfc6b8', 4); c.beginPath(); c.moveTo(x - 30, base - h); c.lineTo(x + w / 2, base - h - 120); c.lineTo(x + w + 30, base - h); c.closePath(); inked(c, '#b8ae9e', 4);
  c.beginPath(); c.rect(x - 20, base - h - 10, w + 40, 26); inked(c, '#a89e8e', 3); txt(c, 'BANK', x + w / 2, base - h - 34, { f: TITLE_F(40), c: '#3a3446', a: 'center' });
  for (let i = 0; i < 5; i++) { const cx = x + 50 + i * (w - 100) / 4; c.beginPath(); c.rect(cx - 18, base - h + 30, 36, h - 60); inked(c, '#e8e0d2', 3); c.strokeStyle = 'rgba(0,0,0,0.12)'; c.lineWidth = 2; for (let k = -1; k <= 1; k++) { c.beginPath(); c.moveTo(cx + k * 9, base - h + 34); c.lineTo(cx + k * 9, base - 34); c.stroke(); } }
  c.beginPath(); c.rect(x - 10, base - 30, w + 20, 30); inked(c, '#a89e8e', 3); c.beginPath(); c.rect(x + w / 2 - 50, base - 200, 100, 170); inked(c, '#3a3446', 3.5);
}
function lockerWall(c, x0, y0, cols, rows, cw, ch, hi, open = 0, t = 0) {
  for (let r = 0; r < rows; r++) for (let k = 0; k < cols; k++) { const x = x0 + k * cw, y = y0 + r * ch, isH = hi && hi[0] === k && hi[1] === r;
    c.beginPath(); c.roundRect(x + 4, y + 4, cw - 8, ch - 8, 6); inked(c, isH ? '#c8a040' : '#8a8a96', 3); c.beginPath(); c.arc(x + cw - 26, y + ch / 2, 8, 0, TAU); inked(c, '#4a4a56', 2); c.fillStyle = 'rgba(0,0,0,0.25)'; c.fillRect(x + 16, y + 14, 40, 8);
    if (isH && open > 0) { c.fillStyle = '#0a0810'; c.fillRect(x + 8, y + 8, cw - 16, ch - 16); c.save(); c.translate(x + 8, y + 8); c.scale(1 - open * 0.85, 1); c.beginPath(); c.roundRect(0, 0, cw - 16, ch - 16, 6); inked(c, '#d8b050', 3); c.restore(); } }
}
function keyArt(c, x, y, s, rot = 0, k = 1) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); glow(c, 0, 0, 80, 'rgba(255,210,100,0.5)', k); c.beginPath(); c.arc(-40, 0, 24, 0, TAU); c.arc(-40, 0, 11, 0, TAU, true); inked(c, '#e0b040', 3); c.beginPath(); c.rect(-18, -6, 70, 12); inked(c, '#e0b040', 3); c.beginPath(); c.rect(36, 4, 8, 16); c.rect(48, 4, 6, 12); inked(c, '#e0b040', 2.5); c.restore(); }
function photoFrame(c, x, y, w, h, fn, rot = 0) { c.save(); c.translate(x, y); c.rotate(rot); c.beginPath(); c.rect(-w / 2 - 16, -h / 2 - 16, w + 32, h + 32); inked(c, '#6a4228', 4); c.save(); c.beginPath(); c.rect(-w / 2, -h / 2, w, h); c.clip(); c.translate(-w / 2, -h / 2); fn(c); c.restore(); c.strokeStyle = INK; c.lineWidth = 3; c.strokeRect(-w / 2, -h / 2, w, h); c.beginPath(); c.moveTo(-w / 2 - 6, -h / 2 - 12); c.lineTo(w / 2 + 6, -h / 2 - 12); c.strokeStyle = '#2a1a10'; c.lineWidth = 4; c.restore(); }
function signpost(c, x, base, l1, l2) { c.beginPath(); c.rect(x - 8, base - 330, 16, 330); inked(c, '#6a4a2a', 3.5);
  [[l1, -1, base - 300], [l2, 1, base - 230]].forEach(([s2, d, y]) => { const w = textW(c, s2, TITLE_F(20)) + 50; c.beginPath(); if (d < 0) { c.moveTo(x + 10, y - 22); c.lineTo(x - w + 20, y - 22); c.lineTo(x - w, y); c.lineTo(x - w + 20, y + 22); c.lineTo(x + 10, y + 22); } else { c.moveTo(x - 10, y - 22); c.lineTo(x + w - 20, y - 22); c.lineTo(x + w, y); c.lineTo(x + w - 20, y + 22); c.lineTo(x - 10, y + 22); } c.closePath(); inked(c, '#c89a5a', 3.5); txt(c, s2, x + d * (w / 2 - 5), y + 8, { f: TITLE_F(20), c: '#2a1a10', a: 'center' }); }); }


// ---------- Part 6 props: envelope, letter, door ----------
function envelopeArt(c, x, y, s, o = {}) { const op = o.open || 0; c.save(); c.translate(x, y); c.rotate(o.rot || 0); c.scale(s, s);
  if (op > 0) { c.save(); c.translate(0, -60 * op); c.beginPath(); c.rect(-150, -90, 300, 170); inked(c, '#f4ecd8', 3); c.strokeStyle = 'rgba(40,30,20,0.35)'; c.lineWidth = 3; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(-120, -60 + i * 26); c.lineTo(i % 2 ? 80 : 110, -60 + i * 26); c.stroke(); } c.restore(); }
  c.beginPath(); c.rect(-170, -100, 340, 200); inked(c, '#d8c09a', 4); c.strokeStyle = 'rgba(0,0,0,0.2)'; c.lineWidth = 3; c.beginPath(); c.moveTo(-170, 100); c.lineTo(0, -10); c.lineTo(170, 100); c.stroke();
  c.beginPath(); c.moveTo(-170, -100); c.lineTo(0, lerp(10, -170, op)); c.lineTo(170, -100); c.closePath(); inked(c, '#c8ae86', 3.5);
  if (op < 0.3) { c.beginPath(); c.arc(0, 4, 24, 0, TAU); inked(c, '#a01828', 3); c.beginPath(); c.arc(0, 4, 12, 0, TAU); c.strokeStyle = 'rgba(255,255,255,0.3)'; c.lineWidth = 2; c.stroke(); }
  if (o.text) txt(c, o.text, 0, 70, { f: '700 18px "JetBrains Mono", monospace', c: '#4a3020', a: 'center' });
  c.restore(); }
function letterPaper(c, x, y, w, h, t, lines, t0, o = {}) {
  c.save(); c.translate(x, y); c.rotate(o.rot || 0); c.shadowColor = 'rgba(0,0,0,0.5)'; c.shadowBlur = 30; c.fillStyle = '#f4ecd8'; c.fillRect(-w / 2, -h / 2, w, h); c.shadowColor = 'transparent';
  c.strokeStyle = 'rgba(120,150,200,0.35)'; c.lineWidth = 2; for (let yy = -h / 2 + 70; yy < h / 2 - 20; yy += 44) { c.beginPath(); c.moveTo(-w / 2 + 24, yy); c.lineTo(w / 2 - 24, yy); c.stroke(); }
  c.strokeStyle = 'rgba(200,80,80,0.4)'; c.beginPath(); c.moveTo(-w / 2 + 56, -h / 2); c.lineTo(-w / 2 + 56, h / 2); c.stroke();
  const px = o.px || 26, lh = Math.round(px * 1.7), fnt = `700 ${px}px "JetBrains Mono", monospace`; let ty = -h / 2 + 30 + lh;
  lines.forEach(([str, at, col, redact, circleAt]) => { const n = Math.floor(Math.max(0, Math.min(1, (t - at) / 1.2)) * str.length); if (n > 0) { if (redact) { const fw = textW(c, str, fnt), ww = fw * n / str.length; c.fillStyle = '#16101c'; c.fillRect(-w / 2 + 70, ty - px * 0.9, ww, px * 1.2);
        if (circleAt != null && t > circleAt) { c.strokeStyle = '#e0283a'; c.lineWidth = 6; c.beginPath(); c.ellipse(-w / 2 + 70 + fw / 2, ty - px * 0.3, fw / 2 + 30, px * 1.1, -0.04, 0, TAU * ez.out3(span(t, circleAt, circleAt + 0.6))); c.stroke(); } }
      else txt(c, str.slice(0, n), -w / 2 + 70, ty, { f: fnt, c: col || '#2a1e3a' }); } ty += lh; });
  c.restore(); }

// ======================= CHARACTERS =======================
function limb(c, x, y, a1, l1, a2, l2, w, col) { const ex = x + Math.sin(a1) * l1, ey = y + Math.cos(a1) * l1, hx = ex + Math.sin(a1 + a2) * l2, hy = ey + Math.cos(a1 + a2) * l2; c.beginPath(); c.moveTo(x, y); c.lineTo(ex, ey); c.lineTo(hx, hy); stroke2(c, col, w); return [hx, hy, a1 + a2]; }
function eyesArt(c, x, y, o, t) {
  if (o.eyes === 'void') { [[x, y], [x + 27, y - 1]].forEach(([ex, ey]) => { c.beginPath(); c.ellipse(ex, ey, 13, 17, 0, 0, TAU); inked(c, '#050308', 3); c.beginPath(); c.arc(ex + 2, ey - 2, 2.6, 0, TAU); c.fillStyle = '#fff'; c.fill(); }); return; }
  if (o.eyes === 'tired') { [[x, y], [x + 27, y - 1]].forEach(([ex, ey]) => { c.beginPath(); c.ellipse(ex, ey, 11, 14, 0, 0, TAU); inked(c, '#fff', 3.5); c.beginPath(); c.arc(ex + (o.look || [0.4, 0])[0] * 4, ey + 4, 5, 0, TAU); c.fillStyle = INK; c.fill(); c.beginPath(); c.ellipse(ex, ey, 12.5, 15.5, 0, PI, TAU); c.fillStyle = o.skin || P.skin; c.fill(); c.beginPath(); c.moveTo(ex - 12, ey); c.lineTo(ex + 12, ey); c.strokeStyle = INK; c.lineWidth = 3.5; c.stroke(); }); return; }
  if (o.eyes === 'angry') { [[x, y], [x + 27, y - 1]].forEach(([ex, ey]) => { c.beginPath(); c.ellipse(ex, ey + 1, 11, 11, 0, 0, TAU); inked(c, '#fff', 3.5); c.beginPath(); c.arc(ex + (o.look || [0.4, 0])[0] * 4, ey + 2, 5, 0, TAU); c.fillStyle = INK; c.fill(); }); c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.moveTo(x - 13, y - 22); c.lineTo(x + 9, y - 13); c.moveTo(x + 18, y - 14); c.lineTo(x + 39, y - 24); c.stroke(); return; }
  if (o.eyes === 'sad') { [[x, y], [x + 27, y - 1]].forEach(([ex, ey]) => { c.beginPath(); c.ellipse(ex, ey + 2, 11, 12, 0, 0, TAU); inked(c, '#fff', 3.5); c.beginPath(); c.arc(ex + (o.look || [0.4, 0])[0] * 4, ey + 5, 5, 0, TAU); c.fillStyle = INK; c.fill(); }); c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.moveTo(x - 12, y - 18); c.lineTo(x + 8, y - 26); c.moveTo(x + 19, y - 27); c.lineTo(x + 38, y - 19); c.stroke(); return; }
  const kind = o.eyes || 'normal', big = kind === 'wide' || kind === 'scared' ? 1.25 : 1, blink = kind === 'shut' || (o.blink !== false && ((t + (o.seed || 0)) % 3.7) < 0.12);
  const [lx, ly] = o.look || [0.4, 0];
  [[x, y], [x + 27, y - 1]].forEach(([ex, ey], i) => { if (blink) { c.beginPath(); c.moveTo(ex - 11, ey); c.lineTo(ex + 11, ey); c.strokeStyle = INK; c.lineWidth = 4; c.stroke(); return; }
    c.beginPath(); c.ellipse(ex, ey, 11 * big, 14 * big, 0, 0, TAU); inked(c, '#fff', 3.5); const pr = kind === 'scared' ? 3.5 : 5.5; c.beginPath(); c.arc(ex + lx * 5 * big, ey + ly * 6 * big, pr, 0, TAU); c.fillStyle = INK; c.fill(); });
  if (kind === 'scared' || kind === 'wide') { c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.moveTo(x - 12, y - 26); c.lineTo(x + 6, y - 31); c.moveTo(x + 20, y - 32); c.lineTo(x + 38, y - 28); c.stroke(); }
  else { c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.moveTo(x - 10, y - 24); c.lineTo(x + 8, y - 25); c.moveTo(x + 19, y - 26); c.lineTo(x + 37, y - 25); c.stroke(); }
}
function toon(c, o) {
  const t = o.t || 0, ph = o.ph || 0, pose = o.pose || 'idle', s = o.s || 1, f = o.f || 1;
  let lean = 0, bob = 0, L = [0.04, 0, -0.04, 0], A = [0.12, 0.25, -0.1, 0.3];  // [thighF, shinF, thighB, shinB], [armF a1, a2, armB a1, a2]
  if (pose === 'walk') { const sn = Math.sin(ph); L = [0.42 * sn, -0.55 * Math.max(0, Math.cos(ph)), -0.42 * sn, -0.55 * Math.max(0, -Math.cos(ph))]; A = [-0.45 * sn, 0.35, 0.45 * sn, 0.35]; bob = Math.abs(Math.cos(ph)) * 5; }
  if (pose === 'run') { const sn = Math.sin(ph); L = [0.9 * sn, -1.3 * Math.max(0, Math.cos(ph)) - 0.2, -0.9 * sn, -1.3 * Math.max(0, -Math.cos(ph)) - 0.2]; A = [-1.0 * sn + 0.3, 1.5, 1.0 * sn + 0.3, 1.5]; lean = 0.22; bob = Math.abs(Math.cos(ph)) * 12; }
  if (pose === 'cover') { A = [1.57, 2.05, 1.37, 2.37]; L = [0.06, 0, -0.06, 0]; }
  if (pose === 'pant') { const b = Math.sin(t * 7); lean = 0.32 + b * 0.03; A = [0.5, -0.3, 0.35, -0.2]; L = [0.18, -0.3, -0.2, -0.25]; bob = -10 + b * 3; }
  if (pose === 'torch') { A = [1.45, 0.1, 0.1, 0.3]; }
  if (pose === 'look') { A = [0.1, 0.2, -0.05, 0.25]; }
  if (pose === 'point') { A = [2.45, 0.05, 0.1, 0.3]; }
  if (pose === 'sit' || pose === 'sitpoint' || pose === 'laugh') { L = [1.5, 0.05, 1.42, 0.08]; A = [0.55, -0.4, 0.35, -0.3]; bob = -86; }
  if (pose === 'sitpoint') A = [2.45, 0.05, 0.35, -0.3];
  if (pose === 'laugh') { const k = Math.sin(t * 13); A = [0.9, 1.7, 0.6, 1.5]; bob = -86 + Math.abs(k) * 5; lean = -0.12 + k * 0.03; }
  if (pose === 'chair') { L = [1.5, -1.5, 1.42, -1.42]; A = [0.8, -0.95, 0.6, -0.8]; bob = -50; lean = -0.04; }
  if (pose === 'floor') { L = [1.4, -2.6, 1.3, -2.5]; A = [0.75, -0.9, 0.55, -0.8]; bob = -80; }
  if (pose !== 'walk' && pose !== 'run' && o.breathe !== false) bob += Math.sin(t * 2.3 + (o.x || 0) * 0.013) * 1.4;
  if (o.arms) A = o.arms;
  c.save(); if (o.alpha != null) c.globalAlpha *= o.alpha; if (o.glowCol) { c.shadowColor = o.glowCol; c.shadowBlur = 30; } c.translate(o.x, o.y); c.scale(s * f, s); c.translate(0, -bob); c.rotate(lean); c.lineJoin = c.lineCap = 'round';
  const jk = o.jacket || P.jacket, pt = o.pants || P.pants, sk = o.skin || P.skin, hip = [0, -100], sh = [4, -178];
  const leg = (a1, a2) => { const [fx, fy, a] = limb(c, hip[0], hip[1], a1, 52, a2, 50, 22, pt); c.save(); c.translate(fx, fy); c.rotate(-a * 0.3); c.beginPath(); c.ellipse(9, 2, 19, 10, 0, 0, TAU); inked(c, '#1c1622', 3); c.restore(); };
  const arm = (a1, a2, front) => { const short = o.sleeves === 'short', [hx, hy] = limb(c, sh[0], sh[1], a1, 46, a2, 42, short ? 15 : 18, short ? sk : jk);
    if (short) { const ex = sh[0] + Math.sin(a1) * 34, ey = sh[1] + Math.cos(a1) * 34; c.beginPath(); c.moveTo(sh[0], sh[1]); c.lineTo(ex, ey); stroke2(c, jk, 22); }
    c.beginPath(); c.arc(hx, hy, 9.5, 0, TAU); inked(c, sk, 3); return [hx, hy]; };
  leg(L[2], L[3]); arm(A[2], A[3], false);
  if (o.bag !== false) { c.beginPath(); c.roundRect(-58, -192, 38, 78, 10); inked(c, o.bag || P.bag); c.beginPath(); c.roundRect(-56, -150, 30, 22, 6); inked(c, '#335a3d', 2.5); }
  c.beginPath(); c.roundRect(-30, -195, 64, 102, 18); inked(c, jk); c.strokeStyle = 'rgba(0,0,0,0.25)'; c.lineWidth = 3; c.beginPath(); c.moveTo(14, -190); c.lineTo(14, -98); c.stroke();
  c.fillStyle = 'rgba(0,0,0,0.15)'; c.fillRect(-30, -120, 64, 8);
  if (o.bag !== false) { c.strokeStyle = '#26402e'; c.lineWidth = 6; c.beginPath(); c.moveTo(-14, -192); c.lineTo(-10, -120); c.stroke(); }
  leg(L[0], L[1]);
  if (o.robe) { c.beginPath(); c.moveTo(-32, -150); c.lineTo(36, -150); c.lineTo(46, -34); c.quadraticCurveTo(6, -24, -40, -34); c.closePath(); inked(c, jk); c.strokeStyle = 'rgba(0,0,0,0.2)'; c.lineWidth = 3; c.beginPath(); c.moveTo(4, -140); c.lineTo(8, -36); c.stroke(); }
  if (o.police) { c.beginPath(); c.rect(-30, -108, 64, 12); inked(c, '#4a2e1a', 2.5); c.beginPath(); c.rect(-2, -110, 14, 16); inked(c, '#d8b040', 2); [[-28, -196], [16, -196]].forEach(([ex, ey]) => { c.beginPath(); c.rect(ex, ey, 20, 8); inked(c, '#6a5030', 2); }); c.beginPath(); c.moveTo(22, -170); for (let i = 0; i < 10; i++) { const a = -PI / 2 + i * PI / 5, r = i % 2 ? 4 : 9; c.lineTo(22 + Math.cos(a) * r, -162 + Math.sin(a) * r); } c.closePath(); inked(c, '#e0c040', 1.5); c.beginPath(); c.rect(-22, -168, 22, 6); c.fillStyle = '#1a2a5a'; c.fill(); }
  if (o.shawl) { c.beginPath(); c.moveTo(-36, -198); c.quadraticCurveTo(10, -168, 40, -198); c.lineTo(42, -150); c.quadraticCurveTo(14, -128, -14, -136); c.lineTo(-40, -110); c.closePath(); inked(c, o.shawl, 3); c.strokeStyle = 'rgba(0,0,0,0.18)'; c.lineWidth = 3; c.beginPath(); c.moveTo(-20, -180); c.quadraticCurveTo(10, -160, 34, -176); c.stroke(); }
  if (o.mala) { const n = 15; for (let i = 0; i < n; i++) { const u = i / (n - 1), ang = PI * (0.15 + 0.7 * u); const bx = 8 + Math.cos(ang) * 28, by = -196 + Math.sin(ang) * 56; c.beginPath(); c.arc(bx, by, 4.6, 0, TAU); inked(c, o.mala, 1.8); } c.beginPath(); c.arc(8, -134, 7, 0, TAU); inked(c, o.mala, 2); }
  // head
  const hx = 10, hy = -240, hs = o.hairStyle || 'spiky';
  if (hs === 'jata') { c.beginPath(); c.moveTo(hx - 44, hy - 20); c.bezierCurveTo(hx - 70, hy + 50, hx - 60, hy + 100, hx - 44, hy + 116); c.lineTo(hx - 10, hy + 90); c.lineTo(hx, hy - 30); c.closePath(); inked(c, o.hair || P.hair); }
  if (hs === 'long') { c.beginPath(); c.moveTo(hx - 46, hy - 10); c.bezierCurveTo(hx - 64, hy + 60, hx - 56, hy + 110, hx - 40, hy + 130); c.lineTo(hx + 4, hy + 120); c.lineTo(hx + 10, hy - 20); c.closePath(); inked(c, o.hair || P.hair); }
  if (o.hood) { c.beginPath(); c.ellipse(-16, -200, 42, 24, -0.2, 0, TAU); inked(c, jk); }
  c.beginPath(); c.rect(2, -205, 16, 14); c.fillStyle = sk; c.fill();
  c.beginPath(); c.arc(hx, hy, 48, 0, TAU); inked(c, sk); c.beginPath(); c.arc(hx - 34, hy + 4, 11, 0, TAU); inked(c, sk, 3);
  if (hs === 'curly') { const hc = o.hair || P.hair; for (let i = 0; i <= 9; i++) { const a = PI * 1.02 + i * PI * 0.1, rr2 = i > 7 ? 40 : 46; c.beginPath(); c.arc(hx + Math.cos(a) * rr2, hy + Math.sin(a) * rr2 - 4, 17, 0, TAU); inked(c, hc, 3); } c.beginPath(); c.arc(hx - 8, hy - 30, 34, 0, TAU); c.fillStyle = hc; c.fill(); }
  else if (hs === 'jata') { c.beginPath(); c.moveTo(hx - 50, hy + 6); c.bezierCurveTo(hx - 54, hy - 52, hx + 34, hy - 70, hx + 46, hy - 26); c.bezierCurveTo(hx + 20, hy - 40, hx - 20, hy - 40, hx - 34, hy - 12); c.closePath(); inked(c, o.hair || P.hair); c.beginPath(); c.ellipse(hx - 12, hy - 74, 30, 24, -0.2, 0, TAU); inked(c, o.hair || P.hair); c.strokeStyle = 'rgba(255,255,255,0.15)'; c.lineWidth = 3; c.beginPath(); c.moveTo(hx - 30, hy - 78); c.quadraticCurveTo(hx - 12, hy - 92, hx + 8, hy - 76); c.stroke(); }
  else if (hs === 'long' || hs === 'bun') { c.beginPath(); c.moveTo(hx - 50, hy + 8); c.bezierCurveTo(hx - 54, hy - 50, hx + 30, hy - 70, hx + 50, hy - 20); c.bezierCurveTo(hx + 20, hy - 34, hx - 10, hy - 30, hx - 30, hy - 10); c.closePath(); inked(c, o.hair || P.hair); if (hs === 'bun') { c.beginPath(); c.arc(hx - 30, hy - 52, 20, 0, TAU); inked(c, o.hair || P.hair); } }
  else { c.beginPath(); c.moveTo(hx - 50, hy + 6); c.bezierCurveTo(hx - 58, hy - 40, hx - 30, hy - 66, hx + 6, hy - 60); c.lineTo(hx + 14, hy - 72); c.lineTo(hx + 22, hy - 56); c.lineTo(hx + 36, hy - 64); c.lineTo(hx + 38, hy - 46); c.bezierCurveTo(hx + 50, hy - 40, hx + 52, hy - 30, hx + 50, hy - 18); c.bezierCurveTo(hx + 30, hy - 38, hx - 10, hy - 34, hx - 26, hy - 18); c.bezierCurveTo(hx - 34, hy - 6, hx - 40, hy + 2, hx - 50, hy + 6); c.closePath(); inked(c, o.hair || P.hair); }
  if (o.tilak) { c.strokeStyle = '#f2ede4'; c.lineWidth = 3.5; for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(hx + 6, hy - 40 + i * 7); c.quadraticCurveTo(hx + 22, hy - 44 + i * 7, hx + 40, hy - 40 + i * 7); c.stroke(); } c.beginPath(); c.arc(hx + 23, hy - 28, 4, 0, TAU); c.fillStyle = '#d0182a'; c.fill(); }
  if (o.police) { c.beginPath(); c.moveTo(hx - 50, hy - 26); c.quadraticCurveTo(hx - 40, hy - 80, hx + 10, hy - 84); c.quadraticCurveTo(hx + 56, hy - 80, hx + 54, hy - 30); c.closePath(); inked(c, o.jacket || '#b8a070', 3.5); c.beginPath(); c.rect(hx - 50, hy - 40, 104, 16); inked(c, '#3a2a1a', 3); c.beginPath(); c.moveTo(hx + 10, hy - 26); c.quadraticCurveTo(hx + 50, hy - 26, hx + 70, hy - 16); c.lineTo(hx + 10, hy - 20); c.closePath(); inked(c, '#2a1e14', 2.5); c.beginPath(); c.arc(hx + 10, hy - 54, 8, 0, TAU); inked(c, '#e0c040', 2); }
  if (o.tilakRed) { c.strokeStyle = '#c0182a'; c.lineWidth = 6; c.beginPath(); c.moveTo(hx + 23, hy - 50); c.lineTo(hx + 23, hy - 22); c.stroke(); c.beginPath(); c.arc(hx + 23, hy - 18, 4, 0, TAU); c.fillStyle = '#0a0808'; c.fill(); }
  if (o.shades) { [[hx + 6, hy - 4], [hx + 33, hy - 5]].forEach(([gx, gy]) => { c.beginPath(); c.roundRect(gx - 15, gy - 10, 30, 20, 7); inked(c, '#0c0a10', 3); c.strokeStyle = 'rgba(255,255,255,0.35)'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(gx - 8, gy - 4); c.lineTo(gx - 2, gy - 8); c.stroke(); }); c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.moveTo(hx + 21, hy - 6); c.lineTo(hx + 18, hy - 6); c.stroke(); }
  if (o.tear) { const u = (t * 0.6) % 1; c.globalAlpha *= 1 - u * 0.6; c.beginPath(); c.moveTo(hx + 4, hy + 10 + u * 34); c.bezierCurveTo(hx + 11, hy + 20 + u * 34, hx + 10, hy + 26 + u * 34, hx + 4, hy + 27 + u * 34); c.bezierCurveTo(hx - 2, hy + 26 + u * 34, hx - 3, hy + 20 + u * 34, hx + 4, hy + 10 + u * 34); inked(c, '#8fd8ff', 2); c.globalAlpha /= 1 - u * 0.6; }
  if (o.beard) { c.beginPath(); c.moveTo(hx - 30, hy + 4); c.bezierCurveTo(hx - 28, hy + 52, hx + 44, hy + 56, hx + 48, hy + 6); c.bezierCurveTo(hx + 30, hy + 30, hx - 10, hy + 30, hx - 30, hy + 4); inked(c, o.hair || P.hair, 3); }
  if (o.glasses) { c.strokeStyle = INK; c.lineWidth = 3.5; [[hx + 6, hy - 4], [hx + 33, hy - 5]].forEach(([gx, gy]) => { c.beginPath(); c.arc(gx, gy, 16, 0, TAU); c.stroke(); }); c.beginPath(); c.moveTo(hx + 22, hy - 5); c.lineTo(hx + 17, hy - 5); c.stroke(); }
  if (o.helmet) { c.beginPath(); c.arc(hx + 2, hy - 8, 58, PI * 0.78, PI * 2.06); c.lineTo(hx + 46, hy - 26); c.quadraticCurveTo(hx + 10, hy - 36, hx - 40, hy + 30); c.closePath(); inked(c, o.helmet, 3.5); c.strokeStyle = 'rgba(0,0,0,0.25)'; c.lineWidth = 6; c.beginPath(); c.arc(hx + 2, hy - 8, 44, PI * 1.15, PI * 1.6); c.stroke(); c.strokeStyle = 'rgba(255,255,255,0.5)'; c.lineWidth = 4; c.beginPath(); c.arc(hx - 4, hy - 14, 40, PI * 1.25, PI * 1.45); c.stroke(); }
  eyesArt(c, hx + 6, hy - 4, o, t);
  const m = o.mouth || (o.eyes === 'scared' ? 'o' : 'line'); c.strokeStyle = INK; c.lineWidth = 4;
  if (o.mustache) { c.beginPath(); c.ellipse(hx + 22, hy + 16, 16, 5, 0, 0, TAU); inked(c, o.hair || P.hair, 2.5); }
  if (m === 'grit') { c.beginPath(); c.roundRect(hx + 4, hy + 16, 38, 16, 5); inked(c, '#f4efe4', 3); c.beginPath(); c.moveTo(hx + 4, hy + 24); c.lineTo(hx + 42, hy + 24); for (let i = 1; i < 5; i++) { c.moveTo(hx + 4 + i * 7.6, hy + 16); c.lineTo(hx + 4 + i * 7.6, hy + 32); } c.lineWidth = 2; c.stroke(); }
  else if (m === 'wobble') { c.beginPath(); c.moveTo(hx + 8, hy + 24); for (let i = 1; i <= 6; i++) c.lineTo(hx + 8 + i * 5.5, hy + 24 + (i % 2 ? -4 : 4) + Math.sin(t * 30) * 1.2); c.stroke(); }
  else if (m === 'smile') { c.beginPath(); c.arc(hx + 22, hy + 14, 12, 0.3, PI - 0.3); c.stroke(); }
  else if (m === 'grin') { c.beginPath(); c.moveTo(hx - 4, hy + 18); c.quadraticCurveTo(hx + 22, hy + 46, hx + 50, hy + 14); c.quadraticCurveTo(hx + 22, hy + 30, hx - 4, hy + 18); inked(c, '#f4efe4', 3); c.beginPath(); for (let i = 1; i < 6; i++) { c.moveTo(hx - 4 + i * 9, hy + 20 + Math.sin(i / 6 * PI) * 7); c.lineTo(hx - 4 + i * 9, hy + 27 + Math.sin(i / 6 * PI) * 10); } c.lineWidth = 2; c.stroke(); }
  else if (m === 'laugh') { c.beginPath(); c.moveTo(hx + 4, hy + 16); c.lineTo(hx + 42, hy + 14); c.quadraticCurveTo(hx + 24, hy + 50, hx + 4, hy + 16); inked(c, '#5a1a22', 3); }
  else if (m === 'o') { c.beginPath(); c.ellipse(hx + 22, hy + 26, 6, 8, 0, 0, TAU); c.fillStyle = INK; c.fill(); } else if (m === 'line') { c.beginPath(); c.moveTo(hx + 14, hy + 24); c.lineTo(hx + 30, hy + 23); c.stroke(); } else if (m === 'pant') { c.beginPath(); c.ellipse(hx + 22, hy + 26, 7, 5 + Math.abs(Math.sin(t * 7)) * 4, 0, 0, TAU); c.fillStyle = INK; c.fill(); }
  if (o.beardLong) { c.beginPath(); c.moveTo(hx - 28, hy + 6); c.bezierCurveTo(hx - 30, hy + 60, hx - 6, hy + 120, hx + 18 + SWAY(t * 0.8) * 3, hy + 140); c.bezierCurveTo(hx + 44, hy + 110, hx + 52, hy + 60, hx + 48, hy + 8); c.bezierCurveTo(hx + 34, hy + 34, hx + 10, hy + 36, hx - 28, hy + 6); c.closePath(); inked(c, o.beardLong, 3); c.strokeStyle = 'rgba(0,0,0,0.12)'; c.lineWidth = 2.5; [0, 14, 28].forEach((dx) => { c.beginPath(); c.moveTo(hx + dx - 4, hy + 40); c.quadraticCurveTo(hx + dx + 4, hy + 80, hx + dx + 2, hy + 110); c.stroke(); }); c.beginPath(); c.ellipse(hx + 24, hy + 16, 20, 6, 0, 0, TAU); inked(c, o.beardLong, 2.5); }
  if (o.blood) { const u = Math.min(1, (t * 0.5) % 1.6); c.beginPath(); c.moveTo(hx + 44, hy + 18); c.quadraticCurveTo(hx + 47, hy + 30 + u * 20, hx + 44, hy + 36 + u * 24); c.lineTo(hx + 40, hy + 22); c.closePath(); inked(c, '#c0182a', 2); }
  if (o.sweat) { const u = (t * 0.8) % 1; c.globalAlpha = 1 - u; c.beginPath(); c.moveTo(hx + 52, hy - 30 + u * 40); c.bezierCurveTo(hx + 62, hy - 14 + u * 40, hx + 60, hy - 6 + u * 40, hx + 52, hy - 4 + u * 40); c.bezierCurveTo(hx + 44, hy - 6 + u * 40, hx + 42, hy - 14 + u * 40, hx + 52, hy - 30 + u * 40); inked(c, '#7fd0ff', 2.5); c.globalAlpha = 1; }
  arm(A[0], A[1], true);
  c.restore();
}
function lying(c, x, y, o) { c.save(); c.translate(x, y); c.rotate(-PI / 2); toon(c, Object.assign({}, o, { x: 0, y: 0 })); c.restore(); }
function dblFace(c, x, y, s, t, o = {}) {
  c.save(); c.translate(x, y); c.scale(s, s); c.lineJoin = c.lineCap = 'round'; const sk = o.skin || '#b9c0cc', hc = o.hair || '#120d10';
  c.beginPath(); c.rect(-120, 200, 240, 400); inked(c, o.shirt || '#2a5a5a', 6);
  c.beginPath(); c.arc(0, 0, 250, 0, TAU); inked(c, sk, 8);
  c.fillStyle = 'rgba(40,30,60,0.25)'; c.beginPath(); c.arc(30, 30, 230, 0.2, PI * 0.9); c.fill();
  for (let i = 0; i <= 12; i++) { const a = PI * 1.0 + i * PI / 12; c.beginPath(); c.arc(Math.cos(a) * 225, Math.sin(a) * 225 - 30, 70, 0, TAU); inked(c, hc, 6); }
  c.beginPath(); c.arc(0, -120, 170, PI, TAU); c.fillStyle = hc; c.fill();
  [-1, 1].forEach((sd) => { c.beginPath(); c.ellipse(sd * 95, 10, 62, 82, sd * -0.12, 0, TAU); inked(c, '#030205', 6); c.beginPath(); c.arc(sd * 95 + 8, -4, 8 + Math.sin(t * 20) * 1.5, 0, TAU); c.fillStyle = '#fff'; c.fill(); });
  c.beginPath(); c.moveTo(-170, 110); c.quadraticCurveTo(0, 300, 170, 110); c.quadraticCurveTo(0, 190, -170, 110); inked(c, '#f4efe4', 6);
  c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); for (let i = 1; i < 12; i++) { const xx = -170 + i * 28.3, k = Math.sin(i / 12 * PI); c.moveTo(xx, 112 + k * 70); c.lineTo(xx, 130 + k * 100); } c.stroke();
  [-1, 1].forEach((sd) => { c.save(); c.translate(sd * 300, 120); c.beginPath(); c.ellipse(0, 0, 60, 75, 0, 0, TAU); inked(c, sk, 6); for (let k = 0; k < 4; k++) { c.beginPath(); c.roundRect(-52 + k * 28, -150, 24, 90, 12); inked(c, sk, 5); } c.restore(); });
  c.restore();
}
function ghost(c, o) {
  const t = o.t || 0, s = o.s || 1, bobY = Math.sin(t * 1.6) * 7, hw = o.hairWave == null ? 1 : o.hairWave;
  c.save(); c.translate(o.x, o.y + bobY); c.scale(s * (o.f || 1), s); c.lineJoin = c.lineCap = 'round';
  // back hair
  c.beginPath(); c.moveTo(-40, -205); c.bezierCurveTo(-60, -140, -66 + BRZ(t) * 8 * hw, -60, -54 + BRZ(t + 3) * 10 * hw, (o.sit ? 40 : -20)); c.lineTo(40 + BRZ(t + 5) * 10 * hw, o.sit ? 40 : -30); c.bezierCurveTo(60, -100, 56, -160, 40, -205); c.closePath(); c.fillStyle = '#0b0810'; c.fill();
  // arms
  const beck = o.beckon ? Math.sin(t * 3) : 0, armC = '#cfd2de';
  c.beginPath(); c.moveTo(-26, -150); c.quadraticCurveTo(-40, -95, -36, -40); stroke2(c, armC, 7); c.beginPath(); c.arc(-36, -36, 6, 0, TAU); inked(c, armC, 2.5);
  if (o.beckon) { c.beginPath(); c.moveTo(26, -150); c.quadraticCurveTo(62, -150, 82, -168 + beck * 6); stroke2(c, armC, 7); c.beginPath(); c.moveTo(82, -168 + beck * 6); c.lineTo(96, -182 + beck * 14); stroke2(c, armC, 4); }
  else { c.beginPath(); c.moveTo(26, -150); c.quadraticCurveTo(40, -95, 36, -40); stroke2(c, armC, 7); c.beginPath(); c.arc(36, -36, 6, 0, TAU); inked(c, armC, 2.5); }
  // dress
  const hem = o.sit ? 70 : 0; c.beginPath(); c.moveTo(-26, -168); c.quadraticCurveTo(-42, -80, -56, hem);
  for (let i = 0; i <= 8; i++) { const x = -56 + i * 14, y = hem + Math.sin(i * 1.7 + t * 4) * 6 * hw + (i % 2) * 6; c.lineTo(x, y); }
  c.quadraticCurveTo(42, -80, 26, -168); c.closePath(); c.fillStyle = lg(c, 0, -170, 0, hem, [[0, P.ghost], [1, '#a9a6c4']]); c.fill(); c.strokeStyle = INK; c.lineWidth = 3.5; c.stroke();
  c.strokeStyle = 'rgba(80,70,110,0.35)'; c.lineWidth = 3; [-20, 2, 22].forEach((x) => { c.beginPath(); c.moveTo(x * 0.5, -150); c.quadraticCurveTo(x, -70, x * 1.3, hem - 10); c.stroke(); });
  if (o.feetBack && !o.sit) { c.fillStyle = '#bfc2d0'; [-14, 14].forEach((x) => { c.beginPath(); c.ellipse(x - 10, 8, 16, 7, 0, 0, TAU); inked(c, '#bfc2d0', 2.5); }); }
  // head + front hair over the face
  c.beginPath(); c.arc(0, -196, 30, 0, TAU); inked(c, '#cfd2de', 3);
  c.beginPath(); c.moveTo(-34, -205); c.bezierCurveTo(-36, -238, 34, -238, 34, -205); c.bezierCurveTo(36, -170, 30 + BRZ(t + 1) * 5 * hw, -120, 26, -95); c.lineTo(5, -100); c.lineTo(4, -190); c.lineTo(-4, -190); c.lineTo(-5, -100); c.lineTo(-26, -95); c.bezierCurveTo(-30 + BRZ(t + 2) * 5 * hw, -120, -36, -170, -34, -205); c.closePath(); c.fillStyle = '#0b0810'; c.fill();
  c.strokeStyle = '#2a2234'; c.lineWidth = 2; for (let i = -3; i <= 3; i++) { c.beginPath(); c.moveTo(i * 8, -220); c.quadraticCurveTo(i * 9 + BRZ(t * 1.3 + i) * 4 * hw, -150, i * 8.5, -98); c.stroke(); }
  const ea = o.eyes == null ? 1 : o.eyes; if (ea > 0) { [-1, 1].forEach((sd) => { c.fillStyle = o.red ? '#ff3a3a' : '#f2f6ff'; c.beginPath(); c.arc(sd * 0.1, -196, 0.1, 0, TAU); c.fill(); glow(c, sd * 9, -196, 18, o.red ? 'rgba(255,40,40,0.9)' : 'rgba(220,235,255,0.9)', ea); c.globalAlpha = ea; c.beginPath(); c.arc(sd * 9, -196, 3.5, 0, TAU); c.fill(); c.globalAlpha = 1; }); }
  c.restore();
}
function ghostFace(c, x, y, s, t) {
  c.save(); c.translate(x, y); c.scale(s, s); c.lineJoin = c.lineCap = 'round';
  c.beginPath(); c.moveTo(-330, -250); c.bezierCurveTo(-420, 100, -380, 500, -300, 900); c.lineTo(300, 900); c.bezierCurveTo(380, 500, 420, 100, 330, -250); c.bezierCurveTo(250, -480, -250, -480, -330, -250); c.fillStyle = '#07050b'; c.fill();
  c.beginPath(); c.ellipse(0, 40, 230, 290, 0, 0, TAU); c.fillStyle = rg(c, 0, 20, 30, 300, [[0, '#d8dbe8'], [1, '#8e90a8']]); c.fill(); c.strokeStyle = INK; c.lineWidth = 8; c.stroke();
  [-1, 1].forEach((sd) => { c.beginPath(); c.ellipse(sd * 88, -10, 72, 58, sd * 0.25, 0, TAU); c.fillStyle = '#1a1220'; c.fill(); glow(c, sd * 88, -6, 110, 'rgba(255,40,40,0.8)'); c.beginPath(); c.arc(sd * 88, -6, 30, 0, TAU); c.fillStyle = '#fff'; c.fill(); c.beginPath(); c.arc(sd * 88, -6, 9, 0, TAU); c.fillStyle = '#d0101e'; c.fill(); });
  c.beginPath(); c.ellipse(0, 175, 70 + Math.sin(t * 30) * 4, 105, 0, 0, TAU); c.fillStyle = '#0a0508'; c.fill(); c.strokeStyle = INK; c.lineWidth = 6; c.stroke();
  c.fillStyle = '#e8e2d0'; for (let i = -3; i <= 3; i++) { c.beginPath(); c.moveTo(i * 18 - 7, 82 + Math.abs(i) * 6); c.lineTo(i * 18 + 7, 82 + Math.abs(i) * 6); c.lineTo(i * 18, 112); c.fill(); }
  c.beginPath(); c.moveTo(-250, -200); c.bezierCurveTo(-160, -330, 160, -330, 250, -200); c.bezierCurveTo(120, -250, 40, -160, 10, -40); c.bezierCurveTo(-30, -170, -120, -250, -250, -200); c.fillStyle = '#07050b'; c.fill();
  
  c.restore();
}

// ======================= LIGHT, FOG, FX =======================
const LD = CM.layer(W, H);
function darkness(c, a, lights = []) {
  const x = LD.getContext('2d'); x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, W, H); x.fillStyle = `rgba(4,2,12,${a})`; x.fillRect(0, 0, W, H); x.globalCompositeOperation = 'destination-out';
  for (const L of lights) {
    if (L.cone) { for (const [k, al] of [[1.35, 0.35], [1, 1]]) { const g = x.createRadialGradient(L.x, L.y, 0, L.x, L.y, L.len); g.addColorStop(0, `rgba(0,0,0,${al})`); g.addColorStop(0.75, `rgba(0,0,0,${al * 0.8})`); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.beginPath(); x.moveTo(L.x, L.y); x.arc(L.x, L.y, L.len, L.ang - L.spread * k, L.ang + L.spread * k); x.closePath(); x.fill(); } }
    else { const g = x.createRadialGradient(L.x, L.y, 0, L.x, L.y, L.r); g.addColorStop(0, `rgba(0,0,0,${L.k || 1})`); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.beginPath(); x.arc(L.x, L.y, L.r, 0, TAU); x.fill(); }
  }
  c.drawImage(LD, 0, 0);
  for (const L of lights) if (L.cone) { c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = 0.24; const g = c.createRadialGradient(L.x, L.y, 0, L.x, L.y, L.len); g.addColorStop(0, 'rgba(255,220,150,1)'); g.addColorStop(1, 'rgba(255,220,150,0)'); c.fillStyle = g; c.beginPath(); c.moveTo(L.x, L.y); c.arc(L.x, L.y, L.len, L.ang - L.spread, L.ang + L.spread); c.closePath(); c.fill(); c.restore(); }
}
function fog(c, t, y, h, a = 0.25, seed = 1) { const R = rng('fog' + seed); c.save(); c.globalAlpha = a; for (let i = 0; i < 7; i++) { const sp = 8 + R() * 14, x = ((R() * 1400 + t * sp) % 1600) - 400, yy = y + R() * h, rw = 260 + R() * 260; c.fillStyle = rg(c, x, yy, 0, rw, [[0, 'rgba(170,160,210,0.55)'], [1, 'rgba(170,160,210,0)']]); c.beginPath(); c.ellipse(x, yy, rw, rw * 0.28, 0, 0, TAU); c.fill(); } c.restore(); }
function waves(c, x, y, t, t0, t1, dir = -1) { if (t < t0 || t > t1) return; const a = Math.min(span(t, t0, t0 + 0.3), 1 - span(t, t1 - 0.4, t1));
  c.save(); c.strokeStyle = '#fff'; c.lineWidth = 5; c.lineCap = 'round'; for (let i = 0; i < 3; i++) { const p = ((t - t0) * 1.2 + i / 3) % 1; c.globalAlpha = a * (1 - p); c.beginPath(); c.arc(x, y, 20 + p * 70, dir < 0 ? PI - 0.6 : -0.6, dir < 0 ? PI + 0.6 : 0.6); c.stroke(); } c.restore(); }
function breath(c, x, y, t, t0, t1) { if (t < t0 || t > t1) return; for (let i = 0; i < 4; i++) { const p = ((t - t0) * 1.3 + i * 0.25) % 1; c.save(); c.globalAlpha = 0.35 * (1 - p); c.fillStyle = '#dfe6ff'; c.beginPath(); c.arc(x + p * 60, y - p * 25, 8 + p * 22, 0, TAU); c.fill(); c.restore(); } }
function hud(c, label, x, y, o = {}) { const w = textW(c, label, MONO(18)) + 22; c.save(); c.globalAlpha *= o.alpha == null ? 1 : o.alpha; rr(c, x, y, w, 30, 4); c.fillStyle = 'rgba(10,8,18,0.85)'; c.fill(); c.strokeStyle = o.col || '#7ad7ff'; c.lineWidth = 1.5; c.stroke(); txt(c, label, x + 11, y + 21, { f: MONO(18), c: o.col || '#7ad7ff' });
  if (o.to) { c.strokeStyle = o.col || '#7ad7ff'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(x + (o.to[0] < x ? 0 : w), y + 15); c.lineTo(o.to[0], o.to[1]); c.stroke(); } c.restore(); }

// ======================= TEXT: captions, title, rule chips, end card =======================
const CAP_PX = 34, CAP_Y = 1120;
function captions(c, t) {
  for (let ci = 0; ci < CAPS.length; ci++) { const [a, b, text] = CAPS[ci];
    if (t < a || t > b + 0.15 || (CAPS[ci + 1] && t >= CAPS[ci + 1][0])) continue;
    const words = text.split(' ').map((w) => ({ s: w.replace(/\*/g, ''), em: /\*/.test(w) })), n = words.length, f = CAP_F(CAP_PX), sp = textW(c, ' ', f);
    const ws = words.map((w) => textW(c, w.s, f)), full = ws.reduce((a2, b2) => a2 + b2, 0) + sp * (n - 1); let lines = [words.map((_, i) => i)];
    if (full > 600) { let acc = 0, k = 0; while (k < n - 1 && acc + ws[k] + sp / 2 < full / 2) { acc += ws[k] + sp; k++; } if (Math.abs(acc - full / 2) > Math.abs(acc + ws[k] + sp - full / 2) && k < n - 1) k++; k = Math.max(1, k); lines = [words.slice(0, k).map((_, i) => i), words.slice(k).map((_, i) => i + k)]; }
    const al = Math.min(span(t, a, a + 0.12), 1 - span(t, b, b + 0.15)), up = (1 - ez.out3(span(t, a, a + 0.25))) * 10;
    lines.forEach((ln, li) => { const tot = ln.reduce((s2, i) => s2 + ws[i], 0) + sp * (ln.length - 1); let x = W / 2 - tot / 2; const y = CAP_Y + (li - (lines.length - 1)) * CAP_PX * 1.25 + up;
      ln.forEach((i) => { const ti = a + (i / n) * (b - a) * 0.8, on = t >= ti, w = words[i]; const col = on ? (w.em ? '#ff4b5c' : P.yellow) : '#ffffff', pp = on ? 1 + 0.05 * pulse(t, ti, 0.18) : 1;
        c.save(); c.globalAlpha = al; c.translate(x + ws[i] / 2, y); c.scale(pp, pp); c.shadowColor = 'rgba(0,0,0,0.7)'; c.shadowBlur = 8; txt(c, w.s, 0, 0, { f, c: col, a: 'center', st: INK, sw: 7 }); c.restore(); x += ws[i] + sp; }); });
  }
}
function title(c, t) {
  if (!TITLE || t > TITLE.t[1] + 0.3) return; const a = 1 - span(t, TITLE.t[1], TITLE.t[1] + 0.3);
  const fit = (str, px) => Math.min(px, Math.floor(px * 640 / textW(c, str, TITLE_F(px)))), p1 = fit(TITLE.l1, 40), p2 = fit(TITLE.l2, 54);
  c.save(); c.globalAlpha = a; slam(c, TITLE.l1, W / 2, 112, TITLE_F(p1), '#fff', TITLE.t[0], t, { a: 'center', st: INK, sw: 9, dur: 0.3 });
  slam(c, TITLE.l2, W / 2, 112 + p2 * 1.2, TITLE_F(p2), '#ff3b4a', TITLE.t[0] + 0.5, t, { a: 'center', st: INK, sw: 10, dur: 0.3, from: 2.2 }); c.restore();
}
function ruleChip(c, t) {
  for (const [a, b, n, l1, l2] of RULES) { if (t < a || t > b + 0.3) continue; const p = pop(t, a, 0.45, 1.8), al = 1 - span(t, b, b + 0.3), w = Math.max(textW(c, l1, TITLE_F(26)), textW(c, l2, TITLE_F(26))) + 112, x0 = W / 2 - w / 2, y0 = 92;
    c.save(); c.globalAlpha = al; c.translate(W / 2, y0 + 40); c.scale(p, p); c.translate(-W / 2, -(y0 + 40)); c.shadowColor = 'rgba(0,0,0,0.6)'; c.shadowBlur = 20; rr(c, x0, y0, w, 80, 12); c.fillStyle = 'rgba(14,10,20,0.92)'; c.fill(); c.shadowColor = 'transparent';
    rr(c, x0 + 10, y0 + 10, 60, 60, 8); c.fillStyle = '#e0283a'; c.fill(); txt(c, 'RULE', x0 + 40, y0 + 27, { f: MONO(12), c: '#fff', a: 'center' }); txt(c, String(n), x0 + 40, y0 + 62, { f: TITLE_F(32), c: '#fff', a: 'center' });
    txt(c, l1, x0 + 86, y0 + 36, { f: TITLE_F(26), c: '#fff' }); txt(c, l2, x0 + 86, y0 + 66, { f: TITLE_F(26), c: '#fff' }); c.restore(); }
}
function endCard(c, t) {
  if (!END || t < END.t) return; const a = span(t, END.t + 0.2, END.t + 0.6);
  txt(c, END.kicker, W / 2, 560, { f: MONO(18), c: '#ff3b4a', a: 'center', ls: 4, alpha: a });
  rise(c, END.l1, W / 2, 640, TITLE_F(54), '#fff', END.t + 0.4, t, { a: 'center' }); rise(c, END.l2, W / 2, 712, TITLE_F(54), '#fff', END.t + 0.55, t, { a: 'center' });
  const p = pop(t, END.t + 1.2, 0.45, 2); if (p > 0) { c.save(); c.translate(W / 2, 820); c.scale(p, p); rr(c, -150, -32, 300, 64, 32); c.fillStyle = '#e0283a'; c.fill(); txt(c, END.btn, 0, 11, { f: CAP_F(30), c: '#fff', a: 'center' }); c.restore(); }
}

// ---------------- Part 7 additions: scooter, alley, dhaba, side mirror, shadow figure ----------------
//   scootyArt(c, x, base, o)       side-view scooter facing right: {body, seat, lights, f, wheelSpin}
//   alleyWall(c, x0, x1, base, o)  long brick lane wall for side-on chase shots (doors, pipes, wires, bins)
//   deadEndArt(c, o)               front view: narrow lane closing into a brick wall (0..720 x 0..1280)
//   dhabaArt(c, x, base)           a shut roadside dhaba: tin roof, shutter, charpai, one bulb
//   sideMirror(c, x, y, rx, ry, fn, rot) oval scooter mirror; fn(c) draws the reflection inside
//   shadeArt(c, x, y, s, t, o)     the chhaya: a smoky black figure, o.face = 0..1 shows void eyes + grin, o.reach arm
function scootyArt(c, x, base, o = {}) {
  const f = o.f || 1, body = o.body || '#c8303a', spin = o.wheelSpin || 0; c.save(); c.translate(x, base); c.scale(f, 1); c.lineJoin = c.lineCap = 'round';
  const wheel = (wx) => { c.beginPath(); c.arc(wx, -34, 34, 0, TAU); inked(c, '#16121a', 4); c.beginPath(); c.arc(wx, -34, 16, 0, TAU); inked(c, '#8a8a96', 3); c.strokeStyle = '#4a4a56'; c.lineWidth = 3; for (let i = 0; i < 3; i++) { const a = spin + i * TAU / 3; c.beginPath(); c.moveTo(wx, -34); c.lineTo(wx + Math.cos(a) * 15, -34 + Math.sin(a) * 15); c.stroke(); } };
  wheel(-100); wheel(110);
  c.beginPath(); c.moveTo(-150, -60); c.quadraticCurveTo(-150, -120, -90, -126); c.lineTo(10, -126); c.quadraticCurveTo(40, -126, 46, -96); c.lineTo(70, -62); c.lineTo(140, -62); c.quadraticCurveTo(150, -70, 132, -96); c.lineTo(108, -200); c.lineTo(84, -200); c.lineTo(96, -100); c.lineTo(60, -40); c.lineTo(-128, -40); c.closePath(); inked(c, body, 4);
  c.fillStyle = 'rgba(0,0,0,0.18)'; c.beginPath(); c.moveTo(-140, -64); c.lineTo(40, -64); c.lineTo(56, -44); c.lineTo(-128, -44); c.closePath(); c.fill();
  c.beginPath(); c.roundRect(-136, -150, 140, 28, 12); inked(c, o.seat || '#1c1820', 3.5);
  c.beginPath(); c.moveTo(96, -200); c.lineTo(60, -232); stroke2(c, '#2a2630', 8); c.beginPath(); c.moveTo(60, -232); c.lineTo(36, -236); stroke2(c, '#16121a', 12);
  c.beginPath(); c.moveTo(80, -214); c.lineTo(92, -262); stroke2(c, '#2a2630', 4); c.beginPath(); c.ellipse(94, -274, 14, 18, 0.2, 0, TAU); inked(c, '#2a2630', 3); c.beginPath(); c.ellipse(96, -274, 8, 12, 0.2, 0, TAU); c.fillStyle = '#9ab4d8'; c.fill();
  c.beginPath(); c.ellipse(116, -190, 14, 18, 0.3, 0, TAU); inked(c, '#f4f0dc', 3);
  c.beginPath(); c.moveTo(130, -64); c.quadraticCurveTo(110, -100, 74, -98); c.lineTo(84, -66); c.closePath(); inked(c, body, 3);
  c.restore();
  if (o.lights) { const hx = x + 128 * f, hy = base - 190; glow(c, hx, hy, 60, 'rgba(255,240,190,0.85)'); c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = 0.25 * (o.lights === true ? 1 : o.lights); c.fillStyle = lg(c, hx, hy, hx + 600 * f, hy, [[0, 'rgba(255,240,190,0.9)'], [1, 'rgba(255,240,190,0)']]); c.beginPath(); c.moveTo(hx, hy - 10); c.lineTo(hx + 640 * f, hy - 160); c.lineTo(hx + 640 * f, hy + 200); c.closePath(); c.fill(); c.restore(); }
}
function alleyWall(c, x0, x1, base, o = {}) {
  const R = rng(o.seed || 'alley'), wall = o.wall || '#4a3a44', top = o.top == null ? -300 : o.top;
  c.fillStyle = wall; c.fillRect(x0, top, x1 - x0, base - top);
  c.fillStyle = 'rgba(0,0,0,0.13)'; for (let y = top; y < base; y += 34) { const off = ((y - top) / 34) % 2 ? 0 : 36; for (let x = x0 - off; x < x1; x += 72) { if (R() < 0.35) c.fillRect(x + 2, y + 2, 68, 30); } c.fillRect(x0, y, x1 - x0, 3); }
  for (let x = x0 + 120; x < x1; x += 330 + R() * 160) {
    const k = R();
    if (k < 0.4) { c.beginPath(); c.rect(x, base - 250, 110, 250); inked(c, R() < 0.5 ? '#3a2a24' : '#2a3a3a', 4); c.beginPath(); c.arc(x + 90, base - 125, 6, 0, TAU); c.fillStyle = '#c8a040'; c.fill(); }
    else if (k < 0.7) { c.beginPath(); c.rect(x, base - 520, 100, 120); inked(c, '#1a1820', 4); c.fillStyle = R() < 0.4 ? 'rgba(255,200,120,0.55)' : 'rgba(40,40,60,0.6)'; c.fillRect(x + 6, base - 514, 88, 108); c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.moveTo(x + 50, base - 520); c.lineTo(x + 50, base - 400); c.stroke(); }
    else { c.beginPath(); c.roundRect(x, base - 90, 70, 90, 6); inked(c, '#3a4a3a', 3.5); c.beginPath(); c.rect(x - 4, base - 98, 78, 12); inked(c, '#2a3a2a', 3); }
    if (R() < 0.6) { c.beginPath(); c.moveTo(x + 180, top); c.lineTo(x + 180, base); stroke2(c, '#5a5a62', 10); }
  }
  c.strokeStyle = '#141018'; c.lineWidth = 3; for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(x0, top + 80 + i * 26); for (let x = x0; x <= x1; x += 200) c.quadraticCurveTo(x + 100, top + 130 + i * 26 + R() * 20, x + 200, top + 80 + i * 26); c.stroke(); }
  c.fillStyle = o.ground || '#2a2430'; c.fillRect(x0, base, x1 - x0, 500); c.fillStyle = INK; c.fillRect(x0, base - 2, x1 - x0, 5);
  c.fillStyle = 'rgba(255,255,255,0.05)'; for (let x = x0; x < x1; x += 90) c.fillRect(x, base + 40 + R() * 80, 40 + R() * 40, 6);
}
function deadEndArt(c, o = {}) {
  const wall = o.wall || '#4a3a44', side = o.side || '#3a2c36'; c.fillStyle = '#120e18'; c.fillRect(0, 0, 720, 1280);
  c.beginPath(); c.moveTo(0, 0); c.lineTo(230, 330); c.lineTo(230, 900); c.lineTo(0, 1280); c.closePath(); inked(c, side, 4);
  c.beginPath(); c.moveTo(720, 0); c.lineTo(490, 330); c.lineTo(490, 900); c.lineTo(720, 1280); c.closePath(); inked(c, side, 4);
  c.beginPath(); c.rect(230, 330, 260, 570); inked(c, wall, 4); c.fillStyle = 'rgba(0,0,0,0.2)'; for (let y = 340; y < 900; y += 26) { c.fillRect(230, y, 260, 2.5); const off = ((y - 340) / 26) % 2 ? 0 : 26; for (let x = 230 + off; x < 490; x += 52) c.fillRect(x, y, 2.5, 26); }
  c.fillStyle = '#221c26'; c.beginPath(); c.moveTo(0, 1280); c.lineTo(230, 900); c.lineTo(490, 900); c.lineTo(720, 1280); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(0,0,0,0.3)'; c.lineWidth = 3; for (let i = 1; i < 6; i++) { const u = i / 6; c.beginPath(); c.moveTo(0, 1280 - u * 380); c.lineTo(230 * u, 330 + (1 - u) * 0); c.stroke(); }
  c.strokeStyle = '#100c14'; c.lineWidth = 3; [[260, 0.4], [300, 0.6], [340, 0.3]].forEach(([y, k]) => { c.beginPath(); c.moveTo(0, y - 200); c.quadraticCurveTo(360, y + 60 * k, 720, y - 220); c.stroke(); });
}
function dhabaArt(c, x, base) {
  c.save(); c.lineJoin = c.lineCap = 'round';
  c.beginPath(); c.rect(x, base - 260, 420, 260); inked(c, '#6a5a4a', 4); c.fillStyle = 'rgba(0,0,0,0.15)'; c.fillRect(x, base - 120, 420, 120);
  c.beginPath(); c.rect(x + 40, base - 210, 250, 210); inked(c, '#5a6068', 4); c.strokeStyle = 'rgba(0,0,0,0.35)'; c.lineWidth = 3; for (let y = base - 200; y < base; y += 16) { c.beginPath(); c.moveTo(x + 42, y); c.lineTo(x + 288, y); c.stroke(); }
  c.beginPath(); c.rect(x + 150, base - 30, 30, 14); inked(c, '#c8a040', 2.5);
  c.beginPath(); c.moveTo(x - 40, base - 250); c.lineTo(x + 460, base - 250); c.lineTo(x + 440, base - 300); c.lineTo(x - 20, base - 300); c.closePath(); inked(c, '#7a7a84', 4); c.strokeStyle = 'rgba(0,0,0,0.3)'; c.lineWidth = 2.5; for (let xx = x - 20; xx < x + 450; xx += 26) { c.beginPath(); c.moveTo(xx, base - 298); c.lineTo(xx - 12, base - 252); c.stroke(); }
  c.beginPath(); c.roundRect(x + 30, base - 360, 300, 56, 8); inked(c, '#c8302a', 3.5); txt(c, 'BHOLA DHABA', x + 180, base - 320, { f: TITLE_F(30), c: '#ffe08a', a: 'center' });
  c.beginPath(); c.moveTo(x + 300, base - 40); c.lineTo(x + 440, base - 40); stroke2(c, '#7a5030', 10); [x + 306, x + 434].forEach((lx) => { c.beginPath(); c.moveTo(lx, base - 40); c.lineTo(lx, base); stroke2(c, '#7a5030', 7); }); c.strokeStyle = '#d8c8a0'; c.lineWidth = 2; for (let xx = x + 312; xx < x + 432; xx += 12) { c.beginPath(); c.moveTo(xx, base - 46); c.lineTo(xx + 6, base - 36); c.stroke(); }
  c.beginPath(); c.moveTo(x + 360, base - 250); c.lineTo(x + 360, base - 210); c.strokeStyle = INK; c.lineWidth = 2; c.stroke(); c.beginPath(); c.arc(x + 360, base - 202, 10, 0, TAU); inked(c, '#fff2c0', 2);
  c.restore();
}
function sideMirror(c, x, y, rx, ry, fn, rot = 0) {
  c.save(); c.translate(x, y); c.rotate(rot);
  c.beginPath(); c.moveTo(-10, ry); c.lineTo(-30, ry + 260); stroke2(c, '#2a2630', 18);
  c.beginPath(); c.ellipse(0, 0, rx + 18, ry + 18, 0, 0, TAU); inked(c, '#1c1820', 6);
  c.save(); c.beginPath(); c.ellipse(0, 0, rx, ry, 0, 0, TAU); c.clip(); c.translate(-rx, -ry); fn(c); c.restore();
  c.save(); c.beginPath(); c.ellipse(0, 0, rx, ry, 0, 0, TAU); c.clip(); c.fillStyle = 'rgba(150,190,255,0.10)'; c.fillRect(-rx, -ry, rx * 2, ry * 2); c.strokeStyle = 'rgba(255,255,255,0.35)'; c.lineWidth = 10; c.beginPath(); c.moveTo(-rx * 0.7, -ry * 0.2); c.lineTo(-rx * 0.2, -ry * 0.75); c.stroke(); c.lineWidth = 5; c.beginPath(); c.moveTo(-rx * 0.55, ry * 0.05); c.lineTo(-rx * 0.05, -ry * 0.5); c.stroke(); c.restore();
  c.beginPath(); c.ellipse(0, 0, rx, ry, 0, 0, TAU); c.strokeStyle = INK; c.lineWidth = 4; c.stroke(); c.restore();
}
function shadeArt(c, x, y, s, t, o = {}) {
  const face = o.face || 0, R = rng('shade'); c.save(); c.translate(x, y); c.scale(s * (o.f || 1), s); c.globalAlpha *= o.alpha == null ? 1 : o.alpha;
  c.fillStyle = '#050308'; c.beginPath(); c.moveTo(-70, -200); c.quadraticCurveTo(-80, -100, -96, 0);
  for (let i = 0; i <= 8; i++) { const u = i / 8, xx = -96 + u * 192; c.lineTo(xx, 10 + Math.sin(t * 3 + i * 1.7) * 18 + (i % 2 ? 24 : 0)); }
  c.quadraticCurveTo(80, -100, 70, -200); c.quadraticCurveTo(60, -226, 0, -228); c.quadraticCurveTo(-60, -226, -70, -200); c.fill();
  c.beginPath(); c.arc(0, -282, 54, 0, TAU); c.fill();
  for (let i = 0; i < 7; i++) { const a = R() * TAU, r = 40 + R() * 40, u = (t * 0.4 + R()) % 1; c.globalAlpha *= 1; c.beginPath(); c.arc(Math.cos(a) * r, -150 + Math.sin(a) * 120 - u * 80, 10 + u * 20, 0, TAU); c.fillStyle = `rgba(5,3,8,${0.5 * (1 - u)})`; c.fill(); }
  if (o.reach) { const k = o.reach; c.strokeStyle = '#050308'; c.lineCap = 'round'; c.lineWidth = 26; c.beginPath(); c.moveTo(50, -200); c.quadraticCurveTo(120, -230 + 20 * (1 - k), 70 + 130 * k, -190 + 40 * (1 - k)); c.stroke(); c.lineWidth = 7; for (let i = 0; i < 4; i++) { const fx = 70 + 130 * k, fy = -190 + 40 * (1 - k); c.beginPath(); c.moveTo(fx, fy); c.lineTo(fx + 26 + i * 4, fy + 8 + i * 9); c.stroke(); } }
  if (face > 0) { c.globalAlpha *= face; [-1, 1].forEach((sd) => { c.beginPath(); c.ellipse(sd * 20, -292, 9, 12, 0, 0, TAU); c.fillStyle = '#f4f0ff'; c.fill(); }); c.beginPath(); c.moveTo(-30, -262); c.quadraticCurveTo(0, -238 + face * 0, 30, -262); c.quadraticCurveTo(0, -250, -30, -262); c.fillStyle = '#f4f0ff'; c.fill(); c.strokeStyle = '#050308'; c.lineWidth = 2; for (let i = 1; i < 6; i++) { c.beginPath(); c.moveTo(-30 + i * 10, -262 + Math.sin(i / 6 * PI) * 8); c.lineTo(-30 + i * 10, -254 + Math.sin(i / 6 * PI) * 10); c.stroke(); } }
  c.restore();
}

// ---------------- Part 8 additions: peephole view, wall clock, raksha-sutra on a wrist, door with peephole ----------------
//   peephole(c, x, y, r, fn)        round fisheye spy-hole view; fn(c) draws the outside scene in a 2r x 2r box
//   clockArt(c, x, y, r, hh, mm)    round wall clock
//   rakshaArt(c, x, y, w, rot, black) red (or blackened, 0..1) raksha-sutra band with knots, across a wrist
//   doorArt(c, x, base, w, h, o)    plain wooden door with a peephole and a latch; o.shake px
function peephole(c, x, y, r, fn) {
  c.save(); c.fillStyle = '#050307'; c.fillRect(0, 0, W, H); c.beginPath(); c.arc(x, y, r, 0, TAU); c.clip(); c.translate(x - r, y - r); fn(c); c.restore();
  c.save(); const g = c.createRadialGradient(x, y, r * 0.55, x, y, r); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.92)'); c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill();
  c.strokeStyle = 'rgba(255,255,255,0.18)'; c.lineWidth = 6; c.beginPath(); c.arc(x - r * 0.25, y - r * 0.3, r * 0.55, PI * 1.1, PI * 1.45); c.stroke(); c.restore();
}
function clockArt(c, x, y, r, hh, mm) {
  c.save(); c.translate(x, y); c.beginPath(); c.arc(0, 0, r, 0, TAU); inked(c, '#efe6d0', 4); c.strokeStyle = INK; c.lineWidth = 3; for (let i = 0; i < 12; i++) { const a = i * PI / 6; c.beginPath(); c.moveTo(Math.cos(a) * r * 0.8, Math.sin(a) * r * 0.8); c.lineTo(Math.cos(a) * r * 0.92, Math.sin(a) * r * 0.92); c.stroke(); }
  const ha = ((hh % 12) + mm / 60) * PI / 6 - PI / 2, ma = mm * PI / 30 - PI / 2; c.lineCap = 'round'; c.lineWidth = 6; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(ha) * r * 0.5, Math.sin(ha) * r * 0.5); c.stroke(); c.lineWidth = 4; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(ma) * r * 0.75, Math.sin(ma) * r * 0.75); c.stroke(); c.beginPath(); c.arc(0, 0, 5, 0, TAU); c.fillStyle = '#c0182a'; c.fill(); c.restore();
}
function rakshaArt(c, x, y, w, rot = 0, black = 0) {
  c.save(); c.translate(x, y); c.rotate(rot); const col = black > 0 ? `rgb(${Math.round(lerp(208, 20, black))},${Math.round(lerp(24, 14, black))},${Math.round(lerp(42, 24, black))})` : '#d0182a';
  c.lineCap = 'round'; c.strokeStyle = col; c.lineWidth = 10; c.beginPath(); c.moveTo(-w / 2, -4); c.quadraticCurveTo(0, 8, w / 2, -4); c.stroke(); c.strokeStyle = 'rgba(255,220,120,0.6)'; c.lineWidth = 2; c.beginPath(); c.moveTo(-w / 2, -6); c.quadraticCurveTo(0, 6, w / 2, -6); c.stroke();
  c.fillStyle = col; [-0.25, 0, 0.25].forEach((u) => { c.beginPath(); c.arc(u * w, 4 - Math.abs(u) * 6, 7, 0, TAU); c.fill(); }); c.strokeStyle = col; c.lineWidth = 4; c.beginPath(); c.moveTo(0, 8); c.lineTo(-6, 34); c.moveTo(0, 8); c.lineTo(8, 32); c.stroke();
  if (black > 0.3) { c.globalAlpha = black; glow(c, 0, 0, w * 0.6, 'rgba(40,0,60,0.6)'); } c.restore();
}
function doorArt(c, x, base, w, h, o = {}) {
  const sh = o.shake || 0; c.save(); c.translate(sh, 0); c.beginPath(); c.rect(x - 14, base - h - 14, w + 28, h + 14); inked(c, '#2a1c16', 4);
  c.beginPath(); c.rect(x, base - h, w, h); inked(c, o.col || '#6a4a30', 4); c.strokeStyle = 'rgba(0,0,0,0.25)'; c.lineWidth = 3; [[0.1, 0.08, 0.8, 0.36], [0.1, 0.52, 0.8, 0.4]].forEach(([a, b, cc, d]) => c.strokeRect(x + w * a, base - h + h * b, w * cc, h * d));
  c.beginPath(); c.arc(x + w / 2, base - h * 0.74, 7, 0, TAU); inked(c, '#c8a040', 2); c.beginPath(); c.arc(x + w / 2, base - h * 0.74, 3, 0, TAU); c.fillStyle = o.peepLit ? '#ffe9b0' : '#0a0808'; c.fill();
  c.beginPath(); c.rect(x + w - 34, base - h * 0.5 - 8, 24, 16); inked(c, '#9a9aa4', 2.5); c.beginPath(); c.rect(x + w - 60 + (o.latch || 0), base - h * 0.5 - 4, 40, 8); inked(c, '#b0b0ba', 2); c.restore();
}

// ---------------- Part 9 additions: hospital bed, bank counter, vault door ----------------
//   hospitalBed(c, x, base, t)        bed + pillow + a heart monitor with a moving ECG line (x = bed's left)
//   bankCounter(c, x0, x1, base, o)   bank hall: counter with glass, CASH / LOCKERS signs, ceiling fan (o.t)
//   vaultDoorArt(c, x, y, r, rot, open) round steel vault door with a spoked wheel; open 0..1 swings it aside
function hospitalBed(c, x, base, t) {
  c.lineJoin = 'round'; c.beginPath(); c.rect(x, base - 120, 420, 34); inked(c, '#e8eef2', 3.5); c.beginPath(); c.rect(x, base - 90, 420, 18); inked(c, '#9aa4b0', 3); [[x + 10], [x + 400]].forEach(([lx]) => { c.beginPath(); c.rect(lx, base - 72, 10, 72); inked(c, '#8a929c', 2.5); });
  c.beginPath(); c.moveTo(x - 6, base - 230); c.lineTo(x - 6, base - 72); stroke2(c, '#8a929c', 10); c.beginPath(); c.roundRect(x + 10, base - 160, 110, 44, 18); inked(c, '#fff', 3);
  const mx = x - 120, my = base - 420; c.beginPath(); c.roundRect(mx, my, 150, 110, 10); inked(c, '#2a3038', 4); c.fillStyle = '#0a1410'; c.fillRect(mx + 10, my + 10, 130, 90); c.strokeStyle = '#3ad07a'; c.lineWidth = 3; c.beginPath();
  for (let i = 0; i <= 64; i++) { const u = i / 64, ph = (u * 2 - t * 0.9) % 1, y0 = my + 60; let y = y0; const q = ((ph % 1) + 1) % 1; if (q > 0.42 && q < 0.46) y = y0 - 32; else if (q > 0.46 && q < 0.5) y = y0 + 16; i ? c.lineTo(mx + 10 + u * 130, y) : c.moveTo(mx + 10, y); } c.stroke();
  c.beginPath(); c.moveTo(mx + 75, my + 110); c.lineTo(mx + 75, base); stroke2(c, '#5a6068', 6);
}
function bankCounter(c, x0, x1, base, o = {}) {
  c.fillStyle = '#d8d0c0'; c.fillRect(x0, base - 900, x1 - x0, 900); c.fillStyle = 'rgba(0,0,0,0.06)'; for (let x = x0; x < x1; x += 120) c.fillRect(x, base - 900, 4, 900); c.fillStyle = '#b8ae9e'; c.fillRect(x0, base - 300, x1 - x0, 300);
  c.beginPath(); c.rect(x0, base - 320, x1 - x0, 24); inked(c, '#8a6a4a', 3); c.strokeStyle = 'rgba(160,200,230,0.6)'; c.lineWidth = 4; c.fillStyle = 'rgba(180,220,240,0.18)'; c.fillRect(x0, base - 620, x1 - x0, 300);
  for (let x = x0; x <= x1; x += 240) { c.beginPath(); c.moveTo(x, base - 620); c.lineTo(x, base - 320); c.strokeStyle = '#7a7a84'; c.lineWidth = 6; c.stroke(); }
  [['CASH', x0 + 180], ['LOCKERS', x0 + 600]].forEach(([s, x]) => { if (x > x1) return; c.beginPath(); c.roundRect(x - 90, base - 760, 180, 54, 8); inked(c, '#2a4a7a', 3); txt(c, s, x, base - 722, { f: TITLE_F(26), c: '#fff', a: 'center' }); });
  c.fillStyle = '#6a6460'; c.fillRect(x0, base, x1 - x0, 500); c.fillStyle = INK; c.fillRect(x0, base - 2, x1 - x0, 5);
}
function vaultDoorArt(c, x, y, r, rot = 0, open = 0) {
  c.save(); c.beginPath(); c.arc(x, y, r + 30, 0, TAU); inked(c, '#4a4a54', 5); c.beginPath(); c.arc(x, y, r + 4, 0, TAU); c.fillStyle = '#0a0810'; c.fill();
  c.translate(x + open * r * 1.6, y); c.scale(1 - open * 0.6, 1); c.beginPath(); c.arc(0, 0, r, 0, TAU); inked(c, '#9a9aa6', 5); c.beginPath(); c.arc(0, 0, r * 0.82, 0, TAU); c.strokeStyle = 'rgba(0,0,0,0.25)'; c.lineWidth = 4; c.stroke();
  for (let i = 0; i < 12; i++) { const a = i * TAU / 12; c.beginPath(); c.arc(Math.cos(a) * r * 0.91, Math.sin(a) * r * 0.91, 7, 0, TAU); c.fillStyle = '#6a6a76'; c.fill(); }
  c.rotate(rot); c.lineCap = 'round'; for (let i = 0; i < 3; i++) { c.save(); c.rotate(i * PI / 3); c.beginPath(); c.moveTo(-r * 0.5, 0); c.lineTo(r * 0.5, 0); stroke2(c, '#c8c8d0', 14); c.restore(); } c.beginPath(); c.arc(0, 0, r * 0.14, 0, TAU); inked(c, '#d8d8e0', 4); c.restore();
}

// ---------------- Part 10 additions: proper sitting ----------------
//   pose 'chair'  knees bent 90°, feet on the floor, hands on the lap: hip sits at y - 50*s, so put it on chairArt(c, x, y, s, f)
//   pose 'floor'  cross-legged on the ground: hip at y - 20*s
//   chairArt(c, x, base, s, f, col)   chair sized to a toon of scale s facing f (backrest behind, seat under the thighs)
//   idle poses now breathe a little (o.breathe:false to stop)
function chairArt(c, x, base, s = 1, f = 1, col = '#6a4628') {
  c.save(); c.translate(x, base); c.scale(s * f, s); c.lineJoin = 'round';
  c.beginPath(); c.rect(-34, -134, 14, 96); inked(c, col, 3); c.beginPath(); c.roundRect(-40, -150, 26, 64, 6); inked(c, col, 3);
  c.beginPath(); c.rect(-34, -40, 84, 12); inked(c, col, 3); [[-30], [40]].forEach(([dx]) => { c.beginPath(); c.rect(dx, -28, 8, 28); inked(c, '#4a2e18', 2.5); });
  c.restore();
}

// ---------------- Part 10 additions: cyber cafe + rooftop ----------------
//   crtArt(c, x, base, s, fn)      old CRT monitor on its stand; fn(c) draws the screen in a 240 x 180 box
//   keyboardArt(c, x, y, s)        keyboard seen from the front
//   deskArt(c, x0, x1, top)        wooden desk top + front panel down to the floor (floor = top + 70)
//   skylineArt(c, x0, x1, base, seed)  night city skyline with lit windows (for rooftops)
//   parapetArt(c, x0, x1, top)     rooftop ledge wall, top surface at y = top
function crtArt(c, x, base, s = 1, fn) { c.save(); c.translate(x, base); c.scale(s, s); c.lineJoin = 'round';
  c.beginPath(); c.rect(-40, -30, 80, 30); inked(c, '#c8c2b0', 3); c.beginPath(); c.roundRect(-170, -260, 340, 236, 18); inked(c, '#d8d2c0', 4); c.beginPath(); c.roundRect(-140, -236, 280, 196, 10); c.fillStyle = '#0a1410'; c.fill();
  c.save(); c.beginPath(); c.roundRect(-130, -228, 260, 180, 8); c.clip(); c.translate(-130, -228); if (fn) fn(c); c.restore(); c.strokeStyle = 'rgba(255,255,255,0.12)'; c.lineWidth = 6; c.beginPath(); c.moveTo(-110, -210); c.lineTo(-70, -210); c.stroke();
  c.beginPath(); c.arc(140, -36, 5, 0, TAU); c.fillStyle = '#3ad07a'; c.fill(); c.restore(); }
function keyboardArt(c, x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); c.beginPath(); c.moveTo(-130, 0); c.lineTo(130, 0); c.lineTo(150, 30); c.lineTo(-150, 30); c.closePath(); inked(c, '#d0cab8', 3); c.fillStyle = 'rgba(0,0,0,0.18)'; for (let r = 0; r < 3; r++) for (let k = 0; k < 12; k++) c.fillRect(-120 + k * 20 - r * 4, 5 + r * 8, 14, 5); c.restore(); }
function deskArt(c, x0, x1, top) { c.beginPath(); c.rect(x0, top, x1 - x0, 20); inked(c, '#8a6040', 3.5); c.beginPath(); c.rect(x0 + 10, top + 20, x1 - x0 - 20, 50); inked(c, '#6a4628', 3); }
function skylineArt(c, x0, x1, base, seed = 'sky') { const R = rng(seed); for (let x = x0; x < x1;) { const w = 60 + R() * 110, h = 120 + R() * 380; c.fillStyle = R() < 0.5 ? '#1c1a30' : '#24203a'; c.fillRect(x, base - h, w, h); for (let wy = base - h + 14; wy < base - 10; wy += 22) for (let wx = x + 8; wx < x + w - 10; wx += 18) if (R() < 0.3) { c.fillStyle = R() < 0.7 ? 'rgba(255,210,130,0.75)' : 'rgba(170,200,255,0.6)'; c.fillRect(wx, wy, 8, 10); } x += w + 4; } }
function parapetArt(c, x0, x1, top) { c.beginPath(); c.rect(x0, top, x1 - x0, 140); inked(c, '#5a5260', 4); c.beginPath(); c.rect(x0 - 10, top - 14, x1 - x0 + 20, 18); inked(c, '#6e6676', 3); c.fillStyle = 'rgba(0,0,0,0.15)'; for (let x = x0; x < x1; x += 70) c.fillRect(x, top + 4, 3, 136); }
