import json,sys
p=sys.argv[1]; j=json.load(open(p))
for i,c in enumerate(j):
    s=c['s']; g=c['gain']
    if s=='hit_drum': c['gain']=min(1.0,round(g*1.05,2))
    elif any(x in s for x in ('bed','orchestra','wind','wolves_forest')): c['gain']=min(0.7,round(g*1.7,2))
    else: c['gain']=min(0.6,round(g*1.4,2))
    if i==0 and 'sm_dark_bed' in s: c['fadeIn']=max(c.get('fadeIn',1.4),2.6)
json.dump(j,open(p,'w'),indent=1)
