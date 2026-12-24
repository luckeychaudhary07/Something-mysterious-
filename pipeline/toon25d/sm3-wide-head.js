// ===== AUTOMATIC 16:9 VERSION of a portrait story (build_page.py --wide). The story code runs unchanged in its own scope with the portrait
// coordinates (720x1280); the camera frame is 1280x720 and shows portrait x -351..1071, y 240..1040 (scale 0.9), so the SETS are really seen wider (no crop of the
// finished video, no blur, no stretch). Sets must therefore be painted from x = -700 to 1500. A scene can test  WIDE  (true here) to stage itself differently. =====
const SM3W = (() => {
  const G = { W, H, view, toScreen, darkness, vignette, popWord, hud }, K = 0.9, OX = 316, OY = -216, WIDE = true;
  return (() => {
    const W = 720, H = 1280;
    function toScreen(cam, d, px, py) { const [rel, s] = relOf(cam, d); return [W / 2 + (px - W / 2) * rel - cam.x * s, H / 2 + (py - H / 2) * rel - cam.y * s, rel]; }
    function view(c, cam, layers, t) { for (const L of layers.slice().sort((a, b) => b.d - a.d)) { const [rel, s] = relOf(cam, L.d); c.save(); c.transform(rel, 0, 0, rel, W / 2 - (W / 2) * rel - cam.x * s, H / 2 - (H / 2) * rel - cam.y * s); if (L.cache) { const C = cached(...L.cache); c.drawImage(C.L, C.x0, C.y0, C.w, C.h); } if (L.live) { c.lineJoin = c.lineCap = 'round'; L.live(c, t); } c.restore(); } }
    const full = (c, fn) => { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); fn(c); c.restore(); };
    function darkness(c, a, lights = []) { full(c, (c) => G.darkness(c, a, lights.map((L) => Object.assign({}, L, { x: L.x * K + OX, y: L.y * K + OY, r: (L.r || 0) * 1.05 })))); }
    function vignette(c, a, i, o) { full(c, (c) => G.vignette(c, a * 0.8, i, o)); }
    const oy = (y) => Math.max(y, 336);     // floating words stay inside the wide frame
    function popWord(c, s, x, y, t, t0, o) { G.popWord(c, s, x, oy(y), t, t0, o); }
    function hud(c, l, x, y, o) { G.hud(c, l, -300, 270, o); }
