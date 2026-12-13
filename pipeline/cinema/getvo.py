# getvo.py result.txt out.wav : save base64 audio from a Speko result, print the rest
import sys,json,base64
d=json.load(open(sys.argv[1])); best=[None,0]
def walk(o):
    if isinstance(o,dict): return {k:walk(v) for k,v in o.items()}
    if isinstance(o,list): return [walk(v) for v in o]
    if isinstance(o,str):
        if o[:1] in '{[' :
            try: return walk(json.loads(o))
            except Exception: pass
        if len(o)>100000:
            if len(o)>best[1]: best[:]=[o,len(o)]
            return f'<{len(o)} chars {o[:16]}>'
    return o
print(json.dumps(walk(d),ensure_ascii=False)[:2500]); b=base64.b64decode(best[0]); open(sys.argv[2],'wb').write(b); print(b[:12])
