#!/usr/bin/env python3
"""save_syn.py <result_file> <out.wav> : pulls the wav + synthesis_id out of a saved Speko audio_synthesize result"""
import sys, json, base64
d = json.load(open(sys.argv[1]))
meta = None
for it in d:
    t = it.get('text', '')
    if t.startswith('{') and 'synthesis_id' in t: meta = json.loads(t)
if not meta: raise SystemExit('no meta in ' + sys.argv[1])
open(sys.argv[2], 'wb').write(base64.b64decode(meta['audio_base64']))
print(sys.argv[2], meta['synthesis_id'], meta['duration_seconds'], meta['sample_rate'], meta.get('balance_after_usd'))
