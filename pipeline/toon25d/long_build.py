#!/usr/bin/env python3
"""long_build.py plan.json : builds the ONE long 16:9 video of a finished series. NO new voice, NO Speko call.

plan.json = {
  "out": "/home/claude/cinema/long/K-long.mp4",
  "parts": [ {"dir": "pipeline/toon25d/stories/2026-12-26-K01", "mp4": "/home/claude/cinema/long/K01w.mp4", "title": "Raat 1 baje"}, ... in order ... ],
  "cold_open": {"part": 1, "a": 33.7, "b": 37.4},          # optional: 3-6 s of the scariest moment (seconds in that part's own timeline)
  "end": {"mp4": "...", "seconds": 4}                       # optional closing card (rendered 1920x1080 30 fps with audio)
}
Each part mp4 is the wide render of that part's OWN story.js:
  python3 build_page.py <dir>/story.js p.html --wide --sfx <same names> --vo <dir>/vo.mp3 ;  CRF=20 node render.js video p.html K01w.mp4 vo.wav
What is cut out of every part: the cover, the vote-result opening, the question ("asli kaun hai?"), "Part N, kal" and the end card = everything whose
manifest.json scope is "short". What stays: the run of "core" clips, so the story continues without a break. Writes <out>, <out>.chapters.txt and checks the result."""
import sys, json, subprocess, os
plan = json.load(open(sys.argv[1])); out = plan['out']; os.makedirs(os.path.dirname(out), exist_ok=True)
def run(c): subprocess.run(c, check=True)
def dur(f): return float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f], capture_output=True, text=True).stdout)
segs = []
for i, p in enumerate(plan['parts']):
    man = json.load(open(os.path.join(p['dir'], 'manifest.json'))); clips = json.load(open(os.path.join(p['dir'], 'caps.json')))['clips']
    assert len(man) == len(clips), f"{p['dir']}: manifest has {len(man)} clips, caps.json {len(clips)}"
    core = [k for k, m in enumerate(man) if m.get('scope', 'core') == 'core']
    assert core and core == list(range(core[0], core[-1] + 1)), f"{p['dir']}: core clips must be one unbroken run"
    a = max(0.2, clips[core[0]][0] - 0.12); nxt = clips[core[-1] + 1][0] if core[-1] + 1 < len(clips) else dur(p['mp4'])
    b = min(nxt - 0.02, clips[core[-1]][1] + 0.55); segs.append((p['mp4'], round(a, 3), round(b, 3), p.get('title', f'Chapter {i + 1}')))
co = plan.get('cold_open')
if co: segs.insert(0, (plan['parts'][co['part'] - 1]['mp4'], co['a'], co['b'], 'Cold open'))
if plan.get('end'): segs.append((plan['end']['mp4'], 0, plan['end']['seconds'], 'End'))
tmp = []; t = 0; ch = []
for i, (f, a, b, name) in enumerate(segs):
    d = b - a; o = f'{out}.{i:02d}.mp4'; v = 'fps=30,scale=1920:1080,setsar=1,format=yuv420p'
    if name == 'Cold open' or (i == 1 and co): v += f",fade=t={'out' if name == 'Cold open' else 'in'}:st={max(0, d - 0.25) if name == 'Cold open' else 0}:d=0.25"
    run(['ffmpeg', '-y', '-v', 'error', '-ss', str(a), '-t', str(d), '-i', f, '-vf', v, '-af', f'aresample=48000,afade=t=in:st=0:d=0.06,afade=t=out:st={max(0, d - 0.18):.3f}:d=0.18', '-ac', '2',
         '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-c:a', 'pcm_s16le', o.replace('.mp4', '.mov')])
    tmp.append(o.replace('.mp4', '.mov')); ch.append((t, name)); t += dur(tmp[-1])
lst = out + '.txt'; open(lst, 'w').write(''.join(f"file '{x}'\n" for x in tmp))
crf = os.environ.get('CRF', '23')
run(['ffmpeg', '-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', lst, '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11', '-ar', '48000', '-c:v', 'libx264', '-preset', 'medium', '-crf', crf, '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', out])
for x in tmp + [lst]: os.remove(x)
ch = [c for c in ch if c[1] != 'End']
if co: ch = [(0, ch[1][1])] + ch[2:]          # YouTube: first chapter at 00:00, every chapter at least 10 s
open(out + '.chapters.txt', 'w').write('\n'.join(f'{int(s) // 60:02d}:{int(s) % 60:02d} {n}' for s, n in ch) + '\n')
print('long', out, round(dur(out), 1), 's', os.path.getsize(out) // 1048576, 'MB'); print(open(out + '.chapters.txt').read())
