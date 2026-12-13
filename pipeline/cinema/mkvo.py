#!/usr/bin/env python3
"""mkvo.py manifest.json voices.json out_raw.wav out_offsets.json [gap_s]
Builds the multi-character voice-over.
manifest = [{"who":"NARR","wav":"seg01.wav"},{"who":"DAADI","wav":"seg02.wav"}, ...]  (Speko clips, in story order)
Each clip gets its character's ffmpeg fx chain (voices.json), leading/trailing silence is trimmed, a short gap is put
between clips (0.30 s default), and everything is joined into out_raw.wav (24 kHz mono).
out_offsets.json = [{"who","start","end"}...] in seconds: add each clip's start to its own word times
(Speko audio_transcribe of that clip's synthesis_id) to get word times for the whole raw.wav.
Then continue as usual: tighten.py raw.wav 0.5 1.0 -> vo.wav, stt_words.py ... -> words.json."""
import sys, json, subprocess, tempfile, os
import numpy as np, soundfile as sf
man = json.load(open(sys.argv[1])); V = json.load(open(sys.argv[2]))
out, offs = sys.argv[3], sys.argv[4]
gap = float(sys.argv[5]) if len(sys.argv) > 5 else 0.30
SR = 24000
def trim(y, thr=0.006):
    idx = np.where(np.abs(y) > thr)[0]
    if len(idx) == 0: return y
    return y[max(0, idx[0] - int(0.03 * SR)): idx[-1] + int(0.12 * SR)]
parts, offsets, t = [], [], 0.0
tmp = tempfile.mkdtemp()
for i, m in enumerate(man):
    fx = V[m['who']].get('fx', '')
    src = m['wav']
    if fx:
        dst = os.path.join(tmp, f'{i}.wav')
        subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', src, '-af', fx + ',aresample=24000', '-ac', '1', dst], check=True)
        src = dst
    y, sr = sf.read(src, dtype='float32')
    if y.ndim > 1: y = y.mean(axis=1)
    if sr != SR:
        raise SystemExit(f'{m["wav"]}: sample rate {sr}, expected {SR}')
    y = trim(y)
    # level each character to a similar loudness (rms), the narrator is the reference
    rms = float(np.sqrt(np.mean(y ** 2)) + 1e-9); y = y * (0.09 / rms); y = np.clip(y, -0.95, 0.95)
    if parts:
        parts.append(np.zeros(int(gap * SR), dtype='float32')); t += gap
    offsets.append({'who': m['who'], 'start': round(t, 3), 'end': round(t + len(y) / SR, 3)})
    parts.append(y); t += len(y) / SR
sf.write(out, np.concatenate(parts), SR)
json.dump(offsets, open(offs, 'w'), indent=1)
print('wrote', out, round(t, 2), 's', len(man), 'clips')
