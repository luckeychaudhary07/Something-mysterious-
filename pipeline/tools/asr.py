import sherpa_onnx, soundfile as sf, numpy as np, re, subprocess, json, sys
M='/home/claude/models/sherpa-onnx-whisper-small/'
rec=sherpa_onnx.OfflineRecognizer.from_whisper(encoder=M+'small-encoder.int8.onnx',decoder=M+'small-decoder.int8.onnx',tokens=M+'small-tokens.txt',language='hi',task='transcribe',num_threads=2)
for d in sys.argv[1:]:
    x,sr=sf.read(d+'/vo.wav',dtype='float32'); D=len(x)/sr
    out=subprocess.run(['ffmpeg','-hide_banner','-i',d+'/vo.wav','-af','silencedetect=noise=-35dB:d=0.3','-f','null','-'],capture_output=True,text=True).stderr
    ss=[float(v) for v in re.findall(r'silence_start: ([\d.]+)',out)]; se=[float(v) for v in re.findall(r'silence_end: ([\d.]+)',out)]
    starts=[0.0]+se; ends=ss+[D]; segs=[(a,b) for a,b in zip(starts,ends) if b-a>0.15]
    res=[]
    for i,(a,b) in enumerate(segs):
        st=rec.create_stream(); st.accept_waveform(sr,np.concatenate([np.zeros(sr//4,dtype='float32'),x[int(max(0,a-0.1)*sr):int(min(D,b+0.25)*sr)],np.zeros(sr*2,dtype='float32')])); rec.decode_stream(st)
        res.append([round(a,2),round(b,2),st.result.text.strip()])
    json.dump({'D':D,'segs':res},open(d+'/asr.json','w'),ensure_ascii=False,indent=0)
    print(d,'done',len(res),flush=True)
