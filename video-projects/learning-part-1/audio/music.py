import numpy as np, json, wave
SR=48000
m=json.load(open('map.json')); VO_END=m[-1]['ne']; TOTAL=VO_END+9
N=int(TOTAL*SR); t=np.arange(N)/SR
def note(f): return 440*2**((f-69)/12)
# chords (midi) C maj7, A m7, F maj7, G6  -- 4 s each
CH=[[48,55,59,64],[45,52,55,60],[41,48,52,57],[43,50,55,59]]
pad=np.zeros(N)
dur=4.0
for k in range(int(TOTAL/dur)+1):
    s=int(k*dur*SR); e=min(N,int((k+1)*dur*SR+1.5*SR))
    if s>=N: break
    tt=np.arange(e-s)/SR
    env=np.minimum(1,tt/1.2)*np.minimum(1,np.maximum(0,(dur+1.5-tt)/1.5))
    for n in CH[k%4]:
        f=note(n+12)
        for det in (-0.12,0.12):
            ph=2*np.pi*f*(1+det/100)*tt
            pad[s:e]+=env*(np.sin(ph)+0.25*np.sin(2*ph)+0.1*np.sin(3*ph))*0.05
# one-pole lowpass for warmth
def lp(x,fc):
    a=np.exp(-2*np.pi*fc/SR); y=np.zeros_like(x); acc=0.0
    # vectorised via lfilter-like loop in chunks
    from itertools import accumulate
    out=np.empty_like(x); z=0.0
    for i in range(0,len(x),SR):
        seg=x[i:i+SR]
        o=np.empty_like(seg)
        for j,v in enumerate(seg): z=(1-a)*v+a*z; o[j]=z
        out[i:i+SR]=o
    return out
try:
    from scipy.signal import lfilter
    def lp(x,fc):
        a=np.exp(-2*np.pi*fc/SR); return lfilter([1-a],[1,-a],x)
except ImportError: pass
pad=lp(lp(pad,1800),1800)
pad*=1+0.15*np.sin(2*np.pi*0.07*t)
# soft pluck arpeggio (every 0.5 s, sparse pattern)
pl=np.zeros(N); rng=np.random.default_rng(4)
pat=[0,2,1,3,2,None,1,None]
for k in range(int(TOTAL/0.5)):
    p=pat[k%8]
    if p is None: continue
    ch=CH[int(k*0.5/dur)%4]; n=ch[p]+24
    s=int(k*0.5*SR); L=int(1.6*SR); e=min(N,s+L); tt=np.arange(e-s)/SR
    f=note(n); pl[s:e]+=np.sin(2*np.pi*f*tt)*np.exp(-tt*3.2)*0.035*(0.8+0.4*rng.random())
pl=lp(pl,3000)
# simple stereo-ish delay/reverb
mus=pad+pl
for d,g in ((0.23,0.35),(0.41,0.22),(0.67,0.12)):
    k=int(d*SR); mus[k:]+=g*mus[:-k]
def ma(x,k):
    c=np.cumsum(np.concatenate([[0],x])); y=(c[k:]-c[:-k])/k; pad=len(x)-len(y); return np.concatenate([np.full(pad//2,y[0]),y,np.full(pad-pad//2,y[-1])])
# --- voice envelope for ducking
vo=np.frombuffer(open('vo_clean.wav','rb').read()[44:],dtype=np.int16).astype(np.float64)/32768
v=np.zeros(N); v[:len(vo)]=vo
win=int(0.05*SR); en=np.sqrt(ma(v**2,win))
act=(en>0.02).astype(float)
act=ma(act,int(0.4*SR)); act=np.clip(act*1.5,0,1)
gain=0.32*(1-act)+0.16*act          # duck under speech
end_boost=np.clip((t-(VO_END+0.3))/1.0,0,1); gain=gain*(1-end_boost)+0.75*end_boost
fade=np.clip(t/1.5,0,1)*np.clip((TOTAL-t)/2.5,0,1)
mus=mus*gain*fade
# --- whoosh SFX at scene changes + chime at chapter cards
froms=[15,20,26,31,36,39,41,45,49,52,57,60,65,67,70,73,77,85,87,90,93,99,104,117,120,122]
sfx=np.zeros(N); r=np.random.default_rng(1)
for i in froms:
    st=m[i]['ns']-0.45; s=int(st*SR); L=int(0.6*SR); tt=np.arange(L)/SR
    nz=r.standard_normal(L); env=np.sin(np.pi*np.clip(tt/0.6,0,1))**2
    # sweep: band-ish via difference of lowpasses with rising cutoff
    lo=lp(nz,900); hi=lp(nz,250); w=(lo-hi)*env*0.10
    sfx[s:s+L]+=w[:max(0,min(L,N-s))]
for i in (45,67,85):
    s=int((m[i]['ns']-0.1)*SR); L=int(2.0*SR); tt=np.arange(L)/SR
    for f,g in ((note(84),.05),(note(91),.03),(note(96),.02)): sfx[s:s+L]+=np.sin(2*np.pi*f*tt)*np.exp(-tt*2.5)*g
mix=v+mus+sfx
pk=np.max(np.abs(mix)); print('peak',pk)
mix=np.tanh(mix*1.0/0.95)*0.95 if pk>0.95 else mix
st=np.stack([mix,mix],1)
# tiny stereo width on music only
d=int(0.012*SR); st[d:,1]=v[d:]+mus[:-d]+sfx[d:]
st=np.clip(st,-1,1)
y=(st*32767).astype(np.int16)
with wave.open('final_mix.wav','wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(y.tobytes())
mm=(np.stack([mus+sfx,mus+sfx],1)*32767).clip(-32768,32767).astype(np.int16)
with wave.open('music_only.wav','wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(mm.tobytes())
print('len',TOTAL)
