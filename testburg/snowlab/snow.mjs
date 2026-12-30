import {surfaceNets} from 'isosurface';
export const N=64, SPAN=10.5, DX=SPAN/(N-1), AREA=DX*DX;
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
export class Snow {
 constructor(){this.h=new Float32Array(N*N);this.base=new Float32Array(N*N);this.carried=0;this.revision=0;this.reset();}
 reset(){for(let z=0;z<N;z++)for(let x=0;x<N;x++){const X=x*DX-SPAN/2,Z=z*DX-SPAN/2,i=z*N+x;this.base[i]=.23+.025*Math.sin(X*1.5)*Math.cos(Z*1.3)+.11*Math.exp(-((X+3.9)**2+(Z+2.9)**2)/2);this.h[i]=this.base[i];}this.carried=0;this.loose=0;this.revision++;}
 sample(x,z,field=this.h){const u=clamp((x+SPAN/2)/DX,0,N-1.001),v=clamp((z+SPAN/2)/DX,0,N-1.001),i=Math.floor(u),j=Math.floor(v),a=u-i,b=v-j,k=j*N+i;return (field[k]*(1-a)+field[k+1]*a)*(1-b)+(field[k+N]*(1-a)+field[k+N+1]*a)*b;}
 total(){return this.h.reduce((a,b)=>a+b,0)*AREA+this.carried+this.loose;}
 weights(x,z,r,ring=false){const a=[];let sum=0;for(let j=1;j<N-1;j++)for(let i=1;i<N-1;i++){const d=Math.hypot(i*DX-SPAN/2-x,j*DX-SPAN/2-z)/r;if(d>=1)continue;const w=ring?Math.max(0,1-Math.abs(d-.76)/.24):(1-d*d)**2;if(w>0)a.push([j*N+i,w]),sum+=w;}return [a,sum];}
 transfer(x,z,r,volume,sign,ring=false){const [a,sum]=this.weights(x,z,r,ring);if(!sum)return 0;let done=0; for(const [i,w] of a){const now=this.h[i],next=clamp(now+sign*volume*w/(sum*AREA),.015,1.55);this.h[i]=next;done+=Math.abs(this.h[i]-now)*AREA;}return done;}
 scoop(x,z){const q=this.transfer(x,z,.52,Math.max(0,Math.min(.10,.48-this.carried)),-1);this.carried+=q;if(q>1e-5)this.revision++;return q;}
 deposit(x,z){const q=this.transfer(x,z,.49,Math.min(.115,this.carried),1);this.carried=Math.max(0,this.carried-q);if(q>1e-5)this.revision++;return q;}
 stamp(x,z,strength=.006){const q=this.transfer(x,z,.18,strength,-1);const ret=this.transfer(x,z,.31,q,1,true);if(ret<q)this.loose+=q-ret;if(q>1e-5)this.revision++;return q;}
 // Height-derived scalar volume. Smooth polygonizer, not discrete visible cubes. No overhangs in S0.
 mesh(){const d=66,lo=-SPAN/2-.1,step=(SPAN+.2)/d,cache=new Float32Array(d*d);
 for(let z=0;z<d;z++)for(let x=0;x<d;x++)cache[z*d+x]=this.sample(lo+x*step,lo+z*step);
 return surfaceNets([d,26,d],(x,y,z)=>y-cache[Math.round((z-lo)/step)*d+Math.round((x-lo)/step)],[ [lo,-.22,lo],[-lo,1.9,-lo] ]);}
}
