# Paints the Storybook backdrops: tex/day2, dusk2, night2, ice_c2 and painted copies of the mini games' photographs.
# Run from the project folder: python3 tools/skies.py   (needs numpy and opencv-python). Then raise PICS in js/assets.js if they were already live.
import numpy as np, cv2
rng=np.random.default_rng(5)
W,H=4096,2048; HZ=1024
def hexc(h): return np.array([int(h[i:i+2],16) for i in (1,3,5)],np.float32)
def noise(w,h,cell,seed,oct=4):
    r=np.random.default_rng(seed); out=np.zeros((h,w),np.float32); a=1;t=0
    for o in range(oct):
        gw=max(2,int(w/cell*2**o)); gh=max(2,int(h/cell*2**o))
        g=r.random((gh+1,gw)).astype(np.float32); g=np.concatenate([g,g[:,:1]],1)
        out+=a*cv2.resize(g,(w,h),interpolation=cv2.INTER_CUBIC); t+=a; a*=.5
    return out/t
def grad(stops):
    y=np.linspace(0,1,H); im=np.zeros((H,W,3),np.float32)
    ys=[s[0] for s in stops]; cs=np.array([hexc(s[1]) for s in stops])
    for k in range(3): im[...,k]=np.interp(y,ys,cs[:,k])[:,None]
    return im
def peaks(im,n,hmin,hmax,wr,cols,seed,style,haze,hz):
    r=np.random.default_rng(seed); X=np.arange(W,dtype=np.float32)
    top=520; Y=np.arange(top,HZ+4,dtype=np.float32)[:,None]
    N=noise(W,HZ+4-top,60,seed+9); N2=noise(W,HZ+4-top,18,seed+19,3)
    P=[((i+r.uniform(-.35,.35))*W/n,r.uniform(hmin,hmax),r.uniform(*wr)) for i in range(n)]
    for cx,h,wr_ in sorted(P,key=lambda p:-p[1]):
        dx=(X-cx+W/2)%W-W/2; ww=h*wr_
        if style=='toy': prof=h*np.exp(-(dx/ww*1.25)**2)
        else:
            j=(N[0]-.5)*h*.0+ (noise(W,2,40,seed+int(cx)+9999,4)[0]-.5)*h*.34
            prof=h*(1-np.abs(dx)/ww)+j*np.clip(np.abs(dx)/ww*4,0,1)
        ytop=HZ-prof[None,:]; a=np.clip(Y-ytop,0,1)*(np.abs(dx)<ww*(2.2 if style=='toy' else 1))
        if a.max()<=0: continue
        dep=(Y-(HZ-h))/h
        xs=np.where(np.abs(dx)<ww*2.3)[0]
        sub=im[top:HZ+4][:,xs]; al=a[:,xs][...,None]; d=dx[xs][None,:]
        n1=N[:,xs]; n2=N2[:,xs]; dp=dep
        if style=='toy':
            t=np.clip(.5+d/ww*.55,0,1)[...,None]; c=cols[0]*(1-t)+cols[1]*t
            c=c*(1-.0*t)+0; 
        else:
            spine=(n1-.5)*h*.55*np.clip(dp,0,1)+np.sin(dp*9+cx)*h*.05
            lit=(d+spine>0) if style!='gold' else (d+spine>0)
            soft=1/(1+np.exp(-(d+spine)/(h*(.012 if style=='ink' else .05))))
            soft=soft[...,None]
            c=cols[1]*(1-soft)+cols[0]*soft
            rock=(n1*.65+n2*.35+.16*np.clip(dp,0,1)-.10*soft[...,0])
            k=(1/(1+np.exp(-(rock-.60)/(.006 if style=='ink' else .03))))*np.clip(dp*5-.3,0,1)*np.clip((1.0-dp)*3,0,1); k=k[...,None]
            rc=cols[3]*(1-soft)+cols[2]*soft
            c=c*(1-k)+rc*k
        c=np.broadcast_to(c,sub.shape)
        hzf=(haze*np.clip(dp,0,1)**1.4)[...,None] if np.ndim(dp) else haze
        c=c*(1-hzf)+hz*hzf
        im[top:HZ+4][:,xs]=sub*(1-al)+c*al
def clouds(im,style,col,shade,seed,n):
    r=np.random.default_rng(seed)
    m=np.zeros((H,W),np.float32)
    for i in range(n):
        cx,cy=(i+r.uniform(-.3,.3))*W/n,HZ-r.uniform(230,620); s=r.uniform(.6,1.4); one=np.zeros((H,W),np.float32)
        for j in range(9):
            ox=(j-4)*46*s; rad=int((70-abs(j-4)*11+r.uniform(-10,14))*s)
            for q in(-W,0,W): cv2.circle(one,(int(cx+ox+q),int(cy)),rad,1,-1,cv2.LINE_AA)
        one[int(cy+20*s):]=0
        m=np.maximum(m,one)
    if style=='gold':
        N=cv2.resize(noise(620,H,170,seed,6),(W,H),interpolation=cv2.INTER_CUBIC); m=np.clip((N-.50)*4.5,0,1)*np.clip((HZ-np.arange(H))/500,0,1)[:,None]; m=m*.8
        k=.5*np.ones_like(m)
    else:
        if style=='toy': m=cv2.GaussianBlur(m,(0,0),5)
        k=np.clip(cv2.GaussianBlur(m,(0,0),26)-np.roll(cv2.GaussianBlur(m,(0,0),26),26,0)*.0,0,1)
        k=(np.roll(m,-24,0)<.5).astype(np.float32) if style=='ink' else 1-np.clip(k*1.2,0,1)
    c=col*(1-k[...,None]*.9)+shade*(k[...,None]*.9)
    im[:]=im*(1-m[...,None])+c*m[...,None]
def disc(im,d,rad,glow,col,k=1.0):
    # the sun or moon, where the light really comes from
    d=np.array(d,float); d/=np.linalg.norm(d); cx=(np.arctan2(d[2],d[0])/2/np.pi+.5)*W; cy=(1-(np.arcsin(d[1])/np.pi+.5))*H
    Y,X=np.mgrid[0:HZ,0:W].astype(np.float32); dx=np.abs(X-cx); dx=np.minimum(dx,W-dx); r=np.hypot(dx*np.cos((HZ-cy)/H*np.pi),Y-cy)
    a=np.clip(rad-r,0,1)+k*np.exp(-(r/glow)**1.2)*.75; a=np.clip(a,0,1)[...,None]; im[:HZ]=im[:HZ]*(1-a)+col*a
def finish(im,name,hz,sun=None):
    lo=im[:HZ][::-1]*.62; k=np.clip(np.arange(HZ)/70,0,1)[:,None,None]; im[HZ:]=hz*(1-k)+lo*k
    b=np.clip((np.arange(HZ)-(HZ-26))/26,0,1)[:,None,None]*.8; im[:HZ]=im[:HZ]*(1-b)+hz*b
    if sun is not None: disc(im,*sun)
    o=np.clip(im,0,255).astype(np.uint8)[...,::-1]
    cv2.imwrite('tex/'+name+'.webp',o,[cv2.IMWRITE_WEBP_QUALITY,86])
    cv2.imwrite('tex/'+name+'_t.jpg',cv2.resize(o[560:1100,1200:2160],(320,180),interpolation=cv2.INTER_AREA),[cv2.IMWRITE_JPEG_QUALITY,84])

# day
im=grad([(0,'#2f7fd0'),(.3,'#57aeea'),(.42,'#8ad4f6'),(.48,'#c4ecfa'),(1,'#c4ecfa')])
clouds(im,'ink',hexc('#ffffff'),hexc('#c4e2f4'),3,13)
hz=hexc('#c9edf8')
peaks(im,34,85,165,(1.0,1.5),[hexc('#e3f2fb'),hexc('#a9cdea'),hexc('#8fb4d6'),hexc('#7ba3cc')],1,'ink',.42,hz)
peaks(im,26,45,105,(1.1,1.7),[hexc('#ffffff'),hexc('#9cc3e6'),hexc('#6f8fb8'),hexc('#4d6f9e')],2,'ink',.12,hz)
finish(im,'day2',hz)
# dusk: the golden hour
im=grad([(0,'#31508f'),(.22,'#6a7fb8'),(.34,'#c79bb4'),(.42,'#ffb98a'),(.48,'#ffd9a0'),(1,'#ffd9a0')])
clouds(im,'ink',hexc('#ffe2c4'),hexc('#e59a97'),8,12)
hz=hexc('#ffd6a8')
peaks(im,34,85,165,(1.0,1.5),[hexc('#ffd9b4'),hexc('#b79cc6'),hexc('#d3a4a6'),hexc('#9a86bb')],1,'ink',.55,hz)
peaks(im,26,45,105,(1.1,1.7),[hexc('#ffeccf'),hexc('#8f86c4'),hexc('#b9868f'),hexc('#5f5c9c')],2,'ink',.28,hz)
finish(im,'dusk2',hz,((-.85,.46,.38),46,230,hexc('#fff3cf'),.9))
# night
im=grad([(0,'#081a3c'),(.25,'#0d2c5a'),(.4,'#1a4d80'),(.5,'#2f7f9c'),(1,'#2f7f9c')])
r=np.random.default_rng(12)
for i in range(1500):
    y=HZ-60-r.random()**.8*900; q=r.random()
    cv2.circle(im,(int(r.uniform(0,W)),int(y)),1 if q<.86 else 2 if q<.98 else 3,tuple(float(c) for c in hexc('#eaf4ff')*r.uniform(.5,1)),-1,cv2.LINE_AA)
X=np.arange(W)/W*2*np.pi
for n,(c,y0,am,hh) in enumerate([('#3fe0b0',300,46,190),('#56c8f0',420,38,150)]):
    y=HZ-y0-am*np.sin(X*3+n*2)-am*.5*np.sin(X*7+n); Y=np.arange(HZ)[:,None]; u=(y[None,:]-Y)/hh
    fold=.55+.45*np.sin(X*46+3*np.sin(X*5+n))[None,:]
    a=np.where(u>0,np.exp(-u*1.6)*np.clip(u*14,0,1),0)*(u<3)*fold*np.clip(.5+.8*np.sin(X*2+1.3*n),0,1)[None,:]*.6
    im[:HZ]=im[:HZ]*(1-a[...,None])+hexc(c)*a[...,None]
hz=hexc('#3a86a0')
peaks(im,34,85,165,(1.0,1.5),[hexc('#7fb0d8'),hexc('#2f5f95'),hexc('#3f6c9e'),hexc('#264f82')],1,'ink',.5,hz)
peaks(im,26,45,105,(1.1,1.7),[hexc('#a9cdee'),hexc('#24508a'),hexc('#3a6295'),hexc('#173a6b')],2,'ink',.25,hz)
finish(im,'night2',hz,((-.4,.75,.6),44,120,hexc('#f3f8ff'),.7))
# ice, and the mini games' photographs, turned into paint
def tile(f,s):
    b=cv2.copyMakeBorder(s,64,64,64,64,cv2.BORDER_WRAP); return f(b)[64:-64,64:-64]
def sat(im,k,g=1,mul=(1,1,1)):
    im=im.astype(np.float32); m=im.mean(2,keepdims=True); return np.clip((m+(im-m)*k)*g*np.array(mul),0,255).astype(np.uint8)
s=cv2.resize(cv2.cvtColor(cv2.imread('tex/ice_c.webp'),cv2.COLOR_BGR2RGB),(1024,1024),interpolation=cv2.INTER_AREA)
i=sat(tile(lambda b:cv2.pyrMeanShiftFiltering(b,14,34),s),1.45,1.12,(.92,1.05,1.12))[...,::-1]
cv2.imwrite('tex/ice_c2.webp',cv2.resize(i,(2048,2048),interpolation=cv2.INTER_CUBIC),[cv2.IMWRITE_WEBP_QUALITY,86]); cv2.imwrite('tex/ice_c2_s.webp',i,[cv2.IMWRITE_WEBP_QUALITY,88])
for n in ('beach','harbour','peaks','storm'):
    a=cv2.imread(f'tex/p_{n}.webp'); q=cv2.pyrMeanShiftFiltering(a,10,26); q=sat(cv2.medianBlur(q,5),1.3,1.04)
    cv2.imwrite(f'tex/p_{n}2.webp',q,[cv2.IMWRITE_WEBP_QUALITY,86])
