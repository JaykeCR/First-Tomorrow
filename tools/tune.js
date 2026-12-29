// Builds the strongest deck it can for every Creed and Pact from measured card effects.
// node tune.js <engine> <cards.json from ana.py rnd> <out.json> [variants]
const fs=require('fs'),path=require('path');const[,,eng,cf,out,V]=process.argv;require(path.resolve(eng));const DL=globalThis.DL,{C,LIST}=DL,E=JSON.parse(fs.readFileSync(cf));
let s=9;const r=()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296};
const ef=(id)=>{const e=E[id];return e?e[0]*Math.min(1,1.6/Math.max(1.6,e[1])):0};const F='NRTOKB'.split(''),K=[...F];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)K.push(F[i]+F[j]);K.push('Z');
const want=[0,5,7,7,5,3,2,1],D=[];
const units=LIST.filter(c=>DL.capOk(c));
function fill(caps,noise){const n={},cards=[];caps.forEach(c=>n[c]=1);const got=Array(9).fill(0);let ords=0;const pool=LIST.filter(c=>!c.tok&&DL.allowed(caps,c)).map(c=>[ef(c.id)+(r()-.5)*noise,c]).sort((a,b)=>b[0]-a[0]);let val=0;
 for(const slack of[0,2,9])for(const[v,c]of pool){while(cards.length<30&&(n[c.id]||0)<(c.uq?1:3)&&got[c.cost]<want[c.cost]+1+slack&&(c.k=='u'||ords<8)){cards.push(c.id);n[c.id]=(n[c.id]||0)+1;got[c.cost]++;if(c.k!='u')ords++;val+=ef(c.id)}}
 return[cards,val]}
for(const k of K){const L=[];for(let t=0;t<2500;t++){const ps=k=='Z'?F.slice().sort(()=>r()-.5).slice(0,3):[...k];const p=()=>{const f=ps[Math.floor(r()*ps.length)],q=units.filter(c=>c.f==f||c.f2==f);return q[Math.floor(r()*q.length)].id};const caps=[p(),p(),p()];if(new Set(caps).size<3||DL.creed(caps)!=k)continue;const cv=caps.reduce((a,c)=>a+((E['cap:'+c]||[0])[0]),0);const[cards,v]=fill(caps,t%3?6:0);if(cards.length==30)L.push([cv+v,caps,cards])}
 L.sort((a,b)=>b[0]-a[0]);const seen=new Set();for(const[v,caps,cards]of L){const key=caps.slice().sort().join();if(seen.has(key))continue;seen.add(key);const d={name:'Tuned '+k+(seen.size>1?' '+seen.size:''),caps,cards,k,v:+v.toFixed(1)};const w=DL.check(d);if(w.length){continue}D.push(d);if(seen.size>=(+V||1))break}}
fs.writeFileSync(out,JSON.stringify(D));for(const d of D){const n={};d.cards.forEach(c=>n[c]=(n[c]||0)+1);console.log(d.name.padEnd(12),String(d.v).padStart(6),d.caps.join(' '),'|',Object.entries(n).map(([a,b])=>a+'x'+b).join(' '))}
