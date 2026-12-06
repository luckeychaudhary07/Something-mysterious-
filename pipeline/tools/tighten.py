import soundfile as sf, numpy as np, re, subprocess, sys
src, cap, tempo = sys.argv[1], float(sys.argv[2]), float(sys.argv[3])
x, sr = sf.read(src, dtype='float32')
out = subprocess.run(['ffmpeg','-hide_banner','-i',src,'-af','silencedetect=noise=-38dB:d=0.25','-f','null','-'],capture_output=True,text=True).stderr
ss=[float(v) for v in re.findall(r'silence_start: ([\d.]+)',out)]; se=[float(v) for v in re.findall(r'silence_end: ([\d.]+)',out)]
parts=[]; pos=0.0
for a,b in zip(ss,se):
    if b-a>cap:
        keep=cap/2
        parts.append(x[int(pos*sr):int((a+keep)*sr)]); pos=b-keep
parts.append(x[int(pos*sr):])
y=np.concatenate(parts)
# small fade-in of first 20ms + leading silence 0.25s
y=np.concatenate([np.zeros(int(0.25*sr),dtype='float32'),y])
sf.write('tight.wav',y,sr)
subprocess.run(['ffmpeg','-hide_banner','-loglevel','error','-y','-i','tight.wav','-af',f'atempo={tempo},aresample=48000','-ac','1','vo.wav'],check=True)
subprocess.run(['ffmpeg','-hide_banner','-loglevel','error','-y','-i','vo.wav','-c:a','libmp3lame','-b:a','192k','vo.mp3'],check=True)
print('tight',len(y)/sr,'final',len(y)/sr/tempo)
