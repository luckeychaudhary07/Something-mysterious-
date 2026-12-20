// ===== SOMETHING MYSTERIOUS add-ons for Horror Cinema Toon (concatenate BEFORE the story: cat sm.js story.js > full.js) =====
// Sitting that reads right (thighs level, feet forward, hips ON the seat). Seat heights in actor units (s=1):
//   chair (chairS, seat top 122):  hip [-6, 96],  fl [96, 0],  fr [116, 0]
//   bed / charpai (seat top ~140): hip [-8, 64],  fl [92, 0],  fr [112, 0]
//   berth / sofa (seat top ~130):  hip [-8, 90],  fl [98, 0],  fr [118, 0]
//   rule of thumb: hip[1] ≈ 203 - seatTop + 12, feet 95-125 forward. Never leave thighs vertical (that looks like standing).
//   At a desk: chair preset + lean 0.1-0.14 + hands on the desk top ([150..180, deskTop-12]).
const SIT = { chair: { hip: [-6, 96], fl: [96, 0], fr: [116, 0] }, bed: { hip: [-8, 64], fl: [92, 0], fr: [112, 0] }, berth: { hip: [-8, 90], fl: [98, 0], fr: [118, 0] } };
// side chair, seat top at floor-122*s; f = which way the sitter faces
function chairS(c, x, y, s, f = 1, col = '#7a5034') { tf(c, x, y, s, 0, (c) => { c.scale(f, 1); c.fillStyle = 'rgba(0,0,0,0.3)'; c.fill(EL(0, 4, 90, 12)); for (const q of [-54, 50]) taper(c, [[q, -112], [q, 0]], [11, 11], '#5a3a26'); taper(c, [[-58, -112], [-66, -300]], [13, 11], '#5a3a26'); ink(c, RR(-74, -122, 138, 22, 8), col, 4.5); ink(c, RR(-80, -300, 26, 120, 8), col, 4.5); }); }
// simple side desk (top at floor-220*s)
function deskS(c, x, y, s, col = '#9a6a42') { tf(c, x, y, s, 0, (c) => { ink(c, RR(-120, -220, 240, 22, 6), col, 4.5); taper(c, [[-100, -200], [-100, 0]], [12, 12], '#5a3a26'); taper(c, [[100, -200], [100, 0]], [12, 12], '#5a3a26'); }); }
// END CARD for the channel: question, COMMENT KARO, the FOLLOW button (pulses when "Something Mysterious" is spoken) and the channel name
function smEnd(c, t, a, q, tFollow) { const u = ao(t, a + 0.2, 0.45); if (u <= 0) return; c.save(); c.globalAlpha *= u;
  const f = T_F(42), lines = (() => { if (textW(c, q, f) < V.w - 220) return [q]; const w = q.split(' '); let best = 1, bd = 1e9; for (let i = 1; i < w.length; i++) { const d = Math.abs(textW(c, w.slice(0, i).join(' '), f) - textW(c, w.slice(i).join(' '), f)); if (d < bd) { bd = d; best = i; } } return [w.slice(0, best).join(' '), w.slice(best).join(' ')]; })(), bw = Math.max(...lines.map((l) => textW(c, l, f))) + 80, bh = 44 + lines.length * 56;
  tf(c, 960, 330, Math.min(1, (V.w - 120) / bw), 0, (c) => { ink(c, RR(-bw / 2, -bh / 2, bw, bh, 22), 'rgba(12,10,20,0.92)', 5); c.strokeStyle = C.yel; c.lineWidth = 4; c.stroke(RR(-bw / 2 + 8, -bh / 2 + 8, bw - 16, bh - 16, 18)); lines.forEach((l, i) => txt(c, l, 0, -bh / 2 + 62 + i * 56, { f, a: 'center', c: '#fff' })); });
  txt(c, '💬 COMMENT KARO', 960, 470, { f: T_F(40), a: 'center', c: '#fff', st: INK, sw: 8 });
  const p = tFollow != null && t > tFollow ? 1 + 0.12 * Math.sin((t - tFollow) * 9) * Math.exp(-(t - tFollow) * 1.2) : 1, bu = ao(t, a + 0.7, 0.4);
  const ff = T_F(54), tw = textW(c, 'FOLLOW KARO', ff), bw2 = tw + 170;
  tf(c, 960, 620, p * (0.6 + 0.4 * bu), 0, (c) => { c.globalAlpha *= bu; ink(c, RR(-bw2 / 2, -62, bw2, 124, 62), '#e0182e', 6); const px = -bw2 / 2 + 62; c.fillStyle = '#fff'; c.fillRect(px - 20, -6, 40, 12); c.fillRect(px - 6, -20, 12, 40); txt(c, 'FOLLOW KARO', px + 34 + tw / 2, 18, { f: ff, a: 'center', c: '#fff' }); });
  txt(c, 'SOMETHING MYSTERIOUS', 960, 770, { f: T_F(44), a: 'center', c: C.yel, st: INK, sw: 9 }); c.restore(); }
// SERIES end card (owner 2026-12-21): q = teaser line, cmt = "COMMENT KARO: PART 2", btn = "PART 2 KAL", no follow/subscribe
function smEndPart(c, t, a, q, cmt, btn, tFollow) { const u = ao(t, a + 0.2, 0.45); if (u <= 0) return; c.save(); c.globalAlpha *= u;
  const f = T_F(42), lines = (() => { if (textW(c, q, f) < V.w - 220) return [q]; const w = q.split(' '); let best = 1, bd = 1e9; for (let i = 1; i < w.length; i++) { const d = Math.abs(textW(c, w.slice(0, i).join(' '), f) - textW(c, w.slice(i).join(' '), f)); if (d < bd) { bd = d; best = i; } } return [w.slice(0, best).join(' '), w.slice(best).join(' ')]; })(), bw = Math.max(...lines.map((l) => textW(c, l, f))) + 80, bh = 44 + lines.length * 56;
  tf(c, 960, 330, Math.min(1, (V.w - 120) / bw), 0, (c) => { ink(c, RR(-bw / 2, -bh / 2, bw, bh, 22), 'rgba(12,10,20,0.92)', 5); c.strokeStyle = C.yel; c.lineWidth = 4; c.stroke(RR(-bw / 2 + 8, -bh / 2 + 8, bw - 16, bh - 16, 18)); lines.forEach((l, i) => txt(c, l, 0, -bh / 2 + 62 + i * 56, { f, a: 'center', c: '#fff' })); });
  txt(c, cmt, 960, 470, { f: T_F(40), a: 'center', c: '#fff', st: INK, sw: 8 });
  const p = tFollow != null && t > tFollow ? 1 + 0.12 * Math.sin((t - tFollow) * 9) * Math.exp(-(t - tFollow) * 1.2) : 1, bu = ao(t, a + 0.7, 0.4);
  const ff = T_F(54), tw = textW(c, btn, ff), bw2 = tw + 170;
  tf(c, 960, 620, p * (0.6 + 0.4 * bu), 0, (c) => { c.globalAlpha *= bu; ink(c, RR(-bw2 / 2, -62, bw2, 124, 62), '#e0182e', 6); const px = -bw2 / 2 + 62; c.fillStyle = '#fff'; c.beginPath(); c.moveTo(px - 14, -22); c.lineTo(px + 22, 0); c.lineTo(px - 14, 22); c.closePath(); c.fill(); txt(c, btn, px + 34 + tw / 2, 18, { f: ff, a: 'center', c: '#fff' }); });
  txt(c, 'SOMETHING MYSTERIOUS', 960, 770, { f: T_F(44), a: 'center', c: C.yel, st: INK, sw: 9 }); c.restore(); }

// SOUND for the channel (owner, 2026-12-07: "background bahut noisy hai, khaas kar shuru mein" -> keep it horror, not noisy).
// The atmosphere comes from the owner's SFX library (real horror beds/hits, cued in sound.json, mixed by sfxmix.py with
// ducking under the voice). In scoreSound keep only sounds that match the picture, soft: beeps <= 0.06, steps <= 0.3,
// heartbeats <= 0.35, no long hiss/noise beds, no constant drones. smBed is only a very faint low pad for a silent stretch.
function smBed(k, a, b, g = 1) { const n = b - a, fi = Math.min(4, n * 0.3); k.voice(a, { f: 'D2', dur: n, gain: 0.02 * g, a: fi, hold: Math.max(0, n - fi - 1.5) }); }

// ===== KIT GROWTH 2026-12-08: motorbike + rider poses, helmet, grin, highway (POV + side), CCTV look =====
// wide toothy grin drawn over a head made by face(c, WHO, x, y, s, t, {f}) — same x, y, s, f; u 0..1 opens it
function smGrin(c, x, y, s, f, u, o = {}) { if (u <= 0) return; tf(c, x + 10 * s * f, y, [s * f, s], 0, (c) => { const a = lerp(8, -12, u), b = lerp(34, 49, u), h = lerp(2, 20, u), y0 = 30 - u * 6; c.fillStyle = o.skin || '#b8bdb4'; c.fill(EL(21, 37, 17, 11)); const M = SV(`M${a} ${y0}Q21 ${y0 + 13} ${b} ${y0 - 3}Q${b - 5} ${y0 + 12 + h} 21 ${y0 + 13 + h}Q${a + 5} ${y0 + 12 + h} ${a} ${y0}Z`); ink(c, M, '#1c060c', 3, (c) => { c.fillStyle = o.teeth || '#e9e4cf'; const n = 9; for (let i = 0; i < n; i++) { const x0 = lerp(a, b, i / n), w = (b - a) / n; c.fill(RR(x0 + 0.5, y0 - 2, w - 1, 8 + 8 * u + (i % 2) * 1.5, 2)); c.fill(RR(x0 + 0.5, y0 + 13 + h * 0.75, w - 1, 12, 2)); } }); c.strokeStyle = 'rgba(40,20,50,0.5)'; c.lineWidth = 2.6; c.stroke(SV(`M${a - 5} ${y0 - 8}Q${a - 8} ${y0} ${a - 1} ${y0 + 7}M${b + 3} ${y0 - 11}Q${b + 5} ${y0 - 3} ${b} ${y0 + 4}`)); }); }
// side motorbike facing +x (f flips). Ground point (x, y). Seat top at -178. Rider: {...WHO, ...RIDE, x, y, s, f}; passenger: {...WHO, ...PILL, x, y, s, f}. Kurta people: use fit 'civil', sleeve 1 + over: kurtaLap(...) (a real kurta hides the thighs and looks like standing)
const RIDE = { hip: [-40, 38], lean: 0.2, fl: [30, -50], fr: [38, -50], hl: [96, -250], hr: [106, -254] }, PILL = { hip: [-124, 32], lean: 0.05, fl: [-58, -56], fr: [-50, -56], hl: [-62, -214], hr: [-52, -216] };
function bikeS(c, x, y, s, f, t, o = {}) { const spin = o.spin || 0, col = o.col || '#a8202c'; tf(c, x, y, [s * f, s], o.rot || 0, (c) => { if (!o.rot) { c.fillStyle = 'rgba(0,0,0,0.4)'; c.fill(EL(0, 6, 240, 15)); }
  const wheel = (wx) => { ink(c, EL(wx, -66, 66), '#17181f', 5); ink(c, EL(wx, -66, 46), '#3c4250', 3); ink(c, EL(wx, -66, 42), '#12131a', 0); tf(c, wx, -66, 1, spin, (c) => { c.strokeStyle = '#8f98a8'; c.lineWidth = 3; for (let i = 0; i < 10; i++) { const a = i / 10 * TAU; c.beginPath(); c.moveTo(Math.cos(a) * 10, Math.sin(a) * 10); c.lineTo(Math.cos(a) * 43, Math.sin(a) * 43); c.stroke(); } }); ink(c, EL(wx, -66, 13), '#9aa3b2', 4); };
  wheel(-152); wheel(152); taper(c, [[-152, -66], [-40, -86]], [8, 10], '#5a6272', 4, 0); taper(c, [[-140, -84], [-112, -160]], [7, 7], '#9aa3b2', 4, 0); taper(c, [[152, -66], [98, -226]], [8, 10], '#aab3c0', 4, 0);
  ink(c, RR(-52, -140, 112, 88, 14), '#4a5160', 5, (c) => { c.fillStyle = '#6a7384'; for (let i = 0; i < 5; i++) c.fillRect(-10, -132 + i * 14, 62, 6); }); ink(c, EL(-26, -76, 25), '#7a8496', 4.5); taper(c, [[20, -58], [-60, -46], [-196, -62]], [7, 9, 12], '#b7bfcb', 4.5);
  ink(c, SV('M-222-96Q-206-150-138-152Q-104-146-92-116L-108-112Q-136-136-168-128Q-198-118-208-90Z'), col, 4.5); ink(c, SV('M96-128Q124-152 166-142Q206-130 218-98L208-92Q176-122 146-124Q118-124 100-116Z'), col, 4.5);
  ink(c, SV('M-196-176Q-188-194-160-190L4-178L16-150L-60-142L-170-154Q-196-160-196-176Z'), '#231f28', 5, (c) => { c.fillStyle = 'rgba(255,255,255,0.12)'; c.fillRect(-190, -186, 200, 8); }); ink(c, SV('M-60-150L8-152L-6-112L-52-116Z'), col, 4.5);
  ink(c, SV('M-2-158Q0-208 48-212Q96-212 104-180Q98-150 60-146L10-146Z'), col, 5, (c) => { c.fillStyle = 'rgba(255,255,255,0.28)'; c.fill(SV('M16-190Q40-206 78-202Q60-192 24-184Z')); c.fillStyle = '#f0d9a0'; c.fillRect(10, -172, 80, 7); });
  taper(c, [[100, -222], [98, -250], [70, -262]], [6, 6, 8], '#2a2c36', 4, 0); taper(c, [[104, -244], [92, -300]], [3, 3], '#9aa3b2', 3, 0); ink(c, EL(88, -312, 15, 18), '#2a2c36', 4); ink(c, EL(84, -312, 8, 13), '#9fc4dc', 0);
  ink(c, EL(124, -206, 23, 25), '#2a2c36', 5); ink(c, SV('M128-230Q148-206 128-182Z'), o.lit === 0 ? '#8890a0' : '#fff3c0', 4); ink(c, RR(-226, -158, 18, 20, 5), '#e02a2a', 4);
  if (o.lit !== 0) { glow(c, 138, -206, 120, 'rgba(255,236,170,0.8)'); beam(c, 138, -206, 0.1, o.len || 760, 0.17, 'rgba(255,240,180,0.5)'); glow(c, -218, -148, 60, 'rgba(255,40,30,0.7)'); } if (o.stand) taper(c, [[-20, -56], [-52, 0]], [5, 5], '#5a6272', 4, 0); }); }
// helmet: pass as over: helmet({lean, head, hip}) with the same values as the actor
const helmet = (p = {}, col = '#e8a020') => (c) => { const L = p.lean || 0, [hx, hy] = p.hip || [0, 0], ca = Math.cos(L), sa = Math.sin(L), X = hx + 8 * ca + 160 * sa, Y = -203 + hy + 8 * sa - 160 * ca; tf(c, X, Y, 1, L * 0.55 + (p.head || 0), (c) => tf(c, 2, -62, 1, 0, (c) => { c.strokeStyle = INK; c.lineWidth = 5; c.stroke(SV('M-38 0Q-30 44 6 60')); ink(c, SV('M-62 14C-70-64-26-96 14-90C54-84 66-50 60-26Q34-40-8-36C-28-32-32-14-34 18Q-50 26-62 14Z'), col, 5, (c) => { c.fillStyle = 'rgba(255,255,255,0.35)'; c.fill(SV('M-30-60Q-6-84 24-78Q0-70-18-50Z')); c.fillStyle = 'rgba(8,12,40,0.16)'; c.fill(SV('M-80-40L-44-40L-40 40L-80 40Z')); }); ink(c, SV('M6-38Q36-46 66-30L70-20Q40-34 8-28Z'), '#23242e', 4); })); };
// cloth of a kurta over the lap for seated kurta people (body space). hip + knee points
const kurtaLap = (hip, kx, ky, col = '#f2efe4') => (c) => { const x = hip[0], y = -203 + hip[1]; ink(c, SV(`M${x - 42} ${y - 12}Q${x + 10} ${y - 30} ${kx + 6} ${ky - 26}Q${kx + 30} ${ky - 4} ${kx + 16} ${ky + 34}L${kx - 22} ${ky + 30}Q${x + 10} ${y + 40} ${x - 44} ${y + 34}Z`), col, 4.5, (c) => { c.fillStyle = 'rgba(8,12,40,0.15)'; c.fillRect(x - 60, y + 14, 220, 60); }); };
// first-person highway. d = metres driven; o.man(c, scale) is drawn standing at o.mz metres ahead on the right (o.mx = side), o.km sign text, o.kmh needle
const PZ = (z, X = 0) => [960 + X * 1250 / z, 420 + 1500 / z, 2125 / z / 490];
function roadPOV(c, t, d, o = {}) { const e = cached('rpSky', X0, Y0, X1, 900, (c) => { nightSky(c, { moon: [760, 60, 70], seed: 'rp' }); hillsA(c, 400, 46, '#141a38', 'rph'); }); c.drawImage(e.L, e.x0, e.y0, e.w, e.h); c.fillStyle = lg(c, 0, 420, 0, 1371, [[0, '#141830'], [1, '#262a3c']]); c.fillRect(V.x, 420, V.w, 960);
  c.fillStyle = lg(c, 0, 420, 0, 1371, [[0, '#23263a'], [0.4, '#3a3d4e'], [1, '#4a4d5c']]); c.beginPath(); let p = PZ(200, -1.5); c.moveTo(p[0], p[1]); p = PZ(200, 1.5); c.lineTo(p[0], p[1]); p = PZ(1.5, 1.5); c.lineTo(p[0], p[1]); p = PZ(1.5, -1.5); c.lineTo(p[0], p[1]); c.fill();
  const strip = (X, w, z0, z1, col) => { const a = PZ(z0, X - w), b = PZ(z0, X + w), q = PZ(z1, X + w), r = PZ(z1, X - w); c.fillStyle = col; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.lineTo(q[0], q[1]); c.lineTo(r[0], r[1]); c.fill(); };
  for (const X of [-1.38, 1.38]) strip(X, 0.03, 1.5, 160, 'rgba(240,240,230,0.7)'); for (let i = 0; i < 16; i++) { const z = i * 9 - (d % 9); if (z + 4 < 1.5) continue; strip(0, 0.045, Math.max(1.5, z), z + 4, 'rgba(250,240,200,0.85)'); }
  const tr = cached('rpTree', 0, 0, 720, 900, (c) => deadTree(c, 360, 890, 640, '#0c1024', 'rpt')), L = []; for (let i = 0; i < 12; i++) { const z = i * 11 - (d % 11) + 3, k = Math.floor(d / 11) + i; if (z < 2.6) continue; L.push([z, () => { const [x, y, s] = PZ(z, (k % 2 ? 1 : -1) * (2.5 + (k * 7 % 5) * 0.3)); const h = s * 1500; c.drawImage(tr.L, x - h * 0.4, y - h, h * 0.8, h); }]); if (k % 3 === 0) L.push([z + 0.1, () => { const [x, y, s] = PZ(z, 1.75); ink(c, RR(x - 16 * s, y - 130 * s, 32 * s, 130 * s, 6 * s), '#e8e4d8', 3 * Math.min(1.4, s)); c.fillStyle = '#d03030'; c.fillRect(x - 14 * s, y - 100 * s, 28 * s, 18 * s); }]); }
  if (o.man && o.mz > 1.7) L.push([o.mz, () => { const [x, y, s] = PZ(o.mz, o.mx == null ? 1.5 : o.mx); glow(c, x, y - 260 * s, 420 * s, 'rgba(200,215,255,0.35)'); o.man(c, x, y, s); }]); if (o.km && o.mz + 2.2 > 1.9) L.push([o.mz + 2.2, () => { const [x, y, s] = PZ(o.mz + 2.2, o.kx || 1.8); tf(c, x, y, s, 0, (c) => { ink(c, SV('M-70 0L-70-150Q-70-215 0-215Q70-215 70-150L70 0Z'), '#f0ecdc', 5); c.fillStyle = '#e0b020'; c.fill(SV('M-67-140Q-66-212 0-212Q66-212 67-140Z')); txt(c, o.km, 0, -70, { f: T_F(62), a: 'center', c: INK }); txt(c, 'KM', 0, -22, { f: T_F(36), a: 'center', c: INK }); }); }]);
  L.sort((a, b) => b[0] - a[0]).forEach((q) => q[1]()); mist(c, t, 450, 60, 0.32, 'rp'); darkness(c, o.dark == null ? 0.78 : o.dark, [].concat(o.man && o.mz > 1.7 ? [{ x: PZ(o.mz, o.mx == null ? 1.5 : o.mx)[0], y: PZ(o.mz, 0)[1] - 250 * PZ(o.mz)[2], r: 160 + 620 * PZ(o.mz)[2], k: 0.95 }] : [], [{ x: 1000, y: 700, r: 640, k: 0.95 }, { x: 960, y: 1050, r: 560, k: 0.8 }]), '4,5,22');
  if (o.bar !== 0) { const j = TR(t * 14) * 3, st = Math.sin(t * 0.8) * 0.012; tf(c, 960, 1290 + j, 1, st, (c) => { taper(c, [[-440, -10], [-250, -60], [0, -40], [250, -60], [440, -10]], [17, 15, 15, 15, 17], '#2a2c36', 5); for (const q of [-1, 1]) { taper(c, [[q * 300, -54], [q * 330, -230]], [6, 6], '#8890a0', 4, 0); ink(c, EL(q * 340, -268, 62, 46), '#1b1d26', 6); ink(c, EL(q * 340, -268, 50, 35), '#26365a', 0, (c) => { c.fillStyle = 'rgba(255,255,255,0.14)'; c.fill(SV(`M${q * 340 - 40}-300L${q * 340 - 10}-300L${q * 340 - 34}-230L${q * 340 - 60}-230Z`)); }); taper(c, [[q * 470, 130], [q * 392, 0]], [46, 36], o.slv || '#3a5a3c', 6); ink(c, RR(q * 372 - 46, -52, 92, 70, 30), o.hand || '#b87c50', 5); for (let i = 0; i < 3; i++) { c.strokeStyle = 'rgba(16,19,31,0.6)'; c.lineWidth = 3.5; c.beginPath(); c.moveTo(q * 372 - 22 + i * 22, -50); c.lineTo(q * 372 - 22 + i * 22, -14); c.stroke(); } } }); } }
// speedometer close-up
function speedo(c, x, y, r, v) { glow(c, x, y, r * 2, 'rgba(90,200,255,0.25)'); ink(c, EL(x, y, r), '#10141f', r * 0.06); c.strokeStyle = '#c9d6e6'; for (let i = 0; i <= 14; i++) { const a = PI * 0.78 + i / 14 * PI * 1.44; c.lineWidth = i % 2 ? r * 0.015 : r * 0.03; c.strokeStyle = i > 10 ? C.red : '#c9d6e6'; c.beginPath(); c.moveTo(x + Math.cos(a) * r * 0.9, y + Math.sin(a) * r * 0.9); c.lineTo(x + Math.cos(a) * r * 0.78, y + Math.sin(a) * r * 0.78); c.stroke(); if (i % 2 === 0) txt(c, String(i * 10), x + Math.cos(a) * r * 0.62, y + Math.sin(a) * r * 0.62, { f: T_F(r * 0.13), a: 'center', b: 'middle', c: i > 10 ? C.red : '#e9f2ff' }); } const a = PI * 0.78 + v / 140 * PI * 1.44; taper(c, [[x, y], [x + Math.cos(a) * r * 0.74, y + Math.sin(a) * r * 0.74]], [r * 0.035, r * 0.012], C.red, 3, 0); ink(c, EL(x, y, r * 0.08), '#2a3040', 4); txt(c, 'km/h', x, y + r * 0.42, { f: T_F(r * 0.12), a: 'center', c: '#8aa0b8' }); }
// side view of a night highway; off scrolls it (px). live(c) draws on the road (wheels / feet at y 930). back(c) = roadside people (feet about y 850)
function highwayS(c, t, cm, off, live, o = {}) { const rep = (w, k, f) => { const s = ((off * k) % w + w) % w; for (let x = X0 - w; x < X1 + w; x += w) f(x - s, Math.floor((off * k) / w) + Math.round((x - X0) / w)); }; view(c, cm, [LAY('hsky', 8, (c) => nightSky(c)), LAY('hh1', 5, (c) => hillsA(c, 590, 90, '#1c2446', 'hh1')), { d: 3, live: (c) => { const tr = cached('rpTree', 0, 0, 720, 900, (c) => deadTree(c, 360, 890, 640, '#0c1024', 'rpt')); rep(520, 0.3, (x, i) => { const h = 700 + (((i * 37) % 4 + 4) % 4) * 60; c.drawImage(tr.L, x, 800 - h, h * 0.8, h); }); } },
  { d: 1, live: (c) => { c.fillStyle = lg(c, 0, 780, 0, Y1, [[0, '#1a1e38'], [1, '#0a0b18']]); c.fillRect(X0, 780, X1 - X0, Y1 - 780); c.fillStyle = lg(c, 0, 850, 0, 1080, [[0, '#33364a'], [1, '#262838']]); c.fillRect(X0, 850, X1 - X0, 230); c.fillStyle = 'rgba(240,240,230,0.6)'; c.fillRect(X0, 862, X1 - X0, 6); c.fillRect(X0, 1062, X1 - X0, 8); c.fillStyle = 'rgba(250,240,200,0.75)'; rep(260, 1, (x) => c.fillRect(x, 975, 130, 10)); rep(760, 1, (x) => { taper(c, [[x, 846], [x, 772]], [9, 9], '#e8e4d8', 4, 0); c.fillStyle = '#d03030'; c.fillRect(x - 8, 786, 16, 14); }); c.strokeStyle = '#11142a'; c.lineWidth = 6; rep(90, 1, (x, i) => { c.beginPath(); c.moveTo(x, 1120); c.lineTo(x + 10 - (i % 3) * 8, 1084 - (i % 4) * 8); c.moveTo(x + 40, 1180); c.lineTo(x + 52, 1140); c.stroke(); }); if (o.back) o.back(c); } }, { d: 0.6, live }], t); }
// CCTV look over anything already drawn (full frame or clipped): grey-green picture, scan lines, time stamp
function cctv(c, t, o = {}) { const x = o.x == null ? V.x : o.x, y = o.y == null ? V.y : o.y, w = o.w || V.w, h = o.h || V.h, k = o.k || 1; c.save(); c.globalCompositeOperation = 'color'; c.fillStyle = o.tint || '#4a6a5c'; c.fillRect(x, y, w, h); c.globalCompositeOperation = 'source-over'; c.fillStyle = 'rgba(0,8,6,0.16)'; for (let i = 0; i < h; i += 8 * k) c.fillRect(x, y + i, w, 3 * k); const by = y + ((t * 190 * k) % (h + 160 * k)) - 80 * k; c.fillStyle = 'rgba(210,255,230,0.05)'; c.fillRect(x, by, w, 80 * k); c.fillStyle = rg(c, x + w / 2, y + h / 2, Math.min(w, h) * 0.42, Math.max(w, h) * 0.62, [[0, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,0.6)']]); c.fillRect(x, y, w, h); if (o.ts) { if (t % 1 < 0.6) { c.fillStyle = C.red; c.fill(EL(x + 56 * k, y + (o.ty || 70) * k, 12 * k)); } txt(c, 'REC', x + 80 * k, y + (o.ty || 70) * k, { f: MONO(30 * k), b: 'middle', c: '#eafff2' }); txt(c, o.ts, x + w - 40 * k, y + (o.ty || 70) * k, { f: MONO(30 * k), a: 'right', b: 'middle', c: '#eafff2' }); } c.restore(); }
// fade people in/out as ONE picture (plain globalAlpha on an actor shows every overlapping limb): fadeDraw(c, alpha, (c) => actor(c, ...))
const LFD = CM.layer(PW, PH);
// blur px = soft background person (never set c.filter around an actor: every stroke is filtered and rendering takes minutes)
function fadeDraw(c, a, fn, blur = 0) { if (a <= 0.01) return; if (a >= 0.99 && !blur) return fn(c); const x = LFD.getContext('2d'); x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; x.filter = 'none'; x.clearRect(0, 0, PW, PH); x.save(); x.lineJoin = x.lineCap = 'round'; x.setTransform(c.getTransform()); fn(x); x.restore(); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha *= a; if (blur) c.filter = `blur(${blur}px)`; c.drawImage(LFD, 0, 0); c.restore(); }

// ===== KIT GROWTH 2026-12-09: single bed with a sleeper, big phone in hand + chat/voice-note UI, school children seen from behind, torch, eyeless child face, curtain =====
// single bed, sleeper lying with the head at the left. (x, y) = floor centre. o: ex, talk, col, up 0..1 (far arm rises straight up), eyes
function bedOne(c, x, y, s, t, who, o = {}) { tf(c, x, y, s, 0, (c) => { const b = Math.sin(t * 2) * 4, q = o.col || '#3f6f96'; c.fillStyle = 'rgba(0,0,0,0.35)'; c.fill(EL(0, 6, 350, 16)); ink(c, RR(-366, -300, 40, 300, 10), '#6a4228', 6); ink(c, RR(326, -200, 34, 200, 8), '#6a4228', 6); ink(c, RR(-340, -122, 680, 66, 8), '#8a5a34', 6); ink(c, RR(-330, -180, 660, 64, 18), '#e6dcc8', 5); if (o.empty) return; ink(c, SV('M-318-178Q-330-232-262-234Q-176-236-180-178Z'), '#f4f1e6', 5);
  if (o.up > 0.01) { const a = lerp(0.1, -PI / 2 + 0.06, o.up), sx = -108, sy = -226, ex = sx + Math.cos(a) * 80, ey = sy + Math.sin(a) * 80, wx = ex + Math.cos(a) * 78, wy = ey + Math.sin(a) * 78; taper(c, [[sx, sy], [ex, ey], [wx, wy]], [20, 16, 12], who.top || '#888'); tf(c, wx, wy, 1.1, a, (c) => { for (const [k, l] of [[-0.45, 22], [-0.15, 28], [0.15, 27], [0.45, 20]]) taper(c, [[8, 0], [8 + Math.cos(k) * l, Math.sin(k) * l]], [6.5, 5], who.skin, 3.6, 0); ink(c, SV('M-6-11Q10-16 20-8Q26 2 18 11Q6 16-6 10Z'), who.skin, 4.2); }); }
  tf(c, -232, -238, 1.08, -1.36 + (o.hd || 0), (c) => head(c, { t, ...who, ex: o.ex || 'sleep', exo: o.exo, talk: o.talk, look: o.look, sweat: o.sweat, blink: false })); taper(c, [[-186, -216], [-158, -206]], [16, 22], who.top || '#888', 4.5, 0);
  ink(c, SV(`M-166-112Q-182 ${-244 - b} -122 ${-250 - b}Q60 ${-268 - b} 230-232Q300-246 326-196L332-104Q80-90-166-112Z`), q, 5, (c) => { c.fillStyle = 'rgba(8,12,40,0.16)'; c.fillRect(-190, -150, 540, 60); c.fillStyle = 'rgba(255,240,200,0.28)'; for (let i = 0; i < 8; i++) c.fillRect(-120 + i * 58, -262, 16, 170); }); }); }
// big phone in a hand. Screen = 320 x 640 around (0, 0); ui(c) draws inside it. o: skin, slv, hand (0 = no hand), off (dark screen)
function phoneBig(c, x, y, s, r, ui, o = {}) { tf(c, x, y, s, r, (c) => { const sk = o.skin || '#c98d5e'; if (o.hand !== 0) { taper(c, [[230, 640], [120, 330]], [104, 86], o.slv || '#888', 7); ink(c, SV('M-60 190Q-40 60 120 40Q236 60 226 240Q210 400 90 410Q-50 400-60 190Z'), sk, 6); } if (!o.off) glow(c, 0, 0, 620, o.glow || 'rgba(140,170,255,0.4)'); ink(c, RR(-176, -344, 352, 688, 44), '#14161f', 7); c.save(); c.clip(RR(-160, -322, 320, 644, 30)); c.fillStyle = o.off ? '#07080d' : '#121629'; c.fillRect(-160, -322, 320, 644); if (ui) ui(c); if (o.off) { c.fillStyle = 'rgba(160,180,220,0.1)'; c.fill(SV('M-160-100L60-322L150-322L-160 60Z')); } c.restore(); c.fillStyle = '#05060a'; c.fill(EL(0, -304, 8)); if (o.hand !== 0) { for (let i = 0; i < 4; i++) taper(c, [[-196 + i * 2, 30 + i * 62], [-158, 34 + i * 62]], [25, 21], sk, 5, 0.06); taper(c, [[214, 190], [196, 60], [160 - (o.tap || 0) * 60, 0 - (o.tap || 0) * 20]], [38, 30, 22], sk, 6, 0.08); } }); }
// sound-wave bars; p 0..1 = played part
function waveBars(c, x, y, w, h, n, t, p, col = '#fff', dim = 'rgba(255,255,255,0.35)') { const r = rng('wb' + n); for (let i = 0; i < n; i++) { const q = (0.25 + 0.75 * r()) * (0.5 + 0.5 * Math.sin(i / n * PI)), hh = h * q * (i / n < p && p < 1 ? 0.75 + 0.35 * Math.sin(t * 16 + i * 1.3) : 1) + 5; c.fillStyle = i / n < p ? col : dim; c.fill(RR(x + i * w / n, y - hh / 2, w / n * 0.56, hh, 3)); } }
// chat screen for phoneBig: name, avatar head, rows [{me, y, p, time, a}]
function chatUI(c, t, who, name, rows) { c.fillStyle = lg(c, 0, -322, 0, 322, [[0, '#1b1c3a'], [1, '#101226']]); c.fillRect(-160, -322, 320, 644); c.fillStyle = '#2c2a5c'; c.fillRect(-160, -322, 320, 108); c.save(); c.clip(EL(-112, -254, 30)); c.fillStyle = '#c9b48a'; c.fillRect(-150, -290, 80, 80); tf(c, -114, -248, 0.46, 0, (c) => head(c, { ...who, ex: 'smile', blink: false })); c.restore(); txt(c, name, -70, -246, { f: T_F(30), c: '#fff' }); for (const q of rows) { const a = q.a == null ? 1 : q.a; if (a <= 0) continue; const x0 = q.me ? -90 : -146, w = 236; c.save(); c.globalAlpha *= a; c.translate(0, (1 - a) * 30); if (q.hot) glow(c, x0 + w / 2, q.y, 190, 'rgba(255,60,70,0.55)', 0.75 + 0.25 * Math.sin(t * 6)); ink(c, RR(x0, q.y - 48, w, 96, 20), q.me ? (q.hot ? '#b0283e' : '#5a49b8') : '#33375c', 3.5); ink(c, EL(x0 + 34, q.y - 8, 20), '#fff', 0); c.fillStyle = q.me ? '#5a2a6a' : '#33375c'; if (q.p > 0 && q.p < 1) { c.fillRect(x0 + 27, q.y - 17, 5, 18); c.fillRect(x0 + 36, q.y - 17, 5, 18); } else c.fill(SV(`M${x0 + 28} ${q.y - 18}L${x0 + 46} ${q.y - 8}L${x0 + 28} ${q.y + 2}Z`)); waveBars(c, x0 + 64, q.y - 8, 158, 42, 22, t, q.p || 0); txt(c, q.time, x0 + w - 14, q.y + 36, { f: N_F(19), a: 'right', c: '#e9e6ff' }); c.restore(); } }
// child face with empty eye sockets, seen from the front, centred on the head. o: girl, skin, open 0..1 (mouth)
function blankFace(c, o = {}) { const sk = o.skin || '#b9c4b8', hr = o.hair || '#15121a'; if (o.girl) for (const q of [-1, 1]) { ink(c, SV(`M${q * 44}-6Q${q * 86} 0 ${q * 76} 66Q${q * 60} 74 ${q * 50} 40Z`), hr, 4.5); ink(c, SV(`M${q * 46}-10L${q * 74}-26L${q * 70} 2ZM${q * 46}-10L${q * 66} 16L${q * 44} 14Z`), '#b02434', 3.5); } for (const q of [-1, 1]) ink(c, EL(q * 50, 6, 10, 14), sk, 4); ink(c, SV('M0-58C-58-58-56 8-46 28C-36 52-16 60 0 60C16 60 36 52 46 28C56 8 58-58 0-58Z'), sk, 4.5, (c) => { c.fillStyle = 'rgba(30,24,70,0.22)'; c.fill(SV('M-70-70L-18-70C-40-10-30 40-4 70L-70 70Z')); }); for (const q of [-1, 1]) { c.fillStyle = 'rgba(50,30,70,0.45)'; c.fill(EL(q * 21, 2, 18, 21)); c.fillStyle = '#040207'; c.fill(EL(q * 21, 2, 14, 17)); c.strokeStyle = 'rgba(40,24,56,0.35)'; c.lineWidth = 2; c.stroke(SV(`M${q * 14} 22Q${q * 17} 32 ${q * 13} 42M${q * 28} 22Q${q * 32} 30 ${q * 28} 38`)); } const m = o.open || 0; ink(c, EL(0, 38 + m * 3, 9 + m * 4, 2 + m * 13), '#12040a', 2.5); c.fillStyle = 'rgba(40,24,40,0.6)'; c.fill(EL(-4, 22, 2, 3)); c.fill(EL(4, 22, 2, 3)); ink(c, SV(o.girl ? 'M-52 6C-60-50-30-74 0-74C30-74 60-50 52 6C46-22 26-40 0-46C-26-40-46-22-52 6Z' : 'M-52-2C-60-50-30-74 0-72C34-76 60-46 52-2C46-18 40-26 34-30L22-20L10-32L-4-18L-16-32L-30-22C-40-24-46-14-52-2Z'), hr, 4.5); }
// the back of the same child's head
function backHead(c, o = {}) { const hr = o.hair || '#15121a', sk = o.skin || '#b9c4b8'; for (const q of [-1, 1]) ink(c, EL(q * 50, 6, 10, 14), sk, 4); ink(c, SV('M0 58C-40 56-60 20-54-16C-50-58-24-74 0-74C24-74 50-58 54-16C60 20 40 56 0 58Z'), hr, 4.5, (c) => { c.strokeStyle = 'rgba(150,160,210,0.25)'; c.lineWidth = 4; c.stroke(SV('M-30-44Q0-64 30-44M0-40Q-4 0 0 50')); }); if (o.girl) for (const q of [-1, 1]) { ink(c, SV(`M${q * 34} 10Q${q * 66} 30 ${q * 52} 96Q${q * 38} 102 ${q * 30} 60Z`), hr, 4.5); ink(c, SV(`M${q * 40} 28L${q * 66} 14L${q * 64} 42ZM${q * 40} 28L${q * 22} 16L${q * 22} 42Z`), '#b02434', 3.5); } }
// a row of school children SITTING on a bench, seen from behind. (x, y) = middle of the seat plank. kids: [{dx, girl, turn 0..1 (only the head turns right round), hand 0..1 (arm goes up), open}]
function benchRow(c, x, y, s, t, kids, o = {}) { const w = o.w || 620; tf(c, x, y, s, 0, (c) => { ink(c, RR(-w / 2 - 10, -120, w + 20, 18, 4), '#6a4a34', 4.5); c.fillStyle = 'rgba(0,0,0,0.4)'; c.fill(EL(0, 150, w * 0.56, 16)); for (const q of [-1, 1]) ink(c, RR(q * (w / 2 - 30) - 12, 10, 24, 138, 3), '#4a3226', 4.5); for (const k of kids) for (const q of [-1, 1]) { taper(c, [[k.dx + q * 24, 20], [k.dx + q * 22, 116]], [15, 11], k.girl ? '#c9cfd2' : '#9aa69c', 4.5, 0.2); ink(c, RR(k.dx + q * 22 - 15, 112, 30, 26, 8), '#1c1a22', 4); } ink(c, RR(-w / 2, 0, w, 24, 5), '#8a6242', 5, (c) => { c.fillStyle = 'rgba(0,0,0,0.2)'; c.fillRect(-w / 2, 14, w, 12); });
  kids.forEach((k, i) => tf(c, k.dx, 0, 1, 0, (c) => { const b = Math.sin(t * 1.2 + i) * 1.2, top = k.girl ? '#c4d0dc' : '#cfd8dc', u = k.turn || 0; ink(c, k.girl ? SV('M-46-30Q-70 4-62 14Q0 26 62 14Q70 4 46-30Z') : SV('M-42-30Q-54 0-46 12Q0 20 46 12Q54 0 42-30Z'), '#34466e', 4.5); const ha = k.hand || 0; const arm = (q, h) => { const sx = q * 46, [ex, ey, wx, wy] = ik(sx, -122, h > 0.02 ? lerp(q * 52, q * 66, h) : q * 50, lerp(-30, -268, h), 72, 70, q); taper(c, [[sx, -122], [ex, ey], [wx, wy]], [16, 13, 10], '#b9c4b8'); taper(c, [[sx, -122], [lerp(sx, ex, 0.6), lerp(-122, ey, 0.6)]], [20, 18], top); if (h > 0.5) { for (const z of [-9, -3, 4, 10]) taper(c, [[wx + z, wy - 4], [wx + z * 1.4, wy - 30 + Math.abs(z)]], [5, 4], '#b9c4b8', 3.4, 0); } ink(c, EL(wx, wy, 13), '#b9c4b8', 4); }; arm(-1, 0); if (ha < 0.05) arm(1, 0); ink(c, SV(`M-44 ${-128 - b}Q-40 ${-146 - b}-14 ${-148 - b}L14 ${-148 - b}Q40 ${-146 - b} 44 ${-128 - b}L44-18Q0-8-44-18Z`), top, 4.5, (c) => { c.fillStyle = 'rgba(20,26,70,0.2)'; c.fillRect(-60, -160, 40, 160); c.strokeStyle = 'rgba(20,26,70,0.22)'; c.lineWidth = 3; c.stroke(SV('M0-140L0-20')); }); if (ha >= 0.05) arm(1, ha); taper(c, [[0, -146 - b], [0, -166 - b]], [14, 14], '#a3aea4', 4.5, 0); const fr = u > 0.5, sx = Math.max(0.14, Math.abs(Math.cos(u * PI))); tf(c, 0, -216 - b, [sx * 1.04, 1.04], (k.tilt || 0), (c) => (fr ? blankFace : backHead)(c, k)); })); }); }
const torch = (c, x, y, r) => tf(c, x, y, 1, r, (c) => { ink(c, RR(-30, -9, 54, 18, 5), '#39404e', 4); ink(c, SV('M22-11L44-18L44 18L22 11Z'), '#d8b040', 4); ink(c, EL(45, 0, 5, 17), '#fffbe0', 3); });
// a pleated curtain between x0 and x1 (u 1 = closed, 0 = pulled to the left side)
function curtainS(c, t, x0, x1, y0, y1, u, col = '#5a7a6a', kn = 0) { const w = lerp(120, x1 - x0, u), n = 11; for (let i = 0; i < n; i++) { const a = x0 + w * i / n, b = x0 + w * (i + 1) / n + 2, sw = Math.sin(t * 1.1 + i * 0.6) * 6 + kn * Math.sin(i * 2 + t * 50) * 10; ink(c, SV(`M${a} ${y0}L${b} ${y0}L${b + sw} ${y1}Q${(a + b) / 2 + sw} ${y1 + 16} ${a + sw} ${y1}Z`), i % 2 ? col : mix(col, '#0a1020', 0.18), 4.5, (c) => { c.fillStyle = 'rgba(255,255,255,0.06)'; c.fillRect(a + (b - a) * 0.6, y0, (b - a) * 0.25, y1 - y0); }); } }

// ============ KIT SERIES 1 "PAANCHVI ROTI" 2026-12-13 ============
// cast (kept for the whole series)
const AMAN = { fit: 'civil', sleeve: 1, top: '#3f86b8', bottom: '#2e3a52', skin: '#c88a5c', hair: '#1c1416', hs: 'short', seed: 31, shoe: '#2a2a2a' };
const DAADI = { fit: 'saree', top: '#9a6a4a', bottom: '#e8e2d2', border: '#8a3a3a', skin: '#b87c54', hair: '#e6e6ea', hs: 'bun', fem: 1, wr: 1, pallu: 1, seed: 32, shoe: '#6a4228' };
const BAABA = { fit: 'kurta', top: '#e2762a', bottom: '#e2762a', skin: '#a86c44', hair: '#cfcac0', hs: 'long', beard: 1, wr: 1, seed: 33 };
const KAMLA = { fit: 'saree', top: '#e9ece8', bottom: '#dfe4e6', border: '#c9d0cc', skin: '#b4c0b2', hair: '#0e0b12', hs: 'long', fem: 1, seed: 34, shoe: '#b4c0b2', blink: false, iris: '#f2f6f0' };
const BALAK = { fit: 'kurta', top: '#d8d4c6', bottom: '#a8a496', skin: '#aab5a8', hair: '#101015', hs: 'short', seed: 35, hds: 1.16, blink: false, iris: '#f2f6f0' };
const PRETA = { fit: 'kurta', top: '#aab5a8', bottom: '#e9e6da', skin: '#aab5a8', hair: '#101015', hs: 'long', beard: 1, wr: 1, seed: 36, blink: false, iris: '#f2f6f0', bags: 1, shoe: '#aab5a8' };
// village kitchen wall + floor (shelf line y 330, floor y 826)
function rasoiArt(c) {
  c.fillStyle = lg(c, 0, Y0, 0, 826, [[0, '#2e1f1c'], [1, '#6a4634']]); c.fillRect(X0, Y0, X1 - X0, 1260);
  const r = rng('rs'); for (let i = 0; i < 18; i++) { c.fillStyle = `rgba(20,8,6,${0.06 + r() * 0.1})`; c.fill(EL(X0 + r() * (X1 - X0), Y0 + r() * 1000, 50 + r() * 110, 24 + r() * 60)); }
  ink(c, RR(1160, 110, 220, 270, 6), '#0a1030', 7, (c) => { c.fillStyle = lg(c, 0, 110, 0, 380, [[0, '#0a1030'], [1, '#2c3a76']]); c.fillRect(1160, 110, 220, 270); c.fillStyle = '#eee6cc'; c.fill(EL(1290, 190, 28)); });
  c.strokeStyle = INK; c.lineWidth = 7; for (const x of [1215, 1270, 1325]) { c.beginPath(); c.moveTo(x, 110); c.lineTo(x, 380); c.stroke(); }
  ink(c, RR(540, 330, 440, 20, 4), '#4a2e22', 5);
  for (const [x, h, w] of [[590, 120, 70], [700, 90, 80], [820, 140, 64], [910, 100, 56]]) ink(c, SV(`M${x} 330L${x + w} 330Q${x + w + 10} ${330 - h * 0.6} ${x + w * 0.8} ${330 - h}L${x + w * 0.2} ${330 - h}Q${x - 10} ${330 - h * 0.6} ${x} 330Z`), '#b8863a', 4.5, (c) => { c.fillStyle = 'rgba(255,240,180,0.35)'; c.fillRect(x + w * 0.2, 330 - h + 8, 8, h - 20); });
  ink(c, RR(X0, 800, X1 - X0, 28, 0), '#3a261c', 5);
  floorArt(c, 826, '#5a4030', '#1a100c', 'rgba(0,0,0,0.2)');
}
// room with a charpai-height wooden floor (for the cellar episode) and a small window
function kothiArt(c) {
  c.fillStyle = lg(c, 0, Y0, 0, 826, [[0, '#222438'], [1, '#54506e']]); c.fillRect(X0, Y0, X1 - X0, 1260);
  const r = rng('kt'); for (let i = 0; i < 14; i++) { c.fillStyle = `rgba(10,8,30,${0.06 + r() * 0.1})`; c.fill(EL(X0 + r() * (X1 - X0), Y0 + r() * 1000, 60 + r() * 120, 30 + r() * 60)); }
  ink(c, RR(1130, 90, 240, 300, 6), '#0a1030', 7, (c) => { c.fillStyle = lg(c, 0, 90, 0, 390, [[0, '#0a1030'], [1, '#34427a']]); c.fillRect(1130, 90, 240, 300); c.fillStyle = '#eee6cc'; c.fill(EL(1250, 180, 30)); });
  c.strokeStyle = INK; c.lineWidth = 7; c.beginPath(); c.moveTo(1250, 90); c.lineTo(1250, 390); c.moveTo(1130, 240); c.lineTo(1370, 240); c.stroke();
  ink(c, RR(X0, 800, X1 - X0, 26, 0), '#34304a', 5);
  floorArt(c, 826, '#6a5040', '#1c1410', 'rgba(0,0,0,0.25)');
}
// clay chulha with fire; o.fire 0..1, o.tava
function chulha(c, x, y, s, t, o = {}) {
  tf(c, x, y, s, 0, (c) => {
    c.fillStyle = 'rgba(0,0,0,0.35)'; c.fill(EL(0, 8, 230, 18));
    ink(c, SV('M-210 0Q-200-120-120-170L120-170Q200-120 210 0Z'), '#8f5f40', 6, (c) => { c.fillStyle = 'rgba(0,0,0,0.18)'; c.fill(SV('M-210 0Q-200-120-120-170L-60-170Q-120-90-110 0Z')); });
    ink(c, EL(0, -170, 120, 26), '#1a0e0a', 5);
    const f = o.fire == null ? 1 : o.fire;
    if (f > 0) { glow(c, 0, -190, 480, 'rgba(255,150,50,0.55)', f * (0.85 + 0.15 * FL(t * 8))); for (let i = 0; i < 4; i++) { const q = -60 + i * 40, h = (50 + (i % 2) * 24) * f + FL(t * 9 + i) * 10; ink(c, SV(`M${q - 20} -176C${q - 16} ${-176 - h * 0.6} ${q} ${-176 - h} ${q} ${-176 - h}C${q + 6} ${-176 - h * 0.6} ${q + 22} ${-176 - h * 0.3} ${q + 20} -176Z`), i % 2 ? '#ffb030' : '#ff7a20', 3); } }
    if (o.tava) ink(c, EL(0, -188, 150, 20), '#2a2a30', 5);
  });
}
// thaali with n rotis (o.last: the top roti glows a little warmer, o.cloth covers it)
function thaali(c, x, y, s, n, t, o = {}) {
  tf(c, x, y, s, 0, (c) => {
    ink(c, EL(0, 0, 200, 56), '#b9bcc0', 6, (c) => { c.fillStyle = 'rgba(255,255,255,0.25)'; c.fill(EL(-40, -14, 110, 20)); });
    ink(c, EL(0, -4, 170, 40), '#d6d9dd', 3);
    for (let i = 0; i < n; i++) { const py = -10 - i * 13 + (i % 2) * 3, px = (i % 2 ? 8 : -8); const col = o.last && i === n - 1 ? '#f4d896' : '#e2bd7a'; ink(c, EL(px, py, 82, 24), col, 4, (c) => { c.fillStyle = 'rgba(140,80,30,0.4)'; for (const q of [-34, 6, 38]) c.fill(EL(px + q, py + (q > 0 ? 5 : -4), 8, 4)); }); }
    if (o.cloth) ink(c, SV(`M-160-6Q-70-${60 + n * 12} 0-${46 + n * 12}Q70-${60 + n * 12} 160-6Q70 20 0 12Q-70 20-160-6Z`), '#c8553a', 5, (c) => { c.strokeStyle = 'rgba(255,230,160,0.5)'; c.lineWidth = 4; c.stroke(SV('M-120-8Q0-30 120-8')); });
  });
}
function diya(c, x, y, s, t, lit = 1) {
  tf(c, x, y, s, 0, (c) => {
    if (lit) glow(c, 0, -30, 230, 'rgba(255,170,60,0.55)', 0.85 + 0.15 * FL(t * 9 + x));
    ink(c, SV('M-34-8Q0 28 34-8Q24 26 0 26Q-24 26-34-8Z'), '#c8642c', 4);
    if (lit) ink(c, SV(`M0 ${-60 + FL(t * 10 + x) * 6}C14 -34 12 -18 0 -12C-12 -18-14 -34 0 ${-60 + FL(t * 10 + x) * 6}Z`), '#ffcf50', 3);
    else { c.strokeStyle = 'rgba(180,180,190,0.5)'; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, -14); c.quadraticCurveTo(10 + Math.sin(t * 2) * 6, -40, -4, -70 - ((t * 40) % 40)); c.stroke(); }
  });
}
// ghost feet seen from the front: toes toward the camera although the body faces away
function ulteFeet(c, x, y, s, t, o = {}) {
  tf(c, x, y, s, 0, (c) => {
    const sk = '#b4c0b2'; c.fillStyle = 'rgba(0,0,0,0.3)'; c.fill(EL(0, 10, 170, 16));
    for (const q of [-62, 62]) {
      taper(c, [[q, -340], [q, -40]], [36, 26], sk, 5);
      ink(c, SV(`M${q - 40} -340L${q + 40} -340L${q + 54} -250L${q - 54} -250Z`), '#dfe4e6', 5);
      ink(c, SV(`M${q - 32} -44Q${q - 42} 8 ${q - 30} 26Q${q} 36 ${q + 30} 26Q${q + 42} 8 ${q + 32} -44Z`), sk, 5);
      for (let i = 0; i < 5; i++) ink(c, EL(q - 24 + i * 12, 24 - Math.abs(i - 2) * 2, 7, 6), '#c8d2c6', 3);
      ink(c, EL(q, -40, 38, 10), '#b02434', 3.5);
    }
  });
}
// woman sitting by the chulha, seen from behind. o.chew bobs the eating arm, o.hairOnly hides nothing else
function kamlaBack(c, x, y, s, t, o = {}) {
  tf(c, x, y, s, 0, (c) => {
    const ch = o.still ? 0 : Math.sin(t * 9) * 6;
    c.fillStyle = 'rgba(0,0,0,0.3)'; c.fill(EL(0, 6, 180, 16));
    ink(c, SV('M-120 0Q-130-150-76-250Q-44-300 0-300Q44-300 76-250Q130-150 120 0Z'), '#e6ebe8', 5, (c) => { c.fillStyle = 'rgba(30,40,80,0.25)'; c.fill(SV('M-140-300L-30-300C-60-180-60-60-40 10L-140 10Z')); c.strokeStyle = 'rgba(30,40,80,0.25)'; c.lineWidth = 4; c.stroke(SV('M20-260Q40-150 30 -10M-10-250Q-20-140-14-10')); });
    if (!o.noArm) { taper(c, [[78, -250], [138, -190 + ch], [100, -310 + ch]], [26, 20, 16], '#b4c0b2', 5); ink(c, EL(92, -322 + ch, 34, 20), '#e2bd7a', 3.5); }
    ink(c, SV('M-64-300Q-74-430 0-440Q74-430 64-300Q86-150 60-14Q30 10 0-6Q-30 10-60-14Q-86-150-64-300Z'), '#0e0b12', 5, (c) => { c.strokeStyle = 'rgba(150,160,200,0.3)'; c.lineWidth = 4; c.stroke(SV('M-22-410Q-34-250-26-30M24-410Q36-250 30-30')); });
    if (o.turn > 0) { const u = Math.min(1, o.turn), cx = Math.cos(u * Math.PI); if (u < 0.5) tf(c, 0, -356, [Math.max(0.07, cx), 1], 0, (c) => ink(c, EL(0, 0, 70, 82), '#0e0b12', 5, (c) => { c.strokeStyle = 'rgba(150,160,200,0.35)'; c.lineWidth = 4; c.stroke(SV('M-30-50Q0-70 30-50')); })); else tf(c, 0, -346, [Math.max(0.07, -cx) * 1.25, 1.25], 0, (c) => blankFace(c, { skin: '#b9c4b8', hair: '#0e0b12' })); }
  });
}
// pale ghost hand coming out of the floor, pointing up (rot 0). forearm goes down.
function paleHand(c, x, y, s, rot, t, o = {}) {
  tf(c, x, y, s, rot, (c) => {
    const sk = o.skin || '#c3ccc0';
    taper(c, [[0, 340], [0, 70]], [40, 32], sk, 6);
    ink(c, EL(0, 36, 46, 56), sk, 5);
    for (const [q, l, a] of [[-30, 72, -0.4], [-11, 96, -0.12], [10, 100, 0.08], [30, 84, 0.32]]) { const ex = q + Math.sin(a) * l, ey = 6 - Math.cos(a) * l + Math.sin(t * 5 + q) * 3; taper(c, [[q, 8], [ex, ey]], [12, 8], sk, 4.5); ink(c, EL(ex, ey - 4, 6, 9), '#2a2226', 0); }
    taper(c, [[-40, 44], [-76, -4]], [13, 9], sk, 4.5);
  });
}
// footprint sprite: toes at the top (local -y); rot PI makes the print "walk backwards"
function paon(c, x, y, s, rot, o = {}) {
  tf(c, x, y, s, rot, (c) => { c.globalAlpha *= o.a == null ? 1 : o.a; c.fillStyle = o.col || 'rgba(70,56,44,0.7)'; c.fill(EL(0, 14, 22, 36)); c.fill(EL(0, -26, 17, 14)); for (let i = 0; i < 4; i++) c.fill(EL(-17 + i * 11.5, -46 + Math.abs(i - 1.5) * 4, 5.5, 7)); });
}
// peepal tree (night), big, with a thick branch at y~340 on the right
function peepalArt(c) {
  const r = rng('pp'), tr = '#16161e';
  ink(c, SV('M840 940Q880 740 850 560Q836 430 770 320Q690 230 620 170L680 140Q760 210 826 270Q846 190 906 110L962 130Q932 230 964 306Q1030 230 1110 170L1160 214Q1076 290 1040 390Q1030 580 1070 740Q1090 850 1110 940Z'), tr, 6, (c) => { c.strokeStyle = 'rgba(120,130,170,0.18)'; c.lineWidth = 5; c.stroke(SV('M880 900Q900 700 880 540M960 880Q980 700 960 520M1030 880Q1050 720 1020 560')); });
  ink(c, SV('M1000 372Q1200 334 1440 346L1444 392Q1200 396 1010 436Z'), tr, 6);
  for (let i = 0; i < 90; i++) { const a = r() * 6.283, d = Math.sqrt(r()), lx = 960 + Math.cos(a) * (520 * d + 40), ly = 120 + Math.sin(a) * (230 * d) - (a > 3.1416 ? 40 : 0); c.fillStyle = `rgba(${14 + r() * 16},${34 + r() * 40},${40 + r() * 20},0.96)`; c.fill(EL(lx, ly, 34 + r() * 34, 26 + r() * 26)); }
  c.strokeStyle = '#101018'; c.lineWidth = 6; for (const x of [640, 720, 1200, 1300, 1380]) { c.beginPath(); c.moveTo(x, 200); c.bezierCurveTo(x - 20, 330, x + 20, 460, x - 6, 560 + (x % 3) * 40); c.stroke(); }
}
// hookah: base at (0,0) height ~200
function hukka(c, x, y, s, t, o = {}) {
  tf(c, x, y, s, 0, (c) => {
    ink(c, SV('M-60 0Q-84-70-40-110L40-110Q84-70 60 0Z'), '#2f6f9a', 5, (c) => { c.fillStyle = 'rgba(255,255,255,0.25)'; c.fillRect(-40, -90, 10, 80); });
    ink(c, RR(-14, -230, 28, 130, 6), '#b8863a', 5); ink(c, SV('M-44-230L44-230L30-266L-30-266Z'), '#8a5a34', 5);
    if (o.glow !== 0) glow(c, 0, -268, 120, 'rgba(255,120,40,0.7)', 0.8 + 0.2 * FL(t * 8));
    c.strokeStyle = INK; c.lineWidth = 9; c.beginPath(); c.moveTo(48, -70); c.bezierCurveTo(200, -40, 190, 60, 120, 40); c.stroke(); c.strokeStyle = '#b8863a'; c.lineWidth = 4; c.stroke();
  });
}
// a long white cloth: from (x0,y0) to (x1,y1), u 0..1 how much is unrolled, wave amplitude
function dhotiRibbon(c, x0, y0, x1, y1, u, t, amp = 40, wd = 34) {
  const n = 28, pts = []; for (let i = 0; i <= n; i++) { const p = i / n * u, nx = lerp(x0, x1, p), ny = lerp(y0, y1, p) + Math.sin(p * 9 + t * 4) * amp * (0.3 + p); pts.push([nx, ny]); }
  taper(c, pts, [wd, wd * 0.9], '#e9e6da', 5);
}
// two glowing red eyes in the dark
function eyesDark(c, x, y, s, a = 1, t = 0) { if (a <= 0) return; for (const q of [-1, 1]) { glow(c, x + q * 34 * s, y, 70 * s, 'rgba(255,50,40,0.85)', a); c.fillStyle = `rgba(255,230,210,${a})`; c.fill(EL(x + q * 34 * s, y, 7 * s, 5 * s)); } }
// full ghost woman standing (feet backwards drawn through ulte feet look): reuse chudail()
const GY = (extra) => [LAY('hsky', 8, (c) => nightSky(c)), LAY('hh1', 5, (c) => hillsA(c, 590, 90, '#1c2446', 'hh1')), LAY('hh2', 3, (c) => hillsA(c, 690, 50, '#131a36', 'hh2'))].concat(extra || []);
function charpaiB(c, x = 940, y = 950, s = 1.16) { tf(c, x, y, s, 0, (c) => { c.fillStyle = 'rgba(0,0,0,0.35)'; c.fill(EL(0, 6, 350, 16)); ink(c, RR(-366, -300, 40, 300, 10), '#6a4228', 6); ink(c, RR(326, -190, 34, 190, 8), '#6a4228', 6); ink(c, RR(-340, -112, 680, 66, 8), '#8a5a34', 6); ink(c, RR(-330, -156, 660, 52, 18), '#e6dcc8', 5); ink(c, SV('M-318-154Q-330-212-262-214Q-176-216-180-154Z'), '#f4f1e6', 5); ink(c, SV('M120-150Q150-210 230-196Q310-200 326-150L326-96Q220-84 120-100Z'), '#a8465a', 5); }); }
