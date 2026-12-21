import numpy as np, cv2
# penguin skin, unwrapped: x = around the body (front in the middle), y = feet (0) to crown (1)
N=1024; rng=np.random.default_rng(4)
def noise(fx,fy,o=5,seed=0):
    r=np.random.default_rng(seed); out=np.zeros((N,N),np.float32); a=1;tot=0
    for k in range(o):
        w,h=int(fx*2**k),int(fy*2**k)
        if w>N or h>N: break
        g=r.random((h+1,w),dtype=np.float32); g=np.concatenate([g[:,-2:],g,g[:,:2]],1)
        u=np.linspace(0,w,N,endpoint=False)+1.5; v=np.linspace(0,h,N,endpoint=False)
        out+=a*cv2.remap(g,np.tile(u.astype(np.float32),(N,1)),np.tile(v.astype(np.float32)[:,None],(1,N)),cv2.INTER_CUBIC); tot+=a; a*=.5
    return out/tot
def sm(a,b,x): x=np.clip((x-a)/(b-a),0,1); return x*x*(3-2*x)
def hx(s): c=np.array([int(s[i:i+2],16) for i in(1,3,5)],np.float32)/255; return c**2.2
t=np.tile(((np.arange(N)+.5)/N)[:,None],(1,N)).astype(np.float32); f=np.tile(((np.arange(N)+.5)/N*2-1)*np.pi,(N,1)).astype(np.float32); a=np.abs(f)
# feathers: small overlapping scales, finer on the head
def scales(rows,cols,seed):
    y=t*rows+(noise(20,20,4,seed+20)-.5)*5; r=np.clip(np.floor(y),0,rows).astype(np.float32); fy=y-r; x=(f/np.pi+1)/2*cols+(r%2)*.5; c=np.floor(x); fx=x-c-.5
    rnd=np.random.default_rng(seed).random((rows+1,cols+2),dtype=np.float32)[r.astype(int),c.astype(int)%(cols)]
    tip=1-np.clip((np.abs(fx)*1.7)**2+((1-fy))**2*.9,0,1); shaft=np.exp(-(fx*14)**2)*.25
    return tip+shaft, rnd
s1,r1=scales(150,96,1); n1=noise(8,8,6,2); n2=noise(48,60,4,3); fine=noise(180,240,2,5)
black=hx('#101319'); slate=hx('#38434f'); white=hx('#f1f2ef'); cream=hx('#f4e3a8'); gold=hx('#ee9a14'); dirty=hx('#cfc8b8')
j=(n1-.5)*.10+(n2-.5)*.10+(r1-.5)*.018+(fine-.5)*.05
edge=1.82-.32*sm(.04,.16,t)-.24*sm(.2,.62,t)+.08*sm(.64,.7,t)
back=sm(1.75,2.9,a)*(1-sm(.66,.75,t)); col=black+(slate-black)*(np.clip(back*.85+(r1-.5)*.28*back+(n2-.5)*.5*back,0,1))[...,None]
front=(1-sm(edge-.075,edge+.075,a+j))*(1-sm(.70,.735,t+j*.12))
w=white+(cream-white)*(sm(.50,.70,t)*.92)[...,None]; w=w*(1-.13*(1-sm(0,.13,t)))[...,None]; w=w+(dirty-w)*(np.clip((1-sm(.02,.3,t))*(n1*.9),0,.5))[...,None]; w*= (.93+.09*s1+.10*(n2-.5))[...,None]
col=col*(1-front[...,None])+w*front[...,None]
band=np.exp(-((a+j-edge-.07)/.045)**2)*(1-sm(.62,.7,t)); col*=(1-.55*band)[...,None]           # dark flank line
ed=np.sqrt(((a-1.46+j*.8)/(.33-.9*(.785-t)))**2+((t-.772+j*.12)/np.where(t>.782,.062,.085))**2); ear=1-sm(.72,1.05,ed); ec=cream+(gold-cream)*sm(.70,.78,t)[...,None]; col=col*(1-ear[...,None])+ec*(.88+.2*s1[...,None])*ear[...,None]
# baby face: white mask around each eye, black cap with a widow's peak, pink cheeks
eye=np.sqrt(((a-.50+j*.5)/.50)**2+((t-.862+j*.05)/.070)**2); low=np.sqrt((a/.62)**2+((t-.808)/.045)**2); mask=np.maximum(1-sm(.80,1.0,eye),1-sm(.8,1.0,low))
face=hx('#fbf7ee'); col=col*(1-mask[...,None])+face*(.94+.07*s1[...,None])*mask[...,None]
ck=np.exp(-(((a-1.0)/.17)**2+((t-.815)/.020)**2)); col=col*(1-.75*ck[...,None])+hx('#ff8f93')*.75*ck[...,None]
col*=(.90+.14*s1+.10*(fine-.5))[...,None]
def out(n,c,q): cv2.imwrite(n,(np.clip(c,0,1)[::-1,:,::-1]**(1/2.2)*255+.5).astype(np.uint8),[1,q])
out('tex/skin_c.jpg',col,90)
h=(s1*.9+fine*.35+n2*.5)*(1-.35*sm(.7,.8,t)); gx=(np.roll(h,1,1)-np.roll(h,-1,1))*1.1; gy=(np.roll(h,1,0)-np.roll(h,-1,0))*1.1; l=np.sqrt(gx*gx+gy*gy+1)
nm=np.stack([gx/l,gy/l,1/l],-1)*.5+.5; cv2.imwrite('tex/skin_n.jpg',(nm[::-1,:,::-1]*255).astype(np.uint8),[1,86])
