#!/usr/bin/env python3
import sys, json, os, re, subprocess, shutil
import numpy as np, soundfile as sf
REPO='/home/claude/something-mysterious-'; P=REPO+'/pipeline'
W='/home/claude/cinema/H05'; V=W+'/v'; os.makedirs(V,exist_ok=True)
def run(*a,cwd=V): subprocess.run(list(a),check=True,cwd=cwd)
def regions(wav):
    y,sr=sf.read(wav,dtype='float32'); y=y.mean(axis=1) if y.ndim>1 else y
    o=subprocess.run(['ffmpeg','-hide_banner','-i',wav,'-af','silencedetect=noise=-36dB:d=0.12','-f','null','-'],capture_output=True,text=True).stderr
    ss=[float(v) for v in re.findall(r'silence_start: ([\d.]+)',o)]; se=[float(v) for v in re.findall(r'silence_end: ([\d.]+)',o)]
    dur=len(y)/sr; reg=[]; pos=0.0
    for a,b in zip(ss,se):
        if a>pos+0.05: reg.append((pos,a))
        pos=b
    if pos<dur-0.05: reg.append((pos,dur))
    return reg or [(0,dur)]
def wtimes(wav,text):
    ws=text.split(); wt=[max(2,len(w)) for w in ws]; reg=regions(wav); tot=sum(b-a for a,b in reg); S=sum(wt); out=[]; c=0
    def mp(x):
        cc=0.0
        for a,b in reg:
            if x<=cc+(b-a)+1e-9: return a+(x-cc)
            cc+=b-a
        return reg[-1][1]
    for w in wt:
        out.append([int(mp(tot*c/S)*1000),int(mp(tot*(c+w)/S)*1000)]); c+=w
    return out
# (who, wavname, text, [(w0,w1,cap)], scope)
CL=[
 ('TANYA','h01','और उसने तुम्हें तुम्हारे घर के नाम से बुलाया तुम्हारे पैर अपने आप चल पड़े',[(0,9,'Usne tumhein *ghar ke naam* se bulaya.'),(9,15,'Tumhare *pair apne aap* chal pade.')],'core'),
 ('TANYA','h01b','माँ अँधेरे में तुम्हें ढूँढ रही थीं',[(0,7,'Maa *andhere mein* dhundh rahi thin.')],'core'),
 ('NAAM_MAA','h02','कहाँ हो तुम',[(0,3,'"*Kahan ho* tum?"')],'core'),
 ('TUM','h03','माँ मैं यहाँ हूँ',[(0,4,'"Maa, *main yahan* hoon."')],'core'),
 ('NAAM_NAKLI','h04','माँ मैं यहाँ हूँ',[(0,4,'"Maa, *main yahan* hoon."')],'core'),
 ('TANYA','h05','दो आवाज़ें बिल्कुल एक जैसी माँ ने अंधेरे में दोनों हाथ बढ़ाए एक हाथ गरम था एक बर्फ़ जैसा',[(0,5,'*Do awaazein.* Bilkul ek jaisi.'),(5,12,'Maa ne *dono haath* badhaye.'),(12,16,'Ek haath *garam* tha.'),(16,19,'Ek... *barf jaisa.*')],'core'),
 ('NAAM_MAA','h06','मिल गया मेरा बच्चा',[(0,4,'"*Mil gaya*... mera bachcha."')],'core'),
 ('TANYA','h06b','तुमने चीख़ना चाहा पर आवाज़ ही नहीं निकली',[(0,3,'Tumne *cheekhna* chaha...'),(3,8,'par *awaaz hi nahin* nikli.')],'core'),
 ('TANYA','h07','लाइट जली माँ ने जिसका हाथ पकड़ा था वो तुम नहीं थे',[(0,2,'*Light jali.*'),(2,8,'Maa ne jiska *haath pakda* tha...'),(8,12,'wo *tum nahin* the.')],'core'),
 ('TANYA','hq','माँ को पुकारोगे या उसे उसके नाम से',[(0,3,'*Maa ko* pukaroge...'),(3,8,'ya *usse, uske naam* se?')],'short'),
 ('TANYA','hn','आख़िरी पार्ट कल',[(0,3,'*Aakhri part, kal.*')],'short')]
OP={'N':'open_N2','A':'open_A','B':'open_B'}
OPT={'N':'तुम्हारे हाथ से फ़ोटो गिर गई और अँधेरे में लाइट फिर चली गई','A':'ज़्यादातर लोगों ने कहा नाम बोलो माँ ने तुम्हारा मुँह बंद कर दिया','B':'ज़्यादातर लोगों ने कहा फ़ोटो जला दो पर माचिस बुझ गई'}
OPC={'N':[(0,6,'Tumhare haath se *photo gir gayi*...'),(6,13,'aur andhere mein *light phir chali gayi.*')],
     'A':[(0,6,'Zyadatar logon ne kaha: *naam bolo.*'),(6,13,'Maa ne *tumhara munh band* kar diya.')],
     'B':[(0,7,'Zyadatar logon ne kaha: *photo jala do.*'),(7,11,'Par *maachis bujh gayi.*')]}
if not os.path.exists(f'{W}/{OP["N"]}_p_fit.wav') or '--refit' in sys.argv:
    for k in 'NAB': run('python3','/home/claude/cinema/pretight.py',f'../{OP[k]}.wav',f'../{OP[k]}_p.wav','0.3')
    subprocess.run(['python3',P+'/toon25d/openers.py']+[f'{OP[k]}_p.wav' for k in 'NAB'],cwd=W)
def variant(k):
    fit=f'{W}/{OP[k]}_p_fit.wav'
    man=[{'who':'TANYA','wav':f'../{OP[k]}_p_fit.wav','clip':'clips/00-TANYA.mp3','scope':'short'}]
    stt={'0':wtimes(fit,OPT[k])}; lines=[{'seg':0,'w0':a,'w1':b,'cap':c} for a,b,c in OPC[k]]
    for i,(who,wn,tx,cp,sc) in enumerate(CL,1):
        man.append({'who':who,'wav':f'../{wn}.wav','clip':f'clips/{i:02d}-{who}.mp3','scope':sc}); stt[str(i)]=wtimes(f'{W}/{wn}.wav',tx)
        lines+=[{'seg':i,'w0':a,'w1':b,'cap':c} for a,b,c in cp]
    sfx='' if k=='N' else '_'+k
    json.dump(man,open(f'{V}/manifest{sfx}.json','w'),ensure_ascii=False,indent=1); json.dump(stt,open(f'{V}/stt{sfx}.json','w')); json.dump(lines,open(f'{V}/lines{sfx}.json','w'),ensure_ascii=False,indent=1)
    run('python3',P+'/cinema/mkvo.py',f'manifest{sfx}.json',P+'/cinema/voices.json',f'raw{sfx}.wav',f'offsets{sfx}.json','0.15')
    run('python3',P+'/tools/tighten.py',f'raw{sfx}.wav','0.4','1.0')
    shutil.copy(V+'/vo.wav',f'{V}/vo_{k}.wav'); shutil.copy(V+'/vo.mp3',f'{V}/vo_{k}.mp3')
    run('python3',P+'/toon25d/caps.py',f'raw{sfx}.wav',f'offsets{sfx}.json',f'stt{sfx}.json',f'lines{sfx}.json',f'vo_{k}.wav',f'caps{sfx}.json','0.4','1.0')
    d=json.load(open(f'{V}/caps{sfx}.json')); return d['clips'][0][1],d
ends={}; ends['N'],d=variant('N'); print('N',d['D_voice'],'open ends',round(ends['N'],3))
for k in 'AB':
    for it in range(3):
        e,d=variant(k); diff=e-ends['N']; print(k,'it',it,'open end',round(e,3),'diff',round(diff,3),'D',d['D_voice'])
        if abs(diff)<0.02: break
        f=f'{W}/{OP[k]}_p_fit.wav'; ratio=(e-0.25)/(ends['N']-0.25)
        subprocess.run(['ffmpeg','-y','-v','error','-i',f,'-af',f'atempo={ratio:.5f}','-ar','24000','-ac','1','/tmp/_f5.wav'],check=True); shutil.copy('/tmp/_f5.wav',f)
shutil.copy(V+'/vo_N.wav',V+'/vo.wav'); shutil.copy(V+'/vo_N.mp3',V+'/vo.mp3')
