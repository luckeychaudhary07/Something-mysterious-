// thumbnail of the long 16:9 video of series K "Andar Kaun Hai?"
// @INCLUDE stories/2026-12-26-K01/story.js
window.THUMB = (x) => thumbWide(x, { side: 'center', y: 610, lines: [['DONO MEIN ASLI KAUN?', '#ffffff', 104]],
  draw: (c) => { const half = (x0, fn) => { c.save(); c.beginPath(); c.rect(x0, 0, W / 2, H); c.clip(); fn(); c.restore(); };
    half(0, () => { c.fillStyle = lg(c, 0, 0, 0, H, [[0, '#7a3a1a'], [1, '#2a1420']]); c.fillRect(0, 0, W, H); glow(c, 320, 300, 520, 'rgba(255,170,90,0.45)'); toon(c, Object.assign({}, K_TUM, { x: 270, y: 1120, s: 3.5, f: 1, t: 1, eyes: 'scared', blink: false, look: [1, 0], mouth: 'wobble', sweat: true })); });
    half(W / 2, () => { c.fillStyle = lg(c, 0, 0, 0, H, [[0, '#101a4a'], [1, '#0a0a20']]); c.fillRect(0, 0, W, H); glow(c, 960, 320, 560, 'rgba(90,130,255,0.55)'); kSmileFace(c, 1010, 1120, 3.5, 36, 1, { f: -1 }); });
    c.beginPath(); c.moveTo(W / 2, -10); c.lineTo(W / 2, H + 10); stroke2(c, '#ffd23f', 10);
    txt(c, 'BAAHAR', 96, 84, { f: TITLE_F(50), c: '#fff', st: '#080410', sw: 12 }); txt(c, 'ANDAR', W - 96, 84, { f: TITLE_F(50), c: '#ff3347', a: 'right', st: '#080410', sw: 12 }); } });
