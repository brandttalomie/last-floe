import * as R from '../src/rules.js';import fs from 'fs';
const id=process.argv[2],end=Date.now()+(+process.argv[3])*1000,U=(a,b,s)=>a+s*Math.floor(Math.random()*((b-a)/s+1));
while(Date.now()<end){const wide=Math.random()<.5;const c=wide?{first:U(15,60,5),wait:U(15,60,5),seeP:U(.5,2,.25),seeS:U(.5,2,.25),reach:U(0,2,1),calls:U(0,3,1),callWait:U(0,60,10),short:U(1,6,1),long:U(0,3,1)}:{first:U(20,50,5),wait:U(20,45,5),seeP:1,seeS:1.25,reach:1,calls:1,callWait:20,short:U(2,5,1),long:U(1,3,1)};
 const lvl=U(0,2,1),pace=wide?U(0,3,1):1,G=R.newGame({role:'penguin',human:false,lvl,pace,cfg:c});let n=0,m=0;
 while(G.ph!=='over'&&n++<40000){if(G.ph==='play')R.step(G,.05);else{m++;R.resume(G,R.tally(G).out)}G.ev.length=0}
 fs.appendFileSync('sweep'+id+'.jsonl',JSON.stringify({...c,lvl,pace,w:G.won==='seal'?1:0,t:+G.t.toFixed(0),m})+'\n')}
