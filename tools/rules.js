require(process.argv[2]||require('path').join(__dirname,'../public/engine.js'));const D=globalThis.DL,{C}=D;const mk=(A,B,o={})=>{const g=D.newGame({name:'A',caps:['x1','x2','x3'],cards:Array(30).fill('x1'),cr:'-',units:A,...o},{name:'B',caps:['x1','x2','x3'],cards:Array(30).fill('x1'),cr:'-',units:B},7);g.init=0;return g};let ok=0,bad=0;const T=(n,c)=>{c?ok++:(bad++,console.log('FAIL',n))};const f=(g,p,c)=>g.p[p].units.find(u=>u.c==c&&u.z!='C');
let g=mk([['x1','A'],['x20','A']],[['x5','D']]);C.x5.kw=[];let h=D.resolve(g,[[],[]]);T('winning guard meets next',h.p[1].bast==100&&!f(h,0,'x20')&&!f(h,0,'x1'));
g=mk([['x5','A'],['x1','A']],[['x3','D']]);h=D.resolve(g,[[],[]]);T('sturdy lead frees second',h.p[1].bast==96);
let ids=g.p[0].units.filter(u=>u.z=='A').map(u=>u.i).reverse();h=D.resolve(g,[[{t:'ord',z:'A',ids}],[]]);T('order changes result',h.p[1].bast==100-0&&!f(h,0,'x1')||h.p[1].bast!=96);
C.x5.kw=['Bulwark'];
g=mk([['n2','A'],['x1','A']],[]);T('vanguard first',D.pw(g,0,f(g,0,'n2'))==C.n2.pow+2);h=D.resolve(g,[[{t:'ord',z:'A',ids:[f(g,0,'x1').i,f(g,0,'n2').i]}],[]]);T('vanguard lost behind',D.pw(h,0,f(h,0,'n2'))==C.n2.pow);
g=mk([],[]);T('levy cost',D.cost(g,0,{t:'levy'})==3);g.p[0].sup=5;h=D.resolve(g,[[{t:'levy'}],[]]);T('levy',h.p[0].sup==h.p[1].sup+1);
g=mk([],[['x5','D']]);g.p[0].hand[0].c='b7';g.p[1].hand[0].c='b34';g.p[0].sup=g.p[1].sup=9;const t=f(g,1,'x5').i;h=D.resolve(g,[[{t:'play',i:g.p[0].hand[0].i,x:t}],[{t:'play',i:g.p[1].hand[0].i,x:t}]]);T('quick answers without priority',h.p[0].res==100);
g=mk([['x4','A']],[['x4','A']]);g.p[0].bast=g.p[1].bast=5;h=D.resolve(g,[[],[]]);T('first raid wins',h.over===0);
g=mk([],[]);g.p[0].sup=9;h=D.resolve(g,[[{t:'move',i:g.p[0].units[0].i,z:'S'}],[]]);T('captain to camp',!!f(h,0,'x1'));
T('dup captains',D.check({caps:['x1','x1','x2'],cards:Array(30).fill('x1')}).length==1);T('fat captain',D.check({caps:['o5','x1','x2'],cards:Array(30).fill('x1')}).length==1);T('leader ok',!D.check({caps:['k31','x1','x2'],cards:Array(30).fill('x1')}).length);
T('bad ord refused',D.legal(g,0,[],{t:'ord',z:'A',ids:'x'})=='?'&&D.legal(g,0,[],{t:'ord',z:'C',ids:[]})=='?');
// same seed + plans = same battle with and without recording (online play depends on it)
let q=D.newGame({...D.DECKS[4],name:'A'},{...D.DECKS[9],name:'B'},99),same=1;while(q.over==null&&q.turn<20){const P=[0,1].map(p=>D.think(q,p,1));const a=D.resolve(q,P),b=D.resolve(q,JSON.parse(JSON.stringify(P)),1);if(JSON.stringify(a)!=JSON.stringify(b.g))same=0;q=a}T('deterministic',same);
// ---- the second design pass: Fallen, Twinstrike, Lethal, Burnout, Ripen, Refrain and friends
const give=(g,p,c)=>{g.p[p].hand[0]={...g.p[p].hand[0],c,x:0};g.p[p].sup=20;return g.p[p].hand[0].i},R=(g,a=[],b=[])=>D.resolve(g,[a,b]);
g=mk([['n3','A']],[]);h=R(g);T('twinstrike hits bastion twice',h.p[1].bast==90);
g=mk([['n3','A']],[['x24','D']]);h=R(g);T('twinstrike in a fight',!f(h,1,'x24')&&f(h,0,'n3').hp==1);
g=mk([['b27','A']],[['x5','D']]);h=R(g);T('lethal',!f(h,1,'x5')&&h.p[1].dead.join()=='x5');
g=mk([['n23','A']],[]);h=R(g);T('burnout 1',h.p[1].bast==89&&!f(h,0,'n23')&&h.p[0].dead.length==1);
g=mk([['n20','S']],[]);h=R(R(g));T('burnout 3 lasts',!!f(h,0,'n20'));h=R(h);T('burnout 3 ends',!f(h,0,'n20'));
g=mk([['o21','S']],[]);h=R(R(R(g)));T('ripen waits',f(h,0,'o21').pow==1);h=R(h);T('ripen',f(h,0,'o21').pow==15&&f(h,0,'o21').hp==19);
g=mk([['x3','A']],[['x1','D']]);h=R(g);T('devour',f(h,0,'x3').pow==11&&f(h,0,'x3').max==13);
g=mk([['b29','A']],[['x27','D']]);g.p[0].units.find(u=>u.c=='b29').hp=3;h=R(g);T('unsettled returns at half',f(h,0,'b29')?.z=='S'&&f(h,0,'b29').pow==6&&!h.p[0].dead.length);f(h,0,'b29').hp=0;f(h,0,'b29').z='S';h=R(h);h=R(h);T('unsettled only once',!f(h,0,'b29')||f(h,0,'b29').hp<=0||h.p[0].dead.includes('b29'));
g=mk([['r1','A'],['r21','S']],[]);h=R(g,[{t:'play',i:give(g,0,'r34')}]);T('refrain comes back dearer',h.p[0].hand.some(c=>c.c=='r34'&&c.x==2)&&D.cost(h,0,{t:'play',i:h.p[0].hand.find(c=>c.c=='r34').i})==4);T('song drains',h.p[1].res==93);T('chorus power',D.pw(h,0,f(h,0,'r1'))==4&&h.p[1].bast==96);
g=mk([],[]);g.p[0].oc=6;T('titan discount',D.cost(g,0,{t:'play',i:give(g,0,'r30')})==3||D.cost(g,0,{t:'play',i:g.p[0].hand[0].i})==3);
g=mk([],[['x3','D']]);h=R(g,[{t:'play',i:give(g,0,'b7'),x:f(g,1,'x3').i}]);T('foreclosure seizes',f(h,0,'x3')?.z=='S'&&!f(h,1,'x3')&&h.p[0].res==95);
g=mk([],[['n6','D']]);T('leaders cannot be seized',/Leaders/.test(D.legal(g,0,[],{t:'play',i:give(g,0,'b7'),x:f(g,1,'n6').i})));
g=mk([['x20','S']],[['x3','S'],['x3','S']]);h=R(g);T('stray dog changes sides',!f(h,0,'x20')&&f(h,1,'x20')?.z=='S');
g=mk([['k20','A']],[]);h=R(g);T('gull returns to hand',h.p[1].bast==96&&!f(h,0,'k20')&&h.p[0].hand.some(c=>c.c=='k20'));
g=mk([['t2','S']],[]);g.p[0].sup=9;const bh=f(g,0,'t2').i;h=R(g,[{t:'ab',i:bh}]);T('overhaul',f(h,0,'t2').pow==11&&D.has(f(h,0,'t2'),'Breach'));h.p[0].sup=9;T('overhaul once',!!D.legal(h,0,[],{t:'ab',i:bh}));
g=mk([],[]);g.p[0].dead=['b1','b1'];h=R(g,[{t:'play',i:give(g,0,'b1'),z:'S'}]);T('clerks remember',f(h,0,'b1').pow==5);
g=mk([],[]);g.p[0].dead=['b20','b20'];h=R(g);T('candle boy from beyond',h.p[1].res==98);
g=mk([],[]);g.p[0].dead=['n31','x3'];g.p[0].sites=[{i:999,c:'b37'}];h=R(g);T('annex raises the cheapest',f(h,0,'x3')?.z=='S'&&h.p[0].dead.join()=='n31');
g=mk([['x3','D']],[['x5','D']]);h=R(g,[{t:'play',i:give(g,0,'n34')}]);T('forced march',f(h,0,'x3')?.z=='A'||!f(h,0,'x3'));
g=mk([['x5','S']],[]);h=R(g,[{t:'play',i:give(g,0,'t7'),x:f(g,0,'x5').i}]);T('overpressure costs health',f(h,0,'x5').hp==17&&D.pw(h,0,f(h,0,'x5'))==11);
g=mk([],[['x1','S']]);g.p[0].units.push({...g.p[0].units[0],i:900,c:'t4',pow:10,hp:11,max:11,z:'C'});g.p[0].sup=9;h=R(g,[{t:'move',i:900,z:'A'}]);T('harpoon drags',!f(h,1,'x1')&&h.p[1].dead.includes('x1'));
g=mk([['r28','S']],[]);
// every card, random boards: nothing throws, and recorded and plain battles agree
{let r0=5;const r=()=>{r0=(r0*1664525+1013904223)>>>0;return r0/4294967296},ids=D.LIST.filter(c=>!c.tok).map(c=>c.id),pk=()=>ids[Math.floor(r()*ids.length)];let bad2=0,n=0;for(let t=0;t<400;t++){const dk=()=>({caps:['x1','x2','x3'],cards:Array.from({length:30},pk),units:Array.from({length:6},()=>{let c;do c=pk();while(C[c].k!='u');return[c,'ADS'[Math.floor(r()*3)]]}),cr:['N','R','T','O','K','B','OB','TB','KB'][t%9]});let g=D.newGame({name:'A',...dk()},{name:'B',...dk()},t);for(let k=0;k<6&&g.over==null;k++){g.p.forEach(q=>q.sup=12);const P=[0,1].map(p=>D.sample(g,p,r,true,.5));const a=D.resolve(g,P),b=D.resolve(g,P,1);n++;if(JSON.stringify(a)!=JSON.stringify(b.g)||a.over==null&&a.p.some(q=>q.units.some(u=>!(u.hp>0)||u.pow!=u.pow||!'ADSC'.includes(u.z))||q.hand.length>10||q.units.filter(u=>u.z=='S').length>14))bad2++;g=a}}T('fuzz '+n+' turns',!bad2)}
console.log(ok,'passed',bad,'failed');
