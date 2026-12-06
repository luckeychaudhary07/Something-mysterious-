function shadowOf(o) { return Object.assign({}, o, { jacket: '#0a0810', pants: '#0a0810', skin: '#0a0810', hair: '#0a0810', bag: false, police: false, shades: false, mala: false, beard: false, mustache: false, glasses: false, alpha: 1, glowCol: null }); }
function ghostGlow(c, cam, x, y) { const [gx, gy] = toScreen(cam, 0.6, x, y); glow(c, gx, gy, 240, 'rgba(120,160,255,0.32)'); }
function bigWord(c, s2, x, y, t, t0, px, col, hold = 1.2) { const p = pop(t, t0, 0.45, 2.2), a = out(t, t0 + hold, 0.3); if (p <= 0 || a <= 0) return; c.save(); c.globalAlpha = a; c.translate(x, y); c.scale(p, p); txt(c, s2, 0, 0, { f: TITLE_F(px), c: col, a: 'center', st: INK, sw: 12 }); c.restore(); }

const PAPAHOUSE = [SKY('sky1', { moon: [520, 300, 48], clouds: 4 }), HILLS('h1', 760), { d: 1.2, cache: ['papahouse', -400, 300, 1300, 1300, (c) => { c.fillStyle = '#1a1622'; c.fillRect(-400, 960, 1700, 400); houseArt(c, 160, 960, 400, 280, { windows: [[0.12, 0.28, true], [0.7, 0.28, false]], door: 0.42, wall: '#5a4a5a', roof: '#2c2238' }); grassTufts(c, -400, 1300, 958, '#1d3326', 'gph', 50); }] }];
function crossroads(c, t, cam) {
  view(c, cam, [DAYSKY, DAYHILLS, DAYVIL, DAYROAD, { d: 0.6, live: (c, t) => { signpost(c, 420, 1010, 'WAPAS GHAR', 'PAPA KA GHAR'); const toA = t < TL.optB || t > 91.0;
      c.save(); c.globalAlpha = 0.35 + 0.1 * Math.sin(t * 2); toon(c, Object.assign({ x: 680, y: 1020, s: 0.85, f: -1, t, eyes: 'sad', look: [0.6, 0], mouth: 'line' }, OFFICER_GHOST, { alpha: 1 })); c.restore();
      toon(c, Object.assign({ x: 300, y: 1060, s: 0.92, f: toA ? 1 : -1, t, eyes: 'wide', look: [0.8, Math.sin(t) * 0.2], mouth: 'wobble', sweat: true }, LEAD5)); } }], t);
  gloom(c, 0.3); fog(c, t, 860, 260, 0.18, 31);
}
