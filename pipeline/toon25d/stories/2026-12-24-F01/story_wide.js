// =====================================================================================================
// WIDE (16:9, 1280x720 stage) version of Series F "Kati Patang", Part 1. Same beats/timings/CAPS/sound as story.js
// (minus the Short-only tail: no "Part 2 kal" caption, no rule chip, no end card).
// Build: python3 pipeline/toon25d/build_page.py story_wide.js page.html --template pipeline/toon25d/horror-toon-2.5d-wide.html --sfx horror_swish,hit_drum --vo vo.mp3   (vo = core audio, cut before the DEV "Part 2" clip at 40.94 s)
// =====================================================================================================
// voice (core) ends 40.79 s -> TL.D = voice + 0.2; the Short's end-card cut (42.0) is gone
const TL = { D: 41.0, cut: [0, 5.4, 6.75, 10.6, 12.8, 15.65, 17.95, 20.1, 21.95, 24.05, 25.9, 29.4, 31.15, 33.3, 34.9, 36.3, 38.7, 39.5], scare: 38.7 };
const TITLE = { t: [0.25, 3.3], l1: 'PART 1', l2: 'KATI PATANG' };
const CAPS = [
  [0.37, 1.51, "Maine ek *patang* kaati."],
  [1.91, 5.18, "Aur uski dor... *mere haath se kabhi utri hi nahi.*"],
  [5.48, 6.57, "*WO KAATA!*"],
  [6.77, 9.79, "*Sankranti* ki subah. Jaipur, hamari chhat."],
  [10.69, 12.45, "Peeli *patang*, kaali *aankh.*"],
  [12.82, 13.79, "Naani ka *niyam* tha,"],
  [13.99, 15.57, "*kati dor* kabhi mat lapetna."],
  [15.75, 17.72, "Main hansa... aur *lapet li.*"],
  [17.99, 19.74, "Shaam *5:41* baje."],
  [20.14, 21.62, "*Hawa* bilkul band thi."],
  [21.98, 23.69, "Phir bhi *dor kas gayi.*"],
  [24.06, 25.37, "Patang aasmaan mein *ruki rahi.*"],
  [25.93, 27.17, "Mere *pair* chalne lage."],
  [27.36, 28.94, "*Ek* kadam... *do* kadam..."],
  [29.4, 30.77, "Chhat ke *kinare* ki taraf."],
  [31.17, 32.96, "Mere pair mere *the hi nahi.*"],
  [33.32, 34.61, "*Papa* ne mujhe jakad liya."],
  [34.91, 36.11, "Unka chehra *safed* tha."],
  [36.33, 38.69, "\"Ise *kaat* de. *Abhi!*\""],
];
const RULES = [];
const END = null;

// real sounds (library): one whoosh for Papa's lunge, the drum for the scare
SAMPLE_CUES.push([33.25, 'horror_swish', { gain: 0.25, hitAt: 0.99 }]);
SAMPLE_CUES.push([TL.scare, 'hit_drum', { gain: 0.7, hitAt: 0.03 }]);

// ---------- cast ----------
const F_DEV = { jacket: '#2a8f8a', pants: '#32364a', skin: '#c99872', hair: '#14101a', hairStyle: 'spiky', bag: false };
const F_PAPA = { jacket: '#d9d3c3', pants: '#3a3340', skin: '#b88660', hair: '#1a1410', hairStyle: 'spiky', mustache: true, bag: false };
const F_NANI = { jacket: '#efe9dc', pants: '#efe9dc', shawl: '#9aa9c4', skin: '#c58c66', hair: '#d6d6dc', hairStyle: 'bun', glasses: true, bag: false };
const KCOLS = ['#e0283a', '#f2c230', '#2a9ad8', '#3ab86a', '#e87ab0', '#f28a2a', '#8a5ad8', '#f6efe0'];
const aimW = (d, px, py, z = 0) => [(px - 640) * (1 + d), (py - 360) * (1 + d), z];
const FY = 636;   // roof floor line: everyone's feet (captions sit at y 668)
// world position of a toon's front hand for the given arms (idle/walk poses, bob in toon units)
function fHand(o, A, bob = 0) { const s = o.s || 1, f = o.f || 1, lx = 4 + Math.sin(A[0]) * 46 + Math.sin(A[0] + A[1]) * 42, ly = -178 + Math.cos(A[0]) * 46 + Math.cos(A[0] + A[1]) * 42 - bob; return [o.x + lx * s * f, o.y + ly * s]; }
const kiteBottom = (x, y, s, rot) => [x - Math.sin(rot) * 56 * s, y + Math.cos(rot) * 56 * s];
let F_WIND = 1;
const RAISED = [2.1, 0.05, 0.4, 0.4];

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


// ---------- WIDE roof set: a long Jaipur rooftop seen side-on (deck y 560-660, feet at FY, parapet behind, stairwell left, broken corner right at x 1180) ----------
function fFarKitesArt(c) {
  const R = rng('fkitesw');
  for (let i = 0; i < 130; i++) {
    const x = -500 + R() * 2300, y = -250 + R() * 880, s = 0.1 + R() * 0.17, rot = (R() - 0.5) * 1.1, col = KCOLS[Math.floor(R() * KCOLS.length)], col2 = KCOLS[(Math.floor(R() * KCOLS.length) + 3) % KCOLS.length];
    c.strokeStyle = 'rgba(40,30,50,0.32)'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(x, y + 56 * s); c.quadraticCurveTo(x + (R() - 0.5) * 160, y + 250, x + (R() - 0.5) * 300, 720); c.stroke();
    fKite(c, x, y, s, rot, { col, col2, tail: s > 0.16, tailCol: '#fff' });
  }
}
function fRoofArt(c) {
  const PINK = '#d98e7c', PINK2 = '#b8705f', PINK3 = '#c47e6c', X0 = -520, X1 = 1180, LW = X1 - X0;
  c.fillStyle = '#c9b7a4'; c.fillRect(X0, 560, LW, 100); c.strokeStyle = 'rgba(0,0,0,0.16)'; c.lineWidth = 2;
  for (let x = X0; x < X1; x += 90) { c.beginPath(); c.moveTo(x, 560); c.lineTo(x - 26, 660); c.stroke(); } c.beginPath(); c.moveTo(X0, 610); c.lineTo(X1, 610); c.stroke();
  c.fillStyle = '#a99683'; c.fillRect(X0, 660, LW, 44); c.strokeStyle = 'rgba(0,0,0,0.2)'; for (let x = X0; x < X1; x += 60) { c.beginPath(); c.moveTo(x, 660); c.lineTo(x, 704); c.stroke(); }
  c.fillStyle = INK; c.fillRect(X0, 658, LW, 4); c.fillRect(X0, 702, LW, 4); c.fillRect(X1 - 3, 560, 5, 146);
  c.fillStyle = PINK; c.fillRect(X0, 706, LW, 60);
  // back parapet (long) with arches
  c.beginPath(); c.rect(X0, 440, 1620, 120); inked(c, PINK, 4); c.beginPath(); c.rect(X0 - 4, 424, 1628, 18); inked(c, PINK2, 4);
  for (let x = X0 + 30; x < 1040; x += 120) { c.beginPath(); c.moveTo(x, 550); c.lineTo(x, 495); c.quadraticCurveTo(x + 35, 450, x + 70, 495); c.lineTo(x + 70, 550); c.closePath(); inked(c, PINK3, 3); }
  // the broken end of the parapet (the gap)
  c.beginPath(); c.moveTo(1100, 560); c.lineTo(1100, 450); c.lineTo(1108, 418); c.lineTo(1117, 450); c.lineTo(1126, 406); c.lineTo(1138, 442); c.lineTo(1144, 560); c.closePath(); inked(c, PINK2, 4);
  c.strokeStyle = 'rgba(0,0,0,0.5)'; c.lineWidth = 3; c.beginPath(); c.moveTo(1116, 460); c.lineTo(1122, 510); c.lineTo(1112, 550); c.stroke();
  // stairwell room (left)
  c.beginPath(); c.rect(30, 200, 190, 360); inked(c, '#e4a58f', 4); c.fillStyle = 'rgba(0,0,0,0.12)'; c.fillRect(160, 200, 60, 360);
  c.beginPath(); c.rect(14, 180, 222, 22); inked(c, PINK2, 4); c.beginPath(); c.arc(125, 180, 46, PI, 0); inked(c, '#e4a58f', 4); c.beginPath(); c.rect(122, 124, 6, 14); inked(c, '#8a5a3a', 2);
  c.beginPath(); c.moveTo(78, 560); c.lineTo(78, 380); c.quadraticCurveTo(125, 300, 172, 380); c.lineTo(172, 560); c.closePath(); inked(c, '#1a1220', 5);
  // water tank on legs
  c.fillStyle = '#3a3340'; c.fillRect(-218, 452, 8, 108); c.fillRect(-148, 452, 8, 108); c.strokeStyle = INK; c.lineWidth = 3; c.strokeRect(-218, 452, 8, 108); c.strokeRect(-148, 452, 8, 108);
  c.beginPath(); c.roundRect(-240, 340, 120, 112, 14); inked(c, '#2c2c36', 4); c.strokeStyle = 'rgba(255,255,255,0.1)'; c.lineWidth = 3; for (let i = 1; i < 4; i++) { c.beginPath(); c.moveTo(-240, 340 + i * 28); c.lineTo(-120, 340 + i * 28); c.stroke(); }
  c.beginPath(); c.roundRect(-192, 326, 30, 16, 5); inked(c, '#3a3a46', 3);
  // clothes-line poles
  c.fillStyle = '#4a3a34'; c.fillRect(640, 330, 6, 230); c.fillRect(960, 330, 6, 230); c.strokeStyle = INK; c.lineWidth = 2.5; c.strokeRect(640, 330, 6, 230); c.strokeRect(960, 330, 6, 230);
  // a few clay pots on the parapet cap
  [[240, 0], [300, 1], [760, 0], [830, 1]].forEach(([x, k]) => { c.beginPath(); c.moveTo(x - 16, 424); c.lineTo(x + 16, 424); c.lineTo(x + 11, 396); c.lineTo(x - 11, 396); c.closePath(); inked(c, '#b8603f', 3); if (k) { c.beginPath(); c.ellipse(x, 388, 16, 14, 0, 0, TAU); inked(c, '#2f5a3a', 2.5); } });
}
function fRoofLive(c, t) {
  glow(c, 125, 470, 170, 'rgba(255,190,90,0.3)', 0.9 + 0.1 * FL(t * 4));
  c.strokeStyle = '#22181c'; c.lineWidth = 2; c.beginPath(); c.moveTo(643, 332); c.lineTo(963, 335); c.stroke();
  [[690, 0], [760, 1], [830, 2], [900, 1]].forEach(([x, i]) => { c.save(); c.translate(x, 334); c.rotate(F_WIND * (0.15 * Math.sin(t * 1.8 + i * 1.7 + x) + 0.05)); c.lineJoin = 'round';
    if (i === 0) { c.beginPath(); c.moveTo(-22, 0); c.lineTo(22, 0); c.lineTo(30, 86); c.lineTo(-30, 86); c.closePath(); inked(c, '#e8e2d2', 3); c.beginPath(); c.moveTo(-22, 4); c.lineTo(-44, 38); c.lineTo(-34, 44); c.lineTo(-18, 22); c.closePath(); inked(c, '#e8e2d2', 3); }
    else if (i === 1) { c.beginPath(); c.moveTo(-17, 0); c.lineTo(17, 0); c.quadraticCurveTo(24, 60, 14 + Math.sin(t * 2 + x) * 3 * F_WIND, 112); c.lineTo(-14, 112); c.quadraticCurveTo(-22, 60, -17, 0); inked(c, '#c8453b', 3); c.strokeStyle = '#f2c230'; c.lineWidth = 3; c.beginPath(); c.moveTo(-15, 100); c.lineTo(15, 100); c.stroke(); }
    else { c.beginPath(); c.rect(-17, 0, 34, 70); inked(c, '#2a9ad8', 3); c.strokeStyle = 'rgba(255,255,255,0.4)'; c.lineWidth = 3; c.beginPath(); c.moveTo(-17, 20); c.lineTo(17, 20); c.moveTo(-17, 30); c.lineTo(17, 30); c.stroke(); }
    c.restore(); });
}
function fFacadeArt(c) {
  c.fillStyle = '#d98e7c'; c.fillRect(-520, 706, 1700, 1100); c.fillStyle = 'rgba(0,0,0,0.12)'; c.fillRect(1040, 706, 140, 1100); c.fillStyle = INK; c.fillRect(1177, 706, 6, 1100);
  const R = rng('facadew');
  for (let y = 830; y < 1700; y += 190) { c.fillStyle = '#b8705f'; c.fillRect(-520, y, 1700, 16); c.fillStyle = INK; c.fillRect(-520, y + 16, 1700, 3);
    for (let x = -450; x < 1100; x += 180) { const lit = R() < 0.3; c.beginPath(); c.moveTo(x, y + 160); c.lineTo(x, y + 70); c.quadraticCurveTo(x + 32, y + 22, x + 64, y + 70); c.lineTo(x + 64, y + 160); c.closePath(); inked(c, lit ? '#f2c878' : '#2a2030', 3); } }
  // opposite buildings, hazy, beyond the corner
  const R2 = rng('oppw'); let x = 1200; while (x < 1740) { const w = 110 + R2() * 90, h = 380 + R2() * 380; c.beginPath(); c.rect(x, 1706 - h, w, h); inked(c, '#8a6a84', 3); c.fillStyle = '#4a3a54'; for (let wy = 1706 - h + 30; wy < 1660; wy += 56) for (let wx = x + 14; wx < x + w - 24; wx += 34) c.fillRect(wx, wy, 14, 26); x += w + 6; }
  // the lane far below: kites that fell, tiny people looking up
  c.fillStyle = '#2a2030'; c.fillRect(-520, 1706, 2300, 300); c.fillStyle = 'rgba(255,200,120,0.18)'; c.beginPath(); c.ellipse(640, 1740, 700, 40, 0, 0, TAU); c.fill();
  const R3 = rng('lanew'); for (let i = 0; i < 22; i++) { const px = -400 + R3() * 1900, py = 1740 + R3() * 120, sc = 0.7 + R3() * 0.5; c.fillStyle = '#16101c'; c.beginPath(); c.roundRect(px - 5 * sc, py - 26 * sc, 10 * sc, 26 * sc, 3); c.fill(); c.beginPath(); c.arc(px, py - 32 * sc, 6 * sc, 0, TAU); c.fillStyle = '#c99872'; c.fill(); c.strokeStyle = INK; c.lineWidth = 1.5; c.stroke(); }
  for (let i = 0; i < 12; i++) fKite(c, -300 + R3() * 1700, 1780 + R3() * 150, 0.22, R3() * 6, { col: KCOLS[i % 8], tail: false });
}

// ---------- layers ----------
const F_SKYS = { day: ['#4a8ed0', '#ffe3b0'], sun: ['#43307a', '#ff9450'], dusk: ['#1a1840', '#b04a5c'], night: ['#080a1c', '#1c2248'] };
function fSky(kind) {
  return { d: 10, cache: ['fw_sky_' + kind, -800, -400, 2200, 1000, (c) => {
    skyArt(c, -800, -400, 2200, 1000, { top: F_SKYS[kind][0], bot: F_SKYS[kind][1], horizon: 560, stars: kind === 'night' ? 150 : kind === 'dusk' ? 40 : 1, seed: 'fsky' + kind, moon: kind === 'night' ? [1000, 120, 40] : null });
    if (kind === 'sun') { glow(c, 980, 500, 380, 'rgba(255,170,80,0.55)'); c.beginPath(); c.arc(980, 500, 78, 0, TAU); c.fillStyle = '#ffd08a'; c.fill(); }
  }] };
}
const F_FAR = { d: 6, cache: ['fw_far', -900, 200, 2900, 800, (c) => fSkylineArt(c, -900, 2000, 540, '#e6b3a8', '#c58a86', 'ffarw', 0.9)] };
const F_NEAR = { d: 2.5, cache: ['fw_near', -1000, 150, 3000, 850, (c) => fSkylineArt(c, -1000, 2000, 610, '#d98577', '#a8605a', 'fnearw', 1.0)],
  live: (c, t) => { [[140, 400], [600, 392], [1040, 408], [1500, 396]].forEach(([x, y], i) => { c.beginPath(); c.rect(x - 90, y, 180, 230); inked(c, '#d98577', 3); c.beginPath(); c.rect(x - 94, y - 2, 188, 14); inked(c, '#b8705f', 3); toon(c, { jacket: KCOLS[(i * 3) % 8], pants: '#32364a', skin: '#c99872', hair: '#14101a', hairStyle: 'spiky', bag: false, x, y, s: 0.4, pose: 'idle', t, arms: [2.4 + Math.sin(t * 1.3 + i) * 0.15, 0.1, 0.4, 0.4], mouth: 'smile', look: [0.5, -0.8] }); fKite(c, x + 70 + i * 12, y - 190 - i * 14, 0.5, 0.3, { col: KCOLS[(i * 3 + 1) % 8], col2: KCOLS[(i * 3 + 4) % 8], t, tail: true }); }); } };
const F_KFAR = { d: 8, cache: ['fw_kfar', -500, -250, 1800, 950, fFarKitesArt] };
const F_ROOF = { d: 0.7, cache: ['fw_roof', -520, 100, 1200, 780, fRoofArt], live: (c, t) => fRoofLive(c, t) };
const F_BASE = (kind) => [fSky(kind), F_FAR, F_NEAR, F_KFAR, F_ROOF];
function fTint(c, kind, a = 1) { const col = { sun: '#ffb27a', dusk: '#a48ed0', night: '#3c4c8a' }[kind]; if (!col) return; c.save(); c.globalAlpha = a; c.globalCompositeOperation = 'multiply'; c.fillStyle = col; c.fillRect(0, 0, W, H); c.restore(); }

// ---------- scenes (wide) ----------
function sHook(c, t) {
  const lt = t - TL.cut[0]; F_WIND = 1;
  const cam = camAt([[0, 0, 0, 0], [5.4, 60, -12, 0.2]], lt);
  const dev = Object.assign({}, F_DEV, { x: 330, y: FY, s: 1.05, pose: 'idle', t, eyes: 'wide', mouth: 'grin', look: [0.7, -0.7], blink: false, arms: RAISED });
  const u = ez.inout3(span(lt, 0, 5.4)), kx = lerp(640, 900, u) + Math.sin(lt * 1.9) * 16, ky = lerp(310, 235, u) + Math.sin(lt * 2.4) * 12, rot = Math.sin(lt * 1.6) * 0.22, kb = kiteBottom(kx, ky, 1.25, rot);
  const hand = fHand(dev, dev.arms), grab = ez.inout3(span(lt, 1.7, 3.0)), tens = ez.inout3(span(lt, 2.8, 4.4));
  const e0 = lt < 0.9 ? [-120, FY - 5] : [lerp(-120, hand[0], grab) + Math.sin(lt * 4) * 40 * (1 - grab), lerp(FY - 5, hand[1], grab) - Math.sin(lt * 3) * 60 * (1 - grab)];
  view(c, cam, F_BASE('day').concat([{ d: 0.7, live: (c, t) => {
    fStr(c, kb[0], kb[1], e0[0], e0[1], lt < 0.9 ? 70 : lerp(170, 6, tens), { bow: Math.sin(t * 3) * 12 * (1 - tens) });
    fKite(c, kx, ky, 1.25, rot, { eye: true, t, col: '#f2c230', col2: '#f7d95a', tag: true });
    toon(c, dev); fSpark(c, kx - 30, ky + 110, span(lt, 0.9, 1.35), 36); fSpark(c, hand[0], hand[1], span(lt, 2.95, 3.35), 30); } }]), t);
}
function sShout(c, t) {
  const lt = t - TL.cut[1], cam = camAt([[0, 0, 0, 0], [1.35, 0, -20, 0.15]], lt);
  view(c, cam, [fSky('day'), { d: 9, live: (c, t) => { c.save(); c.translate(560, 330); c.rotate(t * 0.3); for (let i = 0; i < 16; i++) { c.rotate(TAU / 16); c.beginPath(); c.moveTo(0, 0); c.lineTo(1500, -80); c.lineTo(1500, 80); c.closePath(); c.fillStyle = i % 2 ? 'rgba(255,240,170,0.22)' : 'rgba(255,255,255,0.06)'; c.fill(); } c.restore(); } },
    F_KFAR, { d: 3, live: (c, t) => fKite(c, 860, 230, 2.0, -0.3 + Math.sin(t * 5) * 0.1, { eye: true, t, col: '#f2c230', col2: '#f7d95a' }) },
    { d: 0, live: (c, t) => toon(c, Object.assign({}, F_DEV, { x: 400, y: 600, s: 1.45, pose: 'idle', t, eyes: 'wide', mouth: 'laugh', look: [0.7, -0.7], blink: false, arms: [1.95, 0.0, -2.3, 0.0] })) }], t);
  vignette(c, 0.3, 0.3, 0.8);
}
function sJaipur(c, t) {
  const lt = t - TL.cut[2]; F_WIND = 1; const cam = camAt([[0, 300, -40, 0], [3.85, -30, -20, 0.1]], lt);
  view(c, cam, F_BASE('day').concat([{ d: 3, live: (c, t) => { [[60, 250, 0], [330, 130, 1], [620, 290, 2], [900, 170, 3], [1150, 260, 4], [1420, 140, 5], [1650, 250, 6]].forEach(([x, y, i]) => fKite(c, x + Math.sin(t * 0.9 + i) * 22, y + Math.sin(t * 1.3 + i * 2) * 14, 0.55 + (i % 3) * 0.12, Math.sin(t + i) * 0.25, { col: KCOLS[(i * 2) % 8], col2: KCOLS[(i * 2 + 5) % 8], t: t + i, tail: true })); } },
    { d: 0.7, live: (c, t) => toon(c, Object.assign({}, F_DEV, { x: 300, y: FY, s: 1.05, pose: 'idle', t, eyes: 'normal', mouth: 'smile', look: [0.7, -0.6], arms: RAISED })) }]), t);
  hud(c, 'MAKAR SANKRANTI  -  JAIPUR', 36, 40, { col: '#ffd23f', alpha: span(lt, 0.2, 0.5) * (1 - span(lt, 3.3, 3.6)) });
}
function sKite(c, t) {
  const lt = t - TL.cut[3], cam = camAt([[0, 0, 0, 0], [2.2, 0, -26, 0.4]], lt);
  view(c, cam, [fSky('day'), F_KFAR, { d: 1.6, live: (c, t) => { fKite(c, 170, 250, 0.7, 0.3, { t, calm: 0.5, col: '#e0283a', col2: '#f6efe0' }); fKite(c, 1120, 210, 0.8, -0.25, { t, calm: 0.5, col: '#2a9ad8', col2: '#f6efe0' }); } },
    { d: 0.5, live: (c, t) => fKite(c, 640, 380, 2.6, -0.1 + Math.sin(lt * 1.3) * 0.05, { eye: true, t, calm: 0.2, col: '#f2c230', col2: '#f7d95a', tag: true }) }], t);
  vignette(c, 0.3, 0.3, 0.8);
}
function sNani(c, t) {
  const lt = t - TL.cut[4]; F_WIND = 1; const cam = camAt([[0, -60, -10, 0], [2.85, 70, -20, 0.15]], lt);
  view(c, cam, F_BASE('day').concat([{ d: 0.7, live: (c, t) => {
    // a coil of kite string on the floor
    for (let i = 0; i < 4; i++) { c.beginPath(); c.ellipse(610, 642, 52 - i * 10, 14 - i * 3, 0, 0, TAU); c.strokeStyle = INK; c.lineWidth = 5; c.stroke(); c.strokeStyle = '#f6efe0'; c.lineWidth = 2.4; c.stroke(); }
    toon(c, Object.assign({}, F_NANI, { x: 330, y: FY, s: 1.12, pose: 'point', t, eyes: 'normal', mouth: Math.floor(t * 5) % 2 ? 'o' : 'line', look: [0.8, 0.2], blink: false, arms: [1.95, 0.15, 0.2, 0.3] }));
    toon(c, Object.assign({}, F_DEV, { x: 900, y: FY, s: 1.05, f: -1, pose: 'idle', t, eyes: 'normal', mouth: 'smile', look: [0.7, 0.2], blink: true })); } }]), t);
  fTint(c, 'sun', 0.35);
}
function sWind(c, t) {
  const lt = t - TL.cut[5]; F_WIND = 1; const cam = camAt([[0, 30, -20, 0.06], [2.3, -20, -10, 0.25]], lt);
  const dev = Object.assign({}, F_DEV, { x: 480, y: FY, s: 1.05, pose: 'idle', t, eyes: 'normal', mouth: 'laugh', look: [0.8, -0.2], blink: false, arms: [0.95 + Math.sin(t * 9) * 0.35, 1.05, 0.75, 0.9] });
  view(c, cam, F_BASE('day').concat([{ d: 0.7, live: (c, t) => {
    const sp = [dev.x + 66, dev.y - 128 * dev.s];
    fStr(c, 1010, 90 + Math.sin(t * 5) * 6, sp[0], sp[1], 20 + Math.sin(t * 7) * 10);
    for (let i = 0; i < 6; i++) { c.beginPath(); c.ellipse(dev.x + 30 + i * 12, 646 + (i % 2) * 6, 26 + i * 4, 8, 0.1 * i, 0, TAU); c.strokeStyle = 'rgba(20,15,28,0.5)'; c.lineWidth = 4.6; c.stroke(); c.strokeStyle = '#f6efe0'; c.lineWidth = 2; c.stroke(); }
    toon(c, dev); fSpool(c, sp[0], sp[1], 1.0 + 0.012 * lt, t * 11); } }]), t);
}
function sSun(c, t) {
  const lt = t - TL.cut[6]; F_WIND = 0.3; const cam = camAt([[0, 20, 40, 0.0], [2.15, 50, -30, 0.14]], lt);
  view(c, cam, F_BASE('sun').concat([{ d: 0.7, live: (c, t) => toon(c, Object.assign({}, F_DEV, { x: 330, y: FY, s: 1.05, pose: 'look', t, eyes: 'normal', mouth: 'line', look: [0.8, -0.8], arms: [2.1, 0.05, 0.2, 0.3] })) }]), t);
  fTint(c, 'sun', 1); glow(c, 900, 420, 360, 'rgba(255,150,70,0.18)');
  popWord(c, '5:41', 620, 250, lt, 0.25, { px: 120, col: '#ffd23f', hold: 1.5 });
  hud(c, 'SHAAM 5:41 PM', 40, 40, { col: '#ffd23f', alpha: span(lt, 0.2, 0.5) });
}
function sStill(c, t) {
  const lt = t - TL.cut[7]; F_WIND = 0; const cam = camAt([[0, -40, -20, 0.04], [1.85, 40, -10, 0.12]], lt);
  view(c, cam, F_BASE('sun').concat([{ d: 0.7, live: (c, t) => {
    [[150, 300], [430, 200], [850, 250], [1100, 340], [640, 120]].forEach(([x, y]) => { c.strokeStyle = 'rgba(20,15,28,0.5)'; c.lineWidth = 4.4; c.beginPath(); c.moveTo(x, y - 62); c.lineTo(x, -300); c.stroke(); c.strokeStyle = '#f6efe0'; c.lineWidth = 2; c.stroke(); fKite(c, x, y, 0.9, 0, { calm: 1, t, col: KCOLS[Math.floor(x) % 8], col2: '#f6efe0' }); });
    toon(c, Object.assign({}, F_DEV, { x: 560, y: FY, s: 1.05, pose: 'idle', t, eyes: 'normal', mouth: 'line', look: [0.4, -0.7], arms: [1.0, 0.8, 0.2, 0.3], blink: false })); } }]), t);
  fTint(c, 'sun', 1); darkness(c, 0.12, []);
}
function sTight(c, t) {
  const lt = t - TL.cut[8], snap = 0.55, cam = camAt([[0, 0, 0, 0], [2.1, 10, -10, 0.1]], lt); if (lt > snap && lt < snap + 0.5) { cam.x += TREM(t * 40) * 9 * (1 - (lt - snap) / 0.5); cam.y += TREM(t * 43 + 7) * 8 * (1 - (lt - snap) / 0.5); }
  view(c, cam, [fSky('dusk'), F_KFAR, { d: 0.5, live: (c, t) => {
    const taut = lt > snap, fx = 380, fy = 440, ax = fx + 80, ay = fy - 145, kx = 960, ky = 110, bx = kx, by = ky + 50, vib = taut ? Math.sin(t * 70) * 3.5 * Math.max(0, 1 - (lt - snap) / 2.3) : 0;
    fKite(c, kx, ky, 0.9, taut ? 0 : Math.sin(t * 2) * 0.12, { eye: true, t, calm: taut ? 1 : 0.3, col: '#f2c230', col2: '#f7d95a', eyeGlow: taut ? 0.3 : 0 });
    if (!taut) fStr(c, ax, ay, bx, by, 190 - lt * 120, { bow: -60 }); else fStr(c, ax, ay, bx, by, 0, { bow: vib * 3, w: 2.8 });
    fFist(c, fx, fy, 2.0, { skin: F_DEV.skin, sleeve: F_DEV.jacket });
    if (taut) { c.save(); c.globalAlpha = Math.min(1, (lt - snap) * 2.5); c.strokeStyle = '#b02a3a'; c.lineWidth = 8; c.beginPath(); c.moveTo(fx + 50, fy - 180 + 50); c.quadraticCurveTo(fx + 80, fy - 40 + 60, fx + 70, fy + 80 + 50); c.stroke(); c.restore(); } } }], t);
  fTint(c, 'dusk', 1); vignette(c, 0.45, 0.2, 0.75);
}
function sHang(c, t) {
  const lt = t - TL.cut[9]; F_WIND = 0; const cam = camAt([[0, 0, 100, 0], [1.85, 0, -30, 0.14]], lt);
  const dev = Object.assign({}, F_DEV, { x: 330, y: FY, s: 0.95, pose: 'idle', t, eyes: 'scared', mouth: 'line', look: [0.7, -0.8], blink: false, arms: RAISED }), hand = fHand(dev, dev.arms), kx = 820, ky = 190, kb = kiteBottom(kx, ky, 1.1, 0);
  view(c, cam, F_BASE('dusk').concat([{ d: 0.7, live: (c, t) => {
    fStr(c, kb[0], kb[1], hand[0], hand[1], 0, { w: 2.6, bow: Math.sin(t * 50) * 1.2 }); fKite(c, kx, ky, 1.1, 0, { eye: true, t, calm: 1, col: '#f2c230', col2: '#f7d95a', eyeGlow: 0.25 + 0.2 * Math.sin(t * 3) });
    const p = span(lt, 1.0, 1.8); if (p > 0 && p < 1) { c.save(); c.globalAlpha = 0.5 * (1 - p); c.strokeStyle = '#ffe9a8'; c.lineWidth = 3; c.beginPath(); c.arc(kx, ky - 14, 30 + p * 90, 0, TAU); c.stroke(); c.restore(); }
    toon(c, dev); } }]), t);
  fTint(c, 'dusk', 1); vignette(c, 0.35, 0.25, 0.75);
}
function sSteps(c, t) {
  const lt = t - TL.cut[10]; F_WIND = 0;
  const step = (t0, d) => ez.inout3(span(lt, t0, t0 + 0.28)) * d, px = 230 + lt * 6 + step(1.5, 95) + step(2.3, 95), n = (lt > 1.5 ? 1 : 0) + (lt > 2.3 ? 1 : 0), ph = ez.inout3(span(lt, 1.5, 1.78)) * PI * 0.5 + ez.inout3(span(lt, 2.3, 2.58)) * PI * 0.5 + n * 0;
  const cam = camAt([[0, ...aimW(0.7, 400, 400, 0.02)], [3.5, ...aimW(0.7, px + 200, 400, 0.1)]], lt);
  const dev = Object.assign({}, F_DEV, { x: px, y: FY, s: 1.1, pose: 'walk', ph: ph * 2, t, eyes: 'scared', mouth: 'pant', look: [0.7, -0.7], blink: false, sweat: true, arms: RAISED });
  const hand = fHand(dev, dev.arms), kx = 900, ky = 130, kb = kiteBottom(kx, ky, 1.1, 0);
  view(c, cam, F_BASE('dusk').concat([{ d: 0.7, live: (c, t) => {
    c.strokeStyle = 'rgba(0,0,0,0.25)'; c.lineWidth = 3; [[0, 6], [1, 3]].forEach(([i, dy]) => { c.beginPath(); c.moveTo(px - 40 - i * 14, FY + 8 + dy * 4); c.lineTo(px - 150 - i * 20, FY + 8 + dy * 4); c.stroke(); });
    fStr(c, kb[0], kb[1], hand[0], hand[1], 0, { w: 2.6, bow: Math.sin(t * 50) * 1.2 }); fKite(c, kx, ky, 1.1, 0, { eye: true, t, calm: 1, col: '#f2c230', col2: '#f7d95a', eyeGlow: 0.3 });
    c.save(); c.translate(px, FY); c.rotate(-0.16); toon(c, Object.assign({}, dev, { x: 0, y: 0 })); c.restore(); } }]), t);
  fTint(c, 'dusk', 1); vignette(c, 0.4, 0.25, 0.75);
  [[1.55, 'EK'], [2.35, 'DO']].forEach(([t0, w]) => { const [sx, sy] = toScreen(cam, 0.7, px, 290); popWord(c, w, sx, sy, lt, t0, { px: 64, col: '#ffd23f', hold: 0.6 }); });
}
function sEdge(c, t) {
  const lt = t - TL.cut[11], u = ez.inout3(span(lt, 0.25, 1.75)), cam = { x: 120 + HAND(t * 1.3) * 6, y: lerp(0, 2060, u) + HAND(t * 1.7 + 30) * 5, z: lerp(0, 0.15, u) };
  const dev = Object.assign({}, F_DEV, { x: 900, y: FY, s: 1.0, pose: 'idle', t, eyes: 'scared', mouth: 'o', look: [0.9, 0.9], blink: false, sweat: true, arms: RAISED }), hand = fHand(dev, dev.arms);
  view(c, cam, [fSky('dusk'), { d: 0.7, cache: ['fw_facade', -520, 700, 1800, 2000, fFacadeArt] }, F_ROOF,
    { d: 0.7, live: (c, t) => { fStr(c, hand[0], hand[1], 1230, -300, 0, { w: 2.6, bow: Math.sin(t * 50) * 1.2 }); toon(c, dev); } }], t);
  fTint(c, 'dusk', 1); vignette(c, 0.45, 0.25, 0.75);
}
function sFeet(c, t) {
  const lt = t - TL.cut[12], cam = camAt([[0, 0, 0, 0], [2.15, 40, -20, 0.1]], lt); cam.x += TREM(t * 25) * 5;
  const ph = (ez.inout3(span(lt, 0.4, 0.62)) + ez.inout3(span(lt, 1.0, 1.22)) + ez.inout3(span(lt, 1.6, 1.82))) * PI;
  view(c, cam, [fSky('dusk'), F_FAR, F_ROOF,
    { d: 0.7, live: (c, t) => { fStr(c, 420, 150, 1250, -300, 0, { w: 3, bow: Math.sin(t * 50) * 1.4 }); toon(c, Object.assign({}, F_DEV, { x: 300, y: 640, s: 1.7, pose: 'walk', ph, t, eyes: 'scared', mouth: 'pant', look: [0.3, 0.95], blink: false, sweat: true, arms: [2.1, 0.05, -2.2, 0.05] })); } }], t);
  fTint(c, 'dusk', 1); vignette(c, 0.5, 0.2, 0.7);
}
function sPapaRun(c, t) {
  const lt = t - TL.cut[13]; F_WIND = 0; const grabT = 1.0, ppx = lt < grabT ? lerp(-80, 700, ez.in3(span(lt, 0, grabT))) : 700, cam = camAt([[0, ...aimW(0.7, 300, 400, 0.0)], [1.0, ...aimW(0.7, 560, 400, 0.0)], [1.6, ...aimW(0.7, 690, 400, 0.08)]], lt);
  const hug = lt >= grabT, dev = Object.assign({}, F_DEV, { x: 760, y: FY, s: 1.05, pose: 'idle', t, eyes: 'scared', mouth: 'o', look: [0.8, -0.6], blink: false, sweat: true, arms: RAISED }), hand = fHand(dev, dev.arms), kb = kiteBottom(960, 140, 1.0, 0);
  view(c, cam, F_BASE('dusk').concat([{ d: 0.7, live: (c, t) => {
    fStr(c, kb[0], kb[1], hand[0], hand[1], 0, { w: 2.6, bow: Math.sin(t * 50) * 1.2 }); fKite(c, 960, 140, 1.0, 0, { eye: true, t, calm: 1, col: '#f2c230', col2: '#f7d95a', eyeGlow: 0.35 });
    toon(c, dev);
    toon(c, Object.assign({}, F_PAPA, { x: ppx, y: FY, s: 1.12, pose: hug ? 'idle' : 'run', ph: lt * 15, t, eyes: 'wide', mouth: hug ? 'grit' : 'o', look: [0.8, 0], blink: false, arms: hug ? [1.45, 0.15, 1.3, 0.2] : undefined })); } }]), t);
  fTint(c, 'dusk', 1); vignette(c, 0.35, 0.25, 0.75);
}
function sPapaFace(c, t) {
  const lt = t - TL.cut[14], cam = camAt([[0, 0, 0, 0], [1.4, 10, -10, 0.08]], lt); cam.x += TREM(t * 28) * 4; cam.y += TREM(t * 31 + 3) * 4;
  view(c, cam, F_BASE('dusk').concat([{ d: 0.7, live: (c, t) => {
    toon(c, Object.assign({}, F_DEV, { x: 930, y: FY, s: 1.35, pose: 'idle', t, eyes: 'scared', mouth: 'o', look: [-0.6, -0.6], blink: false, sweat: true, arms: [2.0, 0.1, 0.5, 0.3] }));
    toon(c, Object.assign({}, F_PAPA, { x: 480, y: FY, s: 1.85, pose: 'idle', t, skin: '#e9e2d8', eyes: 'wide', mouth: 'grit', look: [0.9, -0.5], blink: false, sweat: true, arms: [1.4, 0.2, 1.3, 0.3] })); } }]), t);
  fTint(c, 'dusk', 0.7); vignette(c, 0.55, 0.2, 0.7);
}
function sCutIt(c, t) {
  const lt = t - TL.cut[15]; F_WIND = 0; const cam = camAt([[0, ...aimW(0.7, 640, 420, 0.04)], [2.4, ...aimW(0.7, 680, 400, 0.28)]], lt); cam.x += TREM(t * 30) * 4 * span(lt, 1.2, 2.4); cam.y += TREM(t * 33 + 9) * 4 * span(lt, 1.2, 2.4);
  const dev = Object.assign({}, F_DEV, { x: 690, y: FY, s: 1.15, pose: 'idle', t, eyes: 'scared', mouth: 'wobble', look: [0.8, -0.8], blink: false, sweat: true, arms: RAISED }),
    papa = Object.assign({}, F_PAPA, { x: 615, y: FY, s: 1.18, pose: 'idle', t, skin: '#e9e2d8', eyes: 'wide', mouth: lt > 1.9 ? 'laugh' : 'grit', look: [0.8, -0.6], blink: false, sweat: true, arms: [2.0, 0.2, 1.3, 0.2] });
  const dh = fHand(dev, dev.arms), ph = fHand(papa, papa.arms), kx = 940, ky = 120, kb = kiteBottom(kx, ky, 1.0, 0), snip = (lt > 1.0 && lt < 1.8) ? 0.1 + Math.abs(Math.sin((lt - 1.0) * 9)) * 0.38 : 0.12;
  view(c, cam, F_BASE('dusk').concat([{ d: 0.7, live: (c, t) => {
    fStr(c, kb[0], kb[1], dh[0], dh[1], 0, { w: 2.8, bow: Math.sin(t * 50) * 1.2 }); fKite(c, kx, ky, 1.0, 0, { eye: true, t, calm: 1, col: '#f2c230', col2: '#f7d95a', eyeGlow: 0.4 + 0.3 * Math.sin(t * 8) });
    toon(c, dev); toon(c, papa); fScissors(c, ph[0] + 16, ph[1] - 18, 1.0, 0.55, snip);
    fSpark(c, (ph[0] + dh[0]) / 2 + 30, (ph[1] + dh[1]) / 2 - 20, span(lt, 1.35, 1.7), 40); } }]), t);
  fTint(c, 'dusk', 1); vignette(c, 0.45, 0.25, 0.75);
}
function sScare(c, t) {
  const lt = t - TL.cut[16], s = lerp(0.2, 0.92, ez.out3(span(lt, 0, 0.15))) + lt * 0.03;
  c.fillStyle = '#04070a'; c.fillRect(0, 0, W, H); glow(c, W / 2, 340, 620, 'rgba(255,170,60,0.25)');
  c.save(); shake(c, t, [TL.scare + 0.05, TL.scare + 0.2], 16, 0.4); fKiteFace(c, W / 2, 340, s, t); c.restore();
}
function sRoom(c, t) {
  const lt = t - TL.cut[17], win = { x: 760, y: 130, w: 300, h: 340 }, cam = camAt([[0, ...aimW(1.0, 560, 380, 0)], [1.5, ...aimW(1.0, 700, 350, 0.3)]], lt);
  const dev = Object.assign({}, F_DEV, { x: 330, y: 566, s: 1.05, pose: 'sit', t, eyes: 'scared', mouth: 'line', look: [0.9, -0.3], blink: false, sweat: true, arms: [2.0, 0.1, 0.5, 0.4] }), hand = fHand(dev, dev.arms, -86);
  const eyeUp = span(lt, 0.9, 1.5);
  view(c, cam, [{ d: 4, live: (c, t) => { c.fillStyle = lg(c, 0, -100, 0, 700, [[0, '#0a0e24'], [1, '#1c2248']]); c.fillRect(-500, -300, 2400, 1100); glow(c, 960, 200, 200, 'rgba(200,210,255,0.25)'); c.beginPath(); c.arc(960, 200, 34, 0, TAU); c.fillStyle = '#f4ecd2'; c.fill(); } },
    { d: 2.5, live: (c, t) => { fKite(c, 910, 300, 0.95, 0.05, { eye: true, t, calm: 1, col: '#f2c230', col2: '#e6b020', eyeGlow: 0.35 + 0.65 * eyeUp }); } },
    { d: 1.0, cache: ['fw_room', -500, -100, 1800, 760, (c) => { c.save(); c.translate(0, -300); roomWallArt(c, -500, 1800, { x: win.x, y: win.y + 300, w: win.w, h: win.h }, { wall: '#2a2340', wainscot: '#1c1830', floor: '#2a2024' }); c.restore(); }] },
    { d: 0.9, live: (c, t) => { windowGlass(c, win, 0.14); fStr(c, hand[0], hand[1], 911, 354, 6, { w: 2.6, bow: Math.sin(t * 40) * 1.5 }); } },
    { d: 0.7, live: (c, t) => { c.beginPath(); c.roundRect(150, 531, 260, 60, 14); inked(c, '#3a2a4a', 4); toon(c, dev); c.strokeStyle = '#b02a3a'; c.lineWidth = 5; c.beginPath(); c.moveTo(hand[0] - 12, hand[1] + 6); c.lineTo(hand[0] + 8, hand[1] + 2); c.stroke(); } }], t);
  darkness(c, 0.6, [{ x: 910, y: 300, r: 460, k: 0.55 }, { x: 330, y: 500, r: 320, k: 0.4 }]); vignette(c, 0.5, 0.2, 0.7);
}
const SCENES = [sHook, sShout, sJaipur, sKite, sNani, sWind, sSun, sStill, sTight, sHang, sSteps, sEdge, sFeet, sPapaRun, sPapaFace, sCutIt, sScare, sRoom];
const CUTS = [{ t: 5.4, d: 0.2, type: 'whip' }, { t: 6.75, d: 0.001 }, { t: 10.6, d: 0.001 }, { t: 12.8, d: 0.35, type: 'fade' }, { t: 15.65, d: 0.001 }, { t: 17.95, d: 0.4, type: 'fade' }, { t: 20.1, d: 0.001 }, { t: 21.95, d: 0.001 },
  { t: 24.05, d: 0.001 }, { t: 25.9, d: 0.001 }, { t: 29.4, d: 0.001 }, { t: 31.15, d: 0.001 }, { t: 33.3, d: 0.2, type: 'whip' }, { t: 34.9, d: 0.001 }, { t: 36.3, d: 0.001 }, { t: 38.7, d: 0.001 }, { t: 39.5, d: 0.4, type: 'fade' }];

function explainer(ctx, t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none'; ctx.globalCompositeOperation = 'source-over';
  composite(ctx, t, SCENES, CUTS, (c) => { c.fillStyle = '#000'; c.fillRect(0, 0, W, H); });
  if (t >= TL.scare && t < TL.scare + 0.5) { const r = rng('gl' + Math.floor(t * 30)); for (let i = 0; i < 8; i++) { const y = r() * H, h = 10 + r() * 70; ctx.drawImage(ctx.canvas, 0, y, W, h, (r() - 0.5) * 90, y, W, h); } }
  ctx.setTransform(1, 0, 0, 1, 0, 0); vignette(ctx, 0.5, 0.3, 0.85); grain(ctx, t, 0.045);
  if (t >= TL.scare && t < TL.scare + 0.15) { ctx.fillStyle = '#fff'; ctx.globalAlpha = 0.7 * (1 - span(t, TL.scare, TL.scare + 0.15)); ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
  title(ctx, t); captions(ctx, t);
  const fb = span(t, TL.D - 0.4, TL.D); if (fb > 0) { ctx.fillStyle = '#000'; ctx.globalAlpha = fb; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
}

// =================================== SOUND SCORE ===================================
// Day: soft wind and paper flutter. At 5:41 the wind DIES (silence is the scare), a low drone, a quiet heartbeat, scrapes, ONE scare.

function scoreSound(k) {
  k = gainKit(k, 1.7);
  const S = TL.scare, Q = 20.1;
  k.hiss(0, { color: 'pink', dur: Q + 0.5, filter: 'bandpass', ff: [[0, 600], [8, 900], [Q, 400]], q: 0.5, gain: 0.05, a: 1.5, hold: Q - 3, bus: 'amb' });
  for (let t = 0.3; t < 17.5; t += 0.37) k.hiss(t, { color: 'white', dur: 0.06, filter: 'highpass', ff: 3200, gain: 0.012, soft: true, pan: Math.sin(t * 3.1) * 0.6 });     // paper flutter
  k.hiss(0.9, { color: 'white', dur: 0.12, filter: 'highpass', ff: 4200, gain: 0.1 }); k.voice(0.9, { f: [[0, 2600], [0.06, 700]], dur: 0.12, gain: 0.06 });          // the cut
  k.hiss(5.4, { color: 'white', dur: 0.3, filter: 'bandpass', ff: [[0, 700], [0.3, 3200]], q: 0.8, gain: 0.1 });
  k.voice(3.0, { f: [[0, 900], [0.1, 1400]], dur: 0.12, gain: 0.04, soft: true });
  k.drone(17.9, S, { note: 'E1', gain: 0.2 }); k.drone(S + 0.3, TL.D, { note: 'F1', gain: 0.8 });
  for (let t = 24.2; t < S - 0.4; t += 0.95) { k.voice(t, { f: [[0, 80], [0.1, 42]], dur: 0.22, gain: 0.07, soft: true }); k.voice(t + 0.17, { f: [[0, 70], [0.1, 38]], dur: 0.2, gain: 0.045, soft: true }); }
  k.voice(21.95, { type: 'sine', f: [[0, 700], [0.18, 2300], [2.0, 2150]], dur: 2.1, gain: 0.012, a: 0.02, soft: true });                                  // the string sings tight
  k.play('click', 21.95, { gain: 0.45 });
  [27.4, 28.3].forEach((tt) => { k.hiss(tt, { color: 'brown', dur: 0.35, filter: 'lowpass', ff: 600, gain: 0.07, soft: true }); k.voice(tt + 0.25, { f: [[0, 90], [0.1, 44]], dur: 0.2, gain: 0.08 }); });  // feet scrape and land
  for (let t = 25.9; t < 27.2; t += 0.5) k.hiss(t, { color: 'brown', dur: 0.2, filter: 'lowpass', ff: 500, gain: 0.05, soft: true });
  k.hiss(29.5, { color: 'pink', dur: 1.6, filter: 'bandpass', ff: [[0, 1400], [1.6, 250]], q: 0.7, gain: 0.03 }); k.voice(29.5, { f: [[0, 260], [1.6, 60]], dur: 1.6, gain: 0.02, a: 0.1 });   // the drop
  for (let t = 33.35; t < 34.35; t += 0.15) k.voice(t, { f: [[0, 90], [0.08, 46]], dur: 0.14, gain: 0.06, soft: true });                                   // Papa runs
  k.voice(34.3, { f: [[0, 120], [0.12, 40]], dur: 0.25, gain: 0.12 });
  [37.0, 37.45].forEach((tt) => { k.play('click', tt, { gain: 0.5 }); k.voice(tt, { f: [[0, 3400], [0.05, 2600]], dur: 0.06, gain: 0.04 }); });
  k.voice(S - 1.2, { type: 'sawtooth', f: [[0, 120], [0.8, 190], [1.2, 140]], dur: 1.3, gain: 0.015, a: 0.3, filter: 'bandpass', ff: 700, q: 6, verb: 0.4 });
  k.play('riser', S - 1.6, { dur: 1.5, gain: 0.16 });
  k.play('stamp', S, { gain: 0.9 }); k.play('boom', S, { gain: 0.8 }); k.play('glitch', S, { gain: 0.5 });
  k.voice(S, { type: 'sawtooth', f: [[0, 700], [0.1, 2200], [0.5, 1400]], dur: 0.6, gain: 0.1, a: 0.003, filter: 'bandpass', ff: 2200, q: 1.2, verb: 0.3 });
  for (let t = 40.3; t < 41.9; t += 0.8) k.voice(t, { f: [[0, 80], [0.1, 42]], dur: 0.22, gain: 0.1, soft: true });
  SND.chord(k, 39.7, ['D3', 'F3', 'Ab3'], 0.6, 2.2);   // the Short's chord on the end card (42.2) moved under the last shot
}
