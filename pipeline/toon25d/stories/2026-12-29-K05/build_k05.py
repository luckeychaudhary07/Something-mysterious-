#!/usr/bin/env python3
import sys, json, os, re, subprocess, shutil
import numpy as np, soundfile as sf
REPO='/home/claude/something-mysterious-'; P=REPO+'/pipeline'; W='/home/claude/cinema/K05'; V=W+'/v'; os.makedirs(V,exist_ok=True)
def run(*a, cwd=V): subprocess.run(list(a), check=True, cwd=cwd)
CAP=sys.argv[1] if len(sys.argv)>1 else '0.4'
OP={'N':'open_N_p_fit','A':'open_A_p_fit','B':'open_B_p_fit'}
def regions(wav, th='-36dB', d='0.12'):
    y,sr=sf.read(wav,dtype='float32'); y=y.mean(axis=1) if y.ndim>1 else y
    o=subprocess.run(['ffmpeg','-hide_banner','-i',wav,'-af',f'silencedetect=noise={th}:d={d}','-f','null','-'],capture_output=True,text=True).stderr
    ss=[float(v) for v in re.findall(r'silence_start: ([\d.]+)',o)]; se=[float(v) for v in re.findall(r'silence_end: ([\d.]+)',o)]
    dur=len(y)/sr; reg=[]; pos=0.0
    for a,b in zip(ss,se):
        if a>pos+0.05: reg.append((pos,a))
        pos=b
    if pos<dur-0.05: reg.append((pos,dur))
    return reg
def stt_for(wav, words):
    reg=regions(wav); tot=sum(b-a for a,b in reg); wt=[max(2,len(w)) for w in words]; T=sum(wt); out=[]; c=0
    def mp(x):
        cc=0.0
        for a,b in reg:
            if x<=cc+(b-a): return a+(x-cc)
            cc+=b-a
        return reg[-1][1]
    for w in wt:
        s=tot*c/T; e=tot*(c+w)/T; out.append([int(mp(s)*1000),int(mp(e)*1000)]); c+=w
    return out
SC={
 's01':('TANYA','पतंग पकड़ते हुए तुम छत से फिसले थे एक ठंडे हाथ ने तुम्हें खींच लिया पीछे देखा तो छत पर कोई नहीं था',[(0,8,'Tum *chhat se* fisle the.'),(8,15,'Ek *thande haath* ne kheench liya.'),(15,23,'Peeche dekha... *koi nahin* tha.')],'core'),
 's02':('ANDAR_WALA','मैंने बचाया था आधी ज़िंदगी मेरी है',[(0,3,'"*Maine bachaya* tha.'),(3,7,'*Aadhi zindagi* meri hai."')],'core'),
 's03':('TANYA','चार बजने में तीन मिनट अंदर माँ ने उसे चाय दी उसने पी ली बिना फूँक मारे माँ के हाथ से प्याला छूट गया',[(0,5,'*Chaar bajne* mein teen minute.'),(5,11,'Maa ne usse *chai* di.'),(11,17,'Usne *bina phoonk* maare pi li.'),(17,24,'Maa ke haath se *pyala chhoot gaya.*')],'core'),
 's04':('ANDAR_MAA','मेरा बच्चा तो ठंडी चाय भी फूँककर पीता है',[(0,4,'"Mera bachcha *to thandi*'),(4,8,'*chai bhi phoonk kar* peeta hai."')],'core'),
 's05':('TANYA','माँ दरवाज़े की तरफ़ भागीं वो पहले से कुंडी पकड़े खड़ा था',[(0,5,'Maa *darwaze ki taraf* bhaagi.'),(5,12,'Wo *pehle se kundi* pakde khada tha.')],'core'),
 's06':('ANDAR_WALA','पक्का माँ बाहर वाला तो अब दिखता भी नहीं',[(0,2,'"*Pakka,* Maa?'),(2,9,'*Bahar wala* to ab *dikhta bhi nahin.*"')],'core'),
 'sq':('TANYA','माँ दरवाज़ा खोले या न खोले',[(0,3,'Maa *darwaza khole...*'),(3,6,'ya *na khole?*')],'short'),
 'sn':('TANYA','आख़िरी पार्ट कल',[(0,3,'*Aakhri part, kal.*')],'short')}
OPN={'N':('और तुम्हें वो दिन याद आ गया जो तुमने कभी नहीं बताया',[(0,7,'Aur tumhein *wo din yaad* aa gaya...'),(7,12,'jo tumne *kabhi nahin bataya.*')]),
 'A':('ज़्यादातर ने कहा सौदा करो वो हँसा हो चुका',[(0,5,'Zyadatar ne kaha: *sauda karo.*'),(5,9,'Wo hansa: *ho chuka.*')]),
 'B':('ज़्यादातर ने कहा माँ को बताओ पर आवाज़ ही नहीं निकली',[(0,6,'Zyadatar ne kaha: *Maa ko batao.*'),(6,11,'Par *awaaz hi nahin* nikli.')])}
def variant(k):
    ow,caps=OPN[k]; fit=f'{W}/{OP[k]}.wav'
    man=[{'who':'TANYA','wav':f'../{OP[k]}.wav','clip':'clips/00-TANYA.mp3','scope':'short'}]
    stt={'0':stt_for(fit,ow.split())}; lines=[{'seg':0,'w0':a,'w1':b,'cap':c} for a,b,c in caps]
    for i,(wn,(who,tx,cp,sc)) in enumerate(SC.items(),1):
        man.append({'who':who,'wav':f'../{wn}.wav','clip':f'clips/{i:02d}-{who}.mp3','scope':sc}); stt[str(i)]=stt_for(f'{W}/{wn}.wav',tx.split())
        lines+=[{'seg':i,'w0':a,'w1':b,'cap':c} for a,b,c in cp]
    sfx='' if k=='N' else '_'+k
    json.dump(man,open(f'{V}/manifest{sfx}.json','w'),ensure_ascii=False,indent=1); json.dump(stt,open(f'{V}/stt{sfx}.json','w')); json.dump(lines,open(f'{V}/lines{sfx}.json','w'),ensure_ascii=False,indent=1)
    run('python3',P+'/cinema/mkvo.py',f'manifest{sfx}.json',P+'/cinema/voices.json',f'raw{sfx}.wav',f'offsets{sfx}.json','0.15')
    run('python3',P+'/tools/tighten.py',f'raw{sfx}.wav',CAP,'1.0')
    shutil.copy(V+'/vo.wav',f'{V}/vo_{k}.wav'); shutil.copy(V+'/vo.mp3',f'{V}/vo_{k}.mp3')
    run('python3',P+'/toon25d/caps.py',f'raw{sfx}.wav',f'offsets{sfx}.json',f'stt{sfx}.json',f'lines{sfx}.json',f'vo_{k}.wav',f'caps{sfx}.json',CAP,'1.0')
    d=json.load(open(f'{V}/caps{sfx}.json')); return d['clips'][0][1],d
ends={}; ends['N'],d=variant('N'); print('N',d['D_voice'],'open end',round(ends['N'],3))
for k in 'AB':
    for it in range(3):
        e,d=variant(k); diff=e-ends['N']; print(k,'it',it,'open end',round(e,3),'diff',round(diff,3),'D',d['D_voice'])
        if abs(diff)<0.02: break
        f=f'{W}/{OP[k]}.wav'; ratio=(e-0.25)/(ends['N']-0.25)
        subprocess.run(['ffmpeg','-y','-v','error','-i',f,'-af',f'atempo={ratio:.5f}','-ar','24000','-ac','1','/tmp/_f.wav'],check=True); shutil.copy('/tmp/_f.wav',f)
shutil.copy(V+'/vo_N.wav',V+'/vo.wav'); shutil.copy(V+'/vo_N.mp3',V+'/vo.mp3')
