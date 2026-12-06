import sys, re, subprocess, os
N = sys.argv[1]; title = sys.argv[2]
S = '/home/claude/shorts/'; B = '/home/claude/build/'
story = open(S + N + '/story.js', encoding='utf8').read()
shared = open(B + 'p4_shared.js').read() + '\n' + open(B + 'p6_extra.js').read() + '\n' + open(S + 'shorts_kit.js').read()
open(B + 'tmp_' + N + '.js', 'w', encoding='utf8').write(story.replace('`__SHARED__`', shared))
page = S + N + '/page.html'
r = subprocess.run(['python3', 'asm6.py', 'tmp_' + N + '.js', page, title, S + N + '/vo.mp3'], cwd=B, capture_output=True, text=True); assert r.returncode == 0, r.stderr
h = open(page, encoding='utf8').read(); kit = open(B + 'sample-kit.js', encoding='utf8').read()
m = re.search(r'\n// STORY: ', h); assert m
h = h[:m.start()] + '\n' + kit + h[m.start():]; open(page, 'w', encoding='utf8').write(h)
names = sorted(set(re.findall(r"SAMPLE_CUES\.push\(\[[^,]+,\s*'(\w+)'", story)))
if names: subprocess.run(['python3', 'embed_sfx.py', page, 'sfx'] + names, cwd=B, check=True, capture_output=True)
print('ok', len(h), names)
