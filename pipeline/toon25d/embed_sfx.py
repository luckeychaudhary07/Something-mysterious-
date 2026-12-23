#!/usr/bin/env python3
"""Embed library sounds into a Horror Toon page.
usage: embed_sfx.py page.html sfx_dir name1 name2 ...   (names = manifest keys, e.g. hit_drum graveyard_wind)
Adds Object.assign(SAMPLE_URLS, {...}) just before the PLAYER block. Running it again replaces the old one."""
import sys, base64, re, os
page, d, names = sys.argv[1], sys.argv[2], sys.argv[3:]
html = open(page, encoding='utf-8').read()
html = re.sub(r'\n// @SAMPLE_URLS-BEGIN.*?// @SAMPLE_URLS-END\n', '\n', html, flags=re.S)
parts = []
for n in names:
    b = base64.b64encode(open(os.path.join(d, n + '.mp3'), 'rb').read()).decode()
    parts.append(f"  {n}: 'data:audio/mpeg;base64,{b}',")
block = '\n// @SAMPLE_URLS-BEGIN\nObject.assign(SAMPLE_URLS, {\n' + '\n'.join(parts) + '\n});\n// @SAMPLE_URLS-END\n'
mark = '// =================================== PLAYER'
assert html.count(mark) == 1, 'PLAYER marker not found'
open(page, 'w', encoding='utf-8').write(html.replace(mark, block + mark))
print('embedded', len(names), 'sounds')
