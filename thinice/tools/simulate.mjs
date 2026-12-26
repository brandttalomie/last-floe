import * as R from '../src/rules.js';
export function many(N,cfg={},lvl=1){let T=0,seal=0,kills=0,meet=0,ej=0,wrong=0,first=[],lens=[],why={},done=0;
 for(let g=0;g<N;g++){const G=R.newGame({role:'penguin',human:false,lvl,cfg});let n=0,f=0;
  while(G.ph!=='over'&&n++<40000){if(G.ph==='play')R.step(G,.05);else{meet++;const v=R.tally(G);if(v.out>=0){ej++;if(v.out!==G.seal)wrong++}R.resume(G,v.out)}for(const e of G.ev)if(e.k==='chomp'){kills++;if(!f){f=1;first.push(G.t)}}G.ev.length=0}
  lens.push(G.t);done+=G.eggs/G.goal;if(G.won==='seal')seal++;why[(G.why||'?').slice(0,14)]=(why[(G.why||'?').slice(0,14)]||0)+1}
 lens.sort((a,b)=>a-b);first.sort((a,b)=>a-b);
 return{med:+lens[N>>1].toFixed(0),p90:+lens[N*.9|0].toFixed(0),seal:Math.round(100*seal/N),kills:+(kills/N).toFixed(1),meet:+(meet/N).toFixed(1),ej:Math.round(100*ej/meet),wrong:Math.round(100*wrong/(ej||1)),first:+(first[first.length>>1]||0).toFixed(0),done:+(done/N).toFixed(2),why:JSON.stringify(why)}}
if(process.argv[2])for(const l of [0,1,2])console.log(l,JSON.stringify(many(+process.argv[2],JSON.parse(process.argv[3]||'{}'),l)));
