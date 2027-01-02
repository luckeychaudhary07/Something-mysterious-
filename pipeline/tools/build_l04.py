#!/usr/bin/env python3
"""build_l04.py : fits the three openings of L04, writes manifests/stt/lines and builds vo*.mp3 + caps*.json in /home/claude/cinema/L04/v/ (adapted from build_audio.py)"""
import sys, json, os, re, subprocess, shutil
import numpy as np, soundfile as sf
REPO = '/home/claude/something-mysterious-'; P = REPO + '/pipeline'
W = '/home/claude/cinema/L04'; V = W + '/v'; os.makedirs(V, exist_ok=True)
def run(*a, cwd=V): subprocess.run(list(a), check=True, cwd=cwd)
OP = {'N': 'open_N', 'A': 'open_A', 'B': 'open_B'}
CL = [
 ('TANYA','c1',9,[(0,6,'Tanvi ka *ank ek ghat gaya.*'),(6,9,'Ab *do.*')],'core'),
 ('L_PATI','c2',11,[(0,4,'"*Jalao,* tab bhi *naapega.*'),(4,11,'Maine isi se *bees saal udhaar* liye the."')],'core'),
 ('TANYA','c3',19,[(0,9,'Us raat *shutter jaam* tha, *aag badh rahi thi.*'),(9,19,'Kishan ne maanga... *bees saal.*')],'core'),
 ('L_PATI','c4',7,[(0,7,'"Par byaaj mein *tum sabke din* jaate hain."')],'core'),
 ('TANYA','c5',12,[(0,7,'Uska chehra *ankon mein pighalne* laga.'),(7,12,'Aankhon ki jagah... *do shoonya.*')],'core'),
 ('L_BABUJI','c6',8,[(0,8,'"Bahu, isiliye maine *chaabi* apne paas rakhi thi."')],'core'),
 ('TANYA','sq',7,[(0,3,'*Feeta kaat* dogi...'),(3,7,'ya *poori baat* sunogi?')],'short'),
 ('TANYA','sn',3,[(0,3,'*Part 5, kal.*')],'short')]
OPN = {'N': (15, [(0,8,'Tumne kaanpte haath se *maachis jalayi*'),(8,15,'Par *lau baithi hi nahin.*')]),
       'A': (14, [(0,7,'Zyadatar logon ne kaha: *kurta jala do.*'),(7,14,'Tumne jalaya, par *lau baithi hi nahin.*')]),
       'B': (14, [(0,7,'Zyadatar logon ne kaha: *feete se baat karo.*'),(7,14,'Tumne ki, aur *kurta kaanp utha.*')])}
def open_stt(wav, n):
    y, sr = sf.read(wav, dtype='float32'); y = y.mean(axis=1) if y.ndim > 1 else y
    o = subprocess.run(['ffmpeg', '-hide_banner', '-i', wav, '-af', 'silencedetect=noise=-36dB:d=0.12', '-f', 'null', '-'], capture_output=True, text=True).stderr
    ss = [float(v) for v in re.findall(r'silence_start: ([\d.]+)', o)]; se = [float(v) for v in re.findall(r'silence_end: ([\d.]+)', o)]
    dur = len(y) / sr; reg = []; pos = 0.0
    for a, b in zip(ss, se):
        if a > pos + 0.05: reg.append((pos, a))
        pos = b
    if pos < dur - 0.05: reg.append((pos, dur))
    tot = sum(b - a for a, b in reg); out = []; cum = 0.0
    for i in range(n):
        s = tot * i / n; e = tot * (i + 1) / n
        def mp(x):
            c = 0.0
            for a, b in reg:
                if x <= c + (b - a): return a + (x - c)
                c += b - a
            return reg[-1][1]
        out.append([int(mp(s) * 1000), int(mp(e) * 1000)])
    return out

def variant(k):
    n, caps = OPN[k]; fit = f'{W}/{OP[k]}_p_fit.wav'
    man = [{'who': 'TANYA', 'wav': f'../{OP[k]}_p_fit.wav', 'clip': 'clips/00-TANYA.mp3', 'scope': 'short'}]
    stt = {'0': open_stt(fit, n)}; lines = [{'seg': 0, 'w0': a, 'w1': b, 'cap': c} for a, b, c in caps]
    for i, (who, wn, st, cp, sc) in enumerate(CL, 1):
        man.append({'who': who, 'wav': f'../{wn}.wav', 'clip': f'clips/{i:02d}-{who}.mp3', 'scope': sc}); stt[str(i)] = open_stt(f'{W}/{wn}.wav', st)
        lines += [{'seg': i, 'w0': a, 'w1': b, 'cap': c} for a, b, c in cp]
    sfx = '' if k == 'N' else '_' + k
    json.dump(man, open(f'{V}/manifest{sfx}.json', 'w'), ensure_ascii=False, indent=1); json.dump(stt, open(f'{V}/stt{sfx}.json', 'w')); json.dump(lines, open(f'{V}/lines{sfx}.json', 'w'), ensure_ascii=False, indent=1)
    run('python3', P + '/cinema/mkvo.py', f'manifest{sfx}.json', P + '/cinema/voices.json', f'raw{sfx}.wav', f'offsets{sfx}.json', '0.15')
    run('python3', P + '/tools/tighten.py', f'raw{sfx}.wav', '0.4', '1.0')
    shutil.copy(V + '/vo.wav', f'{V}/vo_{k}.wav'); shutil.copy(V + '/vo.mp3', f'{V}/vo_{k}.mp3')
    run('python3', P + '/toon25d/caps.py', f'raw{sfx}.wav', f'offsets{sfx}.json', f'stt{sfx}.json', f'lines{sfx}.json', f'vo_{k}.wav', f'caps{sfx}.json', '0.4', '1.0')
    d = json.load(open(f'{V}/caps{sfx}.json')); return d['clips'][0][1], d
ends = {}
ends['N'], d = variant('N'); print('N', d['D_voice'], 'open ends', round(ends['N'], 3))
for k in 'AB':
    for it in range(3):
        e, d = variant(k); diff = e - ends['N']
        print(k, 'it', it, 'open end', round(e, 3), 'diff', round(diff, 3), 'D', d['D_voice'])
        if abs(diff) < 0.02: break
        f = f'{W}/{OP[k]}_p_fit.wav'; ratio = (e - 0.25) / (ends['N'] - 0.25)
        subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', f, '-af', f'atempo={ratio:.5f}', '-ar', '24000', '-ac', '1', '/tmp/_f.wav'], check=True); shutil.copy('/tmp/_f.wav', f)
shutil.copy(V + '/vo_N.wav', V + '/vo.wav'); shutil.copy(V + '/vo_N.mp3', V + '/vo.mp3')
