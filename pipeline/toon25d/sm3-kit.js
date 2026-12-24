// ---------- SM3 KIT (new system, from 2026-12-26): cover frame, choice cards, short end card, saree mother, dark eyes ----------
// Put the line  // @USE sm3-kit  in story.js: build_page.py replaces it with this file.
const SM3_COVER_T = 0.2;                         // the cover is the first 0.2 s (YouTube / Instagram take the thumbnail from here)
const aimAt = (d, px, py, z = 0) => [(px - W / 2) * (1 + d), (py - H / 2) * (1 + d), z];
const talk = (t, a, b, sp = 15) => (t >= a && t <= b && Math.sin(t * sp) > -0.25 ? 'o' : 'line');
const fitF = (c, s, px, w) => TITLE_F(Math.min(px, Math.floor(px * w / textW(c, s, TITLE_F(px)))));
// o = { a: white line, b: red line, b2: optional 2nd red line, part: 1, series: 'Ghar Ka Naam', draw: (c) => scariest frame, dy }
function coverCard(c, o) {
  c.save(); c.translate(0, o.dy || 0); o.draw(c); c.restore();
  c.fillStyle = lg(c, 0, 0, 0, H, [[0, 'rgba(0,0,0,0.75)'], [0.3, 'rgba(0,0,0,0.25)'], [0.4, 'rgba(0,0,0,0)'], [0.68, 'rgba(0,0,0,0)'], [0.79, 'rgba(0,0,0,0.92)'], [1, 'rgba(0,0,0,1)']]); c.fillRect(0, 0, W, H);
  const T = (s, y, col, px) => { const f = fitF(c, s, px, 656); txt(c, s, W / 2, y, { f, c: col, a: 'center', st: '#0b0610', sw: 16 }); };
  T(o.a, 262, '#ffffff', 72); T(o.b, 344, '#ff3347', 80); if (o.b2) T(o.b2, 424, '#ff3347', 80);
  const ps = 'PART ' + o.part, pw = textW(c, ps, TITLE_F(44)) + 60; rr(c, W / 2 - pw / 2, 962, pw, 68, 13); c.fillStyle = '#e5192f'; c.fill(); txt(c, ps, W / 2, 1012, { f: TITLE_F(44), c: '#fff', a: 'center' });
  txt(c, o.series, W / 2, 1076, { f: CAP_F(36), c: '#ffd23f', a: 'center' });
}
// two big answer cards (the vote): A pops at ta, B at tb
function choiceCards(c, t, A, B, ta, tb, y = 760) {
  [[A, ta, 186, '#e0283a', 'A'], [B, tb, 534, '#2a6ad8', 'B']].forEach(([s, t0, x, col, L]) => { const p = pop(t, t0, 0.35, 2); if (p <= 0) return;
    c.save(); c.translate(x, y); c.scale(p, p); c.rotate(L === 'A' ? -0.03 : 0.03); c.shadowColor = 'rgba(0,0,0,0.7)'; c.shadowBlur = 22; rr(c, -158, -88, 316, 176, 22); c.fillStyle = col; c.fill(); c.shadowColor = 'transparent'; c.strokeStyle = '#fff'; c.lineWidth = 5; c.stroke();
    c.beginPath(); c.arc(0, -88, 30, 0, TAU); c.fillStyle = '#fff'; c.fill(); txt(c, L, 0, -76, { f: TITLE_F(34), c: col, a: 'center' });
    const ls = s.split('|'); ls.forEach((l, i) => txt(c, l, 0, (ls.length > 1 ? -4 : 20) + i * 48, { f: fitF(c, l, 40, 284), c: '#fff', a: 'center', st: INK, sw: 6 })); c.restore(); });
}
// end card: must be readable at once (it is on screen for about 2 s, under the words "Part 2, kal")
function sm3End(c, t, o) {
  const a = span(t, o.t0, o.t0 + 0.15); c.fillStyle = '#04050a'; c.fillRect(0, 0, W, H); if (o.bg) o.bg(c, t);
  c.save(); c.globalAlpha = a; txt(c, o.kicker, W / 2, 430, { f: MONO(24), c: '#ffd23f', a: 'center', ls: 3 });
  const p = 1 + 0.12 * (1 - ez.outExpo(span(t, o.t0, o.t0 + 0.3)));
  o.lines.forEach((l, i) => txt(c, l, W / 2, 530 + i * 92, { f: fitF(c, l, 76, 640), c: i === o.lines.length - 1 ? '#ff3347' : '#fff', a: 'center', st: INK, sw: 12, s: p }));
  const q = pop(t, o.t0 + 0.12, 0.3, 2), by = 560 + o.lines.length * 92; c.translate(W / 2, by); c.scale(q, q); const bw = textW(c, o.btn, TITLE_F(38)) + 70; rr(c, -bw / 2, -42, bw, 84, 42); c.fillStyle = '#e5192f'; c.fill(); txt(c, o.btn, 0, 14, { f: TITLE_F(38), c: '#fff', a: 'center' }); c.restore();
}
// an Indian mother in a saree: toon options + { saree, border, bindi:false }
function maa(c, o) {
  const s = o.s || 1, f = o.f || 1;
  toon(c, Object.assign({ jacket: o.saree || '#8e2f45', pants: o.saree || '#8e2f45', shawl: o.border || '#d9a441', skin: '#c98f66', hair: '#1a1216', hairStyle: 'bun', robe: true, bag: false }, o));
  if (o.bindi !== false && !o.sil && (o.pose || 'idle') !== 'run' && o.pose !== 'walk') { const by = o.pose === 'sit' ? 86 : 0; c.beginPath(); c.arc(o.x + s * f * 30, o.y + s * (-268 + by), 4.6 * s, 0, TAU); c.fillStyle = '#c4122a'; c.fill(); c.strokeStyle = INK; c.lineWidth = 1.2 * s; c.stroke(); }
}
// a black silhouette of any toon/maa drawing, with two faint eyes
const SM3_SIL = CM.layer(W, H);
function silhouette(c, fn, col = '#05040a', alpha = 1) { const x = SM3_SIL.getContext('2d'); x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, W, H); x.setTransform(c.getTransform()); x.lineJoin = x.lineCap = 'round'; fn(x); x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = 'source-in'; x.fillStyle = col; x.fillRect(0, 0, W, H); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = alpha; c.drawImage(SM3_SIL, 0, 0); c.restore(); }
function darkEyes(c, x, y, s, t, a = 1, col = '235,240,255') { const bl = (t % 2.9) < 0.1 ? 0.1 : 1; [-1, 1].forEach((sd) => { glow(c, x + sd * 13 * s, y, 26 * s, `rgba(${col},0.55)`, a); c.save(); c.globalAlpha = a; c.fillStyle = `rgb(${col})`; c.beginPath(); c.ellipse(x + sd * 13 * s, y, 5 * s, 6.5 * s * bl, 0, 0, TAU); c.fill(); c.restore(); }); }
function blueNight(c, a = 0.35) { c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = `rgba(70,90,170,${a})`; c.fillRect(0, 0, W, H); c.restore(); }
