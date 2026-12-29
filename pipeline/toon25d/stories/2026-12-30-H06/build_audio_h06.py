#!/usr/bin/env python3
import sys, json, os, re, subprocess, shutil
import numpy as np, soundfile as sf
REPO='/home/claude/something-mysterious-'; P=REPO+'/pipeline'
W='/home/claude/cinema/H06'; V=W+'/v'; os.makedirs(V,exist_ok=True)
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
 ('TANYA','s1','तभी पैर के नीचे कुछ आया एक छोटी चप्पल दूसरी वाली उसके तले पर एक नाम लिखा था',[(0,6,'Tabhi *pair ke neeche* kuch aaya.'),(6,11,'Ek *chhoti chappal.* Doosri wali.'),(11,18,'Uske *tale par*... ek *naam* likha tha.')],'core'),
 ('TANYA','s2','चालीस साल से ये नाम किसी ने नहीं लिया था',[(0,3,'*Chalis saal* se'),(3,9,'ye *naam kisi ne nahin* liya tha.')],'core'),
 ('TUM','s3','गुड्डू घर आ जाओ',[(0,4,'"*Guddu...* ghar aa jao."')],'core'),
 ('TANYA','s4','सन्नाटा फिर वही छोटी सी आवाज़ आई पर इस बार वो रो रहा था',[(0,7,'*Sannata.* Phir wahi *chhoti si awaaz.*'),(7,14,'Par is baar... wo *ro raha* tha.')],'core'),
 ('NAAM_BACHCHA','s5','आया माँ',[(0,2,'"*Aaya...* Maa."')],'core'),
 ('TANYA','s6','लाइट जल गई तुम माँ के सामने खड़े थे और दरवाज़े पर दो छोटी चप्पलें साथ-साथ',[(0,3,'*Light jal gayi.*'),(3,9,'Tum *Maa ke saamne* khade the.'),(9,16,'Aur darwaze par *do chhoti chappalein,* saath-saath.')],'core'),
 ('TANYA','s7','उस रात तुम पहली बार लाइट बंद करके सोए तभी फ़ोन जला एक नया कमेंट था',[(0,9,'Us raat tum *pehli baar* light *band karke* soye.'),(9,12,'Tabhi *phone jala.*'),(12,16,'Ek *naya comment* tha.')],'core'),
 ('NAKLI_TUM','s8','मेरा भी एक घर का नाम है',[(0,6,'"*Mera bhi*... ek *ghar ka naam* hai."')],'core'),
 ('TANYA','s9','और कमेंट करने वाले का नाम तुम्हारा था',[(0,6,'Aur comment karne wale ka *naam...*'),(6,8,'*tumhara tha.*')],'core'),
 ('TANYA','sn','नई कहानी कल',[(0,3,'*Nayi kahani, kal.*')],'short')]
OP={'N':'open_N','A':'open_A','B':'open_B'}
OPT={'N':'तुम अंधेरे में खड़े थे और माँ को तुम दिखाई देना बंद हो गए थे','A':'ज़्यादातर ने कहा माँ को पुकारो पर माँ ने सुना ही नहीं','B':'ज़्यादातर ने कहा उसका नाम लो पर नाम था क्या'}
OPC={'N':[(0,5,'Tum *andhere mein* khade the...'),(5,14,'aur Maa ko *tum dikhna band* ho gaye the.')],
     'A':[(0,5,'Zyadatar ne kaha: *Maa ko pukaro.*'),(5,11,'Par Maa ne *suna hi nahin.*')],
     'B':[(0,5,'Zyadatar ne kaha: *uska naam lo.*'),(5,10,'Par *naam tha kya?*')]}
if False:
    for k in 'NAB': run('python3','/home/claude/something-mysterious-/pipeline/tools/pretight.py',f'../{OP[k]}.wav',f'../{OP[k]}_p.wav','0.3')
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
        subprocess.run(['ffmpeg','-y','-v','error','-i',f,'-af',f'atempo={ratio:.5f}','-ar','24000','-ac','1','/tmp/_f6.wav'],check=True); shutil.copy('/tmp/_f6.wav',f)
shutil.copy(V+'/vo_N.wav',V+'/vo.wav'); shutil.copy(V+'/vo_N.mp3',V+'/vo.mp3')
