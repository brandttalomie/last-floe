# Records Gary and Linda. Gary is Kokoro's bm_george, Linda is af_nicole. Needs: pip install kokoro-onnx soundfile, and the model
# (k.onnx) and voices (voices.bin) from the kokoro-onnx releases on GitHub, in the folder this is run from.
# lines.json: {"G": [Gary's lines], "L": [Linda's]}. say.json, if there is one: {line: how to spell it for the voice}.
# Usage: python3 record.py 0 & python3 record.py 1   (each does half), then for every out/*.wav:
#   ffmpeg -i out/x.wav -ac 1 -ar 24000 -b:a 40k say/x.mp3
import sys,os,json,numpy as np,soundfile as sf,subprocess
import onnxruntime as ort
sh=int(sys.argv[1]); force=set(sys.argv[2].split(',')) if len(sys.argv)>2 else None
from kokoro_onnx import Kokoro
o=ort.SessionOptions(); o.intra_op_num_threads=1; o.inter_op_num_threads=1
k=Kokoro.from_session(ort.InferenceSession('k.onnx',o,providers=['CPUExecutionProvider']),'voices.bin')
SAY=json.load(open('say.json')) if os.path.exists('say.json') else {}
def idof(s):
    h=2166136261
    b=s.encode('utf-16-le')
    for c in s: h=((h^ord(c))*16777619)&0xffffffff
    h^=h>>15; h=(h*2246822507)&0xffffffff; n=h%1679616; d='0123456789abcdefghijklmnopqrstuvwxyz'; r=''
    while n: r=d[n%36]+r; n//=36
    return r.rjust(4,'0')
def fx(a,sr):
    a=a/(np.abs(a).max()+1e-6)
    e=np.where(np.abs(a)>.02)[0]; a=a[max(0,e[0]-int(.02*sr)):e[-1]+int(.06*sr)]
    f=np.fft.rfft(a); hz=np.fft.rfftfreq(len(a),1/sr); g=1/(1+(110/np.maximum(hz,1))**4)*(1+.35*np.exp(-((hz-2800)/1400)**2)); a=np.fft.irfft(f*g,len(a))
    a=np.tanh(a*1.8)/np.tanh(1.8)
    out=np.concatenate([a,np.zeros(int(.3*sr))])
    for d,v in ((.031,.10),(.067,.07),(.113,.05),(.171,.03)): n=int(d*sr); out[n:n+len(a)]+=a*v
    w=int(.05*sr); r=np.sqrt(np.convolve(out**2,np.ones(w)/w,'same')); out*=.17/np.sqrt((r[r>r.max()*.2]**2).mean())   # every line as loud as the next
    m=np.abs(out).max()
    if m>.95: out=np.tanh(out/ .95*1.0)*.95
    return out
D=json.load(open('lines.json')); os.makedirs('out',exist_ok=True)
J=[('g',t) for t in D['G']]+[('l',t) for t in D['L']]
if sh<0: ids=[w+idof(t) for w,t in J]; json.dump(dict(zip(ids,[t for _,t in J])),open('ids.json','w')); print(len(ids),len(set(ids))); sys.exit()
for w,t in J[sh::2]:
    i=w+idof(t); p=f'out/{i}.wav'
    if (force is None and os.path.exists(p)) or (force and i not in force): continue
    s=SAY.get(t,t).replace('’',"'").replace('“','').replace('”','')
    a,sr=k.create(s,voice='bm_george' if w=='g' else 'af_nicole',speed=1.12 if w=='g' else 1.0,lang='en-gb' if w=='g' else 'en-us')
    sf.write(p+'.tmp',fx(a,sr),sr,format='WAV'); os.replace(p+'.tmp',p)
print('done',sh)
