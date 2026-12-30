import * as T from 'three';
import {Penguin} from 'game/penguin.js';
import {gather,setHome,quality} from 'game/batch.js';
import {jobs} from 'game/assets.js';
import {tune,uPx} from 'game/look.js';
import {Gait} from '../src/gait.js';
import {snow,deck} from './world-stub.mjs';
import {N,SPAN,DX} from './snow.mjs';
import {makePhysics} from './physics.mjs';
const $=id=>document.getElementById(id), canvas=$('view'), scene=new T.Scene();
scene.background=new T.Color('#a6cbe1');scene.fog=new T.Fog('#a6cbe1',16,36);scene.add(deck);setHome(deck);quality.mirror=false;
const R=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'});R.setPixelRatio(Math.min(1.5,devicePixelRatio||1));R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;R.outputColorSpace=T.SRGBColorSpace;
const sun=new T.DirectionalLight('#fff2df',2.05);sun.position.set(-7,11,7);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-7,right:7,top:7,bottom:-7,near:1,far:30});sun.shadow.bias=-.0004;sun.shadow.normalBias=.025;scene.add(sun);scene.add(new T.HemisphereLight('#d7eaff','#7d9fb8',1.2));tune('day',2.05,1);
const camera=new T.OrthographicCamera(-7,7,7,-7,.1,80);let angle=.11,desiredAngle=angle;
function resize(){const w=innerWidth,h=innerHeight,aspect=w/h,half=aspect<1?4.9:Math.max(6.3,5.4*aspect);camera.left=-half;camera.right=half;camera.top=half/aspect;camera.bottom=-half/aspect;camera.updateProjectionMatrix();R.setSize(w,h,false);uPx.value.set(w,h);}
addEventListener('resize',resize);resize();
function cameraTick(dt){angle+=(desiredAngle-angle)*Math.min(1,dt*6);camera.position.set(Math.sin(angle)*15,9.5,Math.cos(angle)*15);camera.lookAt(0,.12,0);camera.updateMatrixWorld();}
cameraTick(1);
const snowMat=new T.MeshStandardMaterial({color:'#ffffff',vertexColors:true,roughness:.95,side:T.DoubleSide});
const land=new T.Mesh(new T.BufferGeometry(),snowMat);land.receiveShadow=true;land.castShadow=true;scene.add(land);
let P,ball,barrel,lastRev=-1,colliderRev=-1,meshMs=0,physicsMs=0,commits=0,triangles=0,maxErr=0;
const baseColor=new T.Color('#f4f8ff'),packedColor=new T.Color('#cbdce9'),wallColor=new T.Color('#b5d4e7'),col=new T.Color();
function geometry(){
 const t=performance.now(),v=[],idx=[],g=new T.BufferGeometry();
 for(let z=0;z<N;z++)for(let x=0;x<N;x++){v.push(x*DX-SPAN/2,snow.h[z*N+x],z*DX-SPAN/2);if(x&&z){const i=z*N+x;idx.push(i-N-1,i-1,i-N,i-N,i-1,i);}}
 g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(idx);g.computeVertexNormals();
 const norm=g.attributes.normal;let sy=0;for(let i=0;i<norm.count;i++)sy+=norm.getY(i);if(sy<0){for(let i=0;i<idx.length;i+=3)[idx[i+1],idx[i+2]]=[idx[i+2],idx[i+1]];g.setIndex(idx);g.computeVertexNormals();}
 const color=[],p=g.attributes.position;maxErr=0;for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),y=p.getY(i),actual=snow.sample(x,z),delta=y-snow.sample(x,z,snow.base);maxErr=Math.max(maxErr,Math.abs(y-actual));col.copy(baseColor).lerp(packedColor,Math.min(.83,Math.max(0,-delta)*2.9)).lerp(wallColor,Math.min(.90,Math.max(0,delta)*1.6));color.push(col.r,col.g,col.b);}
 g.setAttribute('color',new T.Float32BufferAttribute(color,3));g.computeBoundingSphere();triangles=idx.length/3;land.geometry.dispose();land.geometry=g;meshMs=performance.now()-t;
}
function commit(){if(snow.revision===lastRev)return;const t=performance.now();geometry();if(P){P.update(snow.h);colliderRev=snow.revision;maxErr=0;for(let z=0;z<N;z+=8)for(let x=0;x<N;x+=8)maxErr=Math.max(maxErr,Math.abs(P.sample(x,z)-snow.h[z*N+x]));}physicsMs=performance.now()-t-meshMs;lastRev=snow.revision;commits++;}
commit();
// Snow apron joins the sculptable plot; distant scenery is deliberately noninteractive.
const apronMat=new T.MeshStandardMaterial({color:'#eaf2fb',roughness:.96,side:T.DoubleSide});
const outer=[] , faces=[]; const count=96;
for(let k=0;k<count;k++){const a=k/count*Math.PI*2, c=Math.cos(a),q=Math.sin(a),f=5.25/Math.max(Math.abs(c),Math.abs(q));const x=c*f,z=q*f;outer.push(x,snow.sample(x,z)-.008,z,c*(f+.7),.23,q*(f+.7),c*42,.21,q*42);if(k){const i=k*3,j=(k-1)*3;for(let l=0;l<2;l++)faces.push(j+l,i+l,j+l+1,i+l,i+l+1,j+l+1);}}
for(let l=0;l<2;l++){const j=(count-1)*3;faces.push(j+l,l,j+l+1,l,l+1,j+l+1);}
const apronGeo=new T.BufferGeometry();apronGeo.setAttribute('position',new T.Float32BufferAttribute(outer,3));apronGeo.setIndex(faces);apronGeo.computeVertexNormals();const apron=new T.Mesh(apronGeo,apronMat);apron.receiveShadow=true;scene.add(apron);

function object(g,c,x,y,z,cast=true){const o=new T.Mesh(g,new T.MeshStandardMaterial({color:c,roughness:.85}));o.position.set(x,y,z);o.castShadow=cast;o.receiveShadow=true;scene.add(o);return o;}
let seed=345;const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
for(let i=0;i<17;i++){let x=(i%2?-1:1)*(6.4+rand()*5),z=-6.8+rand()*13,h=1.3+rand()*2;object(new T.CylinderGeometry(.16,.22,h*.7,6),0x775644,x,h*.35,z);for(let j=0;j<3;j++){const y=h*(.45+j*.23),r=h*(.37-j*.075);object(new T.ConeGeometry(r,h*.71,7),0x4f7a83,x,y,z);object(new T.ConeGeometry(r*.90,h*.51,7),0xe9f6ff,x,y+.15,z);}}
for(let i=0;i<9;i++){const m=object(new T.DodecahedronGeometry(.5+rand()*.5,1),0xb1cbdf,-8+rand()*16,-.12,-7-rand()*4,false);m.scale.set(1.6,1,1);}
const snowball=object(new T.SphereGeometry(.38,24,18),0xf4f8ff,2,.8,2);
const drum=new T.Group();scene.add(drum);
const bbody=new T.Mesh(new T.CylinderGeometry(.30,.30,.70,16),new T.MeshStandardMaterial({color:'#3c82a0',roughness:.52,metalness:.15}));bbody.castShadow=true;drum.add(bbody);for(const y of [-.25,.25]){const band=new T.Mesh(new T.CylinderGeometry(.317,.317,.07,16),new T.MeshStandardMaterial({color:'#a2bdc9',roughness:.5,metalness:.5}));band.position.y=y;drum.add(band);}
const marker=new T.Mesh(new T.RingGeometry(.28,.33,48),new T.MeshBasicMaterial({color:'#e68032',transparent:true,opacity:.8,side:T.DoubleSide}));marker.rotation.x=-Math.PI/2;scene.add(marker);marker.visible=false;
let mode='walk',target=null,action=null,queue=[],demo=false,clock=0,lastContact=0,carryDisplay=0;
const birds=[new Penguin(5,{h:'trapper',p:'check',f:0}),new Penguin(0,{h:'beanie',p:'stripe',f:0}),new Penguin(3,{h:'santa',p:'solid',f:0})];
const startPos=[[0,2.8],[-2.9,-1.7],[3.3,-1.7]];
const gait=birds.map((b,i)=>{b.x=startPos[i][0];b.z=startPos[i][1];b.y=snow.sample(b.x,b.z);b.yaw=Math.PI;const G=new Gait(b,(foot,speed)=>{if(i===0&&speed>.12&&clock-lastContact>.06){snow.stamp(foot.x,foot.z,.004);lastContact=clock;}});return G;});
const hero=birds[0],carrying=new T.Mesh(new T.SphereGeometry(.29,20,16),new T.MeshStandardMaterial({color:'#f6faff',roughness:.95}));carrying.castShadow=true;scene.add(carrying);
const particleGeo=new T.SphereGeometry(.035,5,4),particleMat=new T.MeshBasicMaterial({color:'#f7fcff'}),particleMesh=new T.InstancedMesh(particleGeo,particleMat,40),parts=[],dummy=new T.Object3D();particleMesh.count=0;scene.add(particleMesh);
function burst(x,z){for(let i=0;i<12;i++)parts.push({x,y:snow.sample(x,z)+.12,z,vx:(rand()-.5)*.8,vy:.5+rand(),vz:(rand()-.5)*.8,t:.5+rand()*.2});if(parts.length>40)parts.splice(0,parts.length-40);}
function say(text){$('message').textContent=text;}
function setMode(v){mode=v;demo=false;queue=[];target=null;action=null;for(const b of document.querySelectorAll('[data-mode]'))b.classList.toggle('active',b.dataset.mode===mode);say(({walk:'Tap snow to walk and leave footprints.',scoop:'Tap snow to scoop it into your flippers.',deposit:'Tap near the wall to pack carried snow into the ground.',push:'Tap a destination to roll the ball there.'})[v]);}
for(const b of document.querySelectorAll('[data-mode]'))b.onclick=()=>setMode(b.dataset.mode);
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
function order(x,z,m=mode){x=clamp(x,-4.4,4.4);z=clamp(z,-4.4,4.4);if(m==='push'){if(!P)return;const pos=P.read(ball).p,d=new T.Vector2(x-pos[0],z-pos[2]);if(d.length()>.01){d.normalize();P.impulse(ball,d.x*13,.5,d.y*13);say('Jolt is rolling the snowball.');}return;}const approach=new T.Vector2(hero.x-x,hero.z-z);if(approach.length()<.03)approach.set(0,1);approach.normalize().multiplyScalar(m==='walk'?0:.50);target={x:x+approach.x,z:z+approach.y,ox:x,oz:z,mode:m};marker.position.set(x,snow.sample(x,z)+.035,z);marker.visible=true;action=null;}
const ray=new T.Raycaster(),mouse=new T.Vector2();canvas.addEventListener('pointerdown',e=>{if(!P||demo)return;mouse.set(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2);ray.setFromCamera(mouse,camera);const p=ray.intersectObject(land)[0]?.point;if(p)order(p.x,p.z);});
$('left').onclick=()=>desiredAngle-=Math.PI/5;$('right').onclick=()=>desiredAngle+=Math.PI/5;
function runDemo(){demo=true;queue=[];target=null;action=null;say('Building a connected wall: collect, carry, pack.');const sites=[[-.9,-.8],[-.60,-1.12],[-.25,-1.28],[.1,-1.28],[.45,-1.14],[.75,-.85]];for(let round=0;round<2;round++)for(let k=0;k<sites.length;k++){const [x,z]=sites[k],sx=-2.1-(k%2)*.45,sz=-.25+Math.floor(k/2)*.65;queue.push([sx,sz,'scoop'],[x,z,'deposit']);}nextDemo();}
function nextDemo(){if(queue.length)order(...queue.shift());else{demo=false;say('Wall complete. Scoop or add more snow.');}}
$('demo').onclick=runDemo;
function reset(){snow.reset();target=action=null;demo=false;queue=[];marker.visible=false;for(let i=0;i<birds.length;i++){birds[i].x=startPos[i][0];birds[i].z=startPos[i][1];birds[i].y=snow.sample(...startPos[i]);gait[i].reset();}commit();P.reset(ball,2,.85,2);P.reset(barrel,3.8,.9,.4);setMode('walk');}
$('reset').onclick=()=>{if(P)reset();};
function simulate(dt){
 clock+=dt;let vx=0,vz=0;
 if(target&&!action){const dx=target.x-hero.x,dz=target.z-hero.z,d=Math.hypot(dx,dz);if(d>.09){const speed=demo?1.55:1.08,v=Math.min(speed,d/dt);vx=dx/d*v;vz=dz/d*v;const nx=hero.x+vx*dt,nz=hero.z+vz*dt;if(snow.sample(nx,nz)-snow.sample(hero.x,hero.z)<.09&&snow.sample(nx,nz)<.81){hero.x=nx;hero.z=nz;}else{target=null;marker.visible=false;say('Snowbank too steep. Walk around it.');if(demo)nextDemo();}}else{const q=target;target=null;marker.visible=false;if(q.mode!=='walk'){action={...q,t:0,done:false};hero.yaw=Math.atan2(q.ox-hero.x,q.oz-hero.z);}else if(demo)nextDemo();}}
 if(action){action.t+=dt; if(action.t>.32&&!action.done){const q=action.mode==='scoop'?snow.scoop(action.ox,action.oz):snow.deposit(action.ox,action.oz);action.done=true;if(q>.0001){burst(action.ox,action.oz);say(action.mode==='scoop'?'Snow collected.':'Snow packed into the continuous terrain.');}else say(action.mode==='scoop'?'No loose snow left here.':'Collect snow first.');}if(action.t>.7){action=null;if(demo)nextDemo();}}
 birds.forEach((b,i)=>{b.y=snow.sample(b.x,b.z);if(i===0&&Math.hypot(vx,vz)>.01)b.yaw+=Math.atan2(Math.sin(Math.atan2(vx,vz)-b.yaw),Math.cos(Math.atan2(vx,vz)-b.yaw))*Math.min(1,dt*10);if(i>0)b.look=[hero.x,hero.z];gait[i].walk(dt,i===0?vx:0,i===0?vz:0,false);b.pose(clock,dt,i===0?vx*.5:0,i===0?vz*.5:0);gait[i].body(clock);gait[i].place(0,true,0);});
 if(action){const f=Math.sin(Math.PI*Math.min(1,action.t/.7));hero.p.tilt.rotation.x+=.25*f;hero.p.fl.forEach((o,i)=>{o.rotation.x-=.65*f;o.rotation.z+=(i?-.25:.25)*f;});}
 carryDisplay+=(snow.carried-carryDisplay)*Math.min(1,dt*10);carrying.visible=carryDisplay>.001;carrying.scale.setScalar(Math.min(1.15,.35+Math.cbrt(carryDisplay/.48)*.8));carrying.position.set(hero.x+Math.sin(hero.yaw)*.43,hero.y+.67,hero.z+Math.cos(hero.yaw)*.43);
 P.step();for(const [b,m] of [[ball,snowball],[barrel,drum]]){const s=P.read(b);m.position.fromArray(s.p);m.quaternion.fromArray(s.q);if(Math.abs(s.p[0])>4.95||Math.abs(s.p[2])>4.95||s.p[1]<-.6)P.reset(b,b===ball?2:3.8,.85,b===ball?2:.4);}
 // Rolling body compresses snow in its contact path, at a bounded cadence.
 if(clock-lastRoll>.22){const p=snowball.position;if(Math.hypot(p.x-rollX,p.z-rollZ)>.15&&p.y-snow.sample(p.x,p.z)<.53){snow.stamp(p.x,p.z,.006);lastRoll=clock;rollX=p.x;rollZ=p.z;}}
 for(let i=parts.length-1;i>=0;i--){let p=parts[i];p.t-=dt;if(p.t<=0){parts.splice(i,1);continue;}p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;p.vy-=2.5*dt;}
}
let rollX=2,rollZ=2,lastRoll=0,lastCommit=0;
function render(dt){cameraTick(dt);if(clock-lastCommit>.14&&snow.revision!==lastRev){commit();lastCommit=clock;}gather();particleMesh.count=parts.length;parts.forEach((p,i)=>{dummy.position.set(p.x,p.y,p.z);dummy.updateMatrix();particleMesh.setMatrixAt(i,dummy.matrix);});particleMesh.instanceMatrix.needsUpdate=true;R.render(scene,camera);}
const temp=new T.Vector3();
function label(id,x,y,z){temp.set(x,y,z).project(camera);const e=$(id);e.style.left=(temp.x*.5+.5)*innerWidth+'px';e.style.top=(.5-temp.y*.5)*innerHeight+'px';}
let t0=performance.now(),acc=0,diagnostic=0;
function diagnostics(){
$('carry').textContent='Carrying '+Math.round(snow.carried*1000)+' L';$('fill').style.width=Math.min(100,100*snow.carried/.48)+'%';$('diag').innerHTML='Snow surface · '+triangles.toLocaleString()+' tris<br>Mesh '+meshMs.toFixed(1)+' ms · collider '+physicsMs.toFixed(1)+' ms<br>Revision '+lastRev+' / '+colliderRev;label('sourceTag',-2.7,.55,-.6);label('wallTag',.15,1.15,-2.0);}
function frame(now){const dt=Math.min(.05,(now-t0)/1000);t0=now;acc+=dt;while(acc>=1/60){simulate(1/60);acc-=1/60;}render(dt);if(now-diagnostic>200){diagnostic=now;diagnostics();}requestAnimationFrame(frame);}
async function start(){P=await makePhysics(N,SPAN,snow.h);colliderRev=lastRev;ball=P.sphere(.38,2,.85,2);barrel=P.barrel(3.8,.85,.4);await Promise.all(jobs);$('status').textContent='Jolt active · smooth snow';$('loading').hidden=true;window.snowlab={snow,P,hero,land,ball,barrel,R,camera,commit,order,reset,simulate,render,runDemo,diagnostics,metrics:()=>({tris:triangles,meshMs,physicsMs,commits,maxErr,revision:lastRev,physicsRevision:colliderRev,draws:R.info.render.calls,carry:snow.carried,total:snow.total(),ball:P.read(ball),barrel:P.read(barrel)})};diagnostics();requestAnimationFrame(frame);}
start().catch(e=>{$('loading').innerHTML='<div><h1>SnowLab could not start</h1><p>'+String(e.message)+'</p></div>';console.error(e);});
