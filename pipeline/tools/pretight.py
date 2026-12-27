#!/usr/bin/env python3
"""pretight.py in.wav out.wav [cap=0.3] : shorten every inner pause to <= cap seconds (for the three openings)"""
import sys, re, subprocess, soundfile as sf, numpy as np
src, dst = sys.argv[1], sys.argv[2]; cap = float(sys.argv[3]) if len(sys.argv) > 3 else 0.3
x, sr = sf.read(src, dtype='float32'); x = x.mean(axis=1) if x.ndim > 1 else x
o = subprocess.run(['ffmpeg', '-hide_banner', '-i', src, '-af', 'silencedetect=noise=-38dB:d=0.2', '-f', 'null', '-'], capture_output=True, text=True).stderr
ss = [float(v) for v in re.findall(r'silence_start: ([\d.]+)', o)]; se = [float(v) for v in re.findall(r'silence_end: ([\d.]+)', o)]
parts, pos = [], 0.0
for a, b in zip(ss, se):
    if a > 0.15 and b - a > cap and b < len(x) / sr - 0.15:
        parts.append(x[int(pos * sr):int((a + cap / 2) * sr)]); pos = b - cap / 2
parts.append(x[int(pos * sr):]); sf.write(dst, np.concatenate(parts), sr); print(dst, round(sum(len(p) for p in parts) / sr, 2))
