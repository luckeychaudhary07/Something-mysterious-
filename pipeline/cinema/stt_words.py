#!/usr/bin/env python3
"""Word-exact captions: stt_words.py raw.wav stt.txt script.txt vo.wav words.json [tail]
stt.txt = one 'start_ms end_ms' per SCRIPT word (from Speko audio_transcribe on the RAW voice, word_timestamps: true; split/merge
by hand so the counts match). Maps raw times through the same pause cuts as tighten.py (args: ... words.json [tail] [cap] [speed], default 0.5 1.0) and snaps phrase starts to the real voice onsets."""
import sys, re, json, subprocess
raw, stt, script, vo, out = sys.argv[1:6]; tail = float(sys.argv[6]) if len(sys.argv) > 6 else 1.5
CAP = float(sys.argv[7]) if len(sys.argv) > 7 else 0.5; TEMPO = float(sys.argv[8]) if len(sys.argv) > 8 else 1.0  # the same cap / speed you gave tighten.py
def sil(f, d):
    o = subprocess.run(['ffmpeg', '-hide_banner', '-i', f, '-af', f'silencedetect=noise=-38dB:d={d}', '-f', 'null', '-'], capture_output=True, text=True).stderr
    return list(zip([float(v) for v in re.findall(r'silence_start: (-?[\d.]+)', o)], [float(v) for v in re.findall(r'silence_end: ([\d.]+)', o)])), o
cuts = [(a + CAP / 2, b - CAP / 2) for a, b in sil(raw, 0.25)[0] if b - a > CAP]
def m(t):
    r = 0.25
    for a, b in cuts:
        if t >= b: r -= b - a
        elif t > a: r -= t - a
    return (t + r) / TEMPO
L = [l.split() for l in open(script, encoding='utf8') if l.strip()]; T = [tuple(float(v) / 1000 for v in l.split()) for l in open(stt) if l.strip()]
n = sum(map(len, L)); assert n == len(T), f'script {n} words, stt {len(T)}'
S, o = sil(vo, 0.15); D = sum(float(x) * y for x, y in zip(re.search(r'Duration: (\d+):(\d+):([\d.]+)', o).groups(), (3600, 60, 1)))
on = [b for a, b in S]; off = [a for a, b in S]; W = []; i = 0
for l in L:
    q = [[w, m(T[i + k][0]), m(T[i + k][1]), 1 if k == len(l) - 1 else 0] for k, w in enumerate(l)]; i += len(l)
    s = min(on, key=lambda x: abs(x - q[0][1])); e = min(off, key=lambda x: abs(x - q[-1][2]))
    a0, b0 = q[0][1], q[-1][2]; a = s if abs(s - a0) < 0.45 else a0; b = e if abs(e - b0) < 0.45 and e > a + 0.2 else b0
    if W and a < W[-1][2]: a = W[-1][2] + 0.02
    for w in q: w[1], w[2] = (round(a + (x - a0) / max(0.05, b0 - a0) * (b - a), 3) for x in w[1:3])
    W += q; print(f'{a:7.2f}-{b:6.2f}  {" ".join(l)}')
json.dump({'D': round(D + tail, 3), 'words': W}, open(out, 'w'), ensure_ascii=False); print(len(W), 'words, D', round(D + tail, 2))
