#!/bin/bash
# mk.sh NN "title" : build + check
cd /home/claude/cinema/d$1 && cat ../sm.js story.js > full.js && python3 ../sk/scripts/build.py full.js words.json page.html --format 9:16 --vo vo.mp3 --title "$2" | tail -1 && python3 ../sk/scripts/page.py check page.html
