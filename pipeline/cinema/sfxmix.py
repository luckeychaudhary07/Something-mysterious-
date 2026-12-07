#!/usr/bin/env python3
"""Final sound mix for Something Mysterious shorts (Horror Cinema Toon).

    python3 sfxmix.py v.mp4 vo.wav fx.wav words.json sound.json SFXDIR out.mp4 [--fxgain 0.45]

Owner (2026-12-07): the background must not be noisy, least of all at the start. Keep it horror, keep the voice on top.
So this mix: the voice is the loudest thing; the engine's synth effects (fx.wav) sit well under it; real horror sounds
from the owner's Mixkit SFX library and the channel's own beds (own_sfx.py: sm_dark_bed, sm_tension_bed) add the atmosphere; beds are ducked while the voice speaks; then -14 LUFS.

sound.json = list of cues, each:
  {"s": "sm_dark_bed", "at": 0 | "spoken phrase", "after": 0, "off": 0, "gain": 0.15,
   "from": 0, "dur": 12, "fadeIn": 0.5, "fadeOut": 2, "hitAt": false, "pan": 0, "kind": "bed"|"fx"}
  - "at" works like the story's at(): first time the phrase is spoken (at or after "after" seconds), + "off".
  - "hitAt": true puts the file's main hit (manifest "hit") exactly on that time.
  - kind defaults to the manifest kind; "bed" is ducked ~7 dB under the voice, "fx"/"hit" ~2 dB.
Prints a level table (voice vs background per 3 s) and warns where the background is too close to the voice.
"""
import sys, json, re, subprocess, argparse, os
import numpy as np

SR = 48000
p = argparse.ArgumentParser()
for a in ('video', 'vo', 'fx', 'words', 'cues', 'sfxdir', 'out'): p.add_argument(a)
p.add_argument('--fxgain', type=float, default=0.45, help='level of the synth effects track (fx.wav) before ducking')
p.add_argument('--bedduck', type=float, default=7.0)
p.add_argument('--fxduck', type=float, default=2.0)
A = p.parse_args()


def load(path, start=0.0, dur=None):
    cmd = ['ffmpeg', '-v', 'error', '-ss', str(start)] + (['-t', str(dur)] if dur else []) + ['-i', path, '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-']
    x = np.frombuffer(subprocess.run(cmd, capture_output=True, check=True).stdout, dtype=np.float32)
    return x.reshape(-1, 2).astype(np.float64)


def lufs(x):
    import tempfile
    with tempfile.NamedTemporaryFile(suffix='.f32') as f:
        f.write(x.astype(np.float32).tobytes()); f.flush()
        r = subprocess.run(['ffmpeg', '-nostats', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', f.name, '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
    m = re.findall(r'I:\s+(-?[\d.]+) LUFS', r)
    return float(m[-1]) if m else -70.0


W = json.load(open(A.words)); WD = W['words']
NW = [re.sub(r'[^a-z0-9]', '', w[0].lower()) for w in WD]


def at(ph, frm=0.0):
    q = [re.sub(r'[^a-z0-9]', '', x) for x in ph.lower().split()]; q = [x for x in q if x]
    for i in range(len(NW)):
        if WD[i][1] < frm - 0.02: continue
        if NW[i:i + len(q)] == q: return WD[i][1]
    sys.exit(f'cue not found: {ph!r} after {frm}')


man = {}
mp = os.path.join(A.sfxdir, 'manifest.json')
if os.path.exists(mp): man = json.load(open(mp)).get('sounds', {})
# the channel's own beds made by own_sfx.py (no third-party audio)
man.setdefault('sm_dark_bed', {'kind': 'bed', 'hit': 6.0}); man.setdefault('sm_tension_bed', {'kind': 'bed', 'hit': 30.0})

vo = load(A.vo); fx = load(A.fx)
D = max(W['D'], len(vo) / SR)
N = int(D * SR) + SR
def fit(x): y = np.zeros((N, 2)); n = min(N, len(x)); y[:n] = x[:n]; return y
vo = fit(vo); fx = fit(fx)
vo *= 10 ** ((-16 - lufs(vo)) / 20)                       # voice at -16 LUFS before the final normalise

# voice envelope -> ducking curve (attack 40 ms, release 450 ms)
fr = int(0.02 * SR); m = np.sqrt(np.mean(vo[: N // fr * fr, 0].reshape(-1, fr) ** 2, axis=1)) + 1e-9
act = np.clip((20 * np.log10(m) + 42) / 12, 0, 1); env = np.zeros_like(act); e = 0.0
for i, v in enumerate(act): k = 0.4 if v > e else 0.045; e += (v - e) * k; env[i] = e
env = np.repeat(env, fr); env = np.concatenate([env, np.full(N - len(env), env[-1] if len(env) else 0)])[:N, None]
duck = lambda dB: 10 ** (-dB * env / 20)

BANNED = {'dark_opener'}  # Pixabay music track: can carry Content ID claims (owner wants zero monetization risk)
bed = np.zeros((N, 2)); hits = np.zeros((N, 2))
for c in json.load(open(A.cues)):
    s = c['s']; f = os.path.join(A.sfxdir, s + '.mp3')
    if s in BANNED: sys.exit(f'{s} is not allowed (monetization risk): use sm_dark_bed / sm_tension_bed or a Mixkit sound')
    if not os.path.exists(f): sys.exit(f'missing sound file {f} (fetch it from the SFX library artifact)')
    t = (at(c['at'], c.get('after', 0)) if isinstance(c['at'], str) else float(c['at'])) + c.get('off', 0)
    fr0 = c.get('from', 0.0); x = load(f, fr0, c.get('dur'))
    if c.get('hitAt'): t -= man.get(s, {}).get('hit', 0) - fr0
    n = len(x); fi = int(c.get('fadeIn', 0.02) * SR); fo = int(c.get('fadeOut', 0.05) * SR)
    g = np.ones(n)
    if fi: k = min(fi, n); g[:k] *= np.linspace(0, 1, k)
    if fo: k = min(fo, n); g[n - k:] *= np.linspace(1, 0, k)
    pan = c.get('pan', 0); x = x * g[:, None] * c.get('gain', 0.2) * np.array([min(1, 1 - pan), min(1, 1 + pan)])
    i0 = int(round(t * SR))
    if i0 < 0: x = x[-i0:]; i0 = 0
    i1 = min(N, i0 + len(x)); kind = c.get('kind', man.get(s, {}).get('kind', 'fx'))
    (bed if kind == 'bed' else hits)[i0:i1] += x[: i1 - i0]
    print(f'  {s:18s} {kind:4s} at {t:6.2f}s  gain {c.get("gain", 0.2)}')

back = fx * A.fxgain * duck(A.fxduck) + bed * duck(A.bedduck) + hits * duck(A.fxduck)
mix = vo + back
L = lufs(mix); mix *= 10 ** ((-14 - L) / 20)
pk = np.max(np.abs(mix)); lim = 10 ** (-3.0 / 20)
if pk > lim:                                              # soft limit the rare peaks (the scare)
    a = np.abs(mix); over = a > lim * 0.8; mix[over] = np.sign(mix[over]) * (lim * 0.8 + (lim * 0.2) * np.tanh((a[over] - lim * 0.8) / (lim * 0.2)))
mix = mix[: int(D * SR)]
def hp_db(x):  # level as a phone hears it: ignore the sub-bass below 90 Hz that phone speakers cannot play
    m = x.mean(1); F = np.fft.rfft(m); F[np.fft.rfftfreq(len(m), 1 / SR) < 90] = 0
    return 20 * np.log10(np.sqrt(np.mean(np.fft.irfft(F, len(m)) ** 2)) + 1e-9)
print('\n  sec   voice  backgr  (dB RMS above 90 Hz)')
for s0 in range(0, int(D), 3):
    a = slice(s0 * SR, (s0 + 3) * SR)
    v, bg = hp_db(vo[a]), hp_db(back[a])
    flag = '  <-- background too loud' if bg > v - 8 and v > -40 else ''
    print(f'  {s0:3d}  {v:6.1f}  {bg:6.1f}{flag}')
raw = A.out + '.f32'
open(raw, 'wb').write(mix.astype(np.float32).tobytes())
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', A.video, '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', raw, '-map', '0:v', '-map', '1:a',
                '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', A.out], check=True)
os.remove(raw)
r = subprocess.run(['ffmpeg', '-nostats', '-i', A.out, '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr
print('\n  final:', re.findall(r'I:\s+(-?[\d.]+) LUFS', r)[-1], 'LUFS, true peak', (re.findall(r'Peak:\s+(-?[\d.]+) dBFS', r) or ['?'])[-1], 'dBFS ->', A.out)
