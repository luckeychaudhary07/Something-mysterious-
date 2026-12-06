#!/usr/bin/env bash
# One-time setup for a fresh session: links the pipeline into /home/claude/{build,shorts}, installs the python bits,
# downloads the Whisper model and the fonts. Safe to run again. Run from anywhere:  bash pipeline/setup.sh
set -e
REPO="$(cd "$(dirname "$0")/.." && pwd)"
P="$REPO/pipeline"
mkdir -p /home/claude/shorts /home/claude/models /home/claude/test
ln -sfn "$P/build" /home/claude/build
mkdir -p "$P/build/sfx"
ln -sfn "$P/shorts_kit.js" /home/claude/shorts/shorts_kit.js
ln -sfn "$P/tools" /home/claude/shorts/tools
ln -sfn "$P/tools/asr.py" /home/claude/shorts/asr.py
python3 -c "import sherpa_onnx, soundfile" 2>/dev/null || pip install -q --break-system-packages sherpa-onnx soundfile
python3 -c "import playwright" 2>/dev/null || pip install -q --break-system-packages playwright
python3 -c "import PIL" 2>/dev/null || pip install -q --break-system-packages pillow
if [ ! -f /home/claude/models/sherpa-onnx-whisper-small/small-encoder.int8.onnx ]; then
  cd /home/claude/models && curl -sSL -o w.tar.bz2 https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/sherpa-onnx-whisper-small.tar.bz2 && tar xjf w.tar.bz2 && rm w.tar.bz2
fi
cd /home/claude/test
for f in archivo-black nunito jetbrains-mono; do
  if ! ls -d fontsource-$f-*/package >/dev/null 2>&1; then npm pack -q @fontsource/$f >/dev/null 2>&1; t=$(ls fontsource-$f-*.tgz | head -1); d="${t%.tgz}"; mkdir -p "$d"; tar xzf "$t" -C "$d"; fi
done
which google-chrome ffmpeg >/dev/null
echo "setup ok — now fetch the SFX into $P/build/sfx (see AUTOMATION.md step 1)"
