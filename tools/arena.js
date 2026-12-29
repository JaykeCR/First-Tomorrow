// Plays AI against AI with any decks and any two AI levels.
// node arena.js <engine> <jobs.json> <seed> <shard>/<shards> <out>   jobs: [{a:deck,b:deck,la,lb,n,tag}]
const path=require('path'),fs=require('fs');const [,,eng,jobs,seed,sh,out]=process.argv;require(path.resolve(eng));const DL=globalThis.DL,[k,K]=sh.split('/').map(Number);
let s=+seed*7919+k*104729;const r=()=>{s=(s+0x6D2B79F5)|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const J=JSON.parse(fs.readFileSync(jobs)),L=[];const mx=Math.max(...J.map(j=>j.n));for(let i=0;i<mx;i++)J.forEach((j,x)=>{if(i<j.n)L.push([x,i])});
const f=fs.openSync(out,'w');
L.forEach(([x,i],n)=>{if(n%K!=k)return;const j=J[x],fl=i&1,D=fl?[j.b,j.a]:[j.a,j.b],lv=fl?[j.lb,j.la]:[j.la,j.lb];
 let g=DL.newGame({...D[0],name:'A'},{...D[1],name:'B'},Math.floor(r()*2**31));for(const p of[0,1])g=DL.redraw(g,p,g.p[p].hand.filter(h=>DL.C[h.c].cost>4).map(h=>h.i)); // as in the app
 const first=g.init,act=[{},{}],lead=[],used=[{},{}],seen=[{},{}],dm=[0,0];
 while(g.over==null&&g.turn<45){for(const p of[0,1])for(const h of g.p[p].hand)seen[p][h.c]=1;const P=[0,1].map(p=>DL.think(g,p,lv[p],r));
  P.forEach((pl,p)=>pl.forEach(a=>{if(a.t=='ord')return;act[p][a.t]=(act[p][a.t]||0)+1;if(a.t=='play'){const c=DL.handC(g,p,a.i)?.c;if(c)used[p][c]=(used[p][c]||0)+1}else if(a.t=='move'){const u=DL.unit(g,p,a.i);if(u?.z=='C')used[p]['cap:'+u.c]=1}}));
  lead.push(Math.sign(Math.min(g.p[0].bast,g.p[0].res)-Math.min(g.p[1].bast,g.p[1].res)));g=DL.resolve(g,P)}
 const w=g.over,l=w==0?1:w==1?0:null,sw=v=>fl?[v[1],v[0]]:v;
 fs.writeSync(f,JSON.stringify({x,tag:j.tag,w:w===0||w===1?(fl?1-w:w):.5,t:g.turn,first:fl?1-first:first,how:l==null?'x':g.p[l].res<=0?(g.p[l].bast<=0?'both':'res'):'bast',act:sw(act),used:sw(used),seen:sw(seen),fl:lead.filter((v,i)=>i&&v&&lead[i-1]&&v!=lead[i-1]).length,fin:sw(g.p.map(q=>[q.bast,q.res]))})+'\n')});
