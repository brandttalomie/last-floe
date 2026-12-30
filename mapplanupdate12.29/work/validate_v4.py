import json,numpy as np
from matplotlib.path import Path
M=json.load(open('work/world_v4.json'))
def cross(a,b,c):return np.cross(b-a,c-a)
def intersects(A,B):
 A=np.array(A);B=np.array(B);pa=Path(A);pb=Path(B)
 if pa.contains_points(B).any() or pb.contains_points(A).any():return True
 for a,b in zip(A,np.roll(A,-1,axis=0)):
  for c,d in zip(B,np.roll(B,-1,axis=0)):
   if cross(a,b,c)*cross(a,b,d)<0 and cross(c,d,a)*cross(c,d,b)<0:return True
 return False
for m in M:
 p=Path(m['outline']);print(m['id'])
 for i,b in enumerate(m['buildings']):
  if not p.contains_points(b['poly'],radius=-.2).all():print('  boundary',b['name'])
  for a in m['buildings'][:i]:
   if intersects(a['poly'],b['poly']):print('  buildings',a['name'],b['name'])
 for s in m['spawns']:
  if not p.contains_point(s[:2],radius=-.4):print('  spawn boundary',s)
  for b in m['buildings']:
   if Path(b['poly']).contains_point(s[:2],radius=1):print('  spawn building',s,b['name'])
  for t in m['terrain']:
   if t['kind'] in ('water','hazard') and Path(t['poly']).contains_point(s[:2],radius=1):print('  spawn hazard',s,t['name'])
 for t in m['terrain']:
  if t['kind']=='water':
   for b in m['buildings']:
    if b['kind']!='ship' and intersects(t['poly'],b['poly']):print('  water/building',t['name'],b['name'])
