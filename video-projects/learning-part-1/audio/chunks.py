import json,numpy as np
from faster_whisper import WhisperModel
a=np.fromfile('vo16k.f32',dtype=np.float32)
S=json.load(open('sil.json'))['segs']
m=WhisperModel('large-v3-turbo',device='cpu',compute_type='int8',cpu_threads=4)
out=[]
for i,(s,e) in enumerate(S):
    x=a[max(0,int((s-0.1)*16000)):int((e+0.1)*16000)]
    segs,_=m.transcribe(x,language='hi',beam_size=5,condition_on_previous_text=False,vad_filter=False)
    t=' '.join(z.text.strip() for z in segs)
    out.append({'i':i,'s':s,'e':e,'t':t}); print(f"{i:3d} [{s:7.2f}-{e:7.2f}] {t}",flush=True)
json.dump(out,open('chunks.json','w'),ensure_ascii=False)
