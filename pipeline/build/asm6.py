import base64, glob
L = open('/home/claude/build/template.txt', encoding='utf8').read().split('\n')
g = lambda a, b: '\n'.join(L[a-1:b])
b64 = lambda p: base64.b64encode(open(p,'rb').read()).decode()
F = lambda pat: glob.glob('/home/claude/test/' + pat)[0]
faces = [('Archivo Black', 400, F('fontsource-archivo-black-*/package/files/archivo-black-latin-400-normal.woff2')), ('Nunito', 900, F('fontsource-nunito-*/package/files/nunito-latin-900-normal.woff2')),
         ('JetBrains Mono', 700, F('fontsource-jetbrains-mono-*/package/files/jetbrains-mono-latin-700-normal.woff2')), ('JetBrains Mono', 500, F('fontsource-jetbrains-mono-*/package/files/jetbrains-mono-latin-500-normal.woff2'))]
fonts = '<style>\n' + ''.join(f'@font-face{{font-family:"{n}";font-weight:{w};font-style:normal;font-display:block;src:url(data:font/woff2;base64,{b64(p)}) format("woff2")}}\n' for n, w, p in faces) + '</style>'
import re, sys
STORY = sys.argv[1]; OUT = sys.argv[2]; TITLE_S = sys.argv[3]; VO = sys.argv[4] if len(sys.argv) > 4 else None
story = open(STORY, encoding='utf8').read(); D = float(re.search(r'D: ([\d.]+)', story).group(1)); Ds = f'{D:.2f}'
head = '<!DOCTYPE html>\n' + g(56, 123)
for a, b in [('<title>Size Lineup</title>', f'<title>{TITLE_S}</title>'), ('<h1 class="name">Size <em>Lineup</em></h1>', '<h1 class="name">Horror Toon <em>2.5D</em></h1>'),
             ('Reference animation · 15.0 s · 720×1280 · drawn in code, sound synthesized', f'Template demo · {D:g} s · 720×1280 · 2D art, 3D parallax camera, sound synthesized'),
             ('aria-label="Size Lineup reference animation"', 'aria-label="Horror Toon 2.5D demo"'), ('max="15"', f'max="{Ds}"'), ('0.00 / 15.00', f'0.00 / {Ds}'),
             ('<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>', fonts)]:
    assert a in head, a; head = head.replace(a, b)
core = g(124, 299).replace('SIZE LINEUP  ·  core helpers', 'HORROR TOON 2.5D  ·  core helpers')
style = "const STYLE = { name: 'Horror Toon 2.5D', em: '2.5D', W: 720, H: 1280, three: false, footage: false, poster: 23.0 };"
helpers = g(326, 556)
player = g(628, 675)
for a, b in [('["400 60px \\"Archivo Black\\"","700 22px \\"JetBrains Mono\\"","500 22px \\"JetBrains Mono\\""]', '["400 60px \\"Archivo Black\\"","900 34px \\"Nunito\\"","700 22px \\"JetBrains Mono\\"","500 22px \\"JetBrains Mono\\""]'),
             ('window.__posterT = 12; T = 12;', 'window.__posterT = 23; T = 23;')]:
    assert a in player, a; player = player.replace(a, b)
if VO:
    pl = player.split('\n'); pl.insert(len(pl) - 1, "\nconst VO_URL = 'data:audio/mpeg;base64," + b64(VO) + "';\ntry { voAudio = new Audio(VO_URL); ui.note.textContent = 'The voiceover is built in. Press Play.'; } catch (e) {}\n"); player = '\n'.join(pl)
out = '\n'.join([head, core, style, helpers, open('toon.js', encoding='utf8').read(), story, player]) + '\n'
open(OUT, 'w', encoding='utf8').write(out); print(len(out))
