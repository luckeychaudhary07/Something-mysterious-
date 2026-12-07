#!/usr/bin/env python3
"""Sound check without ears, on the stems written by mix.sh:  python3 levels.py stems_fx.wav stems_vo.wav
Channel rule (owner, 2026-12-07: background must stay horror but never noisy): while the narrator speaks, the effects sit
at least 12 dB under the voice; only the scare window may be louder. Prints each 3 s window; exit 1 if any window fails."""
import sys, wave, numpy as np
def load(p):
    w = wave.open(p); n = w.getnframes(); ch = w.getnchannels(); sr = w.getframerate(); sw = w.getsampwidth()
    dt = {2: np.int16, 4: np.int32}[sw]; x = np.frombuffer(w.readframes(n), dtype=dt).astype(float) / (2 ** (8 * sw - 1))
    return x.reshape(-1, ch).mean(1), sr
f, sf = load(sys.argv[1]); v, sv = load(sys.argv[2]); allow = [float(a) for a in sys.argv[3:]]  # optional: scare times
def db(a):  # rough loudness: ignore sub-bass below 60 Hz that phones cannot play
    F = np.fft.rfft(a); fr = np.fft.rfftfreq(len(a), 1 / sf); F[fr < 60] = 0
    return 20 * np.log10(np.sqrt(np.mean(np.fft.irfft(F, len(a)) ** 2)) + 1e-9)
bad = 0
for s in range(0, int(min(len(v) / sv, len(f) / sf)), 3):
    a = f[s * sf:(s + 3) * sf]; b = v[s * sv:(s + 3) * sv]
    fr = b[:len(b) // 2400 * 2400].reshape(-1, 2400); on = fr[np.sqrt((fr ** 2).mean(1)) > 10 ** (-45 / 20)]  # 50 ms frames with speech
    fa = db(a); speech = len(on) >= 6; vb = db(on.ravel()) if speech else -99.0; gap = vb - fa
    ok = not speech or gap >= 12 or any(s - 1 <= t < s + 3 for t in allow)
    bad += not ok
    print(f"{s:3d}s  fx {fa:6.1f}  voice {vb:6.1f}  gap {gap:5.1f} dB {'' if ok else 'FAIL'}")
print('FAIL windows:', bad); sys.exit(1 if bad else 0)
