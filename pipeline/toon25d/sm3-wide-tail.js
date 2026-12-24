    return { TL, CAPS, SCENES, CUTS, scoreSound };
  })();
})();
const TL = SM3W.TL, TITLE = null, CAPS = SM3W.CAPS, RULES = [], END = null;
const SM3W_PATCH = (x) => { if (x.__sm3w) return; x.__sm3w = 1; const fr = x.fillRect.bind(x), re = x.rect.bind(x);
  x.fillRect = (a, b, w, h) => { if (a === 0 && b <= 0 && w === 720 && h >= 1280) fr(-1100, -900, 2920, 3100); else fr(a, b, w, h); };
  x.rect = (a, b, w, h) => { if (b === 0 && w === 360 && h === 1280) re(a === 0 ? -900 : 360, -600, 1260, 2500); else re(a, b, w, h); }; };
const SCENES = SM3W.SCENES.map((fn) => (x, t) => { SM3W_PATCH(x); x.save(); x.setTransform(0.9, 0, 0, 0.9, 316, -216); fn(x, t); x.restore(); });
const CUTS = SM3W.CUTS;
function explainer(ctx, t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none'; ctx.globalCompositeOperation = 'source-over';
  composite(ctx, t, SCENES, CUTS, (c) => { c.fillStyle = '#000'; c.fillRect(0, 0, W, H); });
  const S = TL.scare; if (S && t >= S && t < S + 0.4) { const r = rng('gl' + Math.floor(t * 30)); for (let i = 0; i < 5; i++) { const y = r() * H, h = 8 + r() * 40; ctx.drawImage(ctx.canvas, 0, y, W, h, (r() - 0.5) * 90, y, W, h); } }
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = 'rgb(9,10,22)'; ctx.fillRect(0, 0, W, H); ctx.globalCompositeOperation = 'source-over'; grain(ctx, t, 0.04);
  if (S && t >= S && t < S + 0.12) { ctx.fillStyle = '#fff'; ctx.globalAlpha = 0.65 * (1 - span(t, S, S + 0.12)); ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
  captions(ctx, t);
}
function scoreSound(k) { SM3W.scoreSound(k); }
