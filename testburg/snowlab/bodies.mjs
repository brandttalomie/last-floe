// Run inside the page by look.mjs: walks, bumps, climbs, slides, scoops and throws for five minutes, and measures one penguin in every
// picture. How deep its head goes into a wall, whether its feet hang or jump, a flipper in the air, a ball that jumps or shows twice
export const bodies = ()=>{const s=snowlab,V=()=>s.hero.p.g.position.clone(),H=s.snow;let n=0;
const r={bumps:0,headIn:0,headFrames:0,bothFeetUp:0,footJump:0,footJumps:0,flipUp:0,ballJump:0,turn:0,frames:0,overlap:0,worst:[]};
const B=s.birds[0];let last=null;
const step=()=>{s.simulate(1/60);n++%4||s.commit();const m=B.m,p=B.k.p;r.frames++;const act=m.act?.k;
 const h=p.head;h.updateWorldMatrix(true,false);for(const q of [[0,.12,0],[0,.11,.28],[0,.2,.12]]){const v=h.localToWorld(V().set(...q));const d=H.sample(v.x,v.z)-v.y;if(d>.02&&H.pack[H.at(v.x,v.z)]>.5){let k=0;while(k<.7&&H.sample(v.x+(m.x-v.x)*k,v.z+(m.z-v.z)*k)>v.y)k+=.05;const deep=k*Math.hypot(m.x-v.x,m.z-v.z);if(deep>.03){r.headFrames++;{const k=(act||(m.path?'walk':'idle'))+(B.k.lie>.3?' lying':'')+(m.y>H.sample(m.x,m.z)+.05?' air':'')+(H.pack[H.at(m.x,m.z)]>.5?' onwall':'');(r.hd||(r.hd={}))[k]=(r.hd[k]||0)+1}if(deep>r.headIn){r.headIn=deep;r.w=act||(m.path?'walk':'idle')}}break}}
 const f=B.gait.feet.map(f=>{const e=f.o.matrixWorld.elements;return[e[12],e[13],e[14]]});
 const air=m.y>H.sample(m.x,m.z)+.05||act==='climb';
 if(!m.belly&&!air){if(Math.min(...f.map(q=>q[1]-Math.max(m.y-.07,Math.min(m.y+.09,H.sample(q[0],q[2])))))>.06){r.bothFeetUp++;r.bf=(act||(m.path?'walk':'idle'))+' lie '+B.k.lie.toFixed(2)+' T '+(B.feetT||0).toFixed(2)};if(last&&!last.air&&!last.belly)f.forEach((q,i)=>{const d=Math.hypot(q[0]-last.f[i][0],q[1]-last.f[i][1],q[2]-last.f[i][2]);if(d>.15){r.footJumps++;const k=(act||(m.path?'walk':'idle'))+' T'+(B.feetT<1?'<1':'=1')+' v'+Math.round(Math.hypot(m.vx,m.vz))+(H.pack[H.at(m.x,m.z)]>.5?' onwall':'');(r.fj||(r.fj={}))[k]=(r.fj[k]||0)+1;}r.footJump=Math.max(r.footJump,d)})}
 if(!['pack','build','climb','pat'].includes(act)&&!B.hold.visible)for(const l of p.fl){l.updateWorldMatrix(true,false);const a=l.localToWorld(V().set(0,0,0)),c=l.localToWorld(V().set(0,-.5,0));if(c.y>a.y+.1&&B.k.lie<.1){r.flipUp++;r.fu=act||(m.path?'walk':'idle');break}}
 if(last&&B.hold.visible&&last.vis){const d=B.hold.position.distanceTo(last.hold);if(d>r.ballJump){r.ballJump=d;r.bw=act}}
 if(last)r.turn=Math.max(r.turn,Math.abs(Math.atan2(Math.sin(m.yaw-last.yaw),Math.cos(m.yaw-last.yaw))));
 if(B.hold.visible)for(const q of s.crew.air)if(q.n===0&&Math.hypot(q.x-B.hold.position.x,q.y-B.hold.position.y,q.z-B.hold.position.z)<.3)r.overlap++;
 last={m:[m.x,m.z],f,air,belly:m.belly,hold:B.hold.position.clone(),vis:B.hold.visible,yaw:m.yaw};};
const st=k=>{for(let i=0;i<k;i++)step()};
for(let k=0;k<12;k++){s.reset();last=null;const w=k*.5,x=-3.4,z=-3.4;s.crew.wall(x-Math.cos(w)*1.5,z-Math.sin(w)*1.5,x+Math.cos(w)*1.5,z+Math.sin(w)*1.5,2.4);for(let i=0;i<60*22;i++){s.simulate(1/60);i%4||s.commit()}
 last=null;for(const e of [.5,-.5]){s.order(x+Math.cos(w)*e,z+Math.sin(w)*e,k%3?'walk':'smash');st(420);r.bumps++}
 s.order(-.5+k*.4,1.6,'walk');st(300);s.order(4,-1.5,'walk');st(240);}
s.reset();last=null;for(let k=0;k<6;k++){s.order(-.6+k*.3,2.2,'scoop',k>0)}st(500);for(let k=0;k<5;k++)s.order(-1.5,.8,'pack',k>0);st(500);
return r};
