// the 4-second closing card of a long video. Copy it next to the thumbnail file, change NEXT, then:
// build_page.py thumbs/<S>-end.js e.html --template horror-toon-2.5d-wide.html ; node render.js video e.html end.mp4
const NEXT = ['AGLI KAHANI', 'JALD'];
const TL = { D: 4.0, cut: [0] }, TITLE = null, CAPS = [], RULES = [], END = null;
function sCard(c, t) { c.fillStyle = '#04050a'; c.fillRect(0, 0, W, H); glow(c, W / 2, 360, 560, 'rgba(70,90,200,0.35)');
  txt(c, 'SOMETHING MYSTERIOUS', W / 2, 220, { f: MONO(30), c: '#ffd23f', a: 'center', ls: 6, alpha: span(t, 0.1, 0.5) });
  slam(c, NEXT[0], W / 2, 360, TITLE_F(96), '#fff', 0.35, t, { a: 'center', st: INK, sw: 16 }); slam(c, NEXT[1], W / 2, 480, TITLE_F(110), '#ff3347', 0.75, t, { a: 'center', st: INK, sw: 16 }); }
const SCENES = [sCard], CUTS = [];
function explainer(ctx, t) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none'; composite(ctx, t, SCENES, CUTS); grain(ctx, t, 0.04); const f = span(t, 3.4, 4); if (f > 0) { ctx.fillStyle = `rgba(0,0,0,${f})`; ctx.fillRect(0, 0, W, H); } }
function scoreSound(k) { k = gainKit(k, 1.7); k.play('boom', 0.35, { gain: 0.6 }); k.drone(0, 4, { note: 'D1', gain: 0.8 }); SND.chord(k, 0.75, ['D3', 'F3', 'Ab3'], 0.7, 3); }
