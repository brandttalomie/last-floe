import math,json,random
from pathlib import Path
import numpy as np
from matplotlib.path import Path as MP
# Each footprint is original. X/Z coordinates in metres; rotations in degrees.
def b(name,x,z,w,d,shape='rect',rot=0,levels=1,kind='wood'):
    # normalized footprint; architectural plan templates, not reference-game geometry
    P={'rect':[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]],
       'L':[[-.5,-.5],[.5,-.5],[.5,-.05],[.10,-.05],[.10,.5],[-.5,.5]],
       'T':[[-.5,-.5],[.5,-.5],[.5,-.10],[.18,-.10],[.18,.5],[-.18,.5],[-.18,-.10],[-.5,-.10]],
       'U':[[-.5,-.5],[.5,-.5],[.5,.5],[.15,.5],[.15,-.05],[-.15,-.05],[-.15,.5],[-.5,.5]],
       'ship':[[-.50,-.5],[.29,-.5],[.50,-.14],[.50,.14],[.29,.5],[-.50,.5]],
       'oct':[[-.36,-.5],[.36,-.5],[.5,-.28],[.5,.28],[.36,.5],[-.36,.5],[-.5,.28],[-.5,-.28]],
       'complex':[[-.5,-.5],[.18,-.5],[.18,-.27],[.5,-.27],[.5,.16],[.03,.16],[.03,.5],[-.5,.5]],
       'step':[[-.5,-.5],[.05,-.5],[.05,-.30],[.5,-.30],[.5,.5],[-.5,.5]]}[shape]
    a=math.radians(rot);R=np.array([[math.cos(a),-math.sin(a)],[math.sin(a),math.cos(a)]])
    pp=(np.array(P)*[w,d])@R.T+[x,z]
    # Entries: three nonadjacent usable wall edges; no door on ship bow
    edges=([0,2,3] if shape=='rect' else [0,len(P)//2,len(P)-1])
    if shape in ('L','T','U','step'): edges=[0, len(P)-2,len(P)-1]
    if shape=='complex':edges=[0,3,6,7]
    if shape=='ship':edges=[0,4,5]
    return dict(name=name,x=x,z=z,w=w,d=d,shape=shape,rot=rot,levels=levels,kind=kind,poly=pp.tolist(),doors=edges)
def M(id,name,mode,outline,buildings,roads,terrain,cover,loot,spawns,links,notes,hook):
    return dict(id=id,name=name,mode=mode,outline=outline,buildings=buildings,roads=roads,terrain=terrain,cover=cover,loot=loot,spawns=spawns,links=links,notes=notes,hook=hook)
def r(name,typ,pts):return dict(name=name,type=typ,points=pts)
def t(name,kind,pts):return dict(name=name,kind=kind,poly=pts)
def c(x,z,w,d,a=0):return [x,z,w,d,a]
def sp(a,b):return [[*p,0] for p in a]+[[*p,1] for p in b]
maps=[]
maps.append(M('village','Lantern Village','Flipper Games',
[[-47,-49],[-30,-59],[6,-57],[31,-51],[49,-32],[50,3],[44,31],[27,56],[-9,59],[-38,48],[-51,24],[-52,-10]],
[b('Hillside inn',-29,-37,22,16,'L',-14,3),b('Bell tower',8,-39,9,10,'oct',10,3,'stone'),b('Bakery',27,-29,14,9,'step',22,2),b('Market hall',-9,-12,26,16,'T',-12,2),b('Workshop',31,0,15,11,'L',-12,1),b('Row houses',-33,6,15,23,'step',-8,2),b('Tea house',12,14,15,11,'L',20,2),b('Coach house',-19,36,19,13,'U',-12,2),b('Bathhouse',20,37,18,13,'step',14,1),b('Watch hut',-40,28,8,7,'rect',-18,1)],
[r('High street','road',[[-40,-20],[-18,-28],[2,-24],[17,-15],[22,4],[7,7],[-8,10],[-16,22],[-9,30],[2,43],[12,50]]),r('Back lanes','alley',[[-42,-18],[-41,-10],[-22,-3],[-20,15],[-32,24],[-31,38],[-12,48]]),r('Quay lane','alley',[[36,-41],[42,-18],[40,13],[35,22],[8,25],[-8,19]]),r('Market cut','alley',[[-16,-28],[-18,-3],[-8,10]])],
[t('Hill terrace +2m','high',[[-46,-47],[-29,-55],[-10,-53],[-15,-27],[-42,-18],[-48,-30]]),t('Market court','plaza',[[-14,0],[3,-4],[17,1],[15,9],[-8,13]]),t('Frozen canal','water',[[46,12],[43,24],[36,42],[25,52],[32,33],[34,21]]),t('Garden','wood',[[-44,15],[-37,18],[-26,24],[-30,31],[-45,27]])],
[c(-3,4,4,2,12),c(6,1,3,1.5,-18),c(-19,15,4,1,-20),c(20,-14,3,2,15),c(9,29,3,1.5),c(35,20,2,4),c(-41,-11,3,1)],
[[-29,-37],[-9,-12],[8,-39],[12,14],[20,37],[-19,36]],
[[-18,-22],[-6,-22],[13,-22],[23,-12],[24,12],[10,26],[-3,27],[-22,25],[-22,3],[-40,-17],[0,43],[35,-16]],
[[-21,-34,-9,-23,'Terrace ramp'],[8,-34,13,-27,'Tower stairs'],[5,14,-1,11,'Tea house access']],
['A crooked high street with a market courtyard and different building-sized blocks.','The inn has three levels; smaller shops trade height for fast escape routes.','The canal and hillside create separate route identities, not two mirrored neighborhoods.'],'A hillside town with irregular blocks and a living high street'))
maps.append(M('harbor','Frostbite Harbor','Flipper Games',
[[-54,-43],[-38,-55],[3,-54],[35,-48],[50,-26],[53,26],[39,51],[-1,55],[-38,47],[-55,21]],
[b('Cold store',-30,-27,27,19,'U',-6,2,'metal'),b('Harbor offices',1,-34,17,12,'L',15,2,'metal'),b('Icebreaker',30,-23,33,13,'ship',65,2,'ship'),b('Dry dock shop',-29,9,22,14,'step',-18,2,'metal'),b('Loading shed',-4,2,14,9,'T',10,1,'metal'),b('Crane house',18,2,10,10,'oct',0,2,'metal'),b('Cargo barge',26,32,24,11,'ship',-24,1,'ship'),b('Engine works',-22,36,24,13,'L',8,2,'metal'),b('Store',-45,23,8,8,'rect',9,1,'metal')],
[r('Rail service','road',[[-46,-10],[-17,-12],[5,-19],[13,-15],[10,5],[5,13],[-8,21],[-37,24]]),r('Dock apron','road',[[8,-43],[15,-29],[11,-6],[9,14],[14,21],[20,22]]),r('Back dock','alley',[[-44,-9],[-45,4],[-40,18],[-37,25],[-36,39],[-13,46]]),r('Crane cut','alley',[[10,5],[25,11],[37,9]])],
[t('Deep channel','water',[[40,-43],[49,-26],[50,20],[38,45],[29,49],[34,28],[39,6],[35,-13]]),t('Dry-dock basin','water',[[0,29],[12,23],[18,28],[14,41],[3,43]]),t('Cargo yard','plaza',[[-14,-14],[6,-18],[10,-7],[1,-3],[-14,-4]]),t('Raised dock +2m','high',[[14,-42],[31,-40],[40,-20],[35,3],[24,12],[14,6],[12,-17]])],
[c(-18,-15,6,2,-6),c(-7,-14,4,2,15),c(3,-8,3,2),c(-13,13,3,2,25),c(-4,18,6,2,-10),c(-42,15,3,2),c(19,15,4,2,15),c(-1,46,5,2)],
[[-30,-27],[30,-23],[-4,2],[-22,36],[26,32]],
[[-15,-18],[-8,-23],[8,-23],[11,-8],[9,11],[-7,13],[-16,20],[-37,22],[-47,-10],[-36,-11],[0,25],[35,12]],
[[16,-13,22,-17,'Gangway'],[17,25,20,28,'Barge ramp'],[18,4,16,11,'Crane stair']],
['A single dominant ship, a smaller cargo barge, and offset industrial buildings.','Long loading aprons meet tight cold-store rooms and a recessed dry dock.','The raised quay gives stronger sightlines but exposed ramps and lower escape routes.'],'Industrial waterfront: uneven shipping berths, rail and cargo yards'))
maps.append(M('station','Whiteout Station','Flipper Games',
[[-49,-44],[-24,-54],[9,-58],[38,-43],[52,-19],[47,8],[52,27],[27,54],[-9,55],[-40,44],[-53,13],[-53,-17]],
[b('Research complex',-15,-23,33,24,'complex',-8,3,'lab'),b('Radar tower',26,-34,14,13,'oct',10,3,'lab'),b('Power house',30,-6,22,13,'T',-12,2,'metal'),b('Field lab',-32,10,17,14,'step',12,1,'lab'),b('Transit hub',2,9,24,18,'U',-20,2,'lab'),b('Dormitory',-15,36,25,12,'L',8,2,'lab'),b('Vehicle shed',29,34,18,13,'rect',-10,1,'metal'),b('Weather hut',-43,-26,8,7,'rect',0,1,'lab')],
[r('Service road','road',[[-45,-10],[-24,-5],[-8,-8],[9,-12],[17,-2],[20,14],[12,26],[0,28],[-3,44]]),r('Lower path','alley',[[-44,-10],[-45,16],[-35,26],[-20,24],[-5,25],[11,30],[20,46]]),r('Observatory path','alley',[[2,-47],[11,-33],[15,-20],[16,-2],[17,17],[30,22],[41,13]]),r('Snowcat detour','alley',[[-30,-7],[-15,0],[-12,12],[-1,22]])],
[t('Rock ridge +3m','high',[[-8,-53],[12,-53],[38,-41],[42,-26],[20,-17],[10,-25]]),t('Steam field','hazard',[[36,10],[45,9],[48,25],[34,24],[28,19]]),t('Maintenance yard','plaza',[[-25,-4],[-8,-6],[-4,3],[-14,12],[-27,2]]),t('Sheltered drift','wood',[[-45,27],[-35,33],[-27,28],[-22,44],[-39,39]])],
[c(-18,-3,5,2,12),c(-9,-3,3,1.5,0),c(13,-14,3,2,30),c(17,14,3,2,-15),c(-16,20,3,2,20),c(8,32,4,2),c(39,28,3,2)],
[[-15,-23],[26,-34],[30,-6],[2,9],[-15,36]],
[[-25,-6],[-13,-7],[5,-10],[15,-17],[18,14],[11,26],[-2,27],[-23,25],[-42,0],[-40,23],[4,-43],[28,25]],
[[-1,-21,8,-25,'Skywalk'],[8,-25,19,-30,'Skywalk'],[15,8,21,5,'Service stairs']],
['One major multi-level complex, a separate radar tower, and unequal secondary labs.','Roof connections cross a lower service road; the transit court offers floor-level cover.','A raised rocky ridge and steam field make the perimeter develop distinct risks.'],'A multi-level polar research campus, not a four-quadrant grid'))
maps.append(M('valley','Crash Valley','Flipper Games',
[[-36,-68],[-8,-72],[25,-67],[47,-50],[44,-24],[24,-9],[25,9],[43,24],[49,49],[29,68],[-4,72],[-34,62],[-48,37],[-43,14],[-24,1],[-38,-24],[-47,-47]],
[b('Ranger lodge',-20,-46,24,16,'step',-15,2),b('Radio cabin',17,-47,12,11,'oct',8,2,'wood'),b('Supply depot',23,-33,17,11,'step',-24,1,'metal'),b('Broken fuselage',-1,-9,24,9,'ship',57,1,'ship'),b('Field shelter',-19,9,11,8,'L',12,1),b('Rescue hangar',17,36,24,17,'T',-18,2,'metal'),b('Lumber lodge',-24,43,20,13,'U',15,2),b('Mechanic hut',2,55,12,8,'rect',11,1)],
[r('Ridge track','alley',[[-36,-48],[-31,-25],[-16,-16],[-17,0],[-26,23],[-20,31],[-9,43],[-1,62]]),r('Crash trail','road',[[3,-57],[-1,-36],[5,-25],[-7,-19],[-9,0],[1,13],[8,22],[5,45],[16,55]]),r('Frozen creek route','alley',[[34,-42],[30,-16],[13,-6],[12,10],[27,20],[31,28],[33,48]]),r('South loop','alley',[[-33,24],[-11,21],[8,22],[26,26]])],
[t('North ridge +3m','high',[[-41,-53],[-33,-63],[-11,-62],[-11,-40],[-21,-28],[-41,-29]]),t('Rock wall','wood',[[26,-53],[42,-48],[39,-28],[29,-18],[26,-27]]),t('Creek','water',[[13,-22],[21,-13],[16,-2],[22,12],[33,23],[31,26],[15,16],[9,-2],[15,-13]]),t('Pine grove','wood',[[-40,22],[-29,17],[-14,25],[-24,35],[-42,39]]),t('Ledge +2m','high',[[27,39],[39,29],[45,47],[26,63],[18,57]])],
[c(-10,-30,3,2),c(-20,-20,4,2,12),c(-10,0,4,1,20),c(4,15,3,2),c(-11,18,4,2,-20),c(17,22,3,1.5),c(-6,48,4,2)],
[[-20,-46],[23,-33],[-1,-9],[17,36],[-24,43],[17,-47]],
[[-12,-33],[3,-38],[11,-26],[-14,-19],[-15,0],[-9,15],[4,20],[14,20],[-17,26],[-7,37],[4,48],[32,-39]],
[[12,-7,20,-6,'Creek bridge'],[10,11,22,15,'Ice bridge']],
['Unequal northern and southern basins with a winding creek and cliff line.','The aircraft breaks up the narrow central encounter; the ridge bypass trades distance for cover.','The ranger lodge and rescue hangar are architectural anchors with different shapes.'],'Mountain rescue settlement cut by a winding frozen creek'))
maps.append(M('bay','Glacier Bay','Snow Brawl',
[[-12,-13],[-5,-16],[4,-15],[12,-10],[13,-3],[9,3],[13,10],[8,14],[-2,16],[-11,12],[-13,5],[-10,-2],[-13,-7]],
[b('Ice lodge',-5.3,-6.8,7.3,6.4,'L',-17,2),b('Fishing hut',5.8,7.1,5.4,4.4,'rect',16,1),b('Supply shed',7.3,-7.2,4.5,3.2,'step',-12,1)],
[r('Ice crossing','road',[[-2,-12],[1,-6],[-1,-1],[1,4],[-2,10],[0,13]]),r('Ridge path','alley',[[-8,-2],[-6,2],[-8,7],[-4,11]]),r('Shore route','alley',[[7,-11],[4,-5],[8,0],[4,4],[5,11]])],
[t('Ice shelf +1m','high',[[-11,-6],[-8,-2],[-9,4],[-10,10],[-5,11],[-4,4],[-6,-3]]),t('Water','water',[[9,-3],[11,-4],[11,0],[9,2],[7,0]]),t('Thin ice','hazard',[[-3,-2],[-.6,-3],[1,-1],[0,1],[-3,1]])],
[c(2,-3,2.5,.8,30),c(-3,5,2.7,1,-20),c(5,2,1.7,1.1),c(-5,8,1.6,.8)],
[[2,2]],sp([[-4,-12],[-1,-12],[2,-12]],[[-3,12],[0,12],[3,12]]),[[-6,-5,-6,-1,'Lodge ramp']],
['An elevated lodge faces lower shoreline shelters rather than a matching fort.','The ice crossing bends around a thin-ice hazard, with a separate ledge route.','Keep encounters compact; test north/south starts with alternating sides.'],'Compact ice arena with unequal elevation and shoreline shelters'))
maps.append(M('rink','Hockey Night','Snow Brawl',
[[-12,-15],[5,-15],[11,-12],[12,-4],[11,10],[7,15],[-8,15],[-13,9],[-13,-7]],
[b('Clubhouse',-8,-7,7,8,'L',0,2),b('Equipment room',7.2,6,6,6,'step',-10,1),b('Bench',-8,8,5,2.6,'rect',0,1),b('Concession',8,-9,4,4,'oct',0,1)],
[r('Rink crossing','road',[[0,-12],[2,-6],[-1,0],[1,6],[0,12]]),r('Concourse','alley',[[-3,-11],[-4,-4],[-8,0],[-7,4],[-3,11]]),r('Bench route','alley',[[7,-5],[6,0],[4,5],[3,11]])],
[t('Ice rink','plaza',[[-4,-10],[5,-10],[7,-5],[6,9],[-4,10],[-6,6],[-6,-3]]),t('Viewing platform +1m','high',[[-12,-12],[-5,-12],[-4,-3],[-12,-3]])],
[c(-1,-4,2,.8,0),c(4,3,2,.8,0),c(-5,3,2,.8,-10),c(1,9,2.3,.8)],
[[1,1]],sp([[-3,-12],[0,-12],[3,-12]],[[-3,12],[0,12],[3,12]]),[[-6,-4,-4,-2,'Club ramp']],
['One large clubhouse and a smaller equipment room replace mirrored structures.','A crooked concourse skirts center ice; use boards for short cover transitions.','Retain the Zamboni hazard as a prototype crossing requiring collision testing.'],'A hockey venue with an offset concourse and playable clubhouse'))
maps.append(M('ship','Shipwreck','Snow Brawl',
[[-11,-13],[-2,-16],[8,-12],[13,-6],[11,3],[13,10],[6,15],[-5,14],[-12,8],[-14,0],[-12,-6]],
[b('Wrecked hull',-4,-5,13,6,'ship',35,2,'ship'),b('Wheelhouse',6.5,5.5,5.5,6.2,'L',-18,2,'metal'),b('Cargo shelter',-6,8,6.5,4,'step',12,1,'metal')],
[r('Deck gap','road',[[0,-13],[3,-6],[1,0],[-1,4],[0,11]]),r('Low shoreline','alley',[[-8,-10],[-11,-4],[-10,2],[-9,5],[-2,11]]),r('Starboard','alley',[[6,-10],[9,-4],[7,0],[3,4],[4,11]])],
[t('Raised ice +1m','high',[[4,-14],[10,-10],[12,-5],[11,0],[6,-2],[3,-9]]),t('Water pocket','water',[[-12,1],[-10,2],[-9,5],[-12,6]]),t('Cracked ice','hazard',[[9,8],[12,9],[8,13],[7,10]])],
[c(3,-3,2,.8,30),c(-4,3,2,.9,10),c(2,7,1.5,1),c(8,-3,1.2,2)],
[[0,2]],sp([[-3,-12],[0,-12],[3,-12]],[[-3,12],[0,12],[3,12]]),[[-2,-3,0,-.4,'Deck ramp'],[5,4,3,1,'Wheelhouse ramp']],
['One diagonal hull dominates north-west; the wheelhouse creates a different south-east anchor.','Low shoreline, central gap, and deck movement form interconnected loops.','Keep raised positions exposed to at least two distinct approaches.'],'A diagonal shipwreck with a detached wheelhouse and low ice route'))
Path('work/world_v4.json').write_text(json.dumps(maps,indent=2))
