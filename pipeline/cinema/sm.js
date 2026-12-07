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

// SOUND for the channel (owner, 2026-12-07: the old background was too noisy, esp. at the start). Use smBed instead of HS.bed:
// a soft, dark drone with a slow fade-in, no broadband hiss. Keep beeps/heartbeats soft (gain <= 0.12 / 0.4) and mix with
// pipeline/cinema/mix.sh (voice first, effects ducked under it). The scare and the end chord still hit at full strength.
function smBed(k, a, b, g = 1) { const n = b - a, fi = Math.min(4, n * 0.3); k.voice(a, { f: 'D2', dur: n, gain: 0.07 * g, a: fi, hold: n - fi - 1.5 }); k.voice(a, { f: k.hz('D2') * 1.498, dur: n, gain: 0.03 * g, a: fi + 2, hold: n - fi - 3.5 }); k.hiss(a, { color: 'pink', dur: n, filter: 'lowpass', ff: 380, gain: 0.018 * g, a: fi + 2, hold: n - fi - 3.5 }); }
