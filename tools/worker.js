// node worker.js engine mode games seed lvl out
const [,,eng,mode,N,seed,lvl,out]=process.argv;const fs=require('fs');require(eng);const DL=globalThis.DL,{C,LIST,DECKS}=DL;
let s=+seed;const r=()=>{s=(s+0x6D2B79F5)|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const pick=a=>a[Math.floor(r()*a.length)];const F='NRTOKB'.split('');const KEYS=[...F];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)KEYS.push(F[i]+F[j]);KEYS.push('Z');
function rdeck(k){let caps;for(let t=0;;t++){const uc=(f)=>pick(LIST.filter(c=>c.k=='u'&&c.cost>=2&&c.cost<=5&&(c.f==f&&!c.f2||c.f2&&[...k].includes(c.f)&&[...k].includes(c.f2)&&c.f==f))).id;
 if(k=='Z'){const fs3=F.slice().sort(()=>r()-.5).slice(0,3);caps=fs3.map(f=>pick(LIST.filter(c=>c.k=='u'&&!c.f2&&c.f==f&&c.cost>=2&&c.cost<=5)).id)}
 else if(k.length==1)caps=[uc(k),uc(k),uc(k)];else{const a=pick([...k]),b=[...k].find(x=>x!=a);caps=[uc(a),uc(a),uc(b)]}
 if(new Set(caps).size==3&&DL.creed(caps)==k)break}
 const want=[0,5,8,7,5,3,2,1],n={},cards=[];for(const c of caps)n[c]=1;const pool=LIST.filter(c=>DL.allowed(caps,c));const got=Array(8).fill(0);
 const weight=c=>c.f=='X'?.35:c.f2?1.6:1;let g=0;while(cards.length<30&&g++<5000){const c=pick(pool);if(r()>weight(c)/1.6)continue;if((n[c.id]||0)>=(c.uq?1:3))continue;const w=Math.min(7,c.cost);if(got[w]>=want[w]+(g>2500?9:0))continue;const units=cards.filter(x=>C[x].k=='u').length;if(c.k!='u'&&cards.length-units>=11)continue;const add=c.uq?1:Math.min(30-cards.length,1+Math.floor(r()*2));for(let i=0;i<add;i++){cards.push(c.id);n[c.id]=(n[c.id]||0)+1;got[w]++}}
 return{name:k,caps,cards,k}}
const fd=fs.openSync(out,'w'),w={write:x=>fs.writeSync(fd,x),end(){fs.closeSync(fd)}};
const pairs=[];for(let i=0;i<DECKS.length;i++)for(let j=i+1;j<DECKS.length;j++)pairs.push([i,j]);
for(let n=0;n<+N;n++){let a,b,A,B;if(mode=='pre'){[a,b]=pairs[(n+ +seed)%pairs.length];if(r()<.5)[a,b]=[b,a];A=DECKS[a];B=DECKS[b]}
 else{A=rdeck(KEYS[n%KEYS.length]);let k=pick(KEYS);while(k==A.k)k=pick(KEYS);B=rdeck(k);a=A.k;b=B.k}
 let g=DL.newGame({...A,name:'A'},{...B,name:'B'},Math.floor(r()*2**31));for(const p of[0,1])g=DL.redraw(g,p,g.p[p].hand.filter(h=>DL.C[h.c].cost>4).map(h=>h.i));const first=g.init;const seen=[{},{}];const act={};let prev=null,lead=[];
 for(;g.over==null&&g.turn<45;){for(const p of[0,1])for(const h of g.p[p].hand)seen[p][h.c]=1;const P=[0,1].map(p=>DL.think(g,p,+lvl,r));for(const pl of P)for(const x of pl){if(x.t=='ord')continue;act[x.t]=(act[x.t]||0)+1}
  for(const p of[0,1])for(const x of P[p])if(x.t=='play'){const c=DL.handC(g,p,x.i)?.c;if(c)seen[p][c]=2}else if(x.t=='move'){const u=DL.unit(g,p,x.i);if(u&&u.z=='C')seen[p]['cap:'+u.c]=2}
  lead.push(Math.sign(Math.min(g.p[0].bast,g.p[0].res)-Math.min(g.p[1].bast,g.p[1].res)));g=DL.resolve(g,P)}
 const o=g.over,l=o==0?1:o==1?0:null;w.write(JSON.stringify({a,b,o,t:g.turn,first,how:l==null?'x':(g.p[l].res<=0&&g.p[l].bast<=0?'both':g.p[l].res<=0?'res':g.p[l].bast<=0?'bast':'x'),seen,caps:[A.caps,B.caps],cards:[A.cards,B.cards],act,flips:lead.filter((x,i)=>i&&x&&lead[i-1]&&x!=lead[i-1]).length,fin:g.p.map(q=>[q.bast,q.res])})+'\n')}
w.end();
