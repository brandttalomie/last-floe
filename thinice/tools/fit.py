import json,glob,numpy as np,re
R=[json.loads(l) for f in glob.glob('sweep?.jsonl') for l in open(f)]
P=[.75,1,1.3,1.65]
def F(c):
    e=c['short']+c['long']*2
    return [1,c['first']/30,c['wait']/30,e/8,(e/8)**2,c['seeP'],c['seeS'],c['reach']-1,1 if c['calls'] else 0,c['callWait']/30,c['lvl']==0,c['lvl']==2,P[c['pace']],(c['wait']/30)**2,c['wait']/30*e/8]
X=np.array([F(c) for c in R],float);w=np.array([c['w'] for c in R],float);t=np.array([c['t'] for c in R],float);m=np.array([c['m'] for c in R],float)
I=np.eye(X.shape[1])*1.0;I[0,0]=0
b=np.zeros(X.shape[1])
for _ in range(60):
    p=1/(1+np.exp(-X@b));g=X.T@(w-p)-I@b;H=(X*(p*(1-p))[:,None]).T@X+I;b+=np.linalg.solve(H,g)
rid=lambda y:np.linalg.solve(X.T@X+I,X.T@y)
bt,bm=rid(t),rid(m)
p=1/(1+np.exp(-X@b))
print(len(R),'rounds; seal wins',w.mean().round(2),'brier',((p-w)**2).mean().round(3),'base',(w.mean()*(1-w.mean())).round(3),'time err',np.abs(X@bt-t).mean().round(0))
for lo in np.arange(0,1,.2):
    k=(p>=lo)&(p<lo+.2)
    if k.sum():print('said %.0f%%: got %.0f%% (%d)'%(100*p[k].mean(),100*w[k].mean(),k.sum()))
f='../src/settings.js';s=open(f).read()
a=lambda v:'['+', '.join(str(round(float(x),3)) for x in v)+']'
s=re.sub(r'const FIT = \{.*?\};',f'const FIT = {{ win: {a(b)}, time: {a(bt)}, meet: {a(bm)} }};',s,flags=re.S);open(f,'w').write(s)
