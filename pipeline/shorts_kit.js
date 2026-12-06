// ---------------- Shorts kit (Dec 2026): dog, bunk bed, charpai, palna + baby, baby monitor, lift, bus, laptop, big phone, cane chair ----------------
//   dogArt(c, x, base, s, t, o)      side-view desi dog facing right: {f, col, dark, bark 0..1, growl 0..1, wag 0..1, tailDown, sit, eyeGlow}
//   bunkBedArt(c, x, base, w, o)     hostel double-decker (front view): {upper:true|false (mattress on top), col}
//   charpaiArt(c, x, base, w)        woven village cot (front view)
//   palnaArt(c, x, base, s, t, rock) wooden baby cradle hanging from a frame, rock = swing amount
//   babyArt(c, x, y, s, t, o)        swaddled baby lying (head right): {laugh, sleep}
//   monitorArt(c, x, y, s, fn, o)    baby-monitor handset; fn(c) draws the 300x220 night-vision picture
//   nightVision(c, w, h, t)          green grain + scanlines over a camera picture
//   liftBackArt(c, o)                lift interior back wall (steel) with a big mirror rect MIRROR (filled later by reflections)
//   liftPanelArt(c, x, y, lit, t)    floor buttons 1..12 (no 13) + display
//   busArt(c, x, base, o)            old hill bus, side view facing right: {lights, ghosts 0..1, dent, stripe}
//   busSeatsArt(c, t, o)             bus interior seen down the aisle (full frame), silent passengers
//   laptopArt(c, x, base, s, fn)     open laptop, fn(c) draws the 220x140 screen
//   bigPhone(c, x, y, s, fn, o)      a phone held close, fn(c) draws the 300x560 screen
//   caneChairArt(c, x, base, s, rock) old bent-wood rocking chair (side view facing right)
//   ctaEnd(c, t, t0, q, {btn, chan})  end card: question chip + button (default SUBSCRIBE; e.g. '➕ FOLLOW KARO') + channel name + COMMENT line
function dogArt(c, x, base, s, t, o = {}) {
  const f = o.f || 1, col = o.col || '#c88a46', dark = o.dark || '#7a4e26', bark = o.bark || 0, growl = o.growl || 0, wag = o.wag == null ? 0.6 : o.wag, sit = o.sit ? 1 : 0;
  c.save(); c.translate(x, base); c.scale(s * f, s); c.lineJoin = c.lineCap = 'round';
  const low = growl * 10, hy = -128 + low * 1.6 + sit * -6 + (bark ? Math.sin(t * 22) * 3 * bark : 0), hx = 74 - growl * 4;
  // tail
  const ta = o.tailDown ? 1.1 : -0.7 + Math.sin(t * 16) * 0.45 * wag;
  c.beginPath(); c.moveTo(-66, -88 + low + sit * 26); c.quadraticCurveTo(-84, -88 + low + sit * 26 + Math.sin(ta) * 24, -96 - Math.cos(ta) * 14, -88 + low + sit * 26 + Math.sin(ta) * 52); stroke2(c, col, 13);
  // far legs
  const leg = (lx, ly, a, len, cc) => { c.beginPath(); c.moveTo(lx, ly); c.lineTo(lx + Math.sin(a) * len, ly + Math.cos(a) * len); stroke2(c, cc, 16); c.beginPath(); c.ellipse(lx + Math.sin(a) * len + 7, ly + Math.cos(a) * len, 11, 6, 0, 0, TAU); inked(c, cc, 2.5); };
  if (sit) { leg(48, -80, 0.05, 78, dark); c.beginPath(); c.ellipse(-40, -40, 46, 36, 0, 0, TAU); inked(c, dark, 3.5); }
  else { leg(-40, -70 + low, 0.12, 70 - low, dark); leg(52, -70 + low, -0.08, 70 - low, dark); }
  // body
  c.save(); c.translate(0, sit * 20); c.rotate(-sit * 0.55); c.beginPath(); c.ellipse(0, -84 + low, 74, 34, 0, 0, TAU); inked(c, col, 4); c.fillStyle = 'rgba(0,0,0,0.12)'; c.beginPath(); c.ellipse(4, -66 + low, 60, 14, 0, 0, TAU); c.fill(); c.restore();
  if (sit) { c.beginPath(); c.ellipse(-46, -30, 44, 32, 0, 0, TAU); inked(c, col, 4); leg(56, -84, 0.0, 84, col); }
  else { leg(-52, -72 + low, -0.1, 72 - low, col); leg(40, -72 + low, 0.08, 72 - low, col); }
  // neck + head
  c.beginPath(); c.moveTo(42, -100 + low + sit * -10); c.lineTo(hx - 6, hy + 14); stroke2(c, col, 34);
  c.beginPath(); c.rect(48, -108 + low * 1.2 + sit * -14, 24, 12); inked(c, '#c8302a', 2.5);
  c.beginPath(); c.arc(hx, hy, 32, 0, TAU); inked(c, col, 4);
  // snout + jaw
  const jaw = bark * 0.55 + growl * 0.12;
  c.save(); c.translate(hx + 18, hy + 10); c.rotate(jaw); c.beginPath(); c.roundRect(0, -2, 40, 14, 7); inked(c, col, 3.5); if (bark || growl) { c.fillStyle = '#f4efe4'; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(6 + i * 8, -1); c.lineTo(10 + i * 8, 6); c.lineTo(14 + i * 8, -1); c.fill(); } } c.restore();
  c.beginPath(); c.roundRect(hx + 14, hy - 10, 48, 22, 10); inked(c, col, 3.5); if (bark || growl) { c.beginPath(); c.rect(hx + 22, hy + 10, 34, 6); c.fillStyle = '#5a1a22'; c.fill(); c.fillStyle = '#f4efe4'; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(hx + 22 + i * 8, hy + 10); c.lineTo(hx + 26 + i * 8, hy + 18); c.lineTo(hx + 30 + i * 8, hy + 10); c.fill(); } }
  c.beginPath(); c.ellipse(hx + 62, hy - 4, 8, 7, 0, 0, TAU); c.fillStyle = INK; c.fill();
  if (growl) { c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.moveTo(hx + 20, hy - 16); c.lineTo(hx + 30, hy - 10); c.moveTo(hx + 32, hy - 14); c.lineTo(hx + 40, hy - 8); c.stroke(); }
  // eye
  c.beginPath(); c.ellipse(hx + 14, hy - 8, 7, 8, 0, 0, TAU); inked(c, '#fff', 2.5); c.beginPath(); c.arc(hx + 16 + (o.look ? o.look * 2 : 0), hy - 7, 4, 0, TAU); c.fillStyle = INK; c.fill();
  if (growl > 0.3) { c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.moveTo(hx + 4, hy - 20); c.lineTo(hx + 22, hy - 14); c.stroke(); }
  if (o.eyeGlow) glow(c, hx + 14, hy - 8, 22, 'rgba(255,220,120,0.9)', o.eyeGlow);
  // ear (flops back when scared)
  c.save(); c.translate(hx - 12, hy - 22); c.rotate(o.tailDown ? 0.9 : -0.2 + growl * 0.7); c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(-26, 4, -30, 34); c.quadraticCurveTo(-10, 26, 10, 6); c.closePath(); inked(c, dark, 3); c.restore();
  if (o.hurt) { c.beginPath(); c.ellipse(-30, -78, 10, 6, 0.3, 0, TAU); c.fillStyle = '#a0202a'; c.fill(); }
  c.restore();
}
function bunkBedArt(c, x, base, w, o = {}) {
  const col = o.col || '#5a6a7a'; c.lineJoin = 'round';
  [x, x + w].forEach((px) => { c.beginPath(); c.rect(px - 10, base - 420, 20, 420); inked(c, col, 3.5); });
  // lower bunk
  c.beginPath(); c.rect(x, base - 120, w, 18); inked(c, col, 3); mattressArt(c, x + 6, base - 176, w - 12, o.lowCol || '#cfc6b4');
  // upper bunk frame
  c.beginPath(); c.rect(x, base - 330, w, 18); inked(c, col, 3); c.beginPath(); c.rect(x + 8, base - 390, w * 0.45, 12); inked(c, col, 2.5);
  if (o.upper !== false) mattressArt(c, x + 6, base - 386, w - 12, o.upCol || '#b9c4d0');
  else { c.strokeStyle = '#3a4450'; c.lineWidth = 4; for (let i = 1; i < 8; i++) { c.beginPath(); c.moveTo(x + i * w / 8, base - 330); c.lineTo(x + i * w / 8, base - 314); c.stroke(); } }
  // ladder
  const lx = x + w - 54; [lx, lx + 40].forEach((px) => { c.beginPath(); c.rect(px - 4, base - 330, 8, 330); inked(c, col, 2.5); }); for (let i = 1; i < 5; i++) { c.beginPath(); c.rect(lx, base - 330 + i * 64, 40, 7); inked(c, col, 2); }
}
function charpaiArt(c, x, base, w) {
  c.lineJoin = 'round'; [x + 6, x + w - 22].forEach((lx) => { c.beginPath(); c.rect(lx, base - 70, 16, 70); inked(c, '#6a4428', 3); });
  c.beginPath(); c.rect(x, base - 86, w, 20); inked(c, '#8a5a32', 3.5); c.save(); c.beginPath(); c.rect(x + 8, base - 84, w - 16, 14); c.clip(); c.strokeStyle = 'rgba(240,220,170,0.6)'; c.lineWidth = 2; for (let i = -20; i < w; i += 12) { c.beginPath(); c.moveTo(x + i, base - 86); c.lineTo(x + i + 14, base - 66); c.stroke(); } c.restore();
}
function palnaArt(c, x, base, s, t, rock = 0) {
  c.save(); c.translate(x, base); c.scale(s, s); c.lineJoin = c.lineCap = 'round';
  [[-170, 0], [170, 0]].forEach(([px]) => { c.beginPath(); c.moveTo(px, 0); c.lineTo(px * 0.8, -360); stroke2(c, '#7a4e2a', 14); }); c.beginPath(); c.moveTo(-150, -360); c.lineTo(150, -360); stroke2(c, '#7a4e2a', 14);
  const a = Math.sin(t * 1.6) * 0.12 * rock; c.translate(0, -360); c.rotate(a);
  [-80, 80].forEach((px) => { c.beginPath(); c.moveTo(px * 0.4, 0); c.lineTo(px, 210); stroke2(c, '#a07a4a', 4); });
  c.beginPath(); c.moveTo(-120, 200); c.quadraticCurveTo(0, 290, 120, 200); c.lineTo(110, 250); c.quadraticCurveTo(0, 320, -110, 250); c.closePath(); inked(c, '#b8743a', 4);
  c.strokeStyle = 'rgba(0,0,0,0.2)'; c.lineWidth = 3; for (let i = -3; i <= 3; i++) { c.beginPath(); c.moveTo(i * 30, 214 + Math.abs(i) * -4); c.lineTo(i * 28, 262 + Math.abs(i) * -6); c.stroke(); }
  c.restore();
}
function babyArt(c, x, y, s, t, o = {}) {
  c.save(); c.translate(x, y); c.scale(s, s); c.lineJoin = c.lineCap = 'round';
  c.beginPath(); c.ellipse(-30, 0, 62, 30, 0, 0, TAU); inked(c, o.wrap || '#f2c4d6', 3.5); c.strokeStyle = 'rgba(0,0,0,0.12)'; c.lineWidth = 3; [-60, -30, 0].forEach((px) => { c.beginPath(); c.moveTo(px, -24); c.quadraticCurveTo(px + 10, 0, px, 24); c.stroke(); });
  c.beginPath(); c.arc(46, -6, 28, 0, TAU); inked(c, o.skin || '#e0b090', 3.5); c.beginPath(); c.arc(50, -30, 8, PI, TAU); c.fillStyle = '#2a1a12'; c.fill();
  if (o.sleep !== false && !o.laugh) { c.strokeStyle = INK; c.lineWidth = 3; [[42, -10], [60, -11]].forEach(([ex, ey]) => { c.beginPath(); c.arc(ex, ey, 5, 0.2, PI - 0.2); c.stroke(); }); }
  else { [[42, -10], [60, -11]].forEach(([ex, ey]) => { c.beginPath(); c.arc(ex, ey, 4, 0, TAU); c.fillStyle = INK; c.fill(); }); }
  if (o.laugh) { c.beginPath(); c.arc(52, 4, 8 + Math.abs(Math.sin(t * 9)) * 2, 0, PI); inked(c, '#5a1a22', 2.5); } else { c.beginPath(); c.arc(52, 6, 4, 0, PI); c.strokeStyle = INK; c.lineWidth = 2.5; c.stroke(); }
  c.restore();
}
function nightVision(c, w, h, t, a = 1) {
  c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = 'rgb(120,255,150)'; c.globalAlpha = a; c.fillRect(0, 0, w, h); c.restore();
  c.save(); c.globalAlpha = 0.18 * a; const R = rng('nv' + Math.floor(t * 24)); for (let i = 0; i < 260; i++) { c.fillStyle = R() < 0.5 ? '#bfffd0' : '#020a04'; c.fillRect(R() * w, R() * h, 3, 2); } c.restore();
  c.save(); c.globalAlpha = 0.18 * a; c.fillStyle = '#000'; for (let y = 0; y < h; y += 4) c.fillRect(0, y, w, 1.5); c.restore();
}
function monitorArt(c, x, y, s, fn, o = {}) {
  c.save(); c.translate(x, y); c.scale(s, s); c.lineJoin = 'round';
  c.beginPath(); c.moveTo(-60, -170); c.lineTo(-40, -230); stroke2(c, '#e8e4dc', 10);
  c.beginPath(); c.roundRect(-190, -170, 380, 330, 34); inked(c, o.col || '#f0ece4', 5); c.beginPath(); c.roundRect(-160, -140, 320, 230, 12); c.fillStyle = '#05090a'; c.fill();
  c.save(); c.beginPath(); c.rect(-150, -130, 300, 210); c.clip(); c.translate(-150, -130); fn(c); c.restore(); c.strokeStyle = INK; c.lineWidth = 4; c.strokeRect(-150, -130, 300, 210);
  [[-90, 125], [0, 125], [90, 125]].forEach(([bx, by], i) => { c.beginPath(); c.arc(bx, by, 16, 0, TAU); inked(c, i === 1 ? '#e0283a' : '#cfcac0', 3); });
  if (o.rec) { c.beginPath(); c.arc(-128, -110, 7, 0, TAU); c.fillStyle = Math.sin(o.t * 6) > 0 ? '#ff3a3a' : 'rgba(255,58,58,0.3)'; c.fill(); }
  c.restore();
}
// ---- lift ----
const MIRROR = { x: 150, y: 250, w: 420, h: 520 };
function liftBackArt(c, o = {}) {
  c.fillStyle = '#7d8590'; c.fillRect(-300, -300, 1320, 1700); c.fillStyle = 'rgba(255,255,255,0.06)'; for (let x = -300; x < 1020; x += 18) c.fillRect(x, -300, 6, 1700);
  c.strokeStyle = 'rgba(0,0,0,0.3)'; c.lineWidth = 4; [-60, 110, 610, 780].forEach((x) => { c.beginPath(); c.moveTo(x, -300); c.lineTo(x, 1400); c.stroke(); });
  c.beginPath(); c.rect(MIRROR.x - 14, MIRROR.y - 14, MIRROR.w + 28, MIRROR.h + 28); inked(c, '#a8b0ba', 4); c.fillStyle = '#2a3440'; c.fillRect(MIRROR.x, MIRROR.y, MIRROR.w, MIRROR.h);
  c.beginPath(); c.rect(-300, 920, 1320, 30); inked(c, '#b8c0c8', 3); c.fillStyle = '#3a3a40'; c.fillRect(-300, 1060, 1320, 400); c.fillStyle = 'rgba(255,255,255,0.05)'; for (let x = -300; x < 1020; x += 80) c.fillRect(x, 1060, 40, 400); c.fillStyle = INK; c.fillRect(-300, 1058, 1320, 5);
  c.fillStyle = '#e8ecef'; c.fillRect(-300, -300, 1320, 60); c.fillStyle = 'rgba(255,255,240,0.9)'; [120, 360, 600].forEach((x) => { c.beginPath(); c.roundRect(x - 70, -270, 140, 26, 10); c.fill(); });
}
function mirrorGlass(c, t, k = 1) { c.save(); c.globalAlpha = 0.22 * k; c.fillStyle = '#9fc0e0'; c.fillRect(MIRROR.x, MIRROR.y, MIRROR.w, MIRROR.h); c.globalAlpha = 0.25 * k; c.strokeStyle = '#fff'; c.lineWidth = 10; c.beginPath(); c.moveTo(MIRROR.x + 40, MIRROR.y + 140); c.lineTo(MIRROR.x + 150, MIRROR.y + 30); c.moveTo(MIRROR.x + 60, MIRROR.y + 210); c.lineTo(MIRROR.x + 220, MIRROR.y + 50); c.stroke(); c.restore(); }
function liftPanelArt(c, x, y, lit, floor, t) {
  c.save(); c.translate(x, y); c.beginPath(); c.roundRect(-46, -40, 92, 400, 10); inked(c, '#c8ced6', 3.5); c.beginPath(); c.roundRect(-34, -28, 68, 46, 6); c.fillStyle = '#100808'; c.fill(); txt(c, String(floor), 0, 8, { f: MONO(30), c: '#ff4030', a: 'center' }); glow(c, 0, -5, 30, 'rgba(255,60,40,0.4)');
  for (let i = 0; i < 12; i++) { const n = 12 - i, bx = (i % 2 ? 16 : -16), by = 40 + Math.floor(i / 2) * 50, on = lit && lit.includes(n); c.beginPath(); c.arc(bx, by, 15, 0, TAU); inked(c, on ? '#ffd166' : '#e8ecf0', 2.5); if (on) glow(c, bx, by, 22, 'rgba(255,210,100,0.7)'); txt(c, String(n), bx, by + 6, { f: MONO(14), c: '#1a1a22', a: 'center' }); }
  c.restore();
}
function liftDoorsArt(c, x0, x1, top, base, open) { const w = (x1 - x0) / 2, g = open * w; [[x0 - g, 1], [x0 + w + g, -1]].forEach(([px]) => { c.beginPath(); c.rect(px, top, w, base - top); inked(c, '#9aa2ac', 4); c.fillStyle = 'rgba(255,255,255,0.08)'; for (let i = 0; i < w; i += 14) c.fillRect(px + i, top, 5, base - top); }); }
// ---- bus ----
function busArt(c, x, base, o = {}) {
  c.save(); c.translate(x, base); c.lineJoin = c.lineCap = 'round'; const body = o.body || '#d8cfb4', L = 820;
  [130, 640].forEach((wx) => { c.beginPath(); c.arc(wx, -44, 46, 0, TAU); inked(c, '#16121a', 4); c.beginPath(); c.arc(wx, -44, 20, 0, TAU); inked(c, '#7a7a86', 3); });
  c.beginPath(); c.moveTo(0, -60); c.lineTo(0, -380); c.quadraticCurveTo(0, -410, 30, -410); c.lineTo(L - 60, -410); c.quadraticCurveTo(L, -410, L + 10, -360); c.lineTo(L + 20, -60); c.closePath(); inked(c, body, 5);
  c.fillStyle = o.stripe || '#2f7a4a'; c.fillRect(4, -200, L + 10, 40); c.fillStyle = 'rgba(0,0,0,0.15)'; c.fillRect(4, -120, L + 10, 56);
  for (let i = 0; i < 7; i++) { const wx = 40 + i * 100 + (i >= 5 ? 110 : 0); if (i === 6) continue; c.beginPath(); c.rect(wx, -370, 80, 120); inked(c, o.dark ? '#1a1e2a' : '#3a4a5a', 3.5); const lit = o.lit == null ? 0.5 : o.lit; c.fillStyle = `rgba(255,220,150,${0.35 * lit})`; c.fillRect(wx + 3, -367, 74, 114);
    if (o.ghosts) { c.save(); c.globalAlpha = o.ghosts; c.fillStyle = '#0a0810'; c.beginPath(); c.arc(wx + 40, -290, 18, 0, TAU); c.fill(); c.fillRect(wx + 18, -275, 44, 30); c.restore(); } }
  c.beginPath(); c.rect(L - 90, -370, 90, 150); inked(c, '#2a3440', 3.5); c.beginPath(); c.rect(L - 300, -370, 90, 310); inked(c, '#4a3a2a', 3.5); c.strokeStyle = 'rgba(0,0,0,0.3)'; c.lineWidth = 3; c.beginPath(); c.moveTo(L - 255, -370); c.lineTo(L - 255, -60); c.stroke();
  txt(c, 'PAHADI ROADWAYS', 400, -170, { f: TITLE_F(26), c: '#f4efe4', a: 'center' });
  if (o.dent) { c.strokeStyle = 'rgba(0,0,0,0.4)'; c.lineWidth = 4; c.beginPath(); c.moveTo(300, -110); c.lineTo(340, -90); c.lineTo(380, -120); c.stroke(); }
  c.restore();
  if (o.lights) { const hx = x + L + 14, hy = base - 110; glow(c, hx, hy, 70, 'rgba(255,240,190,0.8)', o.lights); c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = 0.22 * o.lights; c.fillStyle = lg(c, hx, hy, hx + 500, hy, [[0, 'rgba(255,240,190,0.9)'], [1, 'rgba(255,240,190,0)']]); c.beginPath(); c.moveTo(hx, hy - 10); c.lineTo(hx + 560, hy - 140); c.lineTo(hx + 560, hy + 160); c.closePath(); c.fill(); c.restore(); }
}
function busSeatsArt(c, t, o = {}) {
  c.fillStyle = '#2a2630'; c.fillRect(0, 0, W, H); c.fillStyle = '#3a3440'; c.fillRect(0, 0, W, 300); c.fillStyle = 'rgba(255,230,160,0.12)'; c.fillRect(250, 0, 220, 300);
  [[0.0, 1.0], [0.55, 0.82], [0.82, 0.68], [1.0, 0.58]].reverse().forEach(([k, sc], ri) => {
    const y = 560 + sc * 520 - 520 * 0.58;
    [-1, 1].forEach((sd) => { const cx = W / 2 + sd * (90 + 200 * sc); c.save(); c.translate(cx, y); c.scale(sc, sc); c.beginPath(); c.roundRect(-130, -200, 260, 240, 22); inked(c, '#5a3a3a', 4); c.fillStyle = 'rgba(0,0,0,0.2)'; c.fillRect(-120, -60, 240, 16);
      if (o.pax && o.pax[ri * 2 + (sd > 0 ? 1 : 0)]) { c.fillStyle = '#0c0a12'; c.beginPath(); c.arc(sd * -10, -250, 50, 0, TAU); c.fill(); c.beginPath(); c.roundRect(-80, -210, 160, 120, 30); c.fill(); }
      c.restore(); });
  });
  c.fillStyle = '#1a1620'; c.beginPath(); c.moveTo(W / 2 - 120, H); c.lineTo(W / 2 - 40, 500); c.lineTo(W / 2 + 40, 500); c.lineTo(W / 2 + 120, H); c.closePath(); c.fill();
}
function laptopArt(c, x, base, s, fn) {
  c.save(); c.translate(x, base); c.scale(s, s); c.lineJoin = 'round';
  c.beginPath(); c.moveTo(-150, 0); c.lineTo(150, 0); c.lineTo(130, -24); c.lineTo(-130, -24); c.closePath(); inked(c, '#4a4e58', 3.5);
  c.beginPath(); c.roundRect(-126, -190, 252, 166, 8); inked(c, '#2a2e36', 4); c.save(); c.beginPath(); c.rect(-112, -178, 224, 142); c.clip(); c.translate(-112, -178); fn(c); c.restore();
  c.restore();
}
function bigPhone(c, x, y, s, fn, o = {}) {
  c.save(); c.translate(x, y); c.rotate(o.rot || 0); c.scale(s, s); c.lineJoin = 'round';
  c.beginPath(); c.roundRect(-170, -310, 340, 620, 44); inked(c, '#16161e', 6); c.save(); c.beginPath(); c.roundRect(-150, -280, 300, 560, 24); c.clip(); c.translate(-150, -280); fn(c); c.restore();
  c.beginPath(); c.roundRect(-40, -300, 80, 14, 7); c.fillStyle = '#000'; c.fill();
  if (o.thumb) { c.beginPath(); c.ellipse(170, 120, 60, 40, -0.4, 0, TAU); inked(c, o.thumb, 4); }
  c.restore();
}
function caneChairArt(c, x, base, s, rock = 0, f = 1) {
  c.save(); c.translate(x, base); c.scale(s * f, s); c.rotate(rock); c.lineJoin = c.lineCap = 'round';
  c.beginPath(); c.moveTo(-110, 6); c.quadraticCurveTo(0, 40, 110, 6); stroke2(c, '#5a3418', 10);
  [[-70, 20], [70, 20]].forEach(([lx, ly]) => { c.beginPath(); c.moveTo(lx, ly); c.lineTo(lx * 0.8, -120); stroke2(c, '#6a4220', 9); });
  c.beginPath(); c.moveTo(-90, -120); c.lineTo(80, -120); stroke2(c, '#7a4a24', 12); c.beginPath(); c.moveTo(-90, -120); c.lineTo(-120, -330); stroke2(c, '#6a4220', 10); c.beginPath(); c.moveTo(-40, -120); c.lineTo(-64, -320); stroke2(c, '#6a4220', 8);
  c.beginPath(); c.moveTo(-92, -130); c.lineTo(-118, -320); c.lineTo(-62, -320); c.lineTo(-44, -130); c.closePath(); c.fillStyle = 'rgba(210,170,110,0.55)'; c.fill();
  c.strokeStyle = 'rgba(90,52,24,0.6)'; c.lineWidth = 2; for (let i = 0; i < 9; i++) { c.beginPath(); c.moveTo(-94 - i * 2.8, -140 - i * 20); c.lineTo(-44 - i * 2.2, -140 - i * 20); c.stroke(); }
  c.beginPath(); c.moveTo(-100, -200); c.quadraticCurveTo(10, -230, 70, -150); stroke2(c, '#7a4a24', 8); c.beginPath(); c.moveTo(70, -150); c.lineTo(76, -120); stroke2(c, '#7a4a24', 7);
  c.restore();
}
function ctaEnd(c, t, t0, q, o = {}) {
  const dim = span(t, t0, t0 + 0.4); c.fillStyle = `rgba(6,4,10,${0.55 * dim})`; c.fillRect(0, 0, W, H);
  const p = pop(t, t0 + 0.1, 0.45, 2); if (p > 0) { c.save(); c.translate(W / 2, 470); c.scale(p, p); const w = Math.max(420, textW(c, q, TITLE_F(34)) + 70); rr(c, -w / 2, -60, w, 120, 20); c.fillStyle = 'rgba(14,10,20,0.94)'; c.fill(); c.strokeStyle = '#ffd166'; c.lineWidth = 3; c.stroke(); txt(c, o.kick || 'TUM HOTE TO?', 0, -16, { f: MONO(18), c: '#ff4b5c', a: 'center', ls: 3 }); txt(c, q, 0, 30, { f: TITLE_F(34), c: '#fff', a: 'center' }); c.restore(); }
  const cp = inn(t, t0 + 0.6, 0.3); if (cp > 0) txt(c, '💬 COMMENT KARO', W / 2, 620, { f: CAP_F(30), c: '#fff', a: 'center', alpha: cp, st: INK, sw: 6 });
  const sp = pop(t, o.sub || t0 + 1.2, 0.45, 2.2); if (sp > 0) { c.save(); c.translate(W / 2, 720); c.scale(sp, sp); rr(c, -170, -36, 340, 72, 36); c.fillStyle = '#e0283a'; c.fill(); c.lineWidth = 4; c.strokeStyle = '#fff'; c.stroke(); txt(c, o.btn || '🔔 SUBSCRIBE KARO', 0, 12, { f: CAP_F(30), c: '#fff', a: 'center' }); c.restore(); if (o.chan) txt(c, o.chan, W / 2, 800, { f: TITLE_F(28), c: '#ffd166', a: 'center', st: INK, sw: 7, alpha: sp > 1 ? 1 : sp }); }
}
// ---- generic night sets used by several shorts ----
function hostelRoomArt(c, o = {}) {
  c.fillStyle = o.wall || '#3a4a5a'; c.fillRect(-400, -300, 1500, 1300); c.fillStyle = 'rgba(0,0,0,0.08)'; for (let y = -300; y < 1000; y += 60) c.fillRect(-400, y, 1500, 2);
  c.fillStyle = '#2a3846'; c.fillRect(-400, 760, 1500, 240); c.beginPath(); c.rect(-260, 160, 150, 200); inked(c, '#1a2230', 4); c.fillStyle = 'rgba(160,190,255,0.12)'; c.fillRect(-254, 166, 138, 188); c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.moveTo(-185, 160); c.lineTo(-185, 360); c.stroke();
  [[700, 300, '#c84a4a', 'POSTER'], [820, 420, '#4a8ac8', '']].forEach(([px, py, col]) => { c.save(); c.translate(px, py); c.rotate(0.04); c.beginPath(); c.rect(-60, -80, 120, 160); inked(c, col, 3); c.restore(); });
  c.fillStyle = '#4a3a2e'; c.fillRect(-400, 1000, 1500, 600); c.fillStyle = INK; c.fillRect(-400, 998, 1500, 5);
}
// ---- common short helpers ----
function scareFX(c, t, h) { if (t < h || t > h + 1.6) return; c.fillStyle = `rgba(160,20,30,${0.32 * (1 - span(t, h, h + 1.4))})`; c.fillRect(0, 0, W, H); if (t < h + 0.45) { const r = rng('gx' + Math.floor(t * 30)); for (let i = 0; i < 6; i++) { const y = r() * H, hh = 10 + r() * 60; c.drawImage(c.canvas, 0, y, W, hh, (r() - 0.5) * 70, y, W, hh); } } }
function flashHit(ctx, t, h) { if (t >= h && t < h + 0.12) { ctx.fillStyle = '#fff'; ctx.globalAlpha = 0.7 * (1 - span(t, h, h + 0.12)); ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; } }
function shortExplainer(ctx, t, o = {}) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none'; ctx.globalCompositeOperation = 'source-over';
  composite(ctx, t, SCENES, CUTS, (c) => { c.fillStyle = '#000'; c.fillRect(0, 0, W, H); });
  ctx.setTransform(1, 0, 0, 1, 0, 0); vignette(ctx, 0.55, 0.3, 0.75); grain(ctx, t, 0.035);
  if (TL.hit) flashHit(ctx, t, TL.hit);
  if (TL.cta) ctaEnd(ctx, t, TL.cta, o.q || 'TUM HOTE TO?', { kick: o.kick, sub: TL.sub, btn: o.btn, chan: o.chan });
  title(ctx, t); captions(ctx, t);
  const fe = span(t, TL.D - 0.35, TL.D); if (fe > 0) { ctx.fillStyle = '#000'; ctx.globalAlpha = fe; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
}
function heartSnd(k, t0, t1, iv0, ivMin, g = 1) { let t = t0, iv = iv0; while (t < t1) { k.voice(t, { f: [[0, 80], [0.1, 42]], dur: 0.22, gain: 0.22 * g }); k.voice(t + 0.17, { f: [[0, 70], [0.1, 38]], dur: 0.2, gain: 0.14 * g }); t += iv; iv = Math.max(ivMin, iv - 0.02); } }
function hitSnd(k, h) { k.play('stamp', h, { gain: 1.0 }); k.play('boom', h, { gain: 0.85 }); k.play('glitch', h, { gain: 0.5 }); k.voice(h, { type: 'sawtooth', f: [[0, 700], [0.1, 2400], [0.5, 1500]], dur: 0.6, gain: 0.09, a: 0.003, filter: 'bandpass', ff: 2200, q: 1.2, verb: 0.3 }); }
function ctaSnd(k) { if (!TL.cta) return; k.play('pop', TL.cta + 0.1, { f: 700, gain: 0.4 }); k.play('pop', TL.cta + 0.6, { f: 900, gain: 0.3 }); k.play('pop', TL.sub || TL.cta + 1.2, { f: 1100, gain: 0.45 }); SND.chord(k, TL.cta, ['D2', 'F2', 'A2', 'C3'], 0.35, TL.D - TL.cta); }
function knockSnd(k, t, g = 1) { k.voice(t, { f: [[0, 220], [0.05, 120]], dur: 0.12, gain: 0.24 * g }); k.hiss(t, { dur: 0.03, filter: 'bandpass', ff: 1800, q: 2, gain: 0.12 * g }); }
function stepSnd(k, t, g = 1, pan = 0) { k.voice(t, { f: [[0, 140], [0.04, 70]], dur: 0.08, gain: 0.12 * g, pan, soft: true }); k.hiss(t, { color: 'brown', dur: 0.05, filter: 'lowpass', ff: 700, gain: 0.08 * g, pan, soft: true }); }
function whisperSnd(k, t, d = 1.2, g = 1) { k.hiss(t, { color: 'pink', dur: d, filter: 'bandpass', ff: [[0, 2600], [d, 3400]], q: 2.5, gain: 0.05 * g, a: d * 0.3, pan: [-0.6, 0.6] }); }
function ambNight(k, t0, t1, g = 1) { k.hiss(t0, { color: 'pink', dur: t1 - t0, filter: 'bandpass', ff: 500, q: 0.6, gain: 0.016 * g, a: 1.0, bus: 'amb' }); }
function cricketsSnd(k, t0, t1, g = 1) { for (let t = t0; t < t1; t += 0.9 + (t * 7 % 0.5)) k.voice(t, { f: [[0, 'C7'], [0.05, 'E7'], [0.1, 'C7']], dur: 0.12, gain: 0.004 * g, a: 0.004, pan: (t * 3 % 2) - 1, soft: true }); }
function talkBubble(c, s2, x, y, t, t0, t1, o = {}) { if (t < t0 || t > t1 + 0.3) return; const p = pop(t, t0, 0.35, 2), a = 1 - span(t, t1, t1 + 0.3), f = CAP_F(o.px || 24), w = textW(c, s2, f) + 34; c.save(); c.globalAlpha = a; c.translate(x, y); c.scale(p, p); rr(c, -w / 2, -26, w, 52, 24); c.fillStyle = o.bg || 'rgba(255,255,255,0.95)'; c.fill(); if (o.ring) { c.strokeStyle = o.ring; c.lineWidth = 3; c.stroke(); } c.beginPath(); c.moveTo((o.tail || -1) * 14, 24); c.lineTo((o.tail || -1) * 26, 40); c.lineTo((o.tail || -1) * 2, 24); c.fill(); txt(c, s2, 0, 9, { f, c: o.col || '#16101c', a: 'center' }); c.restore(); }
function timeChip(c, s2, t, t0, t1, y = 230, col = '#ff4b5c') { const p = inn(t, t0, 0.3) * (1 - inn(t, t1, 0.3)); if (p <= 0) return; txt(c, s2, W / 2, y, { f: TITLE_F(46), c: col, a: 'center', st: INK, sw: 10, alpha: p }); }
// chat screen for bigPhone (300x560): msgs = [[t0, text, 'l'|'r', time]]
function chatUI(c, t, name, msgs, o = {}) {
  c.fillStyle = '#0b141a'; c.fillRect(0, 0, 300, 560); c.fillStyle = 'rgba(255,255,255,0.03)'; for (let i = 0; i < 30; i++) c.fillRect((i * 53) % 300, (i * 97) % 560, 8, 8);
  c.fillStyle = '#1f2c34'; c.fillRect(0, 0, 300, 70); c.beginPath(); c.arc(40, 38, 20, 0, TAU); c.fillStyle = o.dp || '#e8a040'; c.fill(); txt(c, name, 72, 34, { f: CAP_F(20), c: '#fff' }); txt(c, o.status || 'last seen today', 72, 56, { f: CAP_F(13), c: '#9ab' });
  let y = 100; msgs.forEach(([t0, s2, side, tm]) => { const p = pop(t, t0, 0.3, 2); if (p <= 0) return; const f = CAP_F(17), lines = []; let cur = ''; s2.split(' ').forEach((w) => { const tryS = cur ? cur + ' ' + w : w; if (textW(c, tryS, f) > 190) { lines.push(cur); cur = w; } else cur = tryS; }); lines.push(cur);
    const bw = Math.max(...lines.map((l) => textW(c, l, f))) + 70, bh = lines.length * 22 + 26, bx = side === 'r' ? 290 - bw : 10; c.save(); c.translate(bx + bw / 2, y + bh / 2); c.scale(p, p); c.translate(-(bx + bw / 2), -(y + bh / 2)); rr(c, bx, y, bw, bh, 12); c.fillStyle = side === 'r' ? '#005c4b' : '#202c33'; c.fill();
    lines.forEach((l, i) => txt(c, l, bx + 12, y + 24 + i * 22, { f, c: '#e9edef' })); txt(c, tm || '', bx + bw - 10, y + bh - 8, { f: CAP_F(11), c: '#9ab', a: 'right' }); c.restore(); y += bh + 12; });
  c.fillStyle = '#1f2c34'; c.fillRect(0, 510, 300, 50); rr(c, 10, 518, 230, 34, 17); c.fillStyle = '#2a3942'; c.fill(); txt(c, 'Message', 26, 541, { f: CAP_F(15), c: '#8696a0' });
}

// ---------- apartment tower, roof door padlock, ceiling, dust (added for "Upar wale flat se kadmon ki awaaz") ----------
//   APT geometry: body x 170..550, ground 1500, 10 floors of 112 → roof slab at y 380; my window = floor 10, slot 2 (centre 401, 437)
const APT = { x0: 170, x1: 550, base: 1500, fh: 112, n: 10, get top() { return this.base - this.n * this.fh; } };
function aptWin(f, i) { return [APT.x0 + 26 + i * 88, APT.base - (f - 1) * APT.fh - APT.fh + 26]; }
function apartmentArt(c, o = {}) {
  const { x0, x1, base, fh, n } = APT, top = APT.top, R = rng(o.seed || 'apt');
  c.beginPath(); c.rect(x0, top, x1 - x0, base - top + 300); inked(c, o.body || '#2e2b3e', 5);
  c.fillStyle = 'rgba(0,0,0,0.24)'; c.fillRect(x1 - 58, top, 54, base - top + 300); c.fillStyle = 'rgba(255,255,255,0.04)'; c.fillRect(x0 + 4, top, 18, base - top + 300);
  for (let f = 1; f <= n; f++) { const yb = base - (f - 1) * fh; c.fillStyle = 'rgba(0,0,0,0.3)'; c.fillRect(x0, yb - 8, x1 - x0, 8); c.fillStyle = 'rgba(255,255,255,0.05)'; c.fillRect(x0, yb - 12, x1 - x0, 4);
    for (let i = 0; i < 4; i++) { const [wx, wy] = aptWin(f, i), mine = f === n && i === 2, lit = mine ? !!o.mine : R() < (o.litP == null ? 0.22 : o.litP);
      c.beginPath(); c.rect(wx, wy, 58, 62); inked(c, lit ? (mine ? '#ffe6a8' : (R() < 0.7 ? '#e6bd78' : '#9ab4e0')) : '#12101c', 2.5);
      if (lit) { c.fillStyle = 'rgba(0,0,0,0.2)'; c.fillRect(wx + 27, wy, 3, 62); c.fillRect(wx, wy + 30, 58, 3); } else { c.fillStyle = 'rgba(120,140,200,0.08)'; c.fillRect(wx + 6, wy + 6, 14, 50); } } }
  // roof furniture: stair room (mumty) with its door, water tank on legs
  c.beginPath(); c.rect(x1 - 175, top - 150, 125, 150); inked(c, '#35313f', 4); c.beginPath(); c.rect(x1 - 175 - 8, top - 160, 141, 14); inked(c, '#403b4c', 3);
  c.beginPath(); c.rect(x1 - 142, top - 118, 56, 118); inked(c, '#3c4a44', 3); c.beginPath(); c.rect(x1 - 98, top - 64, 9, 9); inked(c, '#b0a070', 1.5);
  c.beginPath(); c.roundRect(x0 + 40, top - 158, 118, 82, 8); inked(c, '#24222e', 4); c.fillStyle = 'rgba(255,255,255,0.05)'; c.fillRect(x0 + 48, top - 150, 102, 8); [x0 + 52, x0 + 140].forEach((lx) => { c.beginPath(); c.rect(lx, top - 76, 8, 76); inked(c, '#24222e', 2); });
}
function aptParapet(c) { const { x0, x1 } = APT, top = APT.top; c.beginPath(); c.rect(x0 - 10, top - 46, x1 - x0 + 20, 46); inked(c, '#3b3749', 4); c.fillStyle = 'rgba(0,0,0,0.2)'; for (let x = x0; x < x1; x += 46) c.fillRect(x, top - 40, 3, 36); c.beginPath(); c.rect(x0 - 16, top - 54, x1 - x0 + 32, 12); inked(c, '#4a4558', 3); }
// a padlock hanging on a hasp; dust 0..1 = thick grey dust on top, swipe 0..1 = a finger line cleared through it
function padlockArt(c, x, y, s, o = {}) {
  const dust = o.dust || 0; c.save(); c.translate(x, y); c.scale(s, s); c.rotate(o.rot || 0);
  c.lineWidth = 16; c.strokeStyle = INK; c.beginPath(); c.arc(0, -40, 46, PI, 0); c.lineTo(46, 0); c.moveTo(-46, -40); c.lineTo(-46, 0); c.stroke(); c.lineWidth = 9; c.strokeStyle = '#a8a4ac'; c.stroke();
  c.beginPath(); c.roundRect(-72, -8, 144, 128, 16); inked(c, o.col || '#8a6a2e', 5); c.fillStyle = 'rgba(255,255,255,0.14)'; c.fillRect(-60, 2, 22, 106); c.fillStyle = 'rgba(0,0,0,0.18)'; c.fillRect(30, 2, 30, 106);
  c.beginPath(); c.arc(0, 46, 12, 0, TAU); c.fillStyle = INK; c.fill(); c.beginPath(); c.moveTo(-5, 52); c.lineTo(5, 52); c.lineTo(3, 82); c.lineTo(-3, 82); c.closePath(); c.fill();
  if (dust > 0) { const R = rng('dust' + (o.seed || 0)); c.save(); c.beginPath(); c.roundRect(-72, -8, 144, 128, 16); c.clip(); c.globalAlpha = dust; c.fillStyle = 'rgba(176,168,160,0.78)'; c.fillRect(-80, -10, 160, 140); for (let i = 0; i < 140; i++) { c.fillStyle = R() < 0.5 ? 'rgba(210,204,196,0.6)' : 'rgba(110,104,100,0.45)'; c.beginPath(); c.arc(-75 + R() * 150, -6 + R() * 132, 1 + R() * 3, 0, TAU); c.fill(); }
    if (o.swipe) { c.globalAlpha = 1; c.lineCap = 'round'; c.lineWidth = 26; c.strokeStyle = o.col || '#8a6a2e'; c.beginPath(); c.moveTo(-70, 30); c.lineTo(-70 + 150 * o.swipe, 40); c.stroke(); c.lineWidth = 6; c.strokeStyle = 'rgba(255,240,200,0.35)'; c.beginPath(); c.moveTo(-70, 26); c.lineTo(-70 + 150 * o.swipe, 36); c.stroke(); } c.restore();
    c.save(); c.globalAlpha = dust; c.fillStyle = 'rgba(190,184,176,0.8)'; c.beginPath(); c.arc(0, -40, 46, PI * 1.05, PI * 1.95); c.lineWidth = 6; c.strokeStyle = 'rgba(200,194,186,0.7)'; c.stroke(); c.restore(); }
  c.restore();
}
// a ceiling-fan seen from below (blades turn by rot)
function fanArt(c, x, y, s, rot) { c.save(); c.translate(x, y); c.scale(s, s); for (let i = 0; i < 3; i++) { c.save(); c.rotate(rot + i * TAU / 3); c.beginPath(); c.moveTo(20, -18); c.lineTo(250, -34); c.quadraticCurveTo(268, 0, 250, 34); c.lineTo(20, 18); c.closePath(); inked(c, '#7a7468', 4); c.fillStyle = 'rgba(0,0,0,0.15)'; c.fillRect(40, 4, 200, 10); c.restore(); } c.beginPath(); c.arc(0, 0, 46, 0, TAU); inked(c, '#8a8478', 4); c.beginPath(); c.arc(0, 0, 18, 0, TAU); inked(c, '#5a564e', 3); c.restore(); }
// the bedroom ceiling seen from the bed: plaster, a crack, a tube-light on the far wall edge
function ceilingArt(c, o = {}) { c.fillStyle = o.col || '#4a4a58'; c.fillRect(-500, -500, 1720, 2300); const R = rng('ceil'); for (let i = 0; i < 260; i++) { c.fillStyle = R() < 0.5 ? 'rgba(255,255,255,0.035)' : 'rgba(0,0,0,0.05)'; c.beginPath(); c.arc(-400 + R() * 1520, -400 + R() * 2100, 6 + R() * 26, 0, TAU); c.fill(); }
  c.strokeStyle = 'rgba(0,0,0,0.35)'; c.lineWidth = 3; c.beginPath(); c.moveTo(-60, 120); let x = -60, y = 120; for (let i = 0; i < 9; i++) { x += 40 + R() * 50; y += (R() - 0.4) * 60; c.lineTo(x, y); } c.stroke();
  c.fillStyle = 'rgba(0,0,0,0.28)'; c.fillRect(-500, 1540, 1720, 300); c.fillStyle = INK; c.fillRect(-500, 1536, 1720, 5); c.beginPath(); c.rect(220, 1560, 280, 22); inked(c, '#d8dce4', 3); }
// falling dust motes from a point (a footstep landing on the slab above)
function dustFall(c, x, y, t, t0, o = {}) { if (t < t0 || t > t0 + (o.life || 1.6)) return; const R = rng('df' + Math.round(t0 * 100)), u = (t - t0) / (o.life || 1.6), n = o.n || 26, sp = o.spread || 90;
  c.save(); for (let i = 0; i < n; i++) { const dx = (R() - 0.5) * sp, vy = 120 + R() * 260, g = 380; const px = x + dx + Math.sin(u * 6 + i) * 6, py = y + vy * u * (o.life || 1.6) + 0.5 * g * u * u; c.globalAlpha = (1 - u) * (0.5 + R() * 0.5); c.fillStyle = R() < 0.6 ? '#cfc6b8' : '#9a9284'; c.beginPath(); c.arc(px, py, 1.5 + R() * 3, 0, TAU); c.fill(); }
  const pu = span(t, t0, t0 + 0.6); if (pu < 1) { c.globalAlpha = 0.35 * (1 - pu); c.fillStyle = '#d8d0c4'; c.beginPath(); c.ellipse(x, y + 10, sp * 0.5 + 60 * pu, 18 + 30 * pu, 0, 0, TAU); c.fill(); } c.restore(); }

// ---------- school / exam pieces + a gaunt ghost face (added for "Exam mein bagal wale ladke ne answer bataye") ----------
// classroom back wall (window row, tube lights, chart, clock spot at clockXY), floor from 980
function classWallArt(c, x0, x1, o = {}) { c.fillStyle = o.wall || '#6e7a6a'; c.fillRect(x0, -400, x1 - x0, 1400); c.fillStyle = 'rgba(0,0,0,0.07)'; for (let x = x0; x < x1; x += 120) c.fillRect(x, -400, 5, 1400);
  c.fillStyle = o.dado || '#4e5a4c'; c.fillRect(x0, 740, x1 - x0, 240); c.fillStyle = INK; c.fillRect(x0, 736, x1 - x0, 6);
  (o.windows || []).forEach(([wx, wy, ww, wh]) => { c.beginPath(); c.rect(wx, wy, ww, wh); inked(c, '#c8d2d6', 5); c.fillStyle = lg(c, wx, wy, wx, wy + wh, [[0, '#a8b4bc'], [1, '#dfe6e8']]); c.fillRect(wx + 5, wy + 5, ww - 10, wh - 10); c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.moveTo(wx + ww / 2, wy); c.lineTo(wx + ww / 2, wy + wh); c.moveTo(wx, wy + wh / 2); c.lineTo(wx + ww, wy + wh / 2); c.stroke(); c.fillStyle = 'rgba(70,80,90,0.35)'; c.fillRect(wx + 5, wy + wh * 0.62, ww - 10, wh * 0.38 - 5); });
  (o.tubes || []).forEach(([tx, ty]) => { c.beginPath(); c.roundRect(tx - 90, ty, 180, 16, 6); inked(c, '#eef2ea', 3); });
  (o.charts || []).forEach(([px, py, pw, ph, col, s2]) => { c.save(); c.translate(px, py); c.rotate(0.02); c.beginPath(); c.rect(0, 0, pw, ph); inked(c, col, 3); if (s2) txt(c, s2, pw / 2, ph / 2 + 8, { f: CAP_F(18), c: '#2a2018', a: 'center' }); c.restore(); });
  c.fillStyle = o.floor || '#5a564e'; c.fillRect(x0, 980, x1 - x0, 700); c.fillStyle = INK; c.fillRect(x0, 976, x1 - x0, 5); c.strokeStyle = 'rgba(0,0,0,0.15)'; c.lineWidth = 3; for (let y = 1020; y < 1680; y += 60) { c.beginPath(); c.moveTo(x0, y); c.lineTo(x1, y); c.stroke(); } }
function blackboardArt(c, x, y, w, h, lines = []) { c.beginPath(); c.rect(x - 16, y - 16, w + 32, h + 32); inked(c, '#7a5232', 4); c.beginPath(); c.rect(x, y, w, h); inked(c, '#24443a', 3); c.fillStyle = 'rgba(255,255,255,0.06)'; for (let i = 0; i < 9; i++) { c.beginPath(); c.ellipse(x + 40 + i * w / 9, y + 40 + (i % 3) * h / 3, 70, 20, 0.3, 0, TAU); c.fill(); }
  lines.forEach(([s2, px, ly]) => txt(c, s2, x + w / 2, y + ly, { f: CAP_F(px), c: 'rgba(240,240,230,0.9)', a: 'center' })); c.beginPath(); c.rect(x - 10, y + h + 14, w + 20, 12); inked(c, '#7a5232', 3); }
// a school desk seen from the front (top at y, covers what's behind it); tag = roll/seat number chit
function frontDesk(c, x, y, w, o = {}) { c.beginPath(); c.rect(x, y, w, 22); inked(c, o.top || '#9a6a42', 4); c.beginPath(); c.rect(x + 8, y + 22, w - 16, 150); inked(c, o.col || '#7a5030', 4); c.fillStyle = 'rgba(0,0,0,0.15)'; c.fillRect(x + 8, y + 22, w - 16, 14);
  [[x + 18], [x + w - 34]].forEach(([lx]) => { c.beginPath(); c.rect(lx, y + 172, 16, 120); inked(c, '#4a3020', 3); }); if (o.tag) { c.save(); c.translate(x + w / 2, y + 80); c.rotate(-0.03); c.beginPath(); c.rect(-46, -26, 92, 52); inked(c, '#f2ecd8', 2.5); txt(c, o.tag, 0, 12, { f: TITLE_F(30), c: o.tagCol || '#2a2018', a: 'center' }); c.restore(); } }
// answer sheet lying on a desk top (seen at a slant)
function deskSheet(c, x, y, w, k = 0, o = {}) { c.save(); c.translate(x, y); c.beginPath(); c.moveTo(-w / 2 + 14, -18); c.lineTo(w / 2 - 6, -18); c.lineTo(w / 2, 4); c.lineTo(-w / 2, 4); c.closePath(); inked(c, '#f4f0e4', 2.5); c.strokeStyle = o.ink || 'rgba(30,40,110,0.75)'; c.lineWidth = 2; const n = Math.floor(5 * k); for (let i = 0; i < n; i++) { const yy = -13 + i * 3.6, xx = -w / 2 + 18; c.beginPath(); c.moveTo(xx, yy); c.lineTo(xx + (w - 40) * (0.5 + 0.5 * ((i * 37) % 10) / 10), yy); c.stroke(); } c.restore(); }
// a full-frame paper page (ruled), with a title and handwritten lines; write(c) draws on top
function paperPage(c, x, y, w, h, o = {}) { c.save(); c.translate(x, y); c.rotate(o.rot || 0); c.fillStyle = 'rgba(0,0,0,0.3)'; c.fillRect(-w / 2 + 12, -h / 2 + 14, w, h); c.beginPath(); c.rect(-w / 2, -h / 2, w, h); inked(c, o.col || '#f3eedf', 4);
  c.strokeStyle = 'rgba(90,120,190,0.35)'; c.lineWidth = 2; for (let yy = -h / 2 + 120; yy < h / 2 - 20; yy += 44) { c.beginPath(); c.moveTo(-w / 2 + 10, yy); c.lineTo(w / 2 - 10, yy); c.stroke(); } c.strokeStyle = 'rgba(200,60,60,0.4)'; c.beginPath(); c.moveTo(-w / 2 + 70, -h / 2); c.lineTo(-w / 2 + 70, h / 2); c.stroke();
  if (o.head) txt(c, o.head, 0, -h / 2 + 70, { f: TITLE_F(28), c: '#2a2a3a', a: 'center' }); if (o.write) o.write(c, w, h); c.restore(); }
// handwriting: text revealed letter by letter with a wobble; k 0..1
function handWrite(c, s2, x, y, k, o = {}) { const f = CAP_F(o.px || 30), n = Math.floor(s2.length * k); if (n <= 0) return; const R = rng('hw' + s2.length); c.save(); c.translate(x, y); c.transform(1, 0, -0.22, 1, 0, 0); let cx = 0; c.font = f; c.fillStyle = o.col || 'rgba(20,24,60,0.9)';
  for (let i = 0; i < n; i++) { const ch = s2[i], wd = c.measureText(ch).width; c.save(); c.translate(cx, (R() - 0.5) * 4); c.rotate((R() - 0.5) * 0.12); c.fillText(ch, 0, 0); c.restore(); cx += wd * (0.92 + R() * 0.12); } if (k < 1 && o.pen !== false) { c.fillStyle = o.col || '#1a1a40'; c.beginPath(); c.arc(cx + 6, -8, 4, 0, TAU); c.fill(); } c.restore(); }
// gaunt ghost face (big, front-on): sunken black eye pits with pinpoints, long dark mouth, fringe hair, collar
function gauntFace(c, x, y, s, t, o = {}) { const sk = o.skin || '#c6c8b4', hc = o.hair || '#14100e'; c.save(); c.translate(x, y); c.scale(s, s); c.lineJoin = c.lineCap = 'round';
  c.beginPath(); c.moveTo(-170, 420); c.lineTo(-120, 300); c.lineTo(120, 300); c.lineTo(170, 420); c.closePath(); inked(c, o.shirt || '#e2d8b0', 7); c.beginPath(); c.moveTo(-60, 300); c.lineTo(0, 360); c.lineTo(60, 300); inked(c, o.shirt || '#e2d8b0', 6);
  c.beginPath(); c.rect(-62, 200, 124, 110); inked(c, sk, 7); c.beginPath(); c.ellipse(0, 0, 210, 270, 0, 0, TAU); inked(c, sk, 8);
  c.fillStyle = 'rgba(40,50,40,0.22)'; [-1, 1].forEach((sd) => { c.beginPath(); c.ellipse(sd * 150, 90, 50, 110, sd * 0.2, 0, TAU); c.fill(); });
  c.beginPath(); c.moveTo(-212, -40); c.quadraticCurveTo(-220, -260, 0, -276); c.quadraticCurveTo(220, -260, 212, -40); for (let i = 0; i <= 8; i++) { const xx = 212 - i * 53, yy = -150 + (i % 2) * 40; c.lineTo(xx, yy); } c.closePath(); inked(c, hc, 7);
  [-1, 1].forEach((sd) => { c.beginPath(); c.ellipse(sd * 82, -20, 66, 80, sd * -0.15, 0, TAU); inked(c, '#050304', 6); c.fillStyle = 'rgba(30,40,30,0.5)'; c.beginPath(); c.ellipse(sd * 82, 52, 70, 22, 0, 0, PI); c.fill(); const jit = Math.sin(t * 17 + sd) * 2; c.beginPath(); c.arc(sd * 82 + jit, -24, 7, 0, TAU); c.fillStyle = '#fff'; c.fill(); glow(c, sd * 82, -24, 26, o.eyeGlow || 'rgba(255,255,255,0.7)'); });
  c.beginPath(); c.moveTo(-8, 30); c.lineTo(-18, 100); c.lineTo(10, 104); c.strokeStyle = 'rgba(0,0,0,0.35)'; c.lineWidth = 5; c.stroke();
  const mo = o.open == null ? 1 : o.open; c.beginPath(); c.ellipse(0, 175, 46, 40 + 50 * mo, 0, 0, TAU); inked(c, '#0a0406', 6); c.fillStyle = 'rgba(120,20,30,0.5)'; c.beginPath(); c.ellipse(0, 190 + 30 * mo, 26, 14 + 16 * mo, 0, 0, TAU); c.fill();
  c.strokeStyle = 'rgba(40,60,50,0.4)'; c.lineWidth = 3; [[-150, -100, -120, 10], [140, -60, 170, 60], [-60, 150, -110, 230]].forEach(([a, b, d2, e]) => { c.beginPath(); c.moveTo(a, b); c.quadraticCurveTo((a + d2) / 2 + 14, (b + e) / 2, d2, e); c.stroke(); });
  if (o.veil) { c.save(); c.beginPath(); c.moveTo(-250, 420); c.quadraticCurveTo(-290, -150, -120, -290); c.quadraticCurveTo(0, -340, 120, -290); c.quadraticCurveTo(290, -150, 250, 420); c.lineTo(190, 420); c.quadraticCurveTo(230, -120, 120, -230); c.quadraticCurveTo(0, -280, -120, -230); c.quadraticCurveTo(-230, -120, -190, 420); c.closePath(); inked(c, o.veil, 6); c.restore(); }
  if (o.burnt) { c.fillStyle = 'rgba(20,10,8,0.55)'; [[-120, -60, 70, 50], [110, 120, 80, 60], [-40, 230, 60, 30], [150, -140, 50, 40]].forEach(([a, b, rx, ry]) => { c.beginPath(); c.ellipse(a, b, rx, ry, 0.4, 0, TAU); c.fill(); }); c.strokeStyle = 'rgba(255,120,40,0.7)'; c.lineWidth = 3; [[-150, -80, -90, -30], [80, 100, 140, 150], [130, -160, 170, -110]].forEach(([a, b, d2, e]) => { c.beginPath(); c.moveTo(a, b); c.lineTo((a + d2) / 2 + 10, (b + e) / 2 - 8); c.lineTo(d2, e); c.stroke(); }); }
  if (o.ink) { c.fillStyle = 'rgba(30,30,90,0.75)'; [-1, 1].forEach((sd) => { c.beginPath(); c.moveTo(sd * 82 - 8, 60); c.quadraticCurveTo(sd * 86, 140, sd * 78, 220); c.lineTo(sd * 70, 220); c.quadraticCurveTo(sd * 74, 140, sd * 70, 60); c.fill(); }); }
  c.restore(); }

// ---------- train pieces (added for "Train mein saamne wali aunty") ----------
// sleeper-coach bay seen from the aisle: back wall with a window hole (win), upper berths, two lower berths facing each other
function coachBayArt(c, x0, x1, win, o = {}) { c.fillStyle = o.wall || '#3c5a6c'; c.fillRect(x0, -400, x1 - x0, 1500); c.fillStyle = 'rgba(0,0,0,0.08)'; for (let x = x0; x < x1; x += 60) c.fillRect(x, -400, 3, 1500);
  c.save(); c.globalCompositeOperation = 'destination-out'; c.beginPath(); c.roundRect(win.x, win.y, win.w, win.h, 18); c.fill(); c.restore(); c.beginPath(); c.roundRect(win.x - 12, win.y - 12, win.w + 24, win.h + 24, 24); c.roundRect(win.x, win.y, win.w, win.h, 18); c.fillStyle = '#6a7c88'; c.fill('evenodd'); c.strokeStyle = INK; c.lineWidth = 4; c.stroke();
  c.strokeStyle = '#8a969e'; c.lineWidth = 7; for (let i = 1; i < 5; i++) { const x = win.x + i * win.w / 5; c.beginPath(); c.moveTo(x, win.y); c.lineTo(x, win.y + win.h); c.stroke(); } c.strokeStyle = INK; c.lineWidth = 2; for (let i = 1; i < 5; i++) { const x = win.x + i * win.w / 5; c.beginPath(); c.moveTo(x - 4, win.y); c.lineTo(x - 4, win.y + win.h); c.stroke(); }
  [[x0, win.x - 40], [win.x + win.w + 40, x1]].forEach(([a, b]) => { c.beginPath(); c.rect(a, 150, b - a, 60); inked(c, '#2e5a7a', 4); c.fillStyle = 'rgba(255,255,255,0.08)'; c.fillRect(a, 156, b - a, 10); [a + 30, b - 30].forEach((cx) => { c.strokeStyle = '#9aa2a8'; c.lineWidth = 4; c.beginPath(); c.moveTo(cx, 210); c.lineTo(cx, 280); c.stroke(); }); });
  c.beginPath(); c.rect(win.x - 60, win.y + win.h + 30, win.w + 120, 26); inked(c, '#5a5048', 3); c.fillStyle = '#1e242c'; c.fillRect(x0, 1060, x1 - x0, 500); c.fillStyle = INK; c.fillRect(x0, 1056, x1 - x0, 5);
  if (o.num) { c.beginPath(); c.rect(win.x + win.w + 60, 300, 70, 46); inked(c, '#f0e8d0', 2.5); txt(c, o.num, win.x + win.w + 95, 334, { f: TITLE_F(26), c: '#2a2a3a', a: 'center' }); } }
// a lower berth seen side-on in the bay (seat top at y), facing in direction f
function berthArt(c, x, y, w, f = 1, o = {}) { c.save(); c.translate(x, y); c.scale(f, 1); c.beginPath(); c.roundRect(-w / 2, 0, w, 60, 10); inked(c, o.col || '#2e5a7a', 4); c.fillStyle = 'rgba(255,255,255,0.08)'; c.fillRect(-w / 2 + 8, 6, w - 16, 10);
  c.beginPath(); c.roundRect(-w / 2 - 10, -230, 50, 240, 12); inked(c, o.col || '#2e5a7a', 4); c.beginPath(); c.rect(-w / 2 + 10, 60, w - 20, 140); inked(c, '#3a3e46', 3); c.restore(); }
// the moving night outside a train window: poles, far lights, hills (live; speed px/s)
function trainNight(c, x0, y0, w, h, t, o = {}) { c.save(); c.beginPath(); c.rect(x0, y0, w, h); c.clip(); c.fillStyle = o.sky || '#141a2e'; c.fillRect(x0, y0, w, h); const sp = o.speed || 420;
  for (let i = 0; i < 8; i++) { const x = x0 + ((i * 140 - t * sp * 0.15) % 1120 + 1120) % 1120 - 200; c.fillStyle = '#0c1020'; c.beginPath(); c.ellipse(x, y0 + h * 0.72, 160, 60, 0, PI, 0); c.fill(); }
  for (let i = 0; i < 6; i++) { const x = x0 + ((i * 190 - t * sp * 0.4) % 1140 + 1140) % 1140 - 100; glow(c, x, y0 + h * 0.62, 20, 'rgba(255,200,120,0.8)'); }
  for (let i = 0; i < 4; i++) { const x = x0 + ((i * 300 - t * sp) % 1200 + 1200) % 1200 - 100; c.fillStyle = '#05060c'; c.fillRect(x, y0, 14, h); c.fillRect(x - 40, y0 + 20, 94, 6); } c.restore(); }
// a moving passenger train from outside (coaches with lit windows) — x scrolls with t
function trainSideArt(c, x, base, n, t, o = {}) { for (let k = 0; k < n; k++) { const cx = x + k * 560; c.beginPath(); c.roundRect(cx, base - 220, 540, 200, 14); inked(c, o.col || '#2a4a6e', 5); c.fillStyle = 'rgba(255,255,255,0.08)'; c.fillRect(cx + 8, base - 212, 524, 12);
    for (let i = 0; i < 8; i++) { const wx = cx + 30 + i * 62; c.beginPath(); c.rect(wx, base - 180, 44, 56); inked(c, (i + k) % 3 ? '#ffd890' : '#e8b860', 2.5); c.fillStyle = 'rgba(0,0,0,0.25)'; for (let b = 1; b < 4; b++) c.fillRect(wx + b * 11, base - 180, 3, 56); }
    c.fillStyle = '#d8c060'; c.fillRect(cx + 10, base - 110, 520, 8); [cx + 80, cx + 140, cx + 400, cx + 460].forEach((wx) => { c.beginPath(); c.arc(wx, base - 14, 18, 0, TAU); inked(c, '#1a1a20', 3); }); } }
// a steel tiffin / dibba (lid open 0..1), steam, scratched text on the lid
function tiffinArt(c, x, y, s, t, o = {}) { c.save(); c.translate(x, y); c.scale(s, s); c.beginPath(); c.ellipse(0, 120, 210, 46, 0, 0, TAU); c.fillStyle = 'rgba(0,0,0,0.35)'; c.fill(); c.beginPath(); c.rect(-190, -20, 380, 140); inked(c, '#b8bcc4', 5); c.fillStyle = 'rgba(255,255,255,0.35)'; c.fillRect(-170, -10, 40, 120); c.fillStyle = 'rgba(0,0,0,0.12)'; c.fillRect(100, -10, 70, 120);
  c.beginPath(); c.ellipse(0, -20, 190, 40, 0, 0, TAU); inked(c, o.open ? '#2a2420' : '#c8ccd4', 4); if (o.open) { c.beginPath(); c.ellipse(0, -14, 160, 28, 0, 0, TAU); inked(c, '#d8a050', 3); c.fillStyle = 'rgba(140,80,30,0.5)'; [[-60, -16], [40, -10], [90, -20]].forEach(([a, b]) => { c.beginPath(); c.ellipse(a, b, 22, 8, 0, 0, TAU); c.fill(); });
    for (let i = 0; i < 5; i++) { const u = (t * 0.5 + i / 5) % 1; c.save(); c.globalAlpha = 0.45 * (1 - u) * (o.steam == null ? 1 : o.steam); c.strokeStyle = '#f0f0f0'; c.lineWidth = 10; c.beginPath(); const sx = -80 + i * 40; c.moveTo(sx, -30 - u * 40); c.bezierCurveTo(sx - 30, -80 - u * 120, sx + 30, -120 - u * 160, sx, -170 - u * 200); c.stroke(); c.restore(); } }
  if (o.lid) { c.save(); c.translate(o.lid[0], o.lid[1]); c.rotate(o.lid[2] || 0); c.beginPath(); c.ellipse(0, 0, 200, 200 * (o.lid[3] || 0.9), 0, 0, TAU); inked(c, '#c4c8d0', 5); c.fillStyle = 'rgba(255,255,255,0.25)'; c.beginPath(); c.ellipse(-60, -60, 60, 30, -0.6, 0, TAU); c.fill(); if (o.scratch) { c.save(); c.rotate(-0.08); txt(c, o.scratch, 0, 12, { f: TITLE_F(30), c: 'rgba(60,60,70,0.85)', a: 'center' }); c.restore(); } if (o.reflect) o.reflect(c); c.restore(); }
  c.restore(); }

// ---------- flat corridor + food delivery pieces (added for "Raat 2 baje khana deliver hua") ----------
// apartment corridor wall seen from outside a flat: door hole (dr) and a side window hole (wn), tube light, flat number plate
function flatCorridorArt(c, x0, x1, dr, wn, o = {}) { c.fillStyle = o.wall || '#b4a486'; c.fillRect(x0, -400, x1 - x0, 1500); c.fillStyle = 'rgba(0,0,0,0.06)'; for (let y = -400; y < 1000; y += 80) c.fillRect(x0, y, x1 - x0, 3);
  c.fillStyle = o.dado || '#8a7a60'; c.fillRect(x0, 820, x1 - x0, 180); c.fillStyle = INK; c.fillRect(x0, 816, x1 - x0, 5);
  c.save(); c.globalCompositeOperation = 'destination-out'; c.fillRect(dr.x, dr.y, dr.w, dr.h); c.fillRect(wn.x, wn.y, wn.w, wn.h); c.restore();
  c.beginPath(); c.rect(dr.x - 16, dr.y - 16, dr.w + 32, dr.h + 16); c.rect(dr.x, dr.y, dr.w, dr.h); c.fillStyle = '#5a3a24'; c.fill('evenodd'); c.strokeStyle = INK; c.lineWidth = 4; c.strokeRect(dr.x - 16, dr.y - 16, dr.w + 32, dr.h + 16); c.strokeRect(dr.x, dr.y, dr.w, dr.h);
  c.beginPath(); c.rect(wn.x - 12, wn.y - 12, wn.w + 24, wn.h + 24); c.rect(wn.x, wn.y, wn.w, wn.h); c.fillStyle = '#6a6a70'; c.fill('evenodd'); c.strokeStyle = INK; c.lineWidth = 4; c.strokeRect(wn.x - 12, wn.y - 12, wn.w + 24, wn.h + 24); c.strokeStyle = '#7a7a82'; c.lineWidth = 6; for (let i = 1; i < 4; i++) { c.beginPath(); c.moveTo(wn.x + i * wn.w / 4, wn.y); c.lineTo(wn.x + i * wn.w / 4, wn.y + wn.h); c.stroke(); }
  c.beginPath(); c.rect(dr.x + dr.w + 30, dr.y + 160, 30, 40); inked(c, '#e8e2d0', 2.5); c.beginPath(); c.arc(dr.x + dr.w + 45, dr.y + 180, 8, 0, TAU); inked(c, '#c0182a', 2);
  if (o.num) { c.beginPath(); c.rect(dr.x + dr.w / 2 - 40, dr.y - 80, 80, 44); inked(c, '#e8d8a8', 3); txt(c, o.num, dr.x + dr.w / 2, dr.y - 48, { f: TITLE_F(26), c: '#2a2018', a: 'center' }); }
  c.beginPath(); c.roundRect(240, -120, 240, 18, 8); inked(c, '#f2f4ea', 3); c.fillStyle = o.floor || '#7a7468'; c.fillRect(x0, 1000, x1 - x0, 600); c.fillStyle = INK; c.fillRect(x0, 996, x1 - x0, 5); }
// insulated delivery bag + a biryani plate
function foodBagArt(c, x, y, s, o = {}) { c.save(); c.translate(x, y); c.scale(s, s); c.beginPath(); c.roundRect(-70, -80, 140, 110, 12); inked(c, o.col || '#d8501e', 4); c.fillStyle = 'rgba(255,255,255,0.15)'; c.fillRect(-60, -70, 120, 12); c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); c.moveTo(-40, -80); c.quadraticCurveTo(0, -130, 40, -80); c.stroke(); c.beginPath(); c.roundRect(-34, -40, 68, 30, 6); inked(c, '#f0e0c0', 2.5); c.restore(); }
function biryaniArt(c, x, y, s, t, o = {}) { c.save(); c.translate(x, y); c.scale(s, s); c.beginPath(); c.ellipse(0, 10, 120, 34, 0, 0, TAU); inked(c, '#e8e8ea', 4); c.beginPath(); c.ellipse(0, -4, 90, 30, 0, PI, 0); c.quadraticCurveTo(0, 18, -90, -4); inked(c, '#e8b048', 3); const R = rng('bir'); for (let i = 0; i < 26; i++) { c.fillStyle = R() < 0.5 ? '#f4e2a0' : '#c87a28'; c.beginPath(); c.ellipse(-70 + R() * 140, -26 + R() * 22, 5, 2.5, R(), 0, TAU); c.fill(); }
  if (o.steam !== false) for (let i = 0; i < 4; i++) { const u = (t * 0.6 + i / 4) % 1; c.save(); c.globalAlpha = 0.4 * (1 - u); c.strokeStyle = '#fff'; c.lineWidth = 7; c.beginPath(); const sx = -45 + i * 30; c.moveTo(sx, -30 - u * 20); c.quadraticCurveTo(sx - 20, -80 - u * 60, sx, -120 - u * 90); c.stroke(); c.restore(); } c.restore(); }
