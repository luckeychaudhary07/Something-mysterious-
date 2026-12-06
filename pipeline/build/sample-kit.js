
// ======================= SAMPLE KIT: real sound files from the Horror Toon SFX Library =======================
// The story fills SAMPLE_URLS with only the sounds it uses ('data:audio/mpeg;base64,...', done by embed_sfx.py)
// and pushes cues:  SAMPLE_CUES.push([t, 'name', { gain, from, dur, fadeIn, fadeOut, pan, rate, hitAt }])
//   t       story time in seconds. With hitAt (seconds into the file, see the manifest) the file's hit lands on t.
//   gain    0..1 (default 0.5). from/dur trim the file. fadeIn/fadeOut in seconds. rate changes pitch+speed.
// SFX.live and SFX.render are wrapped below, so the player and the MP4 render both play the samples, in sync.
const SAMPLE_URLS = {};
const SAMPLE_CUES = [];
const SAMPLES = (() => {
  const BUF = {};
  const ready = new Promise((r) => setTimeout(r, 0)).then(async () => {
    const names = Object.keys(SAMPLE_URLS); if (!names.length) return;
    const ac = new OfflineAudioContext(2, 4800, 48000);
    await Promise.all(names.map(async (n) => {
      try { const ab = await (await fetch(SAMPLE_URLS[n])).arrayBuffer(); BUF[n] = await ac.decodeAudioData(ab); }
      catch (e) { console.warn('sample failed', n, e); }
    }));
  });
  function schedule(ac, dest, from, base) {
    for (const [t0, name, o0] of SAMPLE_CUES) {
      const o = o0 || {}, b = BUF[name]; if (!b) continue;
      const rate = o.rate || 1, off0 = o.from || 0;
      const len = Math.min(o.dur || Infinity, (b.duration - off0) / rate); if (len <= 0) continue;
      const t = o.hitAt != null ? t0 - (o.hitAt - off0) / rate : t0;
      if (t + len <= from) continue;
      const skip = Math.max(0, from - t), when = base + Math.max(0, t - from);
      const G = o.gain == null ? 0.5 : o.gain, fi = Math.min(o.fadeIn || 0.006, len / 2), fo = Math.min(o.fadeOut || 0.08, len / 2);
      const pts = [[0, 0], [fi, G], [len - fo, G], [len, 0]];
      const lvl = (u) => { for (let i = 1; i < pts.length; i++) if (u <= pts[i][0]) { const [a, va] = pts[i - 1], [z, vz] = pts[i]; return va + (vz - va) * ((u - a) / Math.max(1e-6, z - a)); } return 0; };
      const src = ac.createBufferSource(); src.buffer = b; src.playbackRate.value = rate;
      const g = ac.createGain(); g.gain.setValueAtTime(lvl(skip), when);
      for (const [u, v] of pts) if (u > skip) g.gain.linearRampToValueAtTime(v, when + (u - skip));
      const p = ac.createStereoPanner(); p.pan.value = clamp(o.pan || 0, -1, 1);
      src.connect(g); g.connect(p); p.connect(dest);
      src.start(when, off0 + skip * rate, (len - skip) * rate);
    }
  }
  const _live = SFX.live, _render = SFX.render;
  SFX.live = (score, from, opts = {}) => {
    const stop = _live(score, from, opts); if (!SAMPLE_CUES.length) return stop;
    const ac = new (window.AudioContext || window.webkitAudioContext)(), m = ac.createGain(); m.gain.value = 0.85; m.connect(ac.destination);
    ready.then(() => { if (ac.state !== 'closed') schedule(ac, m, from || 0, ac.currentTime + 0.04); });
    return () => { stop(); try { ac.close(); } catch (e) {} };
  };
  SFX.render = async (score, dur, sr = 48000, opts = {}) => {
    const r = await _render(score, dur, sr, opts); await ready; if (!SAMPLE_CUES.length) return r;
    const ac = new OfflineAudioContext(2, r.frames, sr); schedule(ac, ac.destination, 0, 0);
    const b = await ac.startRendering(), L = b.getChannelData(0), R = b.getChannelData(1); let peak = 0;
    for (let i = 0; i < r.frames; i++) { r.inter[2 * i] += L[i] * 0.85; r.inter[2 * i + 1] += R[i] * 0.85; peak = Math.max(peak, Math.abs(r.inter[2 * i]), Math.abs(r.inter[2 * i + 1])); }
    r.peak = peak; return r;
  };
  return { ready, BUF, schedule };
})();
window.SAMPLES = SAMPLES;
