#!/usr/bin/env python3
"""build_audio.py <K|H> : fits the three openings, writes manifests/stt/lines and builds vo*.mp3 + caps*.json in <S>04/v/"""
import sys, json, os, re, subprocess, shutil
import numpy as np, soundfile as sf
S = sys.argv[1]; REPO = '/home/claude/something-mysterious-'; P = REPO + '/pipeline'
W = f'/home/claude/cinema/{S}04'; V = W + '/v'; os.makedirs(V, exist_ok=True)
def run(*a, cwd=V): subprocess.run(list(a), check=True, cwd=cwd)
if S == 'K':
    OP = {'N': 'open_N', 'A': 'open_A3', 'B': 'open_B2'}
    CL = [  # (who, wavname, stt, [(w0,w1,cap)], scope)
     ('TANYA','s01',[[0,200],[200,500],[500,600],[600,1200],[1200,1700],[1700,1800],[1800,2200],[2200,2500]],[(0,4,'Tum *padosi ke ghar* bhaage.'),(4,8,'Uncle ne *darwaza khola.*')],'core'),
     ('PADOSI','s02b',[[0,400],[400,600],[1100,1600],[1600,1900],[1900,2300],[2300,2600],[2600,2700]],[(0,2,'"*Kaun hai?*'),(2,7,'Yahan to *koi nahin hai.*"')],'core'),
     ('TANYA','s03',[[100,200],[200,700],[700,1200],[1200,1500],[1500,1700],[1700,1800],[2700,3000],[3000,3300],[3300,3600],[4400,4700],[4700,5100],[5100,5200],[6200,6600],[6600,7000],[7000,7400],[7400,7500]],[(0,6,'Wo *aar-paar dekh* rahe the.'),(6,9,'Tumne *phone khola.*'),(9,12,'Har photo mein...'),(12,16,'Tumhari *jagah khaali* thi.')],'core'),
     ('TANYA','s04',[[100,400],[1000,1200],[1200,1600],[1600,1900],[1900,2000],[3400,3600],[3600,3800],[3800,4100],[4100,4400]],[(0,5,'Phir us *khaali jagah* mein...'),(5,9,'*Koi aur* dikhne laga.')],'core'),
     ('TANYA','s05',[[0,400],[400,1100],[1500,2000],[2000,2100],[2100,2300],[2300,2400],[3500,3800],[3800,4000],[4000,4200],[4200,4500],[4500,4600]],[(0,6,'Tumhari *ungliyan dhundhli* ho rahi thin.'),(6,11,'Tabhi *Maa ka phone* aaya.')],'core'),
     ('ANDAR_WALA','s06',[[100,700],[700,900],[900,1100],[2200,2400],[2400,2900],[3800,4100],[4100,4300],[4300,4500],[4500,4700],[4700,5200]],[(0,3,'"*Chaar baje* tak.'),(3,10,'Phir tum *kisi ko yaad nahin* rahoge."')],'core'),
     ('TUM','s07',[[100,200],[200,400],[400,800]],[(0,3,'"Tum *ho kaun?*"')],'core'),
     ('ANDAR_WALA','s08',[[200,600],[1400,2000],[2700,2900],[2900,3100],[3100,3500],[3500,3600],[3600,4100],[4100,4400],[4400,4800],[4800,5000]],[(0,2,'"*Wahi...*'),(2,10,'jisne us din *chhat par* tumhara *haath pakda tha.*"')],'core'),
     ('TANYA','sq',[[100,300],[300,600],[600,1000],[1500,1600],[1600,1800],[1800,2000],[2000,2200],[2200,2600]],[(0,3,'*Usse sauda karoge...*'),(3,8,'ya *Maa ko sab* bataoge?')],'short'),
     ('TANYA','sn',[[400,500],[500,1000],[1500,1800]],[(0,3,'*Part 5, kal.*')],'short')]
    OPN = {'N': (9, [(0,3,'Tumne *darwaza peeta*...'),(3,9,'Andar se *kisi ne jawab nahin diya.*')]),
           'A': (12, [(0,8,'Sabse zyada logon ne kaha: *darwaza tod do.*'),(8,12,'Wo *hila tak nahin.*')]),
           'B': (10, [(0,6,'Zyadatar ne kaha: *subah tak ruko.*'),(6,10,'Par *subah door thi.*')])}
else:
    OP = {'N': 'open_N3', 'A': 'open_A3', 'B': 'open_B'}
    CL = [
     ('TANYA','h01',[[0,400],[400,500],[500,900],[900,1300],[1300,1600],[2600,2900],[2900,3100],[3100,3600],[3600,3900],[3900,4000],[5200,5500],[5500,5600],[5600,6000],[6900,7500],[7500,7600],[7600,7800]],[(0,5,'Maa ne *purana sanduk* khola.'),(5,10,'Photo mein *teen bachche* the.'),(10,16,'Ek ka chehra... *khurcha hua* tha.')],'core'),
     ('TUM','h02',[[0,300],[800,1000],[1000,1200],[1200,1300]],[(0,4,'"Maa, *ye kaun hai?*"')],'core'),
     ('NAAM_MAA','h03',[[100,500],[500,800],[800,900],[900,1400],[1400,1700],[2400,2700],[2700,3000],[3000,3200],[3200,3500]],[(0,5,'"Tumhare Papa ka *chhota bhai.*'),(5,9,'*Saat saal* ka tha."')],'core'),
     ('TANYA','h04',[[100,500],[500,600],[600,1000],[1600,2000],[2000,2100],[2100,2500],[3100,3400],[3400,3500],[3500,3600],[3600,4000],[4000,4100],[4100,4400],[4400,4500],[4500,4800],[5600,5900],[5900,6400],[6400,6600]],[(0,6,'*Chalis saal pehle* aisi hi raat.'),(6,14,'Kisi ne use *ghar ke naam* se bulaya.'),(14,17,'Usne *jawab diya.*')],'core'),
     ('NAAM_BACHCHA','h05',[[100,600]],[(0,1,'"*Aaya...*"')],'core'),
     ('TANYA','h06',[[0,200],[200,400],[400,600],[600,900],[900,1100],[1100,1400],[2400,2700],[2700,2800],[2800,3100],[3100,3400],[3400,3900],[3900,4400],[4400,4600],[4600,4800]],[(0,6,'Aur wo *phir kabhi nahin mila.*'),(6,14,'Sanduk mein bas *ek chhoti chappal* bachi thi.')],'core'),
     ('NAAM_MAA','h07',[[100,200],[200,500],[500,700],[700,900],[900,1000],[1000,1400],[1400,1700],[1700,2000],[2000,2300],[2300,2400]],[(0,5,'"Tab se *is ghar mein*'),(5,10,'uska *naam lena mana* hai."')],'core'),
     ('TANYA','h08',[[100,400],[400,700],[700,900],[900,1200],[1200,1400],[2100,2400],[2400,2800],[2800,3000],[3000,3300]],[(0,5,'Tabhi *photo wale bachche* ne...'),(5,9,'*Sir ghumakar* tumhein dekha.')],'core'),
     ('NAAM_BACHCHA','h09',[[100,400],[400,900],[1500,1800],[1800,2000],[2000,2400],[2400,2600]],[(0,2,'"Mera *naam*...'),(2,6,'*kisi ko yaad* hai?"')],'core'),
     ('TANYA','hq',[[100,400],[400,700],[700,1400],[1600,1800],[1800,2300],[2300,2500],[2500,2800]],[(0,3,'*Uska naam bologe...*'),(3,7,'ya *photo jala doge?*')],'short'),
     ('TANYA','hn',[[0,200],[200,600],[1400,1600]],[(0,3,'*Part 5, kal.*')],'short')]
    OPN = {'N': (10, [(0,6,'Ab uske paas *sab naam* the...'),(6,10,'Aur *tumhara ghar ka naam* bhi.')]),
           'A': (11, [(0,7,'Zyadatar logon ne kaha: *haan, likha tha.*'),(7,11,'*Naam ab uske paas.*')]),
           'B': (11, [(0,6,'Zyadatar logon ne kaha: *nahin likha.*'),(6,9,'Wo *bach gaye.*'),(9,11,'*Tum nahin.*')])}
# 1. openings: pre-tighten + fit
for k in 'NAB': run('python3', '/home/claude/cinema/pretight.py', f'../{OP[k]}.wav', f'../{OP[k]}_p.wav', '0.3')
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
        man.append({'who': who, 'wav': f'../{wn}.wav', 'clip': f'clips/{i:02d}-{who}.mp3', 'scope': sc}); stt[str(i)] = st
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
