#!/usr/bin/env bash
# Setup for the Horror Cinema Toon pipeline (daily shorts from 2026-12-08 on). Safe to run again.
#   bash pipeline/cinema/setup.sh
# Result: /home/claude/cinema/sk   = copy of the owner's skill "horror-cinema-toon" (engine, scripts, examples)
#         /home/claude/cinema/sm.js = channel add-ons (sitting presets, chair/desk, end card)  -> symlink to the repo
#         /home/claude/cinema/tighten.py = pause trimmer for the Speko voice
#         /home/claude/cinema/sfxmix.py = channel mix (voice on top, horror library beds ducked under it) + level table; sfx/ = library files
set -e
REPO="$(cd "$(dirname "$0")/../.." && pwd)"
C=/home/claude/cinema
mkdir -p "$C"
ln -sfn "$REPO/pipeline/cinema/sm.js" "$C/sm.js"
ln -sfn "$REPO/pipeline/tools/tighten.py" "$C/tighten.py"
ln -sfn "$REPO/pipeline/cinema/sfxmix.py" "$C/sfxmix.py"
ln -sfn "$REPO/pipeline/cinema/loud.py" "$C/loud.py"
ln -sfn "$REPO/pipeline/cinema/mkvo.py" "$C/mkvo.py"
ln -sfn "$REPO/pipeline/cinema/getvo.py" "$C/getvo.py"
ln -sfn "$REPO/pipeline/cinema/voices.json" "$C/voices.json"
ln -sfn "$REPO/pipeline/cinema/fin2.sh" "$C/fin2.sh"
mkdir -p "$C/sfx"
if [ ! -f "$C/sk/scripts/page.py" ]; then
  SKD="${SKILL_DIR:-}"
  if [ -z "$SKD" ]; then
    SKD=$(find /root/.claude/skills "$HOME/.claude/skills" /mnt/skills -maxdepth 5 -type d -name horror-cinema-toon 2>/dev/null | head -1)
  fi
  if [ -z "$SKD" ] || [ ! -f "$SKD/scripts/page.py" ]; then
    echo "SKILL NOT FOUND: load the skill anthropic-skills:horror-cinema-toon with the Skill tool, then rerun with"
    echo "  SKILL_DIR=<its Base directory> bash pipeline/cinema/setup.sh"
    exit 2
  fi
  rm -rf "$C/sk" && cp -r "$SKD" "$C/sk"
fi
python3 -c "import playwright" 2>/dev/null || pip install -q --break-system-packages playwright
python3 -c "import PIL, numpy, soundfile" 2>/dev/null || pip install -q --break-system-packages pillow numpy soundfile
[ -f "$C/sfx/sm_dark_bed.mp3" ] && [ -f "$C/sfx/sm_tension_bed.mp3" ] || python3 "$REPO/pipeline/cinema/own_sfx.py" "$C/sfx"
which ffmpeg >/dev/null
( [ -x /usr/bin/google-chrome ] || [ -x /usr/bin/chromium ] ) || { echo "no Chrome found"; exit 3; }
n=$(ls "$C"/sfx/*.mp3 2>/dev/null | wc -l)
echo "cinema setup ok: $C/sk  (sound files in $C/sfx: $n of 16 = 14 Mixkit + 2 own — fetch missing Mixkit ones, AUTOMATION.md §1)"
