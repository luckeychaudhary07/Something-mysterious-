#!/usr/bin/env bash
# Channel mix (use this instead of the skill's mix.sh): the voice leads, the effects sit softly under it.
#   bash mix.sh v.mp4 fx.wav vo.wav out.mp4 [fx_gain=0.3]
# The voice is levelled to -16 LUFS; the effects are lowered and ducked a little more while the narrator speaks
# (sidechain), so the scare and the end chord still hit in the pauses. Final loudness -14 LUFS.
# Also writes stems_fx.wav + stems_vo.wav next to out.mp4 for levels.py (sound check without ears).
set -e
V="$1"; F="$2"; VO="$3"; OUT="$4"; G="${5:-0.3}"; D="$(dirname "$OUT")"
ffmpeg -y -loglevel error -i "$V" -i "$F" -i "$VO" -filter_complex \
"[2]aresample=48000,aformat=channel_layouts=stereo,loudnorm=I=-16:TP=-2:LRA=11,aresample=48000,apad[v];[v]asplit=3[vs][vm][vst];\
[1]aresample=48000,aformat=channel_layouts=stereo,volume=$G[f];\
[f][vs]sidechaincompress=threshold=0.05:ratio=3:attack=30:release=500[fd];[fd]asplit=2[fm][fst];\
[fm][vm]amix=inputs=2:normalize=0:duration=first,loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[a]" \
-map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart "$OUT" \
-map "[fst]" -shortest "$D/stems_fx.wav" -map "[vst]" -t "$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$F")" "$D/stems_vo.wav"
ffprobe -v error -show_entries format=duration,size -of csv=p=0 "$OUT"
