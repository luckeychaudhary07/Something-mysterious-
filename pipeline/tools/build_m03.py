#!/usr/bin/env python3
"""build_m03.py : fits the three openings of M03, writes manifests/stt/lines and builds vo*.mp3 + caps*.json in /home/claude/cinema/M03/v/ (adapted from build_audio.py)"""
import sys, json, os, re, subprocess, shutil
import numpy as np, soundfile as sf
REPO = '/home/claude/something-mysterious-'; P = REPO + '/pipeline'
W = '/home/claude/cinema/M03'; V = W + '/v'; os.makedirs(V, exist_ok=True)
def run(*a, cwd=V): subprocess.run(list(a), check=True, cwd=cwd)
OP = {'N': 'open_N2', 'A': 'open_A', 'B': 'open_B3'}
def wv(n): return n  # words of a clip -> stt windows are silence weighted (open_stt), so 'st' is the word count
CL = [
 ('TANYA','s01',9,[(0,3,'*Teesri raat* thi.'),(3,9,'Ab sirf *teen raatein* baaki.')],'core'),
 ('TANYA','s02',15,[(0,6,'Andar *bahi ka panna* tha.'),(6,12,'Cement *300 bori*, bill mein.'),(12,15,'Lagi sirf *40.*')],'core'),
 ('M_RUBI','s03b',6,[(0,6,'"Yaani *pul ret* se bana tha!"')],'core'),
 ('TANYA','s04',15,[(0,7,'Tumne *panna uthaya.*'),(7,13,'Neeche kaanpte *akshar* likhe the:'),(13,15,'*Raghu, chaukidar.*')],'core'),
 ('TANYA','s05',10,[(0,6,'Aur *naav ke paas*, paani par...'),(6,10,'*Ek aadmi* khada tha.')],'core'),
 ('M_DOOBI','s06',7,[(0,3,'"*Ikatteesva Raghu* hai.'),(3,7,'Usne *sabko roka* tha."')],'core'),
 ('TANYA','s07',15,[(0,7,'Tabhi *godam mein batti* jali.'),(7,15,'Koi *tumhari naav* par torch maar raha tha.')],'core'),
 ('M_RUBI','s08',5,[(0,5,'"Dadaji, *koi aa raha hai!*"')],'core'),
 ('TANYA','sq',8,[(0,4,'*Panna police ko* doge...'),(4,8,'ya *godam par* jaoge?')],'short'),
 ('TANYA','snb',3,[(0,3,'*Part 4, kal.*')],'short')]
OPN = {'N': (17, [(0,8,'Dibbe ka *taala gal chuka* tha,'),(8,17,'aur *dhakkan khud khul gaya.*')]),
       'A': (12, [(0,6,'Zyadatar logon ne kaha: *dibba kholo.*'),(6,12,'Dhakkan khula, *kagaz sookhe* the.')]),
       'B': (14, [(0,7,'Zyadatar logon ne kaha: *Rubi ko bhejo.*'),(7,14,'Wo *nahin gayi*, dibba *khul gaya.*')])}
# 1. openings: pre-tighten + fit
for k in 'NAB': run('python3', W+'/pretight.py', f'../{OP[k]}.wav', f'../{OP[k]}_p.wav', '0.3')
run('python3', P + '/toon25d/openers.py', *[f'../{OP[k]}_p.wav' for k in 'NAB']) if False else subprocess.run(['python3', P + '/toon25d/openers.py'] + [f'{OP[k]}_p.wav' for k in 'NAB'], cwd=W)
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
