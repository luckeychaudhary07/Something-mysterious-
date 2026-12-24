// =====================================================================================================
// STORY: Series F "Kati Patang", Part 2  (Horror Toon 2.5D, owner's Season 2)
// =====================================================================================================
// times come from caps.json (voice 37.03 s) -> TL.D = end card start + 3.0
const TL = { D: 40.23, cut: [0, 2.4, 4.8, 6.3, 8.0, 9.4, 11.0, 12.4, 14.2, 17.2, 18.8, 21.6, 23.2, 25.0, 27.5, 30.15, 32.1, 34.15, 35.2, 37.1], scare: 34.15 };
const TITLE = { t: [0.25, 3.3], l1: 'PART 2', l2: 'KATI PATANG' };
const CAPS = [
  [0.23, 1.75, "Kati dor meri *kalai* se bandhi thi."],
  [2.6, 4.52, "Aur wo mujhe *chhat ke kinare* kheench rahi thi."],
  [4.86, 6.21, "Papa ne *kainchi* nikali,"],
  [6.39, 7.64, "dor par rakhi. *Kachaak!*"],
  [8.04, 8.98, "Kainchi ki *dhaar mud gayi.*"],
  [9.53, 10.78, "Dor par *kharonch* tak nahi."],
  [11.1, 12.06, "Unhone phir dabaya..."],
  [12.46, 13.99, "Kainchi ka *handle toot gaya.*"],
  [14.21, 16.82, "Aur dor dheere se *seeti* bajane lagi."],
  [17.38, 18.55, "Jaise *hans* rahi ho."],
  [18.81, 21.46, "*Chintu...* nahi. Chhod de use."],
  [21.63, 23.04, "Papa ne kisi ka *naam* liya."],
  [23.24, 24.64, "Maine poochha, *kaun Chintu?*"],
  [25.04, 27.35, "Unke haath *barf* jaise thande the."],
  [27.53, 29.93, "*Kisi se mat poochhna.* Naani se bhi nahi."],
  [30.15, 31.61, "Tabhi *dor dheeli* ho gayi."],
  [32.21, 33.72, "Upar aasmaan mein patang ne..."],
  [34.11, 35.16, "*mudkar mujhe dekha.*"],
  [35.42, 37.03, "*Part 3* kal."]
];
const RULES = [];
const END = { t: 37.23, kicker: 'AGLA PART', l1: 'PART 3:', l2: 'CHINTU KAUN THA?', btn: 'KAL SHAAM 6:30 BAJE' };

// the one real sound: the drum for the scare (everything else is made in code)
SAMPLE_CUES.push([TL.scare, 'hit_drum', { gain: 0.7, hitAt: 0.03 }]);

// ---------- cast ----------
const F_DEV = { jacket: '#2a8f8a', pants: '#32364a', skin: '#c99872', hair: '#14101a', hairStyle: 'spiky', bag: false };
const F_PAPA = { jacket: '#d9d3c3', pants: '#3a3340', skin: '#b88660', hair: '#1a1410', hairStyle: 'spiky', mustache: true, bag: false };
const F_NANI = { jacket: '#efe9dc', pants: '#efe9dc', shawl: '#9aa9c4', skin: '#c58c66', hair: '#d6d6dc', hairStyle: 'bun', glasses: true, bag: false };
const KCOLS = ['#e0283a', '#f2c230', '#2a9ad8', '#3ab86a', '#e87ab0', '#f28a2a', '#8a5ad8', '#f6efe0'];
const aimC = (d, px, py, z = 0) => [(px - 360) * (1 + d), (py - 640) * (1 + d), z];
// world position of a toon's front hand for the given arms (idle/walk poses, bob in toon units)
function fHand(o, A, bob = 0) { const s = o.s || 1, f = o.f || 1, lx = 4 + Math.sin(A[0]) * 46 + Math.sin(A[0] + A[1]) * 42, ly = -178 + Math.cos(A[0]) * 46 + Math.cos(A[0] + A[1]) * 42 - bob; return [o.x + lx * s * f, o.y + ly * s]; }
const kiteBottom = (x, y, s, rot) => [x - Math.sin(rot) * 56 * s, y + Math.cos(rot) * 56 * s];
let F_WIND = 1;
const RAISED = [2.1, 0.05, 0.4, 0.4];

// ---------- new kit pieces: kites, strings, a Jaipur roof, a spool, scissors, the kite's face ----------
function fKite(c, x, y, s, rot, o = {}) {
  const t = o.t || 0, calm = o.calm || 0, col = o.col || '#f2c230', col2 = o.col2 || col;
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); c.lineJoin = c.lineCap = 'round';
  if (o.tail !== false) {
    const pts = []; for (let i = 0; i <= 9; i++) pts.push([Math.sin(i * 0.9 + t * 3) * (1 - calm) * (4 + i * 2.4), 56 + i * 20]);
    c.beginPath(); pts.forEach(([px, py], i) => (i ? c.lineTo(px, py) : c.moveTo(px, py))); c.strokeStyle = INK; c.lineWidth = 7; c.stroke(); c.strokeStyle = o.tailCol || '#e0283a'; c.lineWidth = 3.6; c.stroke();
    for (let i = 2; i <= 9; i += 2) { const [px, py] = pts[i]; c.beginPath(); c.moveTo(px - 8, py - 5); c.lineTo(px + 8, py + 5); c.lineTo(px + 8, py - 5); c.lineTo(px - 8, py + 5); c.closePath(); inked(c, i % 4 ? '#f6efe0' : '#3a9ad8', 2); }
  }
  const T = [0, -58], R = [40, -14], B = [0, 56], L = [-40, -14], C = [0, -14];
  [[T, R, col], [R, B, col2], [B, L, col], [L, T, col2]].forEach(([a, b, f]) => { c.beginPath(); c.moveTo(C[0], C[1]); c.lineTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.closePath(); c.fillStyle = f; c.fill(); });
  c.beginPath(); c.moveTo(T[0], T[1]); c.lineTo(R[0], R[1]); c.lineTo(B[0], B[1]); c.lineTo(L[0], L[1]); c.closePath(); c.strokeStyle = INK; c.lineWidth = 3.6; c.stroke();
  c.strokeStyle = 'rgba(60,35,10,0.5)'; c.lineWidth = 1.8; c.beginPath(); c.moveTo(0, -58); c.lineTo(0, 56); c.moveTo(-40, -14); c.lineTo(40, -14); c.stroke();
  if (o.eye) {
    if (o.eyeGlow) glow(c, 0, -14, 46, 'rgba(255,225,150,0.9)', o.eyeGlow);
    c.beginPath(); c.arc(0, -14, 15, 0, TAU); inked(c, '#07060a', 2.5); c.beginPath(); c.arc(0, -14, 10, 0, TAU); c.strokeStyle = '#eef4ff'; c.lineWidth = 1.8; c.stroke();
    c.beginPath(); c.arc(-4, -19, 3.2, 0, TAU); c.fillStyle = '#fff'; c.fill();
  }
  if (o.tag) { c.strokeStyle = INK; c.lineWidth = 1.5; c.beginPath(); c.moveTo(4, 52); c.lineTo(10, 66); c.stroke(); c.beginPath(); c.rect(5, 66, 12, 15); inked(c, '#f6efe0', 1.6); c.strokeStyle = '#2a3a8a'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(7.5, 71); c.lineTo(14.5, 71); c.moveTo(7.5, 75); c.lineTo(13, 75); c.stroke(); }
  c.restore();
}
function fStr(c, x0, y0, x1, y1, sag = 0, o = {}) {
  const mx = (x0 + x1) / 2 + (o.bow || 0), my = (y0 + y1) / 2 + sag; c.save(); c.lineCap = 'round';
  c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo(mx, my, x1, y1); c.strokeStyle = 'rgba(20,15,28,0.55)'; c.lineWidth = (o.w || 2.2) + 2.6; c.stroke(); c.strokeStyle = o.col || '#f6efe0'; c.lineWidth = o.w || 2.2; c.stroke(); c.restore();
}
function fSpark(c, x, y, p, r = 40) { if (p <= 0 || p >= 1) return; c.save(); c.globalAlpha = 1 - p; star(c, x, y, r * (0.4 + p), r * (0.12 + p * 0.1), 8, p); c.fillStyle = '#fff'; c.fill(); glow(c, x, y, r * 2, 'rgba(255,240,180,0.6)', 1 - p); c.restore(); }
function fSkylineArt(c, x0, x1, base, col, col2, seed, hm = 1) {
  const R = rng(seed); let x = x0;
  while (x < x1) {
    const w = 80 + R() * 120, h = (80 + R() * 190) * hm, k = R();
    c.beginPath(); c.rect(x, base - h, w, h + 300); inked(c, col, 3); c.fillStyle = 'rgba(0,0,0,0.12)'; c.fillRect(x + w * 0.65, base - h, w * 0.35, h + 300);
    if (k < 0.4) { for (let i = 0; i < Math.floor(w / 20); i++) { c.beginPath(); c.rect(x + 4 + i * 20, base - h - 12, 12, 12); inked(c, col, 2.5); } }
    else if (k < 0.7) { c.beginPath(); c.arc(x + w / 2, base - h, w * 0.3, PI, 0); inked(c, col2, 3); c.beginPath(); c.rect(x + w / 2 - 3, base - h - w * 0.3 - 16, 6, 16); inked(c, col2, 2); }
    else { c.beginPath(); c.roundRect(x + w * 0.25, base - h - 34, w * 0.4, 34, 8); inked(c, '#4a3c48', 2.5); }
    for (let wy = base - h + 24; wy < base - 30 && wy < base - h + 160; wy += 52) for (let wx = x + 14; wx < x + w - 24; wx += 36) {
      c.beginPath(); c.moveTo(wx, wy + 26); c.lineTo(wx, wy + 8); c.quadraticCurveTo(wx + 9, wy - 6, wx + 18, wy + 8); c.lineTo(wx + 18, wy + 26); c.closePath(); c.fillStyle = col2; c.fill(); }
    x += w + (R() - 0.4) * 14;
  }
}
function fFarKitesArt(c) {
  const R = rng('fkites');
  for (let i = 0; i < 90; i++) {
    const x = -250 + R() * 1220, y = -250 + R() * 880, s = 0.1 + R() * 0.17, rot = (R() - 0.5) * 1.1, col = KCOLS[Math.floor(R() * KCOLS.length)], col2 = KCOLS[(Math.floor(R() * KCOLS.length) + 3) % KCOLS.length];
    c.strokeStyle = 'rgba(40,30,50,0.32)'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(x, y + 56 * s); c.quadraticCurveTo(x + (R() - 0.5) * 160, y + 300, x + (R() - 0.5) * 300, 860); c.stroke();
    fKite(c, x, y, s, rot, { col, col2, tail: s > 0.16, tailCol: '#fff' });
  }
}
function fRoofArt(c) {
  const PINK = '#d98e7c', PINK2 = '#b8705f', PINK3 = '#c47e6c';
  c.fillStyle = '#c9b7a4'; c.fillRect(-720, 920, 1380, 90); c.strokeStyle = 'rgba(0,0,0,0.16)'; c.lineWidth = 2;
  for (let x = -720; x < 660; x += 90) { c.beginPath(); c.moveTo(x, 920); c.lineTo(x - 26, 1010); c.stroke(); } c.beginPath(); c.moveTo(-720, 966); c.lineTo(660, 966); c.stroke();
  c.fillStyle = '#a99683'; c.fillRect(-720, 1010, 1380, 44); c.strokeStyle = 'rgba(0,0,0,0.2)'; for (let x = -720; x < 660; x += 60) { c.beginPath(); c.moveTo(x, 1010); c.lineTo(x, 1054); c.stroke(); }
  c.fillStyle = INK; c.fillRect(-720, 1008, 1380, 4); c.fillRect(-720, 1052, 1380, 4); c.fillRect(657, 920, 5, 136);
  c.fillStyle = PINK; c.fillRect(-720, 1056, 1380, 80);
  // back parapet
  c.beginPath(); c.rect(-720, 780, 1260, 140); inked(c, PINK, 4); c.beginPath(); c.rect(-724, 766, 1268, 18); inked(c, PINK2, 4);
  for (let x = -690; x < 500; x += 120) { c.beginPath(); c.moveTo(x, 910); c.lineTo(x, 835); c.quadraticCurveTo(x + 35, 790, x + 70, 835); c.lineTo(x + 70, 910); c.closePath(); inked(c, PINK3, 3); }
  // the broken end of the parapet (the gap)
  c.beginPath(); c.moveTo(540, 920); c.lineTo(540, 790); c.lineTo(548, 758); c.lineTo(557, 790); c.lineTo(566, 746); c.lineTo(578, 782); c.lineTo(584, 920); c.closePath(); inked(c, PINK2, 4);
  c.strokeStyle = 'rgba(0,0,0,0.5)'; c.lineWidth = 3; c.beginPath(); c.moveTo(556, 800); c.lineTo(562, 850); c.lineTo(552, 890); c.stroke();
  // stairwell room
  c.beginPath(); c.rect(10, 560, 190, 360); inked(c, '#e4a58f', 4); c.fillStyle = 'rgba(0,0,0,0.12)'; c.fillRect(140, 560, 60, 360);
  c.beginPath(); c.rect(-6, 540, 222, 22); inked(c, PINK2, 4); c.beginPath(); c.arc(105, 540, 46, PI, 0); inked(c, '#e4a58f', 4); c.beginPath(); c.rect(102, 484, 6, 14); inked(c, '#8a5a3a', 2);
  c.beginPath(); c.moveTo(58, 920); c.lineTo(58, 740); c.quadraticCurveTo(105, 660, 152, 740); c.lineTo(152, 920); c.closePath(); inked(c, '#1a1220', 5);
  // water tank on legs
  c.fillStyle = '#3a3340'; c.fillRect(236, 760, 8, 160); c.fillRect(306, 760, 8, 160); c.strokeStyle = INK; c.lineWidth = 3; c.strokeRect(236, 760, 8, 160); c.strokeRect(306, 760, 8, 160);
  c.beginPath(); c.roundRect(214, 650, 120, 112, 14); inked(c, '#2c2c36', 4); c.strokeStyle = 'rgba(255,255,255,0.1)'; c.lineWidth = 3; for (let i = 1; i < 4; i++) { c.beginPath(); c.moveTo(214, 650 + i * 28); c.lineTo(334, 650 + i * 28); c.stroke(); }
  c.beginPath(); c.roundRect(262, 636, 30, 16, 5); inked(c, '#3a3a46', 3);
  // clothes-line poles
  c.fillStyle = '#4a3a34'; c.fillRect(357, 690, 6, 230); c.fillRect(517, 690, 6, 230); c.strokeStyle = INK; c.lineWidth = 2.5; c.strokeRect(357, 690, 6, 230); c.strokeRect(517, 690, 6, 230);
}
function fRoofLive(c, t) {
  glow(c, 105, 830, 170, 'rgba(255,190,90,0.3)', 0.9 + 0.1 * FL(t * 4));
  c.strokeStyle = '#22181c'; c.lineWidth = 2; c.beginPath(); c.moveTo(360, 692); c.lineTo(520, 695); c.stroke();
  [[395, 0], [442, 1], [488, 2]].forEach(([x, i]) => { c.save(); c.translate(x, 694); c.rotate(F_WIND * (0.15 * Math.sin(t * 1.8 + i * 1.7) + 0.05)); c.lineJoin = 'round';
    if (i === 0) { c.beginPath(); c.moveTo(-22, 0); c.lineTo(22, 0); c.lineTo(30, 86); c.lineTo(-30, 86); c.closePath(); inked(c, '#e8e2d2', 3); c.beginPath(); c.moveTo(-22, 4); c.lineTo(-44, 38); c.lineTo(-34, 44); c.lineTo(-18, 22); c.closePath(); inked(c, '#e8e2d2', 3); }
    else if (i === 1) { c.beginPath(); c.moveTo(-17, 0); c.lineTo(17, 0); c.quadraticCurveTo(24, 60, 14 + Math.sin(t * 2) * 3 * F_WIND, 112); c.lineTo(-14, 112); c.quadraticCurveTo(-22, 60, -17, 0); inked(c, '#c8453b', 3); c.strokeStyle = '#f2c230'; c.lineWidth = 3; c.beginPath(); c.moveTo(-15, 100); c.lineTo(15, 100); c.stroke(); }
    else { c.beginPath(); c.rect(-17, 0, 34, 70); inked(c, '#2a9ad8', 3); c.strokeStyle = 'rgba(255,255,255,0.4)'; c.lineWidth = 3; c.beginPath(); c.moveTo(-17, 20); c.lineTo(17, 20); c.moveTo(-17, 30); c.lineTo(17, 30); c.stroke(); }
    c.restore(); });
}
function fFacadeArt(c) {
  c.fillStyle = '#d98e7c'; c.fillRect(-720, 1056, 1380, 1000); c.fillStyle = 'rgba(0,0,0,0.12)'; c.fillRect(520, 1056, 140, 1000); c.fillStyle = INK; c.fillRect(657, 1056, 6, 1000);
  const R = rng('facade');
  for (let y = 1180; y < 2040; y += 190) { c.fillStyle = '#b8705f'; c.fillRect(-720, y, 1380, 16); c.fillStyle = INK; c.fillRect(-720, y + 16, 1380, 3);
    for (let x = -650; x < 600; x += 180) { const lit = R() < 0.3; c.beginPath(); c.moveTo(x, y + 160); c.lineTo(x, y + 70); c.quadraticCurveTo(x + 32, y + 22, x + 64, y + 70); c.lineTo(x + 64, y + 160); c.closePath(); inked(c, lit ? '#f2c878' : '#2a2030', 3); } }
  // opposite buildings, hazy, beyond the corner
  const R2 = rng('opp'); let x = 680; while (x < 1420) { const w = 110 + R2() * 90, h = 380 + R2() * 380; c.beginPath(); c.rect(x, 2056 - h, w, h); inked(c, '#8a6a84', 3); c.fillStyle = '#4a3a54'; for (let wy = 2056 - h + 30; wy < 2000; wy += 56) for (let wx = x + 14; wx < x + w - 24; wx += 34) c.fillRect(wx, wy, 14, 26); x += w + 6; }
  // the lane far below: kites that fell, tiny people looking up
  c.fillStyle = '#2a2030'; c.fillRect(-720, 2056, 2140, 260); c.fillStyle = 'rgba(255,200,120,0.18)'; c.beginPath(); c.ellipse(560, 2090, 420, 40, 0, 0, TAU); c.fill();
  const R3 = rng('lane'); for (let i = 0; i < 14; i++) { const px = 80 + R3() * 1000, py = 2090 + R3() * 120, sc = 0.7 + R3() * 0.5; c.fillStyle = '#16101c'; c.beginPath(); c.roundRect(px - 5 * sc, py - 26 * sc, 10 * sc, 26 * sc, 3); c.fill(); c.beginPath(); c.arc(px, py - 32 * sc, 6 * sc, 0, TAU); c.fillStyle = '#c99872'; c.fill(); c.strokeStyle = INK; c.lineWidth = 1.5; c.stroke(); }
  for (let i = 0; i < 9; i++) fKite(c, 60 + R3() * 1100, 2120 + R3() * 140, 0.22, R3() * 6, { col: KCOLS[i % 8], tail: false });
}
function fSpool(c, x, y, s, rot) {
  c.save(); c.translate(x, y); c.scale(s, s); c.lineJoin = c.lineCap = 'round';
  c.beginPath(); c.rect(-16, -8, 32, 16); c.fillStyle = '#8a5a2a'; c.fill();
  c.beginPath(); c.ellipse(0, 0, 30, 34, 0, 0, TAU); inked(c, '#b88a4a', 4); c.beginPath(); c.ellipse(0, 0, 19, 22, 0, 0, TAU); inked(c, '#f6efe0', 3);
  c.strokeStyle = INK; c.lineWidth = 3; for (let i = 0; i < 4; i++) { const a = rot + i * PI / 2; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a) * 28, Math.sin(a) * 32); c.stroke(); }
  c.beginPath(); c.arc(0, 0, 6, 0, TAU); inked(c, '#4a3320', 2.5); c.restore();
}
function fScissors(c, x, y, s, rot, open) {
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); c.lineJoin = c.lineCap = 'round';
  [-1, 1].forEach((k) => { c.save(); c.rotate(k * open); c.beginPath(); c.moveTo(0, 0); c.lineTo(8, -70); c.lineTo(-2, -78); c.lineTo(-10, -4); c.closePath(); inked(c, '#cfd6dc', 2.5); c.beginPath(); c.ellipse(-6 * k, 22, 12, 17, 0, 0, TAU); inked(c, '#c8453b', 2.5); c.restore(); });
  c.beginPath(); c.arc(0, 0, 4, 0, TAU); inked(c, '#555', 1.5); c.restore();
}
// the kite's face: the painted eye is real, the paper smiles too wide
function fKiteFace(c, x, y, s, t) {
  c.save(); c.translate(x, y); c.scale(s, s); c.lineJoin = c.lineCap = 'round';
  const T = [0, -330], R = [235, -70], B = [0, 330], L = [-235, -70], C = [0, -70];
  [[T, R, '#f2c230'], [R, B, '#e6b020'], [B, L, '#f2c230'], [L, T, '#e6b020']].forEach(([a, b, f]) => { c.beginPath(); c.moveTo(C[0], C[1]); c.lineTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.closePath(); c.fillStyle = f; c.fill(); });
  c.beginPath(); c.moveTo(T[0], T[1]); c.lineTo(R[0], R[1]); c.lineTo(B[0], B[1]); c.lineTo(L[0], L[1]); c.closePath(); c.strokeStyle = INK; c.lineWidth = 9; c.stroke();
  c.strokeStyle = 'rgba(60,35,10,0.55)'; c.lineWidth = 5; c.beginPath(); c.moveTo(0, -330); c.lineTo(0, 330); c.moveTo(-235, -70); c.lineTo(235, -70); c.stroke();
  // torn paper
  c.fillStyle = '#120a14'; [[-170, -40, 40], [150, 10, 34], [-60, 230, 30]].forEach(([tx, ty, tr]) => { c.beginPath(); c.moveTo(tx, ty - tr); c.lineTo(tx + tr * 0.6, ty - tr * 0.1); c.lineTo(tx + tr * 0.2, ty + tr); c.lineTo(tx - tr * 0.7, ty + tr * 0.3); c.closePath(); c.fill(); });
  // the eye
  const lk = Math.sin(t * 2.2) * 8;
  c.beginPath(); c.ellipse(0, -70, 82, 90, 0, 0, TAU); inked(c, '#050308', 7); c.beginPath(); c.ellipse(0, -70, 58, 64, 0, 0, TAU); c.strokeStyle = '#e6f2ff'; c.lineWidth = 6 + 2 * Math.sin(t * 9); c.stroke();
  c.beginPath(); c.arc(-20 + lk, -96, 14, 0, TAU); c.fillStyle = '#fff'; c.fill(); c.beginPath(); c.arc(26 + lk, -50, 6, 0, TAU); c.fill();
  c.strokeStyle = 'rgba(8,6,16,0.8)'; c.lineWidth = 10; [[-30, 20], [10, 28], [44, 18]].forEach(([dx, ln]) => { c.beginPath(); c.moveTo(dx, 18); c.lineTo(dx + 2, 18 + 60 + ln * 2 + Math.sin(t * 3 + dx) * 6); c.stroke(); });
  // the smile cut in the paper, too wide
  c.beginPath(); c.moveTo(-150, 112); c.quadraticCurveTo(0, 290 + Math.sin(t * 6) * 6, 150, 112); c.quadraticCurveTo(0, 190, -150, 112); c.closePath(); inked(c, '#070309', 7);
  c.fillStyle = '#e8e4d8'; for (let i = 0; i < 9; i++) { const u = (i + 0.5) / 9, px = lerp(-132, 132, u), py = 120 + Math.sin(u * PI) * 28; c.beginPath(); c.moveTo(px - 8, py); c.lineTo(px, py + 18); c.lineTo(px + 8, py); c.closePath(); c.fill(); }
  c.restore();
}

function fFist(c, x, y, s, o = {}) {
  c.save(); c.translate(x, y); c.scale(s, s); c.lineJoin = c.lineCap = 'round'; const sk = o.skin || '#c99872';
  c.beginPath(); c.roundRect(-64, 70, 128, 260, 26); inked(c, o.sleeve || '#2a8f8a', 4);
  c.beginPath(); c.roundRect(-48, 24, 96, 70, 18); inked(c, sk, 4);
  c.beginPath(); c.roundRect(-80, -72, 160, 128, 46); inked(c, sk, 4);
  for (let i = 0; i < 4; i++) { c.beginPath(); c.roundRect(-74, -66 + i * 28, 140, 30, 15); inked(c, sk, 3.5); }
  c.beginPath(); c.roundRect(-64, 34, 96, 30, 15); inked(c, sk, 3.5);
  c.fillStyle = 'rgba(255,255,255,0.16)'; for (let i = 0; i < 4; i++) { c.beginPath(); c.ellipse(-30, -56 + i * 28, 30, 5, 0, 0, TAU); c.fill(); }
  c.restore();
}

// ---------- layers ----------
const F_SKYS = { day: ['#4a8ed0', '#ffe3b0'], sun: ['#43307a', '#ff9450'], dusk: ['#1a1840', '#b04a5c'], night: ['#080a1c', '#1c2248'] };
function fSky(kind) {
  return { d: 10, cache: ['f_sky_' + kind, -200, -300, 920, 1500, (c) => {
    skyArt(c, -200, -300, 920, 1500, { top: F_SKYS[kind][0], bot: F_SKYS[kind][1], horizon: 760, stars: kind === 'night' ? 150 : kind === 'dusk' ? 40 : 1, seed: 'fsky' + kind, moon: kind === 'night' ? [610, 220, 40] : null });
    if (kind === 'sun') { glow(c, 520, 700, 360, 'rgba(255,170,80,0.55)'); c.beginPath(); c.arc(520, 700, 78, 0, TAU); c.fillStyle = '#ffd08a'; c.fill(); }
  }] };
}
const F_FAR = { d: 6, cache: ['f_far', -300, 430, 1020, 1000, (c) => fSkylineArt(c, -300, 1020, 840, '#e6b3a8', '#c58a86', 'ffar', 0.9)] };
const F_NEAR = { d: 2.5, cache: ['f_near', -500, 520, 1220, 1050, (c) => fSkylineArt(c, -500, 1220, 960, '#d98577', '#a8605a', 'fnear', 1.0)],
  live: (c, t) => { [[120, 880], [520, 846], [900, 902]].forEach(([x, y], i) => { c.beginPath(); c.rect(x - 60, y, 120, 14); inked(c, '#b8705f', 3); toon(c, { jacket: KCOLS[(i * 3) % 8], pants: '#32364a', skin: '#c99872', hair: '#14101a', hairStyle: 'spiky', bag: false, x, y, s: 0.4, pose: 'idle', t, arms: [2.4 + Math.sin(t * 1.3 + i) * 0.15, 0.1, 0.4, 0.4], mouth: 'smile', look: [0.5, -0.8] }); fKite(c, x + 70 + i * 12, y - 190 - i * 20, 0.5, 0.3, { col: KCOLS[(i * 3 + 1) % 8], col2: KCOLS[(i * 3 + 4) % 8], t, tail: true }); }); } };
const F_KFAR = { d: 8, cache: ['f_kfar', -250, -250, 970, 820, fFarKitesArt] };
const F_ROOF = { d: 0.7, cache: ['f_roof', -720, 540, 1420, 1140, fRoofArt], live: (c, t) => fRoofLive(c, t) };
const F_BASE = (kind) => [fSky(kind), F_FAR, F_NEAR, F_KFAR, F_ROOF];
function fTint(c, kind, a = 1) { const col = { sun: '#ffb27a', dusk: '#a48ed0', night: '#3c4c8a' }[kind]; if (!col) return; c.save(); c.globalAlpha = a; c.globalCompositeOperation = 'multiply'; c.fillStyle = col; c.fillRect(0, 0, W, H); c.restore(); }

// ---------- Part 2 kit: steel blades (one can bend), flying handle rings, Papa's cold hand ----------
function fBlades(c, x, y, s, rot, o = {}) {
  const open = o.open == null ? 0.12 : o.open, bend = o.bend || 0;
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); c.lineJoin = c.lineCap = 'round';
  const rb = (px, py, a) => [px * Math.cos(a) - py * Math.sin(a), px * Math.sin(a) + py * Math.cos(a)];
  [-1, 1].forEach((k) => {
    c.save(); c.rotate(k * open);
    const a = k === 1 ? bend : 0, mr = [5, -38], ml = [-5, -40], tr = rb(3, -34, a), tl = rb(-7, -38, a);
    c.beginPath(); c.moveTo(0, 0); c.lineTo(mr[0], mr[1]); c.lineTo(mr[0] + tr[0], mr[1] + tr[1]); c.lineTo(ml[0] + tl[0], ml[1] + tl[1]); c.lineTo(ml[0], ml[1]); c.lineTo(-10, -4); c.closePath(); inked(c, '#cfd6dc', 2.5);
    c.strokeStyle = 'rgba(255,255,255,0.55)'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(1, -6); c.lineTo(mr[0] - 1, mr[1]); c.stroke();
    c.restore();
  });
  c.beginPath(); c.arc(0, 0, 4, 0, TAU); inked(c, '#555', 1.5); c.restore();
}
function fRing(c, x, y, s, rot) {
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); c.beginPath(); c.ellipse(0, 0, 12, 17, 0, 0, TAU); inked(c, '#c8453b', 2.5);
  c.beginPath(); c.ellipse(0, 0, 6, 10, 0, 0, TAU); c.fillStyle = 'rgba(10,6,12,0.7)'; c.fill(); c.restore();
}
function fColdHand(c, x, y, s, t) {
  c.save(); c.translate(x, y); c.scale(s, s); c.lineJoin = c.lineCap = 'round'; const sk = '#c9c0b4';
  c.beginPath(); c.roundRect(90, -80, 240, 170, 24); inked(c, F_PAPA.jacket, 4);
  for (let i = 0; i < 4; i++) { c.beginPath(); c.roundRect(-100, -54 + i * 28, 210, 30, 15); inked(c, sk, 3.5); }
  c.beginPath(); c.roundRect(-70, 66, 190, 30, 15); inked(c, sk, 3.5);
  const R = rng('frost');
  for (let i = 0; i < 18; i++) { const fx = -90 + R() * 190, fy = -50 + R() * 140, r = 5 + R() * 9, a = 0.45 + 0.35 * Math.sin(t * 3 + i); c.save(); c.globalAlpha = a; c.strokeStyle = '#eaf6ff'; c.lineWidth = 2; for (let j = 0; j < 3; j++) { const an = j * PI / 3; c.beginPath(); c.moveTo(fx - Math.cos(an) * r, fy - Math.sin(an) * r); c.lineTo(fx + Math.cos(an) * r, fy + Math.sin(an) * r); c.stroke(); } c.restore(); }
  glow(c, 0, 10, 150, 'rgba(160,210,255,0.35)', 0.7 + 0.3 * Math.sin(t * 2)); c.restore();
}
const P2_DUSK = () => F_BASE('dusk');

// ---------- scenes ----------
function sFist(c, t) {
  const lt = t - TL.cut[0], cam = camAt([[0, 0, 20, 0], [2.4, 10, -20, 0.1]], lt); cam.x += TREM(t * 30) * 2;
  view(c, cam, [fSky('dusk'), F_KFAR, { d: 0.5, live: (c, t) => {
    fStr(c, 410, 735, 940, -260, 0, { w: 2.8, bow: Math.sin(t * 70) * 1.5 });
    fFist(c, 330, 880, 2.0, { skin: F_DEV.skin, sleeve: F_DEV.jacket });
    c.save(); c.strokeStyle = '#b02a3a'; c.lineWidth = 8; c.beginPath(); c.moveTo(380, 700); c.quadraticCurveTo(410, 840, 400, 960); c.stroke(); c.restore(); } }], t);
  fTint(c, 'dusk', 1); vignette(c, 0.45, 0.2, 0.75);
}
function sEdge2(c, t) {
  const lt = t - TL.cut[1], u = ez.inout3(span(lt, 0.2, 2.2)), cam = { x: 120 + HAND(t * 1.3) * 6, y: lerp(0, 1700, u) + HAND(t * 1.7 + 30) * 5, z: lerp(0, 0.15, u) };
  view(c, cam, [fSky('dusk'), { d: 0.7, cache: ['f_facade', -720, 1040, 1420, 2330, fFacadeArt] }, F_ROOF,
    { d: 0.7, live: (c, t) => { const x = lerp(480, 610, u); fStr(c, x + 40, 740, 940, -200, 0, { w: 2.6, bow: Math.sin(t * 50) * 1.2 }); toon(c, Object.assign({}, F_DEV, { x, y: 975, s: 1.0, pose: 'idle', t, eyes: 'scared', mouth: 'o', look: [0.9, 0.9], blink: false, sweat: true, arms: RAISED })); } }], t);
  fTint(c, 'dusk', 1); vignette(c, 0.45, 0.25, 0.75);
}
function sScis1(c, t) {
  const lt = t - TL.cut[2]; F_WIND = 0; const cam = camAt([[0, ...aimC(0.7, 470, 700, 0.04)], [1.5, ...aimC(0.7, 500, 660, 0.22)]], lt);
  const dev = Object.assign({}, F_DEV, { x: 480, y: 985, s: 1.15, pose: 'idle', t, eyes: 'scared', mouth: 'line', look: [0.8, -0.8], blink: false, sweat: true, arms: RAISED }),
    papa = Object.assign({}, F_PAPA, { x: 405, y: 985, s: 1.18, pose: 'idle', t, skin: '#e9e2d8', eyes: 'wide', mouth: 'grit', look: [0.8, -0.6], blink: false, sweat: true, arms: [2.0, 0.2, 1.3, 0.2] });
  const dh = fHand(dev, dev.arms), ph = fHand(papa, papa.arms), kx = 650, ky = 120, kb = kiteBottom(kx, ky, 1.0, 0), snip = (lt > 0.45 && lt < 1.2) ? 0.1 + Math.abs(Math.sin((lt - 0.45) * 9)) * 0.38 : 0.12;
  view(c, cam, P2_DUSK().concat([{ d: 0.7, live: (c, t) => {
    fStr(c, kb[0], kb[1], dh[0], dh[1], 0, { w: 2.8, bow: Math.sin(t * 50) * 1.2 }); fKite(c, kx, ky, 1.0, 0, { eye: true, t, calm: 1, col: '#f2c230', col2: '#f7d95a', eyeGlow: 0.4 });
    toon(c, dev); toon(c, papa); fScissors(c, ph[0] + 16, ph[1] - 18, 1.0, 0.55, snip); } }]), t);
  fTint(c, 'dusk', 1); vignette(c, 0.45, 0.25, 0.75);
}
function sScis2(c, t) {
  const lt = t - TL.cut[3], snipT = 0.7, cam = camAt([[0, 0, 0, 0.1], [1.7, 0, -10, 0.3]], lt);
  const sh = (lt > snipT && lt < snipT + 0.4) ? 1 - (lt - snipT) / 0.4 : 0; cam.x += TREM(t * 45) * 14 * sh; cam.y += TREM(t * 47 + 5) * 12 * sh;
  const op = lt < snipT ? 0.6 - ez.inout3(span(lt, 0.1, snipT)) * 0.5 : 0.1;
  view(c, cam, [fSky('dusk'), { d: 0.5, live: (c, t) => {
    fStr(c, -200, 640, 900, 600, 0, { w: 14, bow: 0 });
    fBlades(c, 130, 620, 3.2, Math.PI / 2, { open: op });
    fSpark(c, 330, 622, span(lt, snipT, snipT + 0.4), 150); } }], t);
  fTint(c, 'dusk', 1); vignette(c, 0.5, 0.2, 0.75);
}
function sBent(c, t) {
  const lt = t - TL.cut[4], bend = ez.inout3(span(lt, 0.15, 0.95)) * 1.0, cam = camAt([[0, 0, 0, 0.15], [1.4, 10, -10, 0.3]], lt); cam.x += TREM(t * 40) * 5 * span(lt, 0.2, 0.9);
  view(c, cam, [fSky('dusk'), { d: 0.5, live: (c, t) => {
    fStr(c, -200, 770, 900, 690, 0, { w: 12, bow: 0 });
    fBlades(c, 200, 920, 3.4, 0.85, { open: 0.14, bend });
    fSpark(c, 345, 770, span(lt, 0.2, 0.6), 90); } }], t);
  fTint(c, 'dusk', 1); vignette(c, 0.5, 0.2, 0.75);
}
function sNoMark(c, t) {
  const lt = t - TL.cut[5], cam = camAt([[0, -100, 0, 0.25], [1.6, 140, 10, 0.3]], lt), gx = lerp(-120, 820, span(lt, 0, 1.4));
  view(c, cam, [fSky('dusk'), { d: 0.5, live: (c, t) => {
    const pts = []; for (let x = -300; x <= 1000; x += 20) pts.push([x, 640 + Math.sin(x * 0.012 + t * 2) * 16]);
    c.lineCap = c.lineJoin = 'round'; c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.strokeStyle = INK; c.lineWidth = 22; c.stroke(); c.strokeStyle = '#f6efe0'; c.lineWidth = 15; c.stroke();
    c.strokeStyle = 'rgba(120,100,70,0.45)'; c.lineWidth = 2; for (let i = 0; i < 2; i++) { c.beginPath(); pts.forEach(([x, y], k) => (k ? c.lineTo(x, y - 3 + i * 6) : c.moveTo(x, y - 3 + i * 6))); c.stroke(); }
    const gy = 640 + Math.sin(gx * 0.012 + t * 2) * 16; glow(c, gx, gy, 90, 'rgba(255,255,255,0.8)', 0.9); } }], t);
  fTint(c, 'dusk', 1); vignette(c, 0.5, 0.2, 0.75);
  hud(c, 'KHAROCH:  ZERO', 40, 200, { col: '#ff8a8a', alpha: span(lt, 0.3, 0.6) });
}
function sPress(c, t) {
  const lt = t - TL.cut[6], cam = camAt([[0, 0, 0, 0], [1.4, 0, -10, 0.15]], lt); cam.x += TREM(t * 38) * 5; cam.y += TREM(t * 41 + 2) * 5;
  const papa = Object.assign({}, F_PAPA, { x: 300, y: 1190, s: 2.4, pose: 'idle', t, skin: '#e9e2d8', eyes: 'wide', mouth: 'grit', look: [0.9, 0.4], blink: false, sweat: true, arms: [1.5, 0.3, 1.3, 0.3] }), h = fHand(papa, papa.arms);
  view(c, cam, [fSky('dusk'), { d: 0, live: (c, t) => { toon(c, papa); fStr(c, -100, h[1] - 6, 900, h[1] + 30, 0, { w: 6 }); fScissors(c, h[0] + 20, h[1] - 10, 2.4, 1.2, 0.12 + 0.03 * Math.sin(t * 30)); } }], t);
  fTint(c, 'dusk', 0.8); vignette(c, 0.55, 0.2, 0.7);
}
function sBreak(c, t) {
  const lt = t - TL.cut[7], bt = 0.95, cam = camAt([[0, 0, 0, 0.12], [1.8, 0, -10, 0.3]], lt);
  const sh = (lt > bt && lt < bt + 0.35) ? 1 - (lt - bt) / 0.35 : 0; cam.x += TREM(t * 45) * 14 * sh; cam.y += TREM(t * 47 + 5) * 12 * sh;
  const piv = [330, 700], s = 3, rot = 0.4;
  view(c, cam, [fSky('dusk'), { d: 0.5, live: (c, t) => {
    fStr(c, -200, 560, 900, 520, 0, { w: 8 });
    fBlades(c, piv[0], piv[1], s, rot, { open: 0.12, bend: 1.0 });
    [-1, 1].forEach((k) => { const lx = -6 * k * s, ly = 22 * s, x0 = piv[0] + lx * Math.cos(rot) - ly * Math.sin(rot), y0 = piv[1] + lx * Math.sin(rot) + ly * Math.cos(rot), dt = Math.max(0, lt - bt);
      fRing(c, x0 + k * 300 * dt, y0 - 320 * dt + 950 * dt * dt, s * 0.9, rot + k * dt * 9); });
    fSpark(c, piv[0] + 10, piv[1] + 40, span(lt, bt, bt + 0.4), 170); } }], t);
  fTint(c, 'dusk', 1); vignette(c, 0.5, 0.2, 0.75);
}
function sSing(c, t) {
  const lt = t - TL.cut[8], cam = camAt([[0, 0, 130, 0], [3.0, 10, -130, 0.12]], lt), amp = 9 * (0.5 + 0.5 * span(lt, 0.8, 1.6));
  view(c, cam, [fSky('dusk'), F_KFAR, { d: 0.5, live: (c, t) => {
    const pts = []; for (let i = 0; i <= 30; i++) { const u = i / 30, x = lerp(405, 600, u), y = lerp(860, 40, u), off = Math.sin(u * PI * 3 + t * 40) * amp * Math.sin(u * PI); pts.push([x + off, y]); }
    c.lineCap = c.lineJoin = 'round'; c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.strokeStyle = 'rgba(20,15,28,0.6)'; c.lineWidth = 5.5; c.stroke(); c.strokeStyle = '#f6efe0'; c.lineWidth = 2.6; c.stroke();
    for (let i = 0; i < 3; i++) { const p = ((t * 1.3 + i / 3) % 1); c.save(); c.globalAlpha = 0.45 * (1 - p); c.strokeStyle = '#ffe9a8'; c.lineWidth = 3; c.beginPath(); c.arc(500, 450, 30 + p * 140, 0, TAU); c.stroke(); c.restore(); }
    fKite(c, 600, 20, 1.0, 0, { eye: true, t, calm: 1, col: '#f2c230', col2: '#f7d95a', eyeGlow: 0.3 + 0.2 * Math.sin(t * 4) });
    fFist(c, 330, 880, 2.0, { skin: F_DEV.skin, sleeve: F_DEV.jacket }); } }], t);
  fTint(c, 'dusk', 1); vignette(c, 0.45, 0.2, 0.75);
}
function sKiteSmile(c, t) {
  const lt = t - TL.cut[9], cam = camAt([[0, ...aimC(0.5, 360, 560, 0)], [1.6, ...aimC(0.5, 360, 640, 0.4)]], lt), rot = -0.1 + Math.sin(lt * 1.3) * 0.05;
  view(c, cam, [fSky('dusk'), F_KFAR, { d: 0.5, live: (c, t) => {
    fKite(c, 360, 640, 2.6, rot, { eye: true, t, calm: 0.4, col: '#f2c230', col2: '#f7d95a', eyeGlow: 0.5 + 0.3 * Math.sin(t * 5) });
    c.save(); c.translate(360, 640); c.rotate(rot); c.scale(2.6, 2.6); c.globalAlpha = 0.85 * span(lt, 0.5, 1.3); c.strokeStyle = '#070309'; c.lineWidth = 3.4; c.lineCap = 'round'; c.beginPath(); c.moveTo(-30, 14); c.quadraticCurveTo(0, 46, 30, 14); c.stroke(); c.restore(); } }], t);
  fTint(c, 'dusk', 1); vignette(c, 0.45, 0.25, 0.75);
}
function sPapaWhisper(c, t) {
  const lt = t - TL.cut[10], cam = camAt([[0, 0, 0, 0], [2.8, 10, -10, 0.14]], lt); cam.x += TREM(t * 20) * 3;
  view(c, cam, [fSky('dusk'), { d: 3, live: (c) => { fStr(c, -100, 200, 900, 20, 0, { w: 3 }); } },
    { d: 0, live: (c, t) => toon(c, Object.assign({}, F_PAPA, { x: 300, y: 1170, s: 2.5, pose: 'idle', t, skin: '#e9e2d8', eyes: 'wide', mouth: Math.floor(t * 4) % 2 ? 'o' : 'line', look: [0.9, -0.8], blink: false, sweat: true, arms: [1.4, 0.2, 1.3, 0.3] })) }], t);
  fTint(c, 'dusk', 0.8); vignette(c, 0.55, 0.2, 0.7);
}
function sTwo(c, t) {
  const lt = t - TL.cut[11]; F_WIND = 0; const cam = camAt([[0, ...aimC(0.7, 330, 720, 0)], [1.6, ...aimC(0.7, 340, 700, 0.2)]], lt);
  view(c, cam, P2_DUSK().concat([{ d: 0.7, live: (c, t) => {
    toon(c, Object.assign({}, F_DEV, { x: 210, y: 985, s: 1.1, pose: 'idle', t, eyes: 'scared', mouth: 'line', look: [0.9, -0.1], blink: false, sweat: true, arms: [0.3, 0.3, 0.2, 0.3] }));
    toon(c, Object.assign({}, F_PAPA, { x: 470, y: 985, s: 1.15, f: -1, pose: 'idle', t, skin: '#e9e2d8', eyes: 'wide', mouth: 'grit', look: [-0.2, -0.9], blink: false, sweat: true, arms: [0.3, 0.3, 0.2, 0.3] })); } }]), t);
  fTint(c, 'dusk', 1); vignette(c, 0.45, 0.25, 0.75);
}
function sDevAsk(c, t) {
  const lt = t - TL.cut[12], cam = camAt([[0, 0, 0, 0], [1.8, -8, -10, 0.1]], lt);
  view(c, cam, [fSky('dusk'), F_KFAR, { d: 0, live: (c, t) => toon(c, Object.assign({}, F_DEV, { x: 330, y: 1150, s: 2.3, pose: 'idle', t, eyes: 'scared', mouth: Math.floor(t * 5) % 2 ? 'o' : 'line', look: [0.9, -0.1], blink: false, sweat: true, arms: [1.4, 0.2, 1.3, 0.3] })) }], t);
  fTint(c, 'dusk', 1); vignette(c, 0.5, 0.2, 0.7);
}
function sHand(c, t) {
  const lt = t - TL.cut[13], cam = camAt([[0, 0, 0, 0], [2.5, 0, -40, 0.12]], lt);
  view(c, cam, [fSky('dusk'), F_KFAR, { d: 0.5, live: (c, t) => {
    fStr(c, 410, 735, 940, -260, 0, { w: 2.8, bow: Math.sin(t * 60) * 1.2 });
    fFist(c, 330, 880, 2.0, { skin: F_DEV.skin, sleeve: F_DEV.jacket });
    c.save(); c.globalAlpha = span(lt, 0.0, 0.5); fColdHand(c, 330, 1000, 1.0, t); c.restore();
    for (let i = 0; i < 4; i++) { const p = (t * 0.6 + i / 4) % 1; c.save(); c.globalAlpha = 0.25 * (1 - p); c.fillStyle = '#dfeeff'; c.beginPath(); c.arc(300 + i * 40 + Math.sin(t + i) * 12, 900 - p * 160, 14 + p * 30, 0, TAU); c.fill(); c.restore(); } } }], t);
  fTint(c, 'dusk', 1); vignette(c, 0.5, 0.2, 0.75);
}
function sPapaOrder(c, t) {
  const lt = t - TL.cut[14], cam = camAt([[0, 0, 0, 0.08], [2.6, -10, -10, 0.02]], lt); cam.x += TREM(t * 26) * 4; cam.y += TREM(t * 29 + 3) * 4;
  view(c, cam, [fSky('dusk'), { d: 3, live: (c) => { fStr(c, -100, 120, 900, 60, 0, { w: 3 }); } },
    { d: 0, live: (c, t) => toon(c, Object.assign({}, F_PAPA, { x: 400, y: 1180, s: 2.5, pose: 'idle', t, skin: '#e9e2d8', eyes: 'wide', mouth: Math.floor(t * 4) % 2 ? 'grit' : 'o', look: [-0.9, 0.1], blink: false, sweat: true, arms: [1.4, 0.2, 1.3, 0.3] })) }], t);
  fTint(c, 'dusk', 0.8); vignette(c, 0.55, 0.2, 0.7);
}
function sSlack(c, t) {
  const lt = t - TL.cut[15], cam = camAt([[0, 0, 0, 0.04], [1.95, 0, 60, 0.0]], lt), u = ez.inout3(span(lt, 0.3, 0.95));
  view(c, cam, [fSky('dusk'), F_KFAR, { d: 0.5, live: (c, t) => {
    fStr(c, 410, 735, lerp(940, 760, u), lerp(-260, 60, u), lerp(0, 330, u), { w: 2.8, bow: lerp(Math.sin(t * 60) * 1.2, -120, u) });
    fFist(c, 330, 880 + u * 22, 2.0, { skin: F_DEV.skin, sleeve: F_DEV.jacket }); } }], t);
  fTint(c, 'dusk', 1); vignette(c, 0.45, 0.2, 0.75);
}
function sSkyTurn(c, t) {
  const lt = t - TL.cut[16], cam = camAt([[0, 0, 0, 0], [2.05, 0, -30, 0.3]], lt), tp = span(lt, 1.0, 1.85), sx = Math.cos(tp * PI), kx = 360, ky = 380;
  view(c, cam, [fSky('dusk'), F_KFAR, { d: 0.5, live: (c, t) => {
    fStr(c, kx, ky + 62, 300, 1300, 40, { w: 2.4, bow: Math.sin(t * 3) * 10 });
    c.save(); c.translate(kx, ky); c.scale(sx, 1);
    fKite(c, 0, 0, 1.3, 0, { eye: sx < 0, t, calm: 1, col: sx < 0 ? '#f2c230' : '#b8921c', col2: sx < 0 ? '#f7d95a' : '#9a7814', eyeGlow: 0.9 * span(lt, 1.8, 2.05) });
    c.restore(); } }], t);
  fTint(c, 'dusk', 1); vignette(c, 0.5, 0.2, 0.75);
}
function sScare(c, t) {
  const lt = t - TL.cut[17], s = lerp(0.25, 1.1, ez.out3(span(lt, 0, 0.15))) + lt * 0.03;
  c.fillStyle = '#04070a'; c.fillRect(0, 0, W, H); glow(c, W / 2, 560, 520, 'rgba(255,170,60,0.25)');
  c.save(); shake(c, t, [TL.scare + 0.05, TL.scare + 0.2], 16, 0.4); fKiteFace(c, W / 2, 600, s, t); c.restore();
}
function sRoom(c, t) {
  const lt = t - TL.cut[18], win = { x: 360, y: 280, w: 220, h: 300 }, cam = camAt([[0, ...aimC(1.0, 330, 600, 0)], [1.9, ...aimC(1.0, 420, 520, 0.3)]], lt);
  const dev = Object.assign({}, F_DEV, { x: 150, y: 940, s: 1.05, pose: 'sit', t, eyes: 'scared', mouth: 'line', look: [0.9, -0.3], blink: false, sweat: true, arms: [2.0, 0.1, 0.5, 0.4] }), hand = fHand(dev, dev.arms, -86);
  const eyeUp = span(lt, 0.5, 1.5);
  view(c, cam, [{ d: 4, live: (c, t) => { c.fillStyle = lg(c, 0, 200, 0, 700, [[0, '#0a0e24'], [1, '#1c2248']]); c.fillRect(-300, -100, 1400, 900); glow(c, 540, 250, 200, 'rgba(200,210,255,0.25)'); c.beginPath(); c.arc(540, 250, 34, 0, TAU); c.fillStyle = '#f4ecd2'; c.fill(); } },
    { d: 2.5, live: (c, t) => { fKite(c, 470, 400, 0.95, 0.05, { eye: true, t, calm: 1, col: '#f2c230', col2: '#e6b020', eyeGlow: 0.35 + 0.65 * eyeUp }); } },
    { d: 1.0, cache: ['f_room', -200, -400, 920, 1500, (c) => roomWallArt(c, -200, 920, win, { wall: '#2a2340', wainscot: '#1c1830', floor: '#2a2024' })] },
    { d: 0.9, live: (c, t) => { windowGlass(c, win, 0.14); fStr(c, hand[0], hand[1], 480, 470, 6, { w: 2.6, bow: Math.sin(t * 40) * 1.5 }); } },
    { d: 0.7, live: (c, t) => { c.beginPath(); c.roundRect(-30, 905, 260, 60, 14); inked(c, '#3a2a4a', 4); toon(c, dev); c.strokeStyle = '#b02a3a'; c.lineWidth = 5; c.beginPath(); c.moveTo(hand[0] - 12, hand[1] + 6); c.lineTo(hand[0] + 8, hand[1] + 2); c.stroke(); } }], t);
  darkness(c, 0.6, [{ x: 480, y: 420, r: 460, k: 0.55 }, { x: 190, y: 840, r: 300, k: 0.4 }]); vignette(c, 0.5, 0.2, 0.7);
}
function sEnd(c, t) { c.fillStyle = '#04070a'; c.fillRect(0, 0, W, H); glow(c, W / 2, 680, 420, 'rgba(255,170,60,0.18)'); endCard(c, t); }
const SCENES = [sFist, sEdge2, sScis1, sScis2, sBent, sNoMark, sPress, sBreak, sSing, sKiteSmile, sPapaWhisper, sTwo, sDevAsk, sHand, sPapaOrder, sSlack, sSkyTurn, sScare, sRoom, sEnd];
const CUTS = [{ t: 2.4, d: 0.001 }, { t: 4.8, d: 0.2, type: 'whip' }, { t: 6.3, d: 0.001 }, { t: 8.0, d: 0.001 }, { t: 9.4, d: 0.001 }, { t: 11.0, d: 0.001 }, { t: 12.4, d: 0.001 }, { t: 14.2, d: 0.001 }, { t: 17.2, d: 0.3, type: 'fade' }, { t: 18.8, d: 0.001 }, { t: 21.6, d: 0.001 }, { t: 23.2, d: 0.001 }, { t: 25.0, d: 0.001 }, { t: 27.5, d: 0.001 }, { t: 30.15, d: 0.3, type: 'fade' }, { t: 32.1, d: 0.001 }, { t: 34.15, d: 0.001 }, { t: 35.2, d: 0.3, type: 'fade' }, { t: 37.1, d: 0.5, type: 'fade' }];

function explainer(ctx, t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none'; ctx.globalCompositeOperation = 'source-over';
  composite(ctx, t, SCENES, CUTS, (c) => { c.fillStyle = '#000'; c.fillRect(0, 0, W, H); });
  if (t >= TL.scare && t < TL.scare + 0.5) { const r = rng('gl' + Math.floor(t * 30)); for (let i = 0; i < 8; i++) { const y = r() * H, h = 10 + r() * 70; ctx.drawImage(ctx.canvas, 0, y, W, h, (r() - 0.5) * 90, y, W, h); } }
  ctx.setTransform(1, 0, 0, 1, 0, 0); vignette(ctx, 0.5, 0.3, 0.85); grain(ctx, t, 0.045);
  if (t >= TL.scare && t < TL.scare + 0.15) { ctx.fillStyle = '#fff'; ctx.globalAlpha = 0.7 * (1 - span(t, TL.scare, TL.scare + 0.15)); ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
  title(ctx, t); ruleChip(ctx, t); captions(ctx, t);
  const fb = span(t, TL.D - 0.4, TL.D); if (fb > 0) { ctx.fillStyle = '#000'; ctx.globalAlpha = fb; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
}

// =================================== SOUND SCORE ===================================
// Dusk wind and a faint hum of the tight string. The cut that does nothing, steel bends, a handle snaps, the string sings,
// a cold hush, heartbeat, then ONE scare when the kite turns round.
function scoreSound(k) {
  k = gainKit(k, 1.7);
  const S = TL.scare;
  k.hiss(0, { color: 'pink', dur: S + 0.5, filter: 'bandpass', ff: [[0, 500], [S, 380]], q: 0.5, gain: 0.05, a: 1.5, hold: S - 3, bus: 'amb' });
  k.voice(0.3, { type: 'sine', f: [[0, 1900], [2.3, 2150]], dur: 2.4, gain: 0.01, a: 0.05, soft: true });                      // the string hums, tight
  k.drone(2.4, S, { note: 'E1', gain: 0.2 }); k.drone(S + 0.3, TL.D, { note: 'F1', gain: 0.8 });
  k.hiss(4.95, { color: 'white', dur: 0.1, filter: 'highpass', ff: 3000, gain: 0.05 });                                          // scissors drawn
  k.hiss(7.0, { color: 'white', dur: 0.12, filter: 'highpass', ff: 4200, gain: 0.1 }); k.voice(7.0, { f: [[0, 2600], [0.06, 700]], dur: 0.12, gain: 0.06 }); k.play('click', 7.0, { gain: 0.55 });   // the cut: nothing
  k.voice(8.2, { type: 'sawtooth', f: [[0, 900], [0.6, 480]], dur: 0.7, gain: 0.02, a: 0.05, filter: 'bandpass', ff: 1500, q: 5, soft: true });    // the steel bends
  k.play('click', 8.5, { gain: 0.35 });
  k.voice(11.1, { type: 'sawtooth', f: [[0, 90], [1.2, 170]], dur: 1.3, gain: 0.02, a: 0.3, filter: 'bandpass', ff: 500, q: 4, soft: true });   // the strain
  k.play('click', 13.35, { gain: 0.85 }); k.hiss(13.35, { color: 'white', dur: 0.2, filter: 'highpass', ff: 2500, gain: 0.12 }); k.voice(13.37, { f: [[0, 1500], [0.15, 300]], dur: 0.2, gain: 0.06 });   // the handle snaps
  [13.75, 13.95, 14.15].forEach((tt, i) => k.play('click', tt, { gain: 0.3 - i * 0.07 }));
  k.voice(15.2, { type: 'sine', f: [[0, 700], [0.18, 2300], [2.0, 2150]], dur: 2.2, gain: 0.014, a: 0.02, soft: true });                         // the string sings
  k.hiss(25.1, { color: 'pink', dur: 2.2, filter: 'bandpass', ff: [[0, 900], [2.2, 300]], q: 0.7, gain: 0.025 });                                 // cold breath
  for (let t = 21.7; t < S - 0.4; t += 0.95) { k.voice(t, { f: [[0, 80], [0.1, 42]], dur: 0.22, gain: 0.07, soft: true }); k.voice(t + 0.17, { f: [[0, 70], [0.1, 38]], dur: 0.2, gain: 0.045, soft: true }); }
  k.voice(30.45, { f: [[0, 2200], [0.45, 200]], dur: 0.5, gain: 0.03, soft: true }); k.hiss(30.45, { color: 'brown', dur: 0.3, filter: 'lowpass', ff: 700, gain: 0.05, soft: true });   // the string goes slack
  k.voice(S - 1.2, { type: 'sawtooth', f: [[0, 120], [0.8, 190], [1.2, 140]], dur: 1.3, gain: 0.015, a: 0.3, filter: 'bandpass', ff: 700, q: 6, verb: 0.4 });
  k.play('riser', S - 1.6, { dur: 1.5, gain: 0.16 });
  k.play('stamp', S, { gain: 0.9 }); k.play('boom', S, { gain: 0.8 }); k.play('glitch', S, { gain: 0.5 });
  k.voice(S, { type: 'sawtooth', f: [[0, 700], [0.1, 2200], [0.5, 1400]], dur: 0.6, gain: 0.1, a: 0.003, filter: 'bandpass', ff: 2200, q: 1.2, verb: 0.3 });
  for (let t = 35.5; t < 36.9; t += 0.8) k.voice(t, { f: [[0, 80], [0.1, 42]], dur: 0.22, gain: 0.1, soft: true });
  SND.chord(k, TL.cut[19] + 0.2, ['D3', 'F3', 'Ab3'], 0.6, 3.0); k.play('pop', TL.cut[19] + 1.2, { f: 800, gain: 0.5 });
}
