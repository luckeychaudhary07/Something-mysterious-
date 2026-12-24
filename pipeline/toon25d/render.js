#!/usr/bin/env node
// Render tool for a Horror Toon 2.5D page (see TOON25D_AUTOMATION.md).
//   node render.js sheet  page.html out.png  t1,t2,t3,...      contact sheet (JPEG frames tiled 4 per row) for checking shots
//   node render.js fx     page.html out.wav                    effects/sound-score + library samples only, 48 kHz stereo WAV
//   node render.js video  page.html out.mp4  [vo.wav|vo.mp3]   full render: 30 fps frames + effects (+ voiceover) -> 1080x1920 (portrait page) or 1920x1080 (wide page) H.264, about -14 LUFS
// env: FRAMES=n renders only the first n frames (test); FPS=30; FXVOL=0.7; PW=/path/to/playwright (default: require('playwright'))
// The page must define window.seek, window.DURATION, window.scoreSound, window.SFX and set window.__ready (the template does).
const { spawn, spawnSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const pw = require(process.env.PW || 'playwright');

const [, , mode, pageArg, outArg, extra] = process.argv;
if (!mode || !pageArg || !outArg) { console.error('usage: render.js sheet|fx|video page.html out [times|voiceover]'); process.exit(2); }
const page_url = 'file://' + path.resolve(pageArg);
const FPS = +(process.env.FPS || 30);

async function open() {
  const browser = await pw.chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });
  const page = await browser.newPage({ viewport: { width: 760, height: 1320 } });
  page.on('console', (m) => { if (['error', 'warning'].includes(m.type())) console.error('[page]', m.text().slice(0, 300)); });
  page.on('pageerror', (e) => console.error('[pageerror]', String(e).slice(0, 400)));
  await page.goto(page_url);
  await page.waitForFunction('window.__ready === true', null, { timeout: 120000 });
  const cs = await page.evaluate(() => { const c = document.getElementById('stage'); return [c.width, c.height]; });
  page.__out = [Math.round(cs[0] * 1.5), Math.round(cs[1] * 1.5)];  // 720x1280 -> 1080x1920, 1280x720 -> 1920x1080
  return { browser, page };
}

async function frameJpeg(page, t, q = 0.93) {
  const d = await page.evaluate(([t, q]) => { window.seek(t); return document.getElementById('stage').toDataURL('image/jpeg', q); }, [t, q]);
  return Buffer.from(d.split(',')[1], 'base64');
}

async function effectsWav(page, outWav) {
  // SFX.render -> interleaved float32; convert to int16 in the page and ship as base64 in chunks
  const meta = await page.evaluate(async () => {
    const r = await window.SFX.render(window.scoreSound, window.DURATION, 48000, { voiceover: window.__voiceover === true });
    const n = r.inter.length, g = r.peak > 0.98 ? 0.98 / r.peak : 1, out = new Int16Array(n);
    for (let i = 0; i < n; i++) out[i] = Math.max(-32768, Math.min(32767, Math.round(r.inter[i] * g * 32767)));
    window.__fx = out; return { n, sr: r.sr, peak: r.peak, samples: window.SAMPLES ? Object.keys(window.SAMPLES.BUF) : [] };
  });
  console.log('fx samples decoded:', meta.samples.join(',') || '(none)', 'peak', meta.peak.toFixed(3));
  const chunks = [], CH = 1 << 20;
  for (let o = 0; o < meta.n; o += CH) {
    const b64 = await page.evaluate(([o, CH]) => { const a = window.__fx.subarray(o, o + CH), u = new Uint8Array(a.buffer, a.byteOffset, a.byteLength); let s = ''; for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000)); return btoa(s); }, [o, CH]);
    chunks.push(Buffer.from(b64, 'base64'));
  }
  const raw = Buffer.concat(chunks), tmp = outWav + '.raw';
  fs.writeFileSync(tmp, raw);
  const r = spawnSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 's16le', '-ar', String(meta.sr), '-ac', '2', '-i', tmp, outWav]);
  fs.unlinkSync(tmp);
  if (r.status !== 0) throw new Error('ffmpeg wav failed: ' + r.stderr);
  return meta;
}

(async () => {
  const { browser, page } = await open();
  const dur = await page.evaluate('window.DURATION');
  console.log('duration', dur);
  if (mode === 'sheet') {
    const times = (extra || '1,5,10,15,20,25').split(',').map(Number).filter((x) => x >= 0 && x <= dur);
    const dir = fs.mkdtempSync(path.join(path.dirname(path.resolve(outArg)), 'sheet-'));
    for (let i = 0; i < times.length; i++) fs.writeFileSync(path.join(dir, `f${String(i).padStart(3, '0')}.jpg`), await frameJpeg(page, times[i], 0.9));
    const cols = Math.min(page.__out[0] > page.__out[1] ? 3 : 4, times.length), rows = Math.ceil(times.length / cols);
    const r = spawnSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', '1', '-i', path.join(dir, 'f%03d.jpg'), '-vf', `scale=${page.__out[0] > page.__out[1] ? 480 : 360}:${page.__out[0] > page.__out[1] ? 270 : 640},tile=${cols}x${rows}`, '-frames:v', '1', outArg]);
    if (r.status !== 0) throw new Error('ffmpeg tile failed: ' + r.stderr);
    fs.rmSync(dir, { recursive: true, force: true });
    console.log('sheet ->', outArg, 'times', times.join(','));
  } else if (mode === 'thumb') {
    // node render.js thumb page.html out.jpg   : draws window.THUMB(ctx) once (1280x720 with the wide template) -> JPEG thumbnail
    const d = await page.evaluate(() => { const c = document.getElementById('stage'), x = c.getContext('2d'); x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; window.THUMB(x); return c.toDataURL('image/jpeg', 0.93); });
    fs.writeFileSync(outArg, Buffer.from(d.split(',')[1], 'base64')); console.log('thumb ->', outArg);
  } else if (mode === 'fx') {
    await effectsWav(page, outArg);
    console.log('fx ->', outArg);
  } else if (mode === 'video') {
    const vo = extra && fs.existsSync(extra) ? extra : null;
    if (vo) await page.evaluate(() => { window.__voiceover = true; });
    const fxWav = outArg + '.fx.wav';
    await effectsWav(page, fxWav);
    const total = Math.min(Math.round(dur * FPS), +(process.env.FRAMES || Infinity));
    const silent = outArg + '.silent.mp4';
    const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', process.env.CRF || '22', '-pix_fmt', 'yuv420p', '-vf', `scale=${page.__out[0]}:${page.__out[1]}:flags=lanczos`, silent], { stdio: ['pipe', 'inherit', 'inherit'] });
    const done = new Promise((res, rej) => { ff.on('close', (c) => (c === 0 ? res() : rej(new Error('ffmpeg exit ' + c)))); });
    const t0 = Date.now();
    for (let i = 0; i < total; i++) {
      const buf = await frameJpeg(page, i / FPS);
      if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r));
      if (i % 90 === 0) console.log(`frame ${i}/${total}  ${((Date.now() - t0) / 1000).toFixed(0)} s`);
    }
    ff.stdin.end(); await done;
    const inputs = ['-i', silent, '-i', fxWav], fxv = process.env.FXVOL || '0.7';
    let filt, args;
    if (vo) { inputs.push('-i', vo); filt = `[1:a]volume=${fxv}[fx];[2:a]aresample=48000,apad[vo];[vo][fx]amix=inputs=2:duration=first:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11[a]`; }
    else { filt = `[1:a]volume=1.0,loudnorm=I=-14:TP=-1.5:LRA=11[a]`; }
    args = ['-y', '-loglevel', 'error', ...inputs, '-filter_complex', filt, '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-t', String(dur), '-movflags', '+faststart', outArg];
    const r = spawnSync('ffmpeg', args);
    if (r.status !== 0) throw new Error('mux failed: ' + r.stderr);
    fs.unlinkSync(silent); fs.unlinkSync(fxWav);
    console.log('video ->', outArg);
  } else { console.error('unknown mode'); process.exit(2); }
  await browser.close();
})().catch((e) => { console.error('FAILED', e); process.exit(1); });
