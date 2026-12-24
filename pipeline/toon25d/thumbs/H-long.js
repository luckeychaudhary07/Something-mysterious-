// thumbnail of the long 16:9 video of series H "Ghar Ka Naam"
// @INCLUDE stories/2026-12-26-H01/story.js
window.THUMB = (x) => thumbWide(x, { side: 'right', y: 250, tag: 'POORI KAHANI', lines: [['NAAM MAT', '#ffffff', 118], ['BATANA!', '#ff3347', 150]],
  draw: (c) => { c.fillStyle = lg(c, 0, 0, 0, H, [[0, '#0a0d2a'], [1, '#1a1440']]); c.fillRect(0, 0, W, H); glow(c, 360, 300, 640, 'rgba(90,110,230,0.55)');
    hBachcha(c, 330, 250, 1.42, 37.2, { rot: PI + 0.07, mouth: 0.6, wide: 1, look: 0.3 });
    toon(c, Object.assign({}, H_TUM, { x: 640, y: 1010, s: 2.35, f: -1, t: 1, eyes: 'scared', blink: false, look: [0.9, -0.7], mouth: 'o', sweat: true, arms: [1.6, 2.0, 1.4, 2.3] })); } });
