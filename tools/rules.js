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
console.log(ok,'passed',bad,'failed');
