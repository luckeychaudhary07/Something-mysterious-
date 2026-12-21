#!/usr/bin/env python3
"""segwords.py DIR "n1,n2,..." TEMPO [CAP] : per-segment words.json for a multi-voice story.
Maps each segment of raw.wav (offsets.json) through tighten.py's silence cuts + tempo into vo.wav, runs words.py on that piece only."""
import sys, json, re, subprocess, os
import soundfile as sf
d, counts, tempo = sys.argv[1], [int(x) for x in sys.argv[2].split(',')], float(sys.argv[3]); cap = float(sys.argv[4]) if len(sys.argv) > 4 else 0.4
os.chdir(d)
offs = json.load(open('offsets.json'))
out = subprocess.run(['ffmpeg', '-hide_banner', '-i', 'raw.wav', '-af', 'silencedetect=noise=-38dB:d=0.25', '-f', 'null', '-'], capture_output=True, text=True).stderr
ss = [float(v) for v in re.findall(r'silence_start: ([\d.]+)', out)]; se = [float(v) for v in re.findall(r'silence_end: ([\d.]+)', out)]
cuts = [(a + cap / 2, b - cap / 2) for a, b in zip(ss, se) if b - a > cap]
def f(x):
    r = 0.0
    for a, b in cuts:
        if x >= b: r += b - a
        elif x > a: r += x - a
    return (x - r + 0.25) / tempo
L = [l for l in open('script.txt', encoding='utf8').read().split('\n') if l.strip()]
assert sum(counts) == len(L), (sum(counts), len(L)); assert len(counts) == len(offs)
W = []; i0 = 0
for o, n in zip(offs, counts):
    s, e = max(0, f(o['start']) - 0.12), f(o['end']) + 0.12
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', 'vo.wav', '-ss', f'{s:.3f}', '-to', f'{e:.3f}', '-ac', '1', 'piece.wav'], check=True)
    open('piece.txt', 'w', encoding='utf8').write('\n'.join(L[i0:i0 + n]) + '\n'); i0 += n
    r = subprocess.run(['python3', '../sk/scripts/words.py', 'piece.txt', 'piece.json', '--audio', 'piece.wav', '--lead', '0', '--tail', '0'], capture_output=True, text=True)
    if r.returncode: print(r.stdout, r.stderr); sys.exit(1)
    for w in json.load(open('piece.json'))['words']: W.append([w[0], round(w[1] + s, 3), round(w[2] + s, 3), w[3]])
    print(f"seg {o['who']:11s} {s:6.2f}-{e:6.2f}  first '{W[-n*0-1][0]}'")
D = round(W[-1][2] + 1.5, 3); json.dump({'D': D, 'words': W}, open('words.json', 'w'), ensure_ascii=False); print('D', D)
for k in range(len(W)):
    if W[k][3]: print(f'{W[k][1]:.2f}', W[k][0])
