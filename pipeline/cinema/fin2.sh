#!/bin/bash
# fin2.sh NN : render + fx + loud mix
N=$1; cd /home/claude/cinema/d$N; SK=../sk
ffmpeg -y -v error -i vo.wav -af "dynaudnorm=f=400:g=21:p=0.7:m=3.5:r=0.12,alimiter=limit=0.8:level=0,aresample=48000" -ac 1 vol.wav
python3 $SK/scripts/page.py render page.html v.mp4 && python3 $SK/scripts/page.py fx page.html fx.wav && python3 ../sfxmix.py v.mp4 vol.wav fx.wav words.json sound.json ../sfx out.mp4 --bedduck 3.0 --fxgain 0.8 && ffprobe -v error -show_entries stream=width,height -show_entries format=duration,size -of csv out.mp4; echo FINISHED
