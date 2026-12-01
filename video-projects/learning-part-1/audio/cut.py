import json,numpy as np
SR=48000
a=np.fromfile('vo48.f32',dtype=np.float32)
C=json.load(open('chunks.json'))
SECTION={15:0.65,42:0.5,45:0.65,60:0.5,67:0.75,85:0.75,99:0.5,104:0.75,117:0.65,120:0.5}
PAD=0.05; LEAD=0.35; TAIL=0.8
out=[np.zeros(int(LEAD*SR),np.float32)]; t=LEAD; m=[]
for k,c in enumerate(C):
    s=max(0,c['s']-PAD); e=min(len(a)/SR,c['e']+PAD)
    if k>0:
        orig=c['s']-C[k-1]['e']
        tgt=SECTION.get(k, min(orig,0.30) if orig>0.3 else orig)
        gap=max(0.0,tgt-2*PAD)
        if k>0 and C[k-1]['e']+PAD>s: s=C[k-1]['e']+PAD  # avoid overlap
        out.append(np.zeros(int(gap*SR),np.float32)); t+=gap
    seg=a[int(s*SR):int(e*SR)].copy()
    f=int(0.008*SR); seg[:f]*=np.linspace(0,1,f); seg[-f:]*=np.linspace(1,0,f)
    m.append({'i':k,'os':c['s'],'oe':c['e'],'ns':t+(c['s']-s),'ne':t+(c['s']-s)+(c['e']-c['s']),'t':c['t']})
    out.append(seg); t+=len(seg)/SR
out.append(np.zeros(int(TAIL*SR),np.float32))
y=np.concatenate(out); y.tofile('cut48.f32')
json.dump(m,open('map.json','w'),ensure_ascii=False)
print('orig',len(a)/SR,'new',len(y)/SR)
