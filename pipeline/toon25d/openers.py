#!/usr/bin/env python3
"""openers.py open_N.wav open_A.wav open_B.wav : makes the three openings of a part equally long, so ONE story.js fits all three.
Trims the silence, takes the middle length as target and changes the other two by a small tempo (0.87-1.15x). Writes open_N_fit.wav ... (24 kHz mono).
If it says REWRITE, make that line shorter / longer (the three lines must be within about 2 words of each other) and synthesize it again."""
import sys, subprocess, numpy as np, soundfile as sf
def trim(y, sr, thr=0.006):
    i = np.where(np.abs(y) > thr)[0]; return y[max(0, i[0] - int(0.03 * sr)): i[-1] + int(0.12 * sr)]
L = []
for f in sys.argv[1:]:
    y, sr = sf.read(f, dtype='float32'); y = y.mean(axis=1) if y.ndim > 1 else y; y = trim(y, sr); L.append((f, y, sr, len(y) / sr))
target = sorted(x[3] for x in L)[len(L) // 2]; bad = 0
for f, y, sr, d in L:
    k = d / target; o = f.replace('.wav', '_fit.wav'); sf.write('/tmp/_o.wav', y, sr)
    if not 0.87 <= k <= 1.15: print('REWRITE', f, round(d, 2), 's, target', round(target, 2)); bad = 1
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', '/tmp/_o.wav', '-af', f'atempo={min(1.15, max(0.87, k)):.4f}', '-ar', '24000', '-ac', '1', o], check=True); print(o, round(d, 2), '->', round(target, 2))
sys.exit(bad)
