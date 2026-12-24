#!/usr/bin/env python3
"""Build a Horror Toon 2.5D page from the template + a story block (see TOON25D_AUTOMATION.md).

usage: build_page.py story.js out.html [--vo vo.mp3] [--sfx name1,name2,...] [--template horror-toon-2.5d.html] [--sfxdir sfx]

story.js = the NEW story block. It replaces everything in the template from the line
"// DEMO STORY ..." (with the "// ====" rule line above it) down to the "// ==== PLAYER" banner, so story.js must contain, in this order:
  TL, TITLE, CAPS, RULES, END, SAMPLE_CUES.push(...) lines, set layers, scene functions, SCENES, CUTS, explainer, function scoreSound.
--vo   voice-over mp3, embedded as a data URL and wired to voAudio (so the page plays with the voice)
--caps / --open   fill the lines "// @CAPS" and "// @OPEN" of story.js (see SM3_RUNBOOK.md: three openings per part)
--wide  automatic 16:9 version for the long video
In story.js:  // @USE sm3-kit  = insert sm3-kit.js ;  // @INCLUDE <path> = insert another story file
--sfx  library sounds to embed (names from manifest.json, never dark_opener); each must have a SAMPLE_CUES entry in story.js
"""
import sys, re, os, base64, argparse

here = os.path.dirname(os.path.abspath(__file__))
ap = argparse.ArgumentParser()
ap.add_argument('story'); ap.add_argument('out')
ap.add_argument('--vo'); ap.add_argument('--sfx', default='')
ap.add_argument('--template', default=os.path.join(here, 'horror-toon-2.5d.html'))
ap.add_argument('--sfxdir', default=os.path.join(here, 'sfx'))
ap.add_argument('--caps', help='caps json for the line // @CAPS in story.js (default: caps.json next to story.js)')
ap.add_argument('--open', default='N', help='which opening this build uses (N, A or B): fills the line // @OPEN')
ap.add_argument('--wide', action='store_true', help='automatic 16:9 version of a portrait SM3 story (uses the wide template)')
a = ap.parse_args()
if a.wide: a.template = os.path.join(here, 'horror-toon-2.5d-wide.html')

html = open(a.template, encoding='utf-8').read()
story = open(a.story, encoding='utf-8').read().rstrip() + '\n\n'
import json
if re.search(r'^// @OPEN\s*$', story, re.M): story = re.sub(r'^// @OPEN\s*$', "const OPEN = '" + a.open + "';", story, count=1, flags=re.M)
if re.search(r'^// @CAPS\s*$', story, re.M):
    cj = json.load(open(a.caps or os.path.join(os.path.dirname(os.path.abspath(a.story)), 'caps.json'), encoding='utf-8'))
    story = re.sub(r'^// @CAPS\s*$', lambda _: 'const CAPS = [\n' + ''.join('  ' + json.dumps(c, ensure_ascii=False) + ',\n' for c in cj['caps']) + '];', story, count=1, flags=re.M)
for inc in re.findall(r'^// @INCLUDE (\S+)\s*$', story, re.M):   # reuse another story file, e.g. for a thumbnail: // @INCLUDE stories/2026-12-26-H01/story.js
    story = story.replace('// @INCLUDE ' + inc, open(os.path.join(here, inc), encoding='utf-8').read(), 1)
for kit in re.findall(r'^// @USE ([\w-]+)\s*$', story, re.M):   # shared kit files, e.g. "// @USE sm3-kit"
    story = story.replace('// @USE ' + kit, open(os.path.join(here, kit + '.js'), encoding='utf-8').read(), 1)
if a.wide:
    rd = lambda n: open(os.path.join(here, n), encoding='utf-8').read()
    story = '// DEMO STORY (wide)\n' + rd('sm3-wide-head.js') + story.replace('window.THUMB', 'window.__THUMB_PORTRAIT') + rd('sm3-wide-tail.js') + '\n'
m = re.search(r'\n// =+\n// DEMO STORY', html)
assert m, 'DEMO STORY header not found in template'
start = m.start() + 1
pm = '// =================================== PLAYER'
assert html.count(pm) == 1, 'PLAYER marker not found exactly once'
end = html.index(pm)
html = html[:start] + story + html[end:]

names = [n for n in a.sfx.split(',') if n]
for n in names:
    assert n != 'dark_opener', 'dark_opener is forbidden (Content ID risk)'
if names:
    parts = []
    for n in names:
        b = base64.b64encode(open(os.path.join(a.sfxdir, n + '.mp3'), 'rb').read()).decode()
        parts.append(f"  {n}: 'data:audio/mpeg;base64,{b}',")
    block = '\n// @SAMPLE_URLS-BEGIN\nObject.assign(SAMPLE_URLS, {\n' + '\n'.join(parts) + '\n});\n// @SAMPLE_URLS-END\n'
    html = html.replace(pm, block + pm)

if a.vo:
    b = base64.b64encode(open(a.vo, 'rb').read()).decode()
    snippet = f"\nconst VO_URL = 'data:audio/mpeg;base64,{b}';\nvoAudio = new Audio(VO_URL);\n"
    i = html.rindex('</script>')
    html = html[:i] + snippet + html[i:]

open(a.out, 'w', encoding='utf-8').write(html)
print('built', a.out, len(html) // 1024, 'KB', 'sfx:', ','.join(names) or '-', 'vo:', 'yes' if a.vo else 'no')
