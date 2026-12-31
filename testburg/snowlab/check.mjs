import assert from 'node:assert/strict';
import {performance} from 'node:perf_hooks';
import {Snow,N,SPAN} from './snow.mjs';
import {makePhysics} from './physics.mjs';
const s=new Snow(),mass=s.total(),base=s.sample(0,-1.28);
const sites=[[-.9,-.8],[-.60,-1.12],[-.25,-1.28],[.1,-1.28],[.45,-1.14],[.75,-.85]];
for(let round=0;round<2;round++)for(let k=0;k<sites.length;k++){s.scoop(-2.1-(k%2)*.45,-.25+Math.floor(k/2)*.65);s.deposit(...sites[k]);}
for(let i=0;i<50;i++)s.stamp(-1.7+i*.045,.3,.004);
assert(Math.abs(s.total()-mass)<1e-4);assert(s.sample(0,-1.28)-base>.3);assert(s.sample(-2.1,-.25)<.1);
// piled snow stands no steeper than packed snow can, also after sliding, and the rim that joins the drifts outside never moves
let steepest=0;for(let j=1;j<N-1;j++)for(let i=1;i<N-2;i++)steepest=Math.max(steepest,Math.abs(s.h[j*N+i]-s.h[j*N+i+1])/(SPAN/(N-1)));assert(steepest<1.9,'too steep: '+steepest);
for(let i=0;i<N;i++)for(const k of [i,(N-1)*N+i,i*N,i*N+N-1])assert.equal(s.h[k],s.base[k]);
const times=[];let mesh;for(let i=0;i<6;i++){const t=performance.now();mesh=s.mesh();times.push(performance.now()-t);}
assert(mesh.positions.every(p=>p.every(Number.isFinite)));assert(mesh.cells.every(c=>c.every(i=>i>=0&&i<mesh.positions.length)));
const flat=new Float32Array(N*N).fill(.2),P=await makePhysics(N,SPAN,flat),ball=P.sphere(.3,0,.9,0);
for(let i=0;i<240;i++)P.step();const before=P.read(ball).p[1];assert(Math.abs(before-.5)<.04);
flat.fill(.7);P.update(flat);P.reset(ball,0,1.5,0);for(let i=0;i<240;i++)P.step();const after=P.read(ball).p[1];assert(Math.abs(after-1)<.04);
P.impulse(ball,13,0,0);for(let i=0;i<60;i++)P.step();assert(P.read(ball).p[0]>.5);
s.reset();assert(Math.abs(s.total()-mass)<1e-4);assert(Math.abs(s.sample(0,-1.28)-base)<1e-5);
console.log(JSON.stringify({pass:true,steepest,volumeDriftM3:s.total()-mass,wallTriangles:mesh.cells.length,rawMeshingMs:times.map(x=>Math.round(x*10)/10),sphereBeforeY:before,sphereAfterY:after,rollingX:P.read(ball).p[0]},null,2));
