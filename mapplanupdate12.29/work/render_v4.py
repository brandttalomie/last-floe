import json,math,random,numpy as np, matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
from matplotlib.patches import Polygon,Circle
from matplotlib.path import Path as MP
from matplotlib import patheffects
from pathlib import Path
from PIL import Image
M=json.load(open('work/world_v4.json'))
out=Path('drawings');out.mkdir(exist_ok=True)
INK='#263b47';PAPER='#f1f5f3';SEA='#133645';SNOW='#dce9e9';ROAD='#9dbcb9';GOLD='#df9e40'
colors={'wood':'#ddc2a2','metal':'#aebfc8','stone':'#b8ada3','lab':'#c3d5d9','ship':'#9ebac6'}
def poly(ax,p,fc,ec='none',lw=1,z=1,**kw):
 ax.add_patch(Polygon(p,closed=True,facecolor=fc,edgecolor=ec,linewidth=lw,zorder=z,**kw))
def line(ax,pts,c,lw=1,z=1,**kw):
 p=np.array(pts);ax.plot(p[:,0],p[:,1],color=c,lw=lw,zorder=z,solid_capstyle='round',solid_joinstyle='round',**kw)
def txt(ax,x,z,s,size=7,fc=INK,weight='medium',halo=None,zorder=20,**kw):
 a=ax.text(x,z,s,fontsize=size,color=fc,ha=kw.pop('ha','center'),va=kw.pop('va','center'),weight=weight,zorder=zorder,**kw)
 if halo:a.set_path_effects([patheffects.withStroke(linewidth=3,foreground=halo)])
def circle(ax,x,z,r,fc,ec='none',lw=1,zorder=1,**kw):ax.add_patch(Circle((x,z),r,facecolor=fc,edgecolor=ec,linewidth=lw,zorder=zorder,**kw))
def boxpoly(x,z,w,d,a):
 p=np.array([[-w/2,-d/2],[w/2,-d/2],[w/2,d/2],[-w/2,d/2]])
 a=math.radians(a);return p@np.array([[math.cos(a),math.sin(a)],[-math.sin(a),math.cos(a)]])+[x,z]
def local(b,P):
 a=np.deg2rad(b['rot']);return (np.array(P)*[b['w'],b['d']])@np.array([[np.cos(a),np.sin(a)],[-np.sin(a),np.cos(a)]])+[b['x'],b['z']]
def wall(ax,A,B,door=False,lw=1.65):
 A=np.array(A);B=np.array(B);D=B-A;L=np.linalg.norm(D)
 if not door or L<.7:line(ax,[A,B],INK,lw,12);return
 s=min(.38,1.65/L)/2;p=A+D*(.5-s);q=A+D*(.5+s)
 line(ax,[A,p],INK,lw,12);line(ax,[q,B],INK,lw,12);line(ax,[p,q],GOLD,lw+0.35,13)
def design_rooms(b):
 # Shape-specific internal divisions. Endpoints use normalized template geometry.
 s=b['shape']
 if b['name']=='Ranger lodge':return [[[.05,-.30],[.05,.5]],[[-.5,.10],[.05,.10]],[[.05,.20],[.5,.20]]]
 if s=='complex':return [[[-.17,-.5],[-.17,.5]],[[-.5,-.06],[.5,-.06]],[[.18,-.27],[.18,-.06]]]
 if s=='L':return [[[-.18,-.5],[-.18,.5]],[[-.5,-.05],[.10,-.05]],[[.10,-.5],[.10,-.05]]]
 if s=='U':return [[[-.5,-.05],[-.15,-.05]],[[.15,-.05],[.5,-.05]],[[-.15,-.5],[-.15,-.05]]]
 if s=='T':return [[[-.18,-.5],[-.18,-.10]],[[.18,-.5],[.18,-.10]],[[-.18,-.10],[.18,-.10]]]
 if s=='step':return [[[-.15,-.5],[-.15,.5]],[[-.15,.05],[.5,.05]]]
 if s=='ship':return [[[-.15,-.5],[-.15,.5]],[[.17,-.5],[.17,.5]]]
 if s=='oct':return [[[-.36,-.5],[-.36,.5]],[[-.36,0],[.5,0]]]
 return [[[-.12,-.5],[-.12,.5]],[[-.12,.03],[.5,.03]]]
def floor(ax,b,detail=False):
 P=np.array(b['poly']);x,z=b['x'],b['z'];w,d=b['w'],b['d'];fc=colors[b['kind']]
 poly(ax,P+[w*.035,d*.055],'#567681',z=8,alpha=.23)
 poly(ax,P,fc,z=9)
 # Floor zone tinted by height; actual outline is authoritative.
 poly(ax,P,'#f2f4ed',z=10,alpha=.54)
 path=MP(P)
 if min(w,d)>3.7:
  for A,B in design_rooms(b):
   A,B=local(b,[A,B]); q=np.array([A+(B-A)*v for v in np.linspace(.02,.98,98)])
   if path.contains_points(q,radius=.03).all():wall(ax,A,B,True,1.2 if not detail else 2.0)
 for i,(A,B) in enumerate(zip(P,np.roll(P,-1,axis=0))):wall(ax,A,B,i in b['doors'],1.45 if not detail else 2.4)
 # stairs are two separated markers in occupiable parts; conceptual placement
 if b['levels']>1:
  for lx,lz in ([(-.32,-.31),(.28,-.15)] if b['name'] in ('Ranger lodge','Research complex') else [(-.32,-.31),(.28,-.28)]):
   xx,zz=local(b,[[lx,lz]])[0]
   ss=min(w,d)*.15
   if path.contains_points(boxpoly(xx,zz,ss,ss,b['rot']),radius=-.10).all():
    poly(ax,boxpoly(xx,zz,ss,ss,b['rot']),'#507a87','#f0f6f3',.6,15)
    for u in [-.25,0,.25]:
     a=np.deg2rad(b['rot']);R=np.array([[np.cos(a),np.sin(a)],[-np.sin(a),np.cos(a)]])
     line(ax,(np.array([[-.32,u],[.32,u]])*ss)@R+[xx,zz],'#dbecee',.6,16)
 if not detail:
  txt(ax,x,z,b['name'],7.5 if w>9 else 7.1,weight='bold',halo='#e3e7dd')
  txt(ax,x,z+min(w,d)*.24,f"{b['levels']}F",6.5,fc='#53616a',halo='#e3e7dd')
def map_draw(ax,m):
 P=np.array(m['outline']);w=np.ptp(P[:,0]);h=np.ptp(P[:,1]);pad=max(w,h)*.045
 ax.set_aspect('equal');ax.set_xlim(P[:,0].min()-pad,P[:,0].max()+pad);ax.set_ylim(P[:,1].max()+pad,P[:,1].min()-pad);ax.set_facecolor(SEA);ax.set_xticks([]);ax.set_yticks([])
 for s in ax.spines.values():s.set_visible(False)
 poly(ax,P*1.018,'#7299a5','#a9ced4',1.0,1);poly(ax,P,SNOW,'#f0f8f8',1.25,2)
 p=MP(P);rng=random.Random(23+len(m['buildings']))
 # quiet terrain texture inside coastline
 for i in range(650):
  x=rng.uniform(P[:,0].min(),P[:,0].max());z=rng.uniform(P[:,1].min(),P[:,1].max())
  if p.contains_point((x,z),radius=-pad*.25):circle(ax,x,z,max(w,h)*rng.uniform(.001,.0025),'#bdd1d3',zorder=3,alpha=.42)
 terraincolors={'high':'#aebfc5','water':'#72aabf','hazard':'#b3d5da','wood':'#a7beb1','plaza':'#dacbb3'}
 for t in m['terrain']:
  pp=np.array(t['poly']);kind=t['kind'];poly(ax,pp,terraincolors[kind],'#7797a3',.75,4,hatch='///' if kind in ['high','hazard'] else None)
  if kind=='wood':
   mm=MP(pp)
   for i in range(180):
    x=rng.uniform(pp[:,0].min(),pp[:,0].max());z=rng.uniform(pp[:,1].min(),pp[:,1].max());rr=max(w,h)*.012
    if mm.contains_point((x,z),radius=-rr*2) and rng.random()<.17:
     circle(ax,x,z,rr,'#73978b','#597e78',.5,5);circle(ax,x-rr*.15,z-rr*.15,rr*.4,'#e4eeea',zorder=6)
  if kind in ('water','hazard','high'):
   x,z=pp.mean(axis=0);txt(ax,x,z,t['name'],6.7,fc='#305765',halo=terraincolors[kind],zorder=7)
 for road in m['roads']:
  lw=9 if road['type']=='road' else 4.6
  line(ax,road['points'],'#91adae',lw+1.5,5,alpha=.70);line(ax,road['points'],'#f5f5e9' if road['type']=='road' else '#c9dbd8',lw,6,alpha=.98)
  if road['type']=='road':line(ax,road['points'],'#a8b4ad',.6,7,linestyle='--')
 for x,z,a,d,rot in m['cover']:
  poly(ax,boxpoly(x,z,a,d,rot),'#96aab0','#526f7b',.7,8)
 for b in m['buildings']:floor(ax,b)
 for x,z,X,Z,n in m['links']:
  line(ax,[(x,z),(X,Z)],'#457d90',4.6,15);line(ax,[(x,z),(X,Z)],'#f2fcfa',1,16,linestyle='--')
 for i,(x,z) in enumerate(m['loot']):
  r=max(w,h)*.009
  # mark POIs offset minimally from label, not exact loot
  bb=next((b for b in m['buildings'] if b['x']==x and b['z']==z),None)
  if bb:x,z=local(bb,[[-.29,-.15]])[0]
  poly(ax,[[x,z-r],[x+r,z],[x,z+r],[x-r,z]],GOLD,'#815d2a',.6,18)
 for s in m['spawns']:
  x,z=s[:2];co=('#438ab9' if s[2]==0 else '#ba6b5f') if len(s)>2 else '#7e8f8f'
  circle(ax,x,z,max(w,h)*.0065,co,'white',.8,19)
 # rink marking (proposed hazard paths, broken for readability)
 if m['id']=='rink':
  circle(ax,0,0,1.7,'none','#bd7a6e',1,7)
  line(ax,[[-4.5,0],[5.8,0]],'#c58377',.8,7)
  for z in [-3.4,4.1]:line(ax,[[-4.3,z],[5.0,z]],'#ce965c',.9,7,linestyle='--')
 n=5 if w<40 else 10;x=P[:,0].min();z=P[:,1].max()+pad*.47
 line(ax,[(x,z),(x+n,z)],'#fff',2.5,30);txt(ax,x+n/2,z-pad*.28,f'{n} m',7,'white')
 ax.text(.97,.97,'N ↑',color='white',fontsize=9,ha='right',va='top',transform=ax.transAxes,weight='bold')
def render(m):
 p=np.array(m['outline']);w,h=np.ptp(p,axis=0)
 f=plt.figure(figsize=(10,12.2),dpi=165,facecolor=PAPER)
 f.text(.055,.973,'PEN ISLAND  /  V4  •  ASYMMETRIC LEVEL STUDIES',size=10,weight='bold',color='#397783',va='top')
 f.text(.055,.939,m['name'],size=30,weight='bold',color=INK,va='top')
 f.text(.055,.892,m['hook'],size=11,color='#526d77',va='top')
 f.text(.055,.864,f'{w:g} × {h:g} m envelope  •  {len(m["buildings"])} original structures  •  {m["mode"]}',size=10,color='#526d77',va='top')
 ax=f.add_axes([.05,.245,.90,.591]);map_draw(ax,m)
 items=[('#f4f4e9','Ground path'),(GOLD,'POI / entry'),('#457d90','Raised link'),('#aebfc5','Raised terrain'),('#72aabf','Hazard/water')]
 for i,(c,t) in enumerate(items):
  x=.055+i*.18;f.text(x,.224,'■',size=13,color=c,weight='bold');f.text(x+.025,.224,t,size=8.6,color=INK)
 for i,n in enumerate(m['notes']):
  f.text(.055,.177-i*.038,'•',color='#397783',weight='bold',size=12)
  f.text(.078,.177-i*.038,n,color=INK,size=9.3)
 f.text(.055,.035,'Original layout • floor-level plan • F = proposed floors • dashed blue links = elevated connections',size=8,color='#66818b')
 path=out/f'{m["id"]}-asymmetric-v4.png';f.savefig(path);plt.close(f);return path
def building_sheet(m):
 b=m['buildings'][0];P=np.array(b['poly']);w,d=b['w'],b['d'];f=plt.figure(figsize=(10,8.2),dpi=155,facecolor=PAPER)
 f.text(.055,.968,m['name'].upper()+'  /  ARCHITECTURE STUDY',color='#397783',size=11,weight='bold',va='top')
 f.text(.055,.926,b['name'],weight='bold',size=29,color=INK,va='top')
 f.text(.055,.868,f'{w:g} × {d:g} m envelope   •   {b["levels"]} proposed levels   •   {b["shape"]} footprint',color='#526d77',size=12)
 ax=f.add_axes([.07,.21,.86,.61]);ax.set_aspect('equal');ax.set_xlim(P[:,0].min()-w*.12,P[:,0].max()+w*.12);ax.set_ylim(P[:,1].max()+d*.16,P[:,1].min()-d*.16);ax.axis('off');floor(ax,b,True)
 uses={
 'Hillside inn':[(-.34,-.13,'Reception'),(.0,-.28,'Dining'),(.32,-.13,'Kitchen'),(-.33,.21,'Guest wing'),(-.04,.22,'Lounge')],
 'Cold store':[(-.33,-.18,'Receiving'),(.18,-.08,'Cold room'),(-.34,.25,'Packing'),(.33,.26,'Dispatch')],
 'Research complex':[(-.34,-.17,'Analysis lab'),(.0,-.23,'Control'),(.32,.03,'Comms'),(-.34,.26,'Workshop'),(-.04,.25,'Airlock')],
 'Ranger lodge':[(-.26,-.06,'Gear room'),(-.25,.30,'Bunks'),(.29,.07,'Common room'),(.28,.34,'Service')],
 'Ice lodge':[(-.34,-.13,'Entry'),(.30,-.17,'Lookout'),(-.32,.23,'Shelter')],
 'Clubhouse':[(-.34,-.13,'Changing'),(.30,-.17,'Viewing'),(-.32,.23,'Lounge')],
 'Wrecked hull':[(-.32,.06,'Cargo hold'),(.01,0,'Passage'),(.30,.02,'Deck cabin')]}
 for lx,lz,n in uses.get(b['name'],[]):
  x,z=local(b,[[lx,lz]])[0]
  if MP(P).contains_point((x,z),radius=-.05):txt(ax,x,z,n,10,weight='bold',halo='#e3e7dd')
 # arrows annotate openings on perimeter without obstructing interiors
 for i in b['doors']:
  A,B=P[i],P[(i+1)%len(P)];mid=(A+B)/2;v=mid-P.mean(axis=0);v=v/max(np.linalg.norm(v),.01)
  ax.annotate('ENTRY',xy=mid,xytext=mid+v*min(w,d)*.14,ha='center',va='center',color='#a36d25',fontsize=9,weight='bold',arrowprops=dict(arrowstyle='->',lw=1.2,color='#a36d25'),zorder=25)
 f.text(.055,.145,'Ground-floor intent',size=12,weight='bold',color=INK)
 f.text(.055,.103,'Purpose-built rooms, offset connections and multiple exits; stairs lead to proposed upper levels.',size=10,color=INK)
 f.text(.055,.052,'Concept floor plan, not construction-ready geometry. No protected reference floor plans used.',size=8,color='#66818b')
 path=out/f'{m["id"]}-building-v4.png';f.savefig(path);plt.close(f);return path
def sheet(paths,name,cols,dim):
 ims=[Image.open(p).convert('RGB') for p in paths];w,h=dim;g=18
 o=Image.new('RGB',(cols*w+(cols+1)*g,math.ceil(len(ims)/cols)*h+(math.ceil(len(ims)/cols)+1)*g),'#c9dbdd')
 for i,im in enumerate(ims):o.paste(im.resize((w,h),Image.Resampling.LANCZOS),(g+(i%cols)*(w+g),g+(i//cols)*(h+g)))
 o.save(out/name,optimize=True)
if __name__=='__main__':
 paths=[render(m) for m in M];bp=[building_sheet(m) for m in M]
 sheet(paths[:4],'Pen-Island-Flipper-Asymmetric-V4.png',2,(1000,1220))
 sheet(paths[4:],'Pen-Island-Snow-Brawl-Asymmetric-V4.png',3,(850,1037))
 sheet(bp[:4],'Pen-Island-Architecture-V4.png',2,(1000,820))
 print('14 design drawings plus 3 sheets')
