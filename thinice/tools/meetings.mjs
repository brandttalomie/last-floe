// node measure.mjs rules.js rounds : how bot meetings go
const src=process.argv[2]||"../src/rules.js",N=+process.argv[3]||200;const R=await import(src);const L=R._L||R.LINES;
const esc=s=>s.replace(/[.*+?^$()|[\]\\]/g,'\\$&').replace(/\{[aAwWfFbtv]\}/g,'.+');const pats=[];for(const [k,v] of Object.entries(L))for(const s of v)pats.push([k,s,new RegExp('^'+esc(s)+'$','i')]);
const memo={},pool=t=>memo[t]||=(pats.find(p=>p[2].test(t))||['?',t]);const p=(a,b)=>Math.round(100*a/(b||1))+'%';
const only=process.argv[4];
for(const [role,lvl] of [['penguin',0],['penguin',1],['penguin',2],['seal',0],['seal',1],['seal',2]]){if(only&&!only.split(',').includes(role+lvl))continue;
let m=0,ej=0,wrong=0,seal=0,lines=0,pools={},M=[],rep=0,lie=[0,0],T=[],known=0,kn=0;
for(let g=0;g<N;g++){const G=R.newGame({role,human:false,lvl,cfg:JSON.parse(process.argv[5]||'{}')});const said={};let n=0;while(G.ph!=='over'&&n++<40000){if(G.ph==='play')R.step(G,.05);else{m++;const C=G.c,row={};
 for(const l of C.lines){const [k,s]=pool(l.t);pools[k]=(pools[k]||0)+1;lines++;if(said[s])rep++;said[s]=1;(row[l.p]||=[]).push(s)}
 for(const h of G.p)for(const c in h.why||{})if(h.why[c].k==='lie'&&!h.why[c].n){h.why[c].n=1;lie[+c===G.seal?0:1]++}
 M.push([row,G.seal,R.alive(G).length]);const v=R.tally(G);if(v.out>=0){ej++;if(v.out!==G.seal)wrong++}R.resume(G,v.out)}G.ev.length=0}
 if(G.won==='seal')seal++;T.push(G.t)}
// learn which wording the seal favours on half the meetings, then try to spot it in the rest
const A=M.filter((_,i)=>i%2),B=M.filter((_,i)=>!(i%2)),S={},P={};let ns=0,np=0;for(const [row,s] of A)for(const q in row)for(const x of row[q]){if(+q===s){S[x]=(S[x]||0)+1;ns++}else{P[x]=(P[x]||0)+1;np++}}
const pk={},SP={},PP={};for(const [k,v] of Object.entries(L))for(const x of v)pk[x]=k;for(const x of new Set([...Object.keys(S),...Object.keys(P)])){SP[pk[x]]=(SP[pk[x]]||0)+(S[x]||0);PP[pk[x]]=(PP[pk[x]]||0)+(P[x]||0)}let hit=0,ch=0;for(const [row,s,al] of B){const sc=Object.entries(row).map(([q,xs])=>[xs.reduce((a,x)=>a+(process.env.WORDS?Math.log(((S[x]||0)+.5)/(SP[pk[x]]+5))-Math.log(((P[x]||0)+.5)/(PP[pk[x]]+5)):Math.log(((S[x]||0)+.3)/(ns+30))-Math.log(((P[x]||0)+.3)/(np+30))),0),+q]).sort((a,b)=>b[0]-a[0]);if(sc[0]?.[1]===s)hit++;ch+=1/Object.keys(row).length}
T.sort((a,b)=>a-b);
console.log(role,lvl,JSON.stringify({sealWins:p(seal,N),med:T[N>>1]|0,meet:(m/N).toFixed(1),lines:(lines/m).toFixed(1),throwsOut:p(ej,m),innocent:p(wrong,ej),spotSealByWords:p(hit,B.length),chance:p(ch,B.length),liesCaughtSeal_innocent:lie,repeats:p(rep,lines)}));if(role==='penguin'&&lvl===1)console.log(JSON.stringify(Object.fromEntries(Object.entries(pools).map(([k,v])=>[k,p(v,lines)]))))}
