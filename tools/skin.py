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
black=hx('#0e1218'); slate=hx('#4a5c70'); white=hx('#f1f2ef'); cream=hx('#f4e3a8'); gold=hx('#ee9a14'); dirty=hx('#cfc8b8')
j=(n1-.5)*.10+(n2-.5)*.10+(r1-.5)*.018+(fine-.5)*.05
edge=1.82-.32*sm(.04,.16,t)-.24*sm(.2,.62,t)+.08*sm(.64,.7,t)
back=sm(1.75,2.9,a)*(1-sm(.66,.75,t)); col=black+(slate-black)*(np.clip(back*.85+(r1-.5)*.28*back+(n2-.5)*.5*back,0,1))[...,None]
front=(1-sm(edge-.075,edge+.075,a+j))*(1-sm(.70,.735,t+j*.12))
w=white+(cream-white)*(sm(.50,.70,t)*.16)[...,None]; w=w*(1-.13*(1-sm(0,.13,t)))[...,None]; w=w+(dirty-w)*(np.clip((1-sm(.02,.3,t))*(n1*.9),0,.5))[...,None]; w*= (.93+.09*s1+.10*(n2-.5))[...,None]
col=col*(1-front[...,None])+w*front[...,None]
band=np.exp(-((a+j-edge-.07)/.045)**2)*(1-sm(.62,.7,t)); col*=(1-.55*band)[...,None]           # dark flank line
# Adelie head: solid black with a blue sheen, the black running to a soft point on the throat
throat=np.exp(-(a/.55)**2)*sm(.655,.70,t+j*.10)*(1-sm(.74,.76,t)); col=col*(1-.96*throat[...,None])+black*.96*throat[...,None]
strand0=noise(300,40,3,11); col*=(.90+.07*s1+.16*(strand0-.5)+.07*(fine-.5))[...,None]
def out(n,c,q): cv2.imwrite(n,(np.clip(c,0,1)[::-1,:,::-1]**(1/2.2)*255+.5).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,q])
out('tex/skin_c.webp',col,86)
strand=noise(330,46,3,11); tuft=noise(90,16,3,12)                    # feathers lie downward: long fine strands, a hint of overlapping rows
h=(strand*1.25+tuft*1.1+s1*.32+fine*.2)*(1-.35*sm(.7,.8,t)); gx=(np.roll(h,1,1)-np.roll(h,-1,1))*1.15; gy=(np.roll(h,1,0)-np.roll(h,-1,0))*1.15; l=np.sqrt(gx*gx+gy*gy+1)
nm=np.stack([gx/l,gy/l,1/l],-1)*.5+.5; cv2.imwrite('tex/skin_n.webp',(nm[::-1,:,::-1]*255).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,84])
