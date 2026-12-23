#!/usr/bin/env python3
"""caps.py raw.wav offsets.json stt.json lines.json vo.wav out.json [cap=0.4] [tempo=1.0] [tail=3.0]

Turns Speko word timings into the CAPS array of a Horror Toon 2.5D story block.

  raw.wav       output of mkvo.py (all clips joined, before tighten.py)
  offsets.json  output of mkvo.py: [{"who","start","end"}...] in seconds, one per clip (= one per manifest entry)
  stt.json      {"<clip index>": [[start_ms, end_ms], ...one pair per SCRIPT word of that clip...]}
                (from Speko audio_transcribe word_timestamps on that clip's synthesis_id; if the transcript has a
                different number of words than the script, merge/split by hand so the counts match; for a clip
                with only one caption line you may leave it out: the whole clip is then used)
  lines.json    [{"seg": <clip index>, "w0": <first word, default 0>, "w1": <end word (exclusive), default all>,
                  "cap": "Hinglish caption with *red* words"}, ...] in story order, one entry per caption
  vo.wav        output of tighten.py with the SAME cap/tempo given here (default 0.5/1.0 -> use the same numbers!)
  out.json      {"D_voice": seconds, "caps": [[start, end, "cap"], ...], "clips": [[start, end, who], ...]}

Times are mapped through the same pause cuts as tighten.py and each caption start/end is snapped to the nearest real
voice onset/offset of vo.wav (within 0.45 s), so the words appear when they are spoken."""
import sys, re, json, subprocess

raw, offs_f, stt_f, lines_f, vo, out = sys.argv[1:7]
CAP = float(sys.argv[7]) if len(sys.argv) > 7 else 0.4
TEMPO = float(sys.argv[8]) if len(sys.argv) > 8 else 1.0
offs = json.load(open(offs_f)); stt = json.load(open(stt_f)); lines = json.load(open(lines_f))


def sil(f, d):
    o = subprocess.run(['ffmpeg', '-hide_banner', '-i', f, '-af', f'silencedetect=noise=-38dB:d={d}', '-f', 'null', '-'],
                       capture_output=True, text=True).stderr
    return list(zip([float(v) for v in re.findall(r'silence_start: (-?[\d.]+)', o)],
                    [float(v) for v in re.findall(r'silence_end: ([\d.]+)', o)])), o


cuts = [(a + CAP / 2, b - CAP / 2) for a, b in sil(raw, 0.25)[0] if b - a > CAP]


def m(t):  # raw time -> vo time (same maths as tighten.py: cut long pauses, 0.25 s lead-in, tempo)
    r = 0.25
    for a, b in cuts:
        if t >= b:
            r -= b - a
        elif t > a:
            r -= t - a
    return (t + r) / TEMPO


S, o = sil(vo, 0.15)
D = sum(float(x) * y for x, y in zip(re.search(r'Duration: (\d+):(\d+):([\d.]+)', o).groups(), (3600, 60, 1)))
on = [b for a, b in S]
off = [a for a, b in S] + [D]
caps = []
for ln in lines:
    i = ln['seg']; base = offs[i]['start']; words = stt.get(str(i))
    if words:
        w0 = ln.get('w0', 0); w1 = ln.get('w1') or len(words)
        a0 = base + words[w0][0] / 1000; b0 = base + words[w1 - 1][1] / 1000
    else:
        a0, b0 = base, offs[i]['end']
    a0, b0 = m(a0), m(b0)
    s = min(on, key=lambda x: abs(x - a0)); e = min(off, key=lambda x: abs(x - b0))
    a = s if abs(s - a0) < 0.45 else a0
    b = e if abs(e - b0) < 0.45 and e > a + 0.2 else b0
    if caps and a < caps[-1][1] + 0.02:
        a = caps[-1][1] + 0.02
    caps.append([round(a, 2), round(max(b, a + 0.3), 2), ln['cap']])
    print(f"{a:7.2f}-{b:6.2f}  {ln['cap']}")
clips = [[round(m(x['start']), 2), round(m(x['end']), 2), x['who']] for x in offs]
json.dump({'D_voice': round(D, 2), 'caps': caps, 'clips': clips}, open(out, 'w'), ensure_ascii=False, indent=1)
print('voice', round(D, 2), 's;', len(caps), 'captions')
