// First Tomorrow rules engine. Pure state in, state out: resolve(state,[planA,planB]) so AI, hotseat and online play can share it.
(function(R){
const FAC={N:{n:'Noon Court',c:'#ff9a4a',d:'Glass-armored nobles from the side of the world where the sun never sets. They hit first and burn what hides.'},
R:{n:'Rime Choir',c:'#8fd4ee',d:'Singers of the frozen night side. They chill attackers in place and wear down the will to fight.'},
T:{n:'Tidewrights',c:'#4fc3a8',d:'Engineers who pump the last sea along the line. Armor, extra supply, more cards.'},
O:{n:'Hollow Orchard',c:'#b7cf5a',d:'A walking forest grown out of old battlefields. Everything it plants gets bigger.'},
K:{n:'Kiteborn',c:'#ff6f7d',d:'Nomads who live on the storm wind between noon and night. Fast, aloft, hard to pin down.'},
B:{n:'Ossuary Bank',c:'#c39be8',d:'Lenders who take bones as collateral. They win when resolve runs out, yours included.'},
X:{n:'Unaligned',c:'#c9bfb2',d:'Militia, traders and beasts of the line. Any deck may use them.'}};
const KW={Priority:'This only happens on turns when you have priority and your side acts first.',Reply:'This only happens on turns when the enemy has priority and your side acts second.',Quick:'Happens before every order and ability that is not Quick, no matter who has priority.',Vanguard:'It has this much more power while it is first in its line, in Raid or in Guard.',Aloft:'Can only be met by defenders that are Aloft or have Skyhook.',Skyhook:'Can meet Aloft attackers.',Bulwark:'Can meet any number of raiders each turn. Other guards must kill a raider before they can meet the next.',Breach:'Damage beyond what kills the defender carries on to the bastion.',Swift:'May be deployed straight into Raid or Guard.',Shroud:'Enemy orders and abilities cannot target it.',Armor:'Every hit it takes is reduced by this much.',Chill:'A chilled unit deals no damage this turn and cannot move next turn.',Scorch:'End of turn: if this unit is in Raid, it deals this much damage to a random enemy unit in Guard or Camp.',Hush:'Any unit it fights is chilled afterwards.',Salvage:'When it dies, draw a card.',Bloom:'End of turn: it gains this much power and health.',Dive:'It hits a bastion for this much more.',Toll:'When it dies, the enemy loses this much resolve.',
Twinstrike:'It strikes twice, in a fight or against the bastion.',Lethal:'Any unit it damages is destroyed.',Burnout:'At the end of this many turns in the field, it is destroyed.',Devour:'When it destroys a unit, it gains this much power and health.',Ripen:'At the end of this many turns in the field, it grows into something more.',Unsettled:'The first time it dies, it returns to Camp at the end of the turn with half its power and health.',Refrain:'After it is given, it returns to your hand and costs this much more.',Fallen:'Your units that have died this battle, and stay dead. Shoots are not counted.'};
const C={},LIST=[];
const u=(id,name,pu,cost,pow,hp,mor,kw,text,x)=>add({id,name,pu,cost,pow,hp,mor,kw:kw?kw.split(' '):[],text,k:'u',...x});
const o=(id,name,pu,cost,text,x)=>add({id,name,pu,cost,text,k:'o',kw:[],...x});
const s=(id,name,pu,cost,text,x)=>add({id,name,pu,cost,text,k:'s',kw:[],...x});
function add(c){c.f=c.id[0].toUpperCase();c.rq={};if(typeof c.pu=='string'){for(const k of c.pu)c.rq[k]=(c.rq[k]||0)+1;const[a,b]=Object.keys(c.rq).sort((x,y)=>c.rq[y]-c.rq[x]);c.f=a;c.f2=b;c.pu=c.rq[a]}else if(c.pu)c.rq[c.f]=c.pu;c.arm=0;c.nk={};c.kw=c.kw.filter(k=>{const m=/^(Armor|Scorch|Bloom|Dive|Toll|Vanguard|Burnout|Devour|Ripen|Refrain)(\d)$/.exec(k);if(m){c.nk[m[1]]=+m[2];if(m[1]=='Armor')c.arm=+m[2]}return !m});C[c.id]=c;LIST.push(c)}
const foe=p=>1-p;
// ---- cards. hooks: enter,end,death,hit(bastion),live(survived a fight),ab(ability),go(order/site turn)
u('n1','Mirror Page',1,1,5,3,2,'','When it strikes the bastion, it gains +2 power.',{hit:(g,p,m)=>{m.pow+=2}});
u('n2','Glasslance Rider',1,2,8,5,3,'Breach Vanguard2','');
u('n3','Sunstruck Duelist',1,3,5,9,5,'Swift Twinstrike','');
u('n4','Heliograph Crew',1,3,6,12,5,'','Ability (1 supply): deal 4 damage to a unit in Raid or Guard.',{ab:{cost:1,tg:'e',z:'AD',go:(g,p,m,t)=>hurt(g,foe(p),t,4)}});
u('n5','Kiln Colossus',2,6,18,20,12,'Breach','End of turn: it burns your weakest unit in Camp to gain +6 power and +6 health.',{end:(g,p,m)=>{const t=IN(g,p,'S',m).sort((a,b)=>a.pow+a.hp-b.pow-b.hp)[0];if(t){kill(g,p,t);buff(g,p,m,6,6)}}});
u('n6','Lady Zenith',3,5,12,17,10,'','Your other Raid units have +2 power.',{uq:1});
o('n7','Burning Glass',1,1,'Deal 14 damage to a unit in Camp.',{tg:'e',z:'S',go:(g,p,t)=>hurt(g,foe(p),t,14)});
o('n8','High Noon',2,4,'Deal 7 damage to every enemy unit in Guard.',{go:(g,p)=>g.p[foe(p)].units.filter(x=>x.z=='D').forEach(x=>hurt(g,foe(p),x,7))});
s('n9','Lens Tower',1,3,'End of turn: deal 3 damage to the enemy bastion. Priority: deal 6 instead.',{end:(g,p)=>bast(g,foe(p),g.init==p?-6:-3)});
u('r1','Thin Voice',1,1,3,7,2,'Skyhook','+1 power for each order you have given this battle, up to 6.',{pb:(g,p)=>Math.min(6,g.p[p].oc)});
u('r2','Frost Cantor',1,2,4,9,3,'','Ability (3 supply): chill a unit.',{ab:{cost:3,tg:'e',z:'ADS',go:(g,p,m,t)=>chill(g,foe(p),t)}});
u('r3','Hushwalker',1,3,9,9,5,'Shroud','');
u('r4','Icebound Choirmaster',2,4,9,14,7,'','On arrival: the enemy loses 6 resolve.',{enter:(g,p)=>resv(g,foe(p),-6)});
u('r5','Glacier That Listens',2,5,6,26,11,'Bulwark','+3 power for each order you have given this battle, up to 15.',{pb:(g,p)=>Math.min(15,3*g.p[p].oc)});
u('r6','Mother Vesper',3,5,10,19,9,'','End of turn: the enemy loses 3 resolve.',{uq:1,end:(g,p)=>resv(g,foe(p),-3)});
o('r7','Held Breath',1,2,'Chill a unit in Raid and deal 6 damage to it.',{tg:'e',z:'A',go:(g,p,t)=>{chill(g,foe(p),t);hurt(g,foe(p),t,6)}});
o('r8','The Long Night',2,5,'Chill the first three enemy units in Raid.',{go:(g,p)=>g.p[foe(p)].units.filter(x=>x.z=='A').slice(0,3).forEach(x=>chill(g,foe(p),x))});
s('r9','Silent Organ',1,2,'End of turn: if the enemy has more Raid units than you, they lose 4 resolve.',{end:(g,p)=>{if(cnt(g,foe(p),'A')>cnt(g,p,'A'))resv(g,foe(p),-4)}});
u('t1','Valve Runner',1,1,3,5,2,'Salvage','');
u('t2','Brinehull',1,2,6,9,3,'Armor2','Ability (3 supply), once a battle: +5 power, +5 health and Breach.',{ab:{cost:3,once:1,go:(g,p,m)=>{buff(g,p,m,5,5);gain(m,'Breach')}}});
u('t3','Pump Foreman',1,3,8,13,5,'','End of turn: if in Camp, gain 1 extra supply next turn.',{end:(g,p,m)=>{if(m.z=='S'){g.p[p].bonus++;say(g,'Pump Foreman primes 1 extra supply.',p,m.i)}}});
u('t4','Harpoon Engine',1,4,10,11,7,'Skyhook Armor2','On arrival: drag the first enemy unit in Camp into their Guard and deal 5 damage to it.',{enter:(g,p)=>{const e=foe(p),t=IN(g,e,'S')[0];if(t){if(cnt(g,e,'D')<7)shift(g,e,t,'D');hurt(g,e,t,5)}}});
u('t5','Dredge Leviathan',2,7,15,28,14,'Armor3','+1 power for each card in your hand.',{pb:(g,p)=>g.p[p].hand.length});
u('t6','Ondine Marl',3,5,10,17,9,'','Your other units have +2 armor.',{uq:1});
o('t7','Overpressure',1,2,'One of your units has +10 power this turn. End of turn: it takes 4 damage.',{kw:['Quick'],tg:'m',z:'ADS',go:(g,p,t)=>{t.tp+=10;t.eb=(t.eb||0)+4;say(g,nm(t)+' has +10 power this turn.',p,t.i,'up',[10,0])}});
o('t8','Salvage Rights',2,2,'Draw 3 cards.',{go:(g,p)=>draw(g,p,3)});
s('t9','Tide Clock',1,2,'End of turn. Priority: draw a card. Reply: gain 1 extra supply next turn.',{end:(g,p)=>{g.init==p?draw(g,p,1):prime(g,p,1)}});
u('o1','Sporeling',1,1,3,6,2,'Bloom1','');
u('o2','Bramble Hound',1,2,7,8,3,'','When it survives a fight, it gains +2 power and +2 health.',{live:(g,p,m)=>buff(g,p,m,2,2)});
u('o3','Orchard Keeper',1,3,7,14,5,'','End of turn: heal your units in its zone by 3.',{end:(g,p,m)=>g.p[p].units.forEach(x=>{if(x.z==m.z&&x.hp<x.max){x.hp=Math.min(x.max,x.hp+3);say(g,nm(x)+' heals 3.',p,x.i,'heal',3)}})});
u('o4','Rootwall',1,3,5,23,5,'Bulwark','');
u('o5','Elderbloom',2,7,20,28,13,'','On arrival: repair your bastion by 10.',{enter:(g,p)=>bast(g,p,10)});
u('o6','The Grafted King',3,5,10,15,9,'','When another of your units dies, he gains +2 power and +3 health.',{uq:1,ally:(g,p,m)=>buff(g,p,m,2,3)});
o('o7','Overgrowth',1,3,'Give one of your units +7 power and +7 health.',{tg:'m',z:'ADS',go:(g,p,t)=>buff(g,p,t,7,7)});
o('o8','Windfall',1,2,'Repair your bastion by 10 and gain 6 resolve.',{go:(g,p)=>{bast(g,p,10);resv(g,p,6)}});
s('o9','Mother Stump',2,3,'End of turn: grow a 3 / 4 Shoot in Camp.',{end:(g,p)=>{if(cnt(g,p,'S')<7){const m=mk(g,'sh');m.z='S';g.p[p].units.push(m);say(g,'A Shoot sprouts from the Mother Stump.',p,m.i)}}});
u('k1','Kite Scout',1,1,3,3,1,'Aloft','');
u('k2','Ribbon Dancer',1,2,4,6,3,'Swift Twinstrike','');
u('k3','Stormkite Lancer',1,3,6,7,4,'Aloft','When it strikes the bastion, it gains +2 power.',{hit:(g,p,m)=>buff(g,p,m,2,0)});
u('k4','Signal Flyer',1,3,5,7,4,'Aloft','On arrival: your other units gain +1 power and +1 health.',{enter:(g,p,m)=>g.p[p].units.forEach(x=>{if(x!=m&&x.z!='C')buff(g,p,x,1,1)})});
u('k5','Thunder Barge',2,6,14,20,11,'Aloft Breach','');
u('k6','Sable Wren',3,4,8,8,7,'Aloft Swift','When she strikes the bastion, draw a card.',{uq:1,hit:(g,p)=>draw(g,p,1)});
o('k7','Cut the Line',1,2,'Deal 9 damage to a unit in Raid, or 15 if it is Aloft.',{tg:'e',z:'A',go:(g,p,t)=>hurt(g,foe(p),t,has(t,'Aloft')?15:9)});
o('k8','Rising Air',2,3,'This turn your Raid units have +3 power and Aloft.',{go:(g,p)=>g.p[p].units.forEach(x=>{if(x.z=='A'){x.tp+=3;x.ta=1;say(g,nm(x)+' takes to the air.',p,x.i,'up')}})});
s('k9','Wind Shrine',1,2,'End of turn: your Raid units gain +1 power. Priority: +2 instead.',{end:(g,p)=>g.p[p].units.forEach(x=>{if(x.z=='A')buff(g,p,x,g.init==p?2:1,0)})});
u('b1','Bone Clerk',1,1,3,5,1,'Toll1','Arrives with +1 power and +1 health for each Bone Clerk among your Fallen. A deck may hold any number.',{any:1,enter:(g,p,m)=>{const n=g.p[p].dead.filter(c=>c=='b1').length;if(n)buff(g,p,m,n,n)}});
u('b2','Debt Collector',1,2,8,7,3,'','When it strikes the bastion, the enemy also loses 3 resolve.',{hit:(g,p)=>resv(g,foe(p),-3)});
u('b3','Pallbearer',1,3,6,13,1,'','+1 power for each of your Fallen, up to 8.',{pb:(g,p)=>Math.min(8,g.p[p].dead.length)});
u('b4','Marrow Auditor',2,4,12,16,5,'','Ability (1 supply): destroy another of your units. Draw a card and the enemy loses 5 resolve.',{ab:{cost:1,tg:'m',z:'ADS',no:1,go:(g,p,m,t)=>{kill(g,p,t);draw(g,p,1);resv(g,foe(p),-5)}}});
u('b5','Vault Golem',2,5,21,22,7,'','End of turn: you lose 2 resolve.',{end:(g,p)=>resv(g,p,-2)});
u('b6','Madam Reliquary',3,5,10,16,7,'','When an enemy unit dies, they lose 3 more resolve.',{uq:1});
o('b7','Foreclosure',2,7,'Take an enemy unit in Raid or Guard for yourself. It joins your Camp, and you lose 5 resolve. Leaders cannot be taken.',{tg:'e',z:'AD',nl:1,go:(g,p,t)=>{resv(g,p,-5);seize(g,p,t)}});
o('b8','Final Notice',1,3,'The enemy loses 12 resolve.',{go:(g,p)=>resv(g,foe(p),-12)});
s('b9','Interest Vault',1,3,'End of turn: you lose 1 resolve, the enemy loses 3, and you repair your bastion by 3.',{end:(g,p)=>{resv(g,p,-1);resv(g,foe(p),-3);bast(g,p,3)}});
u('x1','Line Militia',0,1,4,5,2,'','A deck may hold any number.',{any:1});
u('x2','Salt Caravan',0,2,4,9,3,'','On arrival: repair your bastion by 4.',{enter:(g,p)=>bast(g,p,4)});
u('x3','Border Mastiff',0,3,9,11,5,'Devour2','');
u('x4','Siege Sledge',0,4,14,9,7,'Breach','');
u('x5','Line Warden',0,5,11,21,9,'Bulwark','');
o('x6','Field Orders',0,1,'Give one of your units +3 power and +3 health.',{kw:['Quick'],tg:'m',z:'ADS',go:(g,p,t)=>buff(g,p,t,3,3)});

// ==== second printing ====
const RU1=(g,l)=>l[0]||null,RU=(g,l)=>l.length?l[Math.floor(rnd(g)*l.length)]:null,IN=(g,p,z,not)=>g.p[p].units.filter(x=>z.includes(x.z)&&x!=not&&x.hp>0),grow=(g,p,id,n=1)=>{for(;n--&&cnt(g,p,'S')<8;){const m=mk(g,id);m.z='S';g.p[p].units.push(m);say(g,`${C[id].name} arrives in Camp.`,p,m.i,'born')}},push=(g,p,x)=>{x.z='S';g.p[p].units=g.p[p].units.filter(y=>y!=x).concat(x);say(g,`${nm(x)} is driven back to Camp.`,p,x.i,'move')},prime=(g,p,n)=>{g.p[p].bonus+=n;say(g,`${g.p[p].name} will have ${n} extra supply next turn.`,p,0,'up',0)};
// Noon Court
u('n20','Kindler',1,1,7,5,1,'Scorch1 Burnout3','');
u('n21','Gilded Squire',1,1,4,5,2,'Swift','If he dies in Raid, deal 4 damage to the enemy bastion.',{death:(g,p,x)=>{if(x.z=='A')bast(g,foe(p),-4)}});
u('n22','Prism Archer',1,2,7,8,3,'Scorch2','');
u('n23','Sunwheel Runner',1,2,11,5,2,'Swift Burnout1','');
u('n24','Master Glazier',1,2,4,8,3,'','On arrival: your units in Raid gain +2 power.',{enter:(g,p)=>IN(g,p,'A').forEach(x=>buff(g,p,x,2,0))});
u('n25','Dawn Lancer',1,3,9,10,5,'Breach','When it destroys a unit, it gains +3 power.',{slay:(g,p,x)=>buff(g,p,x,3,0)});
u('n26','Lamplighter Twins',1,3,7,9,4,'','On arrival: a Kindler joins your Camp.',{enter:(g,p)=>grow(g,p,'n20')});
u('n27','Ember Chaplain',1,3,6,13,5,'','End of turn: deal 2 damage to every enemy unit in Camp.',{end:(g,p)=>IN(g,foe(p),'S').forEach(x=>hurt(g,foe(p),x,2))});
u('n28','Court Falconer',1,4,10,10,6,'Swift','On arrival: deal 4 damage to the first enemy unit in Guard.',{enter:(g,p)=>{const t=RU1(g,IN(g,foe(p),'D'));if(t)hurt(g,foe(p),t,4)}});
u('n29','Brazier Ox',1,5,14,16,9,'Breach Scorch2','');
u('n30','Heliarch Veteran',2,4,15,13,7,'','When he survives a fight, he gains +3 power.',{live:(g,p,m)=>buff(g,p,m,3,0)});
u('n31','Sun Engine',3,7,23,22,14,'Breach','On arrival: deal 5 damage to every enemy unit in Camp.',{enter:(g,p)=>IN(g,foe(p),'S').forEach(x=>hurt(g,foe(p),x,5))});
u('n32','Corvane, Flagbreaker',3,4,11,10,7,'Swift Breach','When he survives a fight, deal 4 damage to the enemy bastion.',{uq:1,live:(g,p)=>bast(g,foe(p),-4)});
o('n33','Flashpoint',1,1,'Deal 5 damage to a unit in Raid or Guard.',{kw:['Quick'],tg:'e',z:'AD',go:(g,p,t)=>hurt(g,foe(p),t,5)});
o('n34','Forced March',2,5,'Send your units in Guard to Raid. This turn your Raid units have Twinstrike. End of turn: each takes 4 damage.',{go:(g,p)=>{for(const x of IN(g,p,'D'))if(cnt(g,p,'A')<7)shift(g,p,x,'A');IN(g,p,'A').forEach(x=>{x.tw=1;x.eb=4;say(g,nm(x)+' will strike twice.',p,x.i,'up')})}});
o('n35','Break the Windows',3,5,'Destroy every enemy site and deal 8 damage to the enemy bastion.',{go:(g,p)=>{const q=g.p[foe(p)];if(q.sites.length){q.sites=[];say(g,'Every site they built comes down.',foe(p),0,'raze')}bast(g,foe(p),-8)}});
s('n36','Signal Pyre',1,2,'End of turn: deal 5 damage to a random enemy unit in Camp.',{end:(g,p)=>{const t=RU(g,IN(g,foe(p),'S'));if(t)hurt(g,foe(p),t,5)}});
s('n37','Hall of Panes',2,3,'End of turn: deal 3 damage to the enemy bastion for each of your units in Raid.',{end:(g,p)=>{const n=cnt(g,p,'A');if(n)bast(g,foe(p),-3*n)}});
// Rime Choir
u('r20','Icicle Acolyte',1,1,4,7,2,'Hush','');
u('r21','Lantern Novice',1,1,3,8,1,'','When you give an order, the enemy loses 1 resolve.',{song:(g,p)=>resv(g,foe(p),-1)});
u('r22','Snowblind Stalker',1,2,8,8,3,'Shroud','');
u('r23','Choir Shield',1,2,5,15,3,'Bulwark','');
u('r24','Keening Widow',1,2,6,11,3,'','End of turn: if she is in Guard, the enemy loses 2 resolve.',{end:(g,p,m)=>{if(m.z=='D')resv(g,foe(p),-2)}});
u('r25','Sleetwing Owl',1,3,6,9,4,'Aloft Hush','');
u('r26','Frozen Herald',1,3,6,12,5,'Skyhook','On arrival: chill the first enemy unit in Raid.',{enter:(g,p)=>{const t=RU1(g,IN(g,foe(p),'A'));if(t)chill(g,foe(p),t)}});
u('r27','Bell Ringer',1,3,7,13,5,'','Ability (1 supply): the enemy loses 2 resolve.',{ab:{cost:1,go:(g,p)=>resv(g,foe(p),-2)}});
u('r28','Winterhide Bear',1,4,20,20,8,'','Arrives asleep: it is chilled, and cannot move for two turns.',{enter:(g,p,m)=>{m.fz=3;say(g,nm(m)+' is asleep.',p,m.i,'chill')}});
u('r29','Cantor of Knives',2,4,8,13,7,'Hush','When you give an order, deal 4 damage to a random enemy unit in the field.',{song:(g,p)=>{const t=RU(g,IN(g,foe(p),'ADS'));if(t)hurt(g,foe(p),t,4)}});
u('r30','Icebound Titan',3,7,15,30,14,'Bulwark Hush','Costs 1 less for each order you have given this battle, to a minimum of 3.',{min:3,dc:(g,p)=>g.p[p].oc});
u('r31','Wen, the Missing Alto',2,2,4,11,6,'','End of turn: you gain 3 resolve.',{uq:1,end:(g,p)=>resv(g,p,3)});
o('r32','Hoarfrost',1,1,'Chill a unit in Guard or Camp.',{kw:['Quick','Refrain1'],tg:'e',z:'DS',go:(g,p,t)=>chill(g,foe(p),t)});
o('r33','Shatter',1,3,'Deal 9 damage to a unit, or 18 if it is chilled.',{tg:'e',z:'ADS',go:(g,p,t)=>hurt(g,foe(p),t,t.fz?18:9)});
o('r34','Dirge',1,2,'The enemy loses 6 resolve.',{kw:['Refrain2'],go:(g,p)=>resv(g,foe(p),-6)});
o('r35','Nine Hundred Years',3,7,'Chill the first three enemy units in Raid and in Guard. The enemy loses 6 resolve.',{go:(g,p)=>{for(const z of'AD')IN(g,foe(p),z).slice(0,3).forEach(x=>chill(g,foe(p),x));resv(g,foe(p),-6)}});
s('r36','Lake of Glass',2,3,'End of turn: chill the first enemy unit in Raid.',{end:(g,p)=>{const t=RU1(g,IN(g,foe(p),'A'));if(t)chill(g,foe(p),t)}});
s('r37','Listening Post',1,2,'End of turn: the enemy loses 1 resolve and you gain 1. Reply: 3 each instead.',{end:(g,p)=>{const n=g.init==p?1:3;resv(g,foe(p),-n);resv(g,p,n)}});
// Tidewrights
u('t20','Bilge Rat',1,1,3,4,1,'Armor1','');
u('t21','Rivet Apprentice',1,1,4,6,2,'','On arrival: another random unit of yours gains +1 power and +2 health.',{enter:(g,p,m)=>{const t=RU(g,IN(g,p,'ADS',m));if(t)buff(g,p,t,1,2)}});
u('t22','Canal Pilot',1,2,6,8,3,'Salvage','');
u('t23','Pressure Diver',1,2,6,9,3,'Skyhook Armor1','');
u('t24','Sandbagger',1,2,3,11,3,'Bulwark Armor1','Ability (2 supply), once a battle: +2 power and +9 health.',{ab:{cost:2,once:1,go:(g,p,m)=>buff(g,p,m,2,9)}});
u('t25','Boilerwright',1,3,6,10,5,'','On arrival: your other units in the field gain +3 health.',{enter:(g,p,m)=>IN(g,p,'ADS',m).forEach(x=>buff(g,p,x,0,3))});
u('t26','Lock Keeper',1,3,6,15,5,'Bulwark Skyhook','');
u('t27','Winch Crab',1,3,8,8,5,'Armor2 Vanguard2','');
u('t28','Tugboat Crew',1,4,10,12,6,'Armor1','On arrival: draw a card.',{enter:(g,p)=>draw(g,p,1)});
u('t29','Steam Walker',1,5,12,14,9,'Armor3','Ability (5 supply), once a battle: +6 health and Twinstrike.',{ab:{cost:5,once:1,go:(g,p,m)=>{buff(g,p,m,0,6);gain(m,'Twinstrike')}}});
u('t30','Floodgate Colossus',2,6,15,28,12,'Bulwark Armor2','');
u('t31','The First Engineer',3,6,14,22,11,'Armor2','End of turn: your other units in the field gain +1 health, and you gain 1 extra supply next turn.',{uq:1,end:(g,p,m)=>{IN(g,p,'ADS',m).forEach(x=>buff(g,p,x,0,1));prime(g,p,1)}});
o('t32','Patch Kit',1,1,'Fully heal one of your units, then give it +2 health.',{tg:'m',z:'ADS',go:(g,p,t)=>{t.hp=t.max;buff(g,p,t,0,2)}});
o('t33','Blueprints',1,2,'Draw 2 cards. You gain 1 extra supply next turn.',{go:(g,p)=>{draw(g,p,2);prime(g,p,1)}});
o('t34','Depth Charge',2,3,'Deal 6 damage to every enemy unit in Camp.',{go:(g,p)=>IN(g,foe(p),'S').forEach(x=>hurt(g,foe(p),x,6))});
o('t35','Open the Sluice',3,5,'Drive every enemy unit in Raid back to Camp.',{go:(g,p)=>IN(g,foe(p),'A').forEach(x=>push(g,foe(p),x))});
s('t36','Foundry',1,3,'End of turn: a random unit of yours in the field gains +2 power and +3 health.',{end:(g,p)=>{const t=RU(g,IN(g,p,'ADS'));if(t)buff(g,p,t,2,3)}});
s('t37','Pump Zero',3,3,'End of turn: you gain 2 extra supply next turn. Reply: 3 instead.',{end:(g,p)=>prime(g,p,g.init==p?2:3)});
// Hollow Orchard
u('o20','Root Cat',1,1,4,6,2,'Devour2','');
u('o21','Pip',1,1,1,4,1,'Ripen4','When it ripens, it gains +14 power and +15 health.',{rv:9,ripe:(g,p,m)=>buff(g,p,m,14,15)});
u('o22','Mossback Tortoise',1,2,4,14,3,'Bulwark Ripen3','When it ripens, it gains +8 power.',{rv:3,ripe:(g,p,m)=>buff(g,p,m,8,0)});
u('o23','Thorn Dryad',1,2,5,7,3,'Bloom1','');
u('o24','Seed Carrier',1,2,5,7,2,'','When it dies, grow two Shoots in Camp.',{death:(g,p)=>grow(g,p,'sh',2)});
u('o25','Briar Boar',1,3,12,11,5,'Breach','End of turn: it charges into Raid, wherever it is.',{end:(g,p,m)=>{if(m.z!='A'&&!m.fz&&cnt(g,p,'A')<7)shift(g,p,m,'A')}});
u('o26','Hive Mother',1,3,8,13,5,'','When she survives a fight, grow a Shoot in Camp.',{live:(g,p)=>grow(g,p,'sh')});
u('o27','Grove Warden',1,4,9,13,6,'','On arrival: your Shoots gain +2 power and +2 health.',{enter:(g,p)=>IN(g,p,'ADS').filter(x=>x.c=='sh').forEach(x=>buff(g,p,x,2,2))});
u('o28','Fungal Shepherd',2,4,7,13,6,'','End of turn: your other units in Guard gain +1 power and +1 health.',{end:(g,p,m)=>IN(g,p,'D',m).forEach(x=>buff(g,p,x,1,1))});
u('o29','Old Man Alder',1,5,10,21,9,'Bulwark','End of turn: repair your bastion by 2.',{end:(g,p)=>bast(g,p,2)});
u('o30','Walking Thicket',2,6,14,21,11,'Bloom1 Devour5','');
u('o31','The Gardener',3,5,9,18,8,'','When another of your units dies, grow a Shoot in Camp.',{uq:1,ally:(g,p,m,x)=>{if(x.c!='sh')grow(g,p,'sh')}});
o('o32','Graft',1,1,'Give one of your units +2 power and +4 health.',{kw:['Quick'],tg:'m',z:'ADS',go:(g,p,t)=>buff(g,p,t,2,4)});
o('o33','Spore Cloud',1,2,'Deal 4 damage to every enemy unit in Raid.',{go:(g,p)=>IN(g,foe(p),'A').forEach(x=>hurt(g,foe(p),x,4))});
o('o34','Wild Growth',2,4,'Your units in the field gain +2 power and +2 health.',{go:(g,p)=>IN(g,p,'ADS').forEach(x=>buff(g,p,x,2,2))});
o('o35','Reclaim',1,4,'A random unit returns from your Fallen to Camp with +2 power and +4 health. Destroy a random enemy site.',{go:(g,p)=>{const D=g.p[p].dead;if(D.length)raise(g,p,Math.floor(rnd(g)*D.length),2,4);const q=g.p[foe(p)],t=RU(g,q.sites);if(t){q.sites=q.sites.filter(x=>x!=t);say(g,`${C[t.c].name} is pulled down by roots.`,foe(p),t.i,'raze')}}});
s('o36','Old Battlefield',1,2,'End of turn: your Shoots gain +1 power and +1 health. If you have none, one grows in Camp.',{end:(g,p)=>{const l=IN(g,p,'ADS').filter(x=>x.c=='sh');l.length?l.forEach(x=>buff(g,p,x,1,1)):grow(g,p,'sh')}});
s('o37','Sunlit Glade',1,1,'End of turn: repair your bastion by 2. Reply: by 5 instead.',{end:(g,p)=>bast(g,p,g.init==p?2:5)});
// Kiteborn
u('k20','Gull Runner',1,1,4,2,1,'Swift','When she strikes the bastion, she returns to your hand.',{hit:(g,p,m)=>{const q=g.p[p];q.units=q.units.filter(x=>x!=m);if(q.hand.length<9)q.hand.push({i:++g.nid,c:m.c,f:m.f});say(g,nm(m)+' slips back to hand.',p,m.i,'move')}});
u('k21','Kite Cutter',1,1,2,3,1,'Aloft Dive2','');
u('k22','Cloud Skiff',1,2,4,4,3,'Aloft','On arrival: discard a random card, then draw two.',{enter:(g,p)=>{toss(g,p);draw(g,p,2)}});
u('k23','Sling Hawk',1,2,6,6,3,'Vanguard2','On arrival: deal 3 damage to the first enemy unit in Raid.',{enter:(g,p)=>{const t=RU1(g,IN(g,foe(p),'A'));if(t)hurt(g,foe(p),t,3)}});
u('k24','Windcaller',1,2,5,9,3,'','End of turn: if she is in Camp, your units in Raid gain +1 power.',{end:(g,p,m)=>{if(m.z=='S')IN(g,p,'A').forEach(x=>buff(g,p,x,1,0))}});
u('k25','Sky Duelist',1,3,7,8,4,'Swift','On arrival, a coin toss: it gains 6 power, or loses 3.',{enter:(g,p,m)=>{const w=rnd(g)<.5;say(g,`${nm(m)} tosses a coin and ${w?'wins':'loses'}.`,p,m.i,'cast');buff(g,p,m,w?6:-3,0)}});
u('k26','Rope Dancer',1,3,9,8,4,'Swift Shroud','');
u('k27','Storm Petrel',1,3,7,7,4,'Aloft Dive2','');
u('k28','Grapple Crew',1,4,11,11,6,'','On arrival: drive the first enemy unit in Guard back to Camp.',{enter:(g,p)=>{const t=RU1(g,IN(g,foe(p),'D'));if(t)push(g,foe(p),t)}});
u('k29','Lightning Rider',2,4,12,10,6,'Aloft Breach','');
u('k30','Sky Whale',2,7,15,26,12,'Aloft','On arrival: three Kite Scouts arrive in Camp.',{enter:(g,p)=>grow(g,p,'k1',3)});
u('k31','Old Contrary',3,6,13,14,10,'Aloft Swift Dive2','',{uq:1});
o('k32','Tailwind',1,1,'This turn one of your units has +4 power and Aloft.',{tg:'m',z:'ADS',go:(g,p,t)=>{t.tp+=4;t.ta=1;say(g,nm(t)+' catches the wind.',p,t.i,'up',[4,0])}});
o('k33','Scatter',1,1,'Drive a unit in Guard back to Camp.',{kw:['Quick'],tg:'e',z:'D',go:(g,p,t)=>push(g,foe(p),t)});
o('k34','Lightning Strike',1,3,'Deal 11 damage to a unit in Raid or Camp.',{tg:'e',z:'AS',go:(g,p,t)=>hurt(g,foe(p),t,11)});
o('k35','The West Wind',3,5,'Send your units in Camp to Raid. This turn all your units in Raid have +2 power.',{go:(g,p)=>{for(const x of IN(g,p,'S'))if(cnt(g,p,'A')<7){x.z='A';g.p[p].units=g.p[p].units.filter(y=>y!=x).concat(x);say(g,`${nm(x)} is carried to Raid.`,p,x.i,'move')}IN(g,p,'A').forEach(x=>{x.tp+=2;say(g,nm(x)+' surges forward.',p,x.i,'up',[2,0])})}});
s('k36','Rope Bridge',1,1,'End of turn: if you have more units in Raid than the enemy has in Guard, deal 4 damage to their bastion.',{end:(g,p)=>{if(cnt(g,p,'A')>cnt(g,foe(p),'D'))bast(g,foe(p),-4)}});
s('k37','Eye of the Storm',2,4,'End of turn: deal 7 damage to a random enemy unit in the field.',{end:(g,p)=>{const t=RU(g,IN(g,foe(p),'ADS'));if(t)hurt(g,foe(p),t,7)}});
// Ossuary Bank
u('b20','Candle Boy',1,1,3,6,1,'','While he is among your Fallen, the enemy loses 1 resolve at the end of each turn.',{rest:(g,p)=>resv(g,foe(p),-1)});
u('b21','Pawnbroker',1,1,4,5,1,'','On arrival: the enemy loses 1 resolve and you gain 1.',{enter:(g,p)=>{resv(g,foe(p),-1);resv(g,p,1)}});
u('b22','Repo Hound',1,2,7,7,1,'Toll2','');
u('b23','Night Teller',1,2,7,11,2,'','End of turn: if she is in Camp, the enemy loses 1 resolve and you gain 1.',{end:(g,p,m)=>{if(m.z=='S'){resv(g,foe(p),-1);resv(g,p,1)}}});
u('b24','Coffin Runner',1,2,7,6,1,'','When it dies, a Bone Clerk arrives in Camp.',{death:(g,p)=>grow(g,p,'b1')});
u('b25','Widow’s Advocate',1,3,6,12,3,'','When an enemy unit dies, it gains +2 power and +2 health.',{fdie:(g,p,m)=>buff(g,p,m,2,2)});
u('b26','Bonepicker',1,3,8,10,2,'','When another of your units dies, the enemy loses 2 resolve.',{ally:(g,p)=>resv(g,foe(p),-2)});
u('b27','Gilded Executioner',1,4,6,12,4,'Lethal','');
u('b28','Underwriter',2,4,10,18,4,'','End of turn: the enemy loses 2 resolve and you lose 1.',{end:(g,p)=>{resv(g,foe(p),-2);resv(g,p,-1)}});
u('b29','Mausoleum Guard',1,5,12,20,6,'Bulwark Unsettled','');
u('b30','Ledger Wyrm',2,8,20,24,8,'Breach Toll6','Costs 1 less for every 2 units among the Fallen on both sides, to a minimum of 5.',{min:5,dc:g=>Math.floor((g.p[0].dead.length+g.p[1].dead.length)/2)});
u('b31','The Founder',3,6,15,24,8,'','End of turn: if you have another unit in Camp, destroy it. The enemy loses 7 resolve.',{uq:1,end:(g,p,m)=>{const t=IN(g,p,'S',m).sort((a,b)=>a.pow+a.hp-b.pow-b.hp)[0];if(t){kill(g,p,t);resv(g,foe(p),-7)}}});
o('b32','Small Print',1,1,'The enemy loses 6 resolve.',{go:(g,p)=>resv(g,foe(p),-6)});
o('b33','Bad Debt',1,2,'Deal 10 damage to a unit in Guard or Camp.',{tg:'e',z:'DS',go:(g,p,t)=>{hurt(g,foe(p),t,10)}});
o('b34','Liquidate',1,1,'Destroy one of your units. Draw 2 cards and gain 6 resolve.',{kw:['Quick'],tg:'m',z:'ADS',go:(g,p,t)=>{kill(g,p,t);draw(g,p,2);resv(g,p,6)}});
o('b35','Closing Bell',3,7,'Destroy the strongest enemy unit in the field. You lose 8 resolve.',{go:(g,p)=>{const t=IN(g,foe(p),'ADS').sort((a,b)=>pw(g,foe(p),b)-pw(g,foe(p),a))[0];if(t)kill(g,foe(p),t);resv(g,p,-8)}});
s('b36','Bone Market',1,2,'End of turn: if any unit died this turn, the enemy loses 4 resolve.',{end:(g,p)=>{if(g.dt)resv(g,foe(p),-4)}});
s('b37','Crypt Annex',2,3,'End of turn: if you have fewer than 2 units in Camp, your cheapest Fallen returns there.',{end:(g,p)=>{const D=g.p[p].dead;if(cnt(g,p,'S')<2&&D.length){let k=0;D.forEach((c,i)=>{if(C[c].cost<C[D[k]].cost)k=i});raise(g,p,k)}}});
// Unaligned
u('x20','Stray Dog',0,1,7,6,1,'','End of turn: if the enemy has more units in the field than you, it changes sides.',{end:(g,p,m)=>{const e=foe(p);if(IN(g,e,'ADS').length>IN(g,p,'ADS').length)seize(g,e,m)}});
u('x21','Ditch Digger',0,1,3,8,2,'','On arrival: turn over your top card. A unit goes to your Fallen, anything else to your hand.',{enter:(g,p)=>{const q=g.p[p];if(!q.deck.length)return;const id=q.deck.at(-1).replace('*','');if(C[id].k=='u'){q.deck.pop();q.dead.push(id);say(g,C[id].name+' goes to the Fallen.',p,0,'draw')}else draw(g,p,1)}});
u('x22','Road Warden',0,2,7,7,3,'Vanguard2','');
u('x23','Field Surgeon',0,2,4,10,3,'','End of turn: heal your units in her zone by 3.',{end:(g,p,m)=>g.p[p].units.forEach(x=>{if(x.z==m.z&&x.hp<x.max&&x.hp>0){x.hp=Math.min(x.max,x.hp+3);say(g,nm(x)+' heals 3.',p,x.i,'heal',3)}})});
u('x24','Hired Pikes',0,3,8,10,4,'Skyhook','');
u('x25','Line Scouts',0,3,8,8,4,'Swift','');
u('x26','Quarry Giant',0,5,20,19,9,'','On arrival: discard a random card.',{enter:(g,p)=>toss(g,p)});
u('x27','Siege Tower',0,6,18,21,11,'Breach','');
u('x28','Issa Tarn, Keeper',0,2,4,9,4,'','On arrival: draw 2 cards.',{uq:1,enter:(g,p)=>draw(g,p,2)});
o('x29','Supply Cart',0,1,'You gain 2 extra supply next turn.',{go:(g,p)=>prime(g,p,2)});
o('x30','Rally',0,1,'You gain 12 resolve.',{go:(g,p)=>resv(g,p,12)});
s('x31','Watchtower',0,1,'End of turn: your units in Guard gain +1 health. Reply: +1 power and +2 health instead.',{end:(g,p)=>IN(g,p,'D').forEach(x=>g.init==p?buff(g,p,x,0,1):buff(g,p,x,1,2))});
// ==== cards of two peoples. the third value lists the captains needed, one letter each ====
u('nr1','Meltwater Duelist','NR',3,10,12,4,'','On arrival: deal 5 damage to every chilled enemy unit.',{enter:(g,p)=>IN(g,foe(p),'ADS').forEach(x=>{if(x.fz)hurt(g,foe(p),x,5)})});
o('nr2','Thermal Shock','NNR',3,'Deal 10 damage to a unit. If it is chilled, destroy it instead.',{tg:'e',z:'ADS',go:(g,p,t)=>t.fz?kill(g,foe(p),t):hurt(g,foe(p),t,10)});
u('nr3','Aurora Choir','NRR',5,11,19,9,'','End of turn: chill the first enemy unit in Raid, then deal 2 damage to every chilled enemy unit.',{end:(g,p)=>{const e=foe(p),t=RU1(g,IN(g,e,'A'));if(t)chill(g,e,t);IN(g,e,'ADS').forEach(x=>{if(x.fz)hurt(g,e,x,2)})}});
u('nt1','Boiler Lancer','NT',3,10,10,5,'Breach Armor1','');
s('nt2','Solar Still','NTT',2,'End of turn: if you have a unit in Raid, deal 3 damage to the enemy bastion. If you do not, gain 1 extra supply next turn.',{end:(g,p)=>{cnt(g,p,'A')?bast(g,foe(p),-3):prime(g,p,1)}});
u('nt3','The Daylight Engine','NNT',6,16,20,12,'Armor2','End of turn: deal 2 damage to the enemy bastion for each supply you left unspent, up to 6.',{uq:1,end:(g,p)=>{const n=Math.min(3,g.p[p].sup);if(n)bast(g,foe(p),-2*n)}});
u('no1','Ash Gardener','NO',2,4,7,3,'','When another of your units dies, she gains +2 power and +1 health.',{ally:(g,p,m)=>buff(g,p,m,2,1)});
o('no2','Controlled Burn','NOO',2,'Deal 8 damage to a random enemy unit in the field, and again for each Shoot you have. Destroy your Shoots.',{go:(g,p)=>{const S=IN(g,p,'ADS').filter(x=>x.c=='sh');S.forEach(x=>kill(g,p,x));[0,...S].forEach(()=>{const t=RU(g,IN(g,foe(p),'ADS'));if(t)hurt(g,foe(p),t,8)})}});
u('no3','Sunflower Colossus','NNO',5,12,16,9,'Bloom1','End of turn: your other units in its zone gain +2 power.',{end:(g,p,m)=>IN(g,p,m.z,m).forEach(x=>buff(g,p,x,2,0))});
u('nk1','Sunglider','NK',2,6,5,3,'Aloft','Priority: on arrival, it gains +2 power.',{enter:(g,p,m)=>{if(g.init==p)buff(g,p,m,2,0)}});
o('nk2','Noon Raid','NKK',4,'This turn your units in Raid have +3 power and Breach.',{go:(g,p)=>IN(g,p,'A').forEach(x=>{x.tp+=3;x.tb=1;say(g,nm(x)+' dives out of the sun.',p,x.i,'up',[3,0])})});
u('nk3','Corona, Sky Marshal','NNK',6,11,11,8,'Aloft Swift','Priority: your other units in Raid have +1 power.',{uq:1});
u('nb1','War Bond Seller','NB',3,10,13,3,'','End of turn: the enemy loses 1 resolve for each of your units in Raid, up to 4.',{end:(g,p)=>{const n=Math.min(4,cnt(g,p,'A'));if(n)resv(g,foe(p),-n)}});
o('nb2','Scorched Collateral','NBB',1,'Destroy one of your units. Deal damage equal to its power to the enemy bastion, up to 20. Draw 2 cards.',{tg:'m',z:'ADS',go:(g,p,t)=>{const n=Math.min(20,pw(g,p,t));kill(g,p,t);if(n)bast(g,foe(p),-n);draw(g,p,2)}});
u('nb3','Gilded Repossessor','NNB',4,12,11,3,'Breach Toll3','When an enemy unit dies, deal 2 damage to the enemy bastion.',{fdie:(g,p)=>bast(g,foe(p),-2)});
u('rt1','Icebreaker Crew','RT',3,8,12,5,'Armor1','On arrival: chill the first enemy unit in Guard.',{enter:(g,p)=>{const t=RU1(g,IN(g,foe(p),'D'));if(t)chill(g,foe(p),t)}});
o('rt2','Freeze the Locks','RRT',2,'Chill every enemy unit in Camp. Draw a card.',{go:(g,p)=>{IN(g,foe(p),'S').forEach(x=>chill(g,foe(p),x));draw(g,p,1)}});
u('rt3','Deep Bell Diver','RTT',5,11,20,8,'Bulwark Skyhook Armor1','End of turn: if in Guard, draw a card.',{end:(g,p,m)=>{if(m.z=='D')draw(g,p,1)}});
u('ro1','Frostfruit Picker','RO',2,6,11,3,'','When she survives a fight, the enemy loses 3 resolve.',{live:(g,p)=>resv(g,foe(p),-3)});
s('ro2','Evergreen Vigil','ROO',2,'End of turn: your units in Guard gain +1 power and +2 health.',{end:(g,p)=>IN(g,p,'D').forEach(x=>buff(g,p,x,1,2))});
u('ro3','The Wintering Stag','RRO',5,14,22,10,'Hush','End of turn: he gains +2 power and +2 health for each chilled enemy unit, up to 3 of them.',{uq:1,end:(g,p,m)=>{const n=Math.min(3,IN(g,foe(p),'ADS').filter(x=>x.fz).length);if(n)buff(g,p,m,2*n,2*n)}});
u('rk1','Hail Rider','RK',3,9,8,4,'Aloft Hush','');
o('rk2','Whiteout','RKK',3,'Drive a unit in Raid or Guard back to Camp and chill it.',{tg:'e',z:'AD',go:(g,p,t)=>{push(g,foe(p),t);chill(g,foe(p),t)}});
u('rk3','Choir of the High Air','RRK',5,11,18,8,'Aloft','End of turn: the enemy loses 1 resolve for each Aloft unit you have, up to 4.',{end:(g,p)=>resv(g,foe(p),-Math.min(4,IN(g,p,'ADS').filter(x=>has(x,'Aloft')).length))});
u('rb1','Funeral Cantor','RB',2,5,9,2,'','When any other unit dies, the enemy loses 1 resolve.',{ally:(g,p)=>resv(g,foe(p),-1),fdie:(g,p)=>resv(g,foe(p),-1)});
o('rb2','Sing Them Down','RBB',3,'Destroy a chilled unit. If the unit is not chilled, chill it and its owner loses 4 resolve.',{tg:'e',z:'ADS',go:(g,p,t)=>{if(t.fz)return kill(g,foe(p),t);chill(g,foe(p),t);resv(g,foe(p),-4)}});
u('rb3','The Quiet Partner','RRB',5,10,17,6,'','End of turn: if the enemy has less resolve than you, they lose 3 more.',{uq:1,end:(g,p)=>{if(g.p[foe(p)].res<g.p[p].res)resv(g,foe(p),-3)}});
u('to1','Canal Gardener','TO',2,5,9,3,'','End of turn: another random unit in its zone gains +1 power and +2 health.',{end:(g,p,m)=>{const t=RU(g,IN(g,p,m.z,m));if(t)buff(g,p,t,1,2)}});
u('to2','Living Dam','TOO',5,8,25,8,'Bulwark Armor2','End of turn: it heals 5.',{end:(g,p,m)=>{if(m.hp<m.max){m.hp=Math.min(m.max,m.hp+5);say(g,'Living Dam heals 5.',p,m.i,'heal',5)}}});
s('to3','Graftworks','TTO',3,'End of turn: your strongest unit in the field gains +2 power and +3 health.',{end:(g,p)=>{const t=IN(g,p,'ADS').sort((a,b)=>b.pow-a.pow)[0];if(t)buff(g,p,t,2,3)}});
u('tk1','Balloon Rigger','TK',2,5,7,3,'','On arrival: another random unit of yours gains +1 power and stays Aloft for the rest of the battle.',{enter:(g,p,m)=>{const t=RU(g,IN(g,p,'ADS',m).filter(x=>!has(x,'Aloft')))||RU(g,IN(g,p,'ADS',m));if(t){t.fl=1;buff(g,p,t,1,0)}}});
o('tk2','Cargo Drop','TTK',2,'Draw 2 cards. You gain 2 extra supply next turn.',{go:(g,p)=>{draw(g,p,2);prime(g,p,2)}});
u('tk3','The Long Dirigible','TKK',6,14,20,11,'Aloft Armor2','On arrival: two Bilge Rats arrive in Camp.',{enter:(g,p)=>grow(g,p,'t20',2)});
u('tb1','Scrap Broker','TB',2,7,8,2,'','When another of your units dies, gain 1 extra supply next turn.',{ally:(g,p)=>prime(g,p,1)});
o('tb2','Break for Parts','TTB',1,'Destroy one of your units. Draw 2 cards and gain extra supply next turn equal to its cost, up to 5.',{tg:'m',z:'ADS',go:(g,p,t)=>{const n=Math.min(5,C[t.c].cost);kill(g,p,t);draw(g,p,2);if(n)prime(g,p,n)}});
u('tb3','The Drowned Auditor','TBB',5,13,21,5,'Armor2','End of turn: the enemy loses 2 resolve for each supply they left unspent, up to 6.',{uq:1,end:(g,p)=>{const n=Math.min(3,g.p[foe(p)].sup);if(n)resv(g,foe(p),-2*n)}});
u('ok1','Seedkite','OK',2,4,5,2,'Aloft Bloom1','When it dies, grow a Shoot in Camp.',{death:(g,p)=>grow(g,p,'sh')});
o('ok2','Thistledown','OKK',2,'Send your Shoots to Raid. This turn they have +4 power and Aloft.',{go:(g,p)=>{for(const x of IN(g,p,'ADS').filter(x=>x.c=='sh')){if(x.z!='A'){if(cnt(g,p,'A')>=7)continue;x.z='A';g.p[p].units=g.p[p].units.filter(y=>y!=x).concat(x)}x.tp+=4;x.ta=1;say(g,'A Shoot drifts into Raid.',p,x.i,'move')}}});
u('ok3','Roost Tree','OOK',5,10,23,8,'Bulwark Skyhook','End of turn: if you have fewer than 3 units in Camp, a Kite Scout arrives there.',{end:(g,p)=>{if(cnt(g,p,'S')<3)grow(g,p,'k1')}});
u('ob1','Grave Gardener','OB',3,7,11,3,'','When an enemy unit dies, grow a Shoot in Camp.',{fdie:(g,p)=>grow(g,p,'sh')});
o('ob2','Reaping Day','OBB',2,'Destroy your Shoots. The enemy loses 5 resolve for each one.',{go:(g,p)=>{const S=IN(g,p,'ADS').filter(x=>x.c=='sh');S.forEach(x=>kill(g,p,x));if(S.length)resv(g,foe(p),-5*S.length)}});
u('ob3','The Barrow King','OOB',6,15,21,9,'','On arrival: he gains +2 power and +2 health for each unit you have lost this battle, up to 6 of them.',{uq:1,enter:(g,p,m)=>{const n=Math.min(6,g.p[p].lost);if(n)buff(g,p,m,2*n,2*n)}});
u('kb1','Smuggler Ace','KB',3,8,8,3,'Aloft','When it strikes the bastion, the enemy loses 2 resolve and you gain 2.',{hit:(g,p)=>{resv(g,foe(p),-2);resv(g,p,2)}});
o('kb2','Highway Toll','KBB',3,'Deal 7 damage to a unit in Raid or Guard. If that destroys it, draw a card.',{tg:'e',z:'AD',go:(g,p,t)=>{hurt(g,foe(p),t,7);if(t.hp<=0)draw(g,p,1)}});
u('kb3','Sallow Wick, Sky Broker','KKB',4,8,8,5,'Aloft Swift','When she strikes the bastion, the enemy loses 2 resolve and you gain 1 extra supply next turn.',{uq:1,hit:(g,p)=>{resv(g,foe(p),-2);prime(g,p,1)}});
u('sh','Shoot',1,0,3,4,1,'','',{tok:1});C.sh.f='O';LIST.pop();
// ---- what three captains stand for: one people gives a Creed, two give a Pact, anything else an Open Table
const CREED={N:['High Sun','End of turn: if you have a unit in Raid, deal 3 damage to the enemy bastion.'],R:['The Long Breath','When you chill a unit, its owner loses 1 resolve.'],T:['Full Reservoir','Unspent supply carries over to your next turn, up to 3. Units you play from hand arrive with +1 power and +2 health.'],O:['Everything Grows','End of turn: your weakest unit in Camp gains +2 power and +2 health.'],K:['On the Wind','Your units that cost 1 or 2 have Swift.'],B:['Everything Is Owed','When one of your units dies, the enemy loses 1 resolve and you gain 1.'],
NR:['The Thaw','End of turn: every chilled enemy unit takes 4 damage.'],NT:['Steam and Glass','Your sites cost 1 less, and raising one draws a card and deals 4 damage to the enemy bastion.'],NO:['Burnt Ground','When one of your units dies, another random unit of yours gains +2 power.'],NK:['Out of the Sun','On turns you have priority, your units in Raid have +1 power.'],NB:['War Loans','When one of your units strikes the bastion, the enemy loses 4 resolve.'],
RT:['Frozen Locks','Your units in Guard have +2 armor.'],RO:['Winterwood','End of turn: for each of your units in Guard, up to 3, the enemy loses 1 resolve and your bastion is repaired by 1.'],RK:['Cold Front','On turns the enemy has priority, a random enemy unit in Camp takes 2 damage at the end of the turn and is chilled.'],RB:['Last Rites','When an enemy unit dies, the enemy loses 2 more resolve.'],
TO:['Irrigation','Units you play from hand arrive with +1 power and +2 health.'],TK:['Updraft Engines','Scouting costs 1 and refitting is free. Your Aloft units have +1 power and +1 armor.'],TB:['Collateral','When one of your units dies, you gain 1 resolve and 1 extra supply next turn, up to twice a turn.'],
OK:['Thistle Season','End of turn: if you have units in Raid, Guard and Camp, grow a Shoot in Camp.'],OB:['Grave Soil','The first of your units to die each turn leaves a Shoot in Camp. Shoots do not count.'],KB:['The Night Run','The first time you strike the bastion each turn, you gain 1 extra supply next turn.'],
Z:['Open Table','You start the battle with one extra card and 2 extra supply on the first turn.']};
const creed=caps=>{const k='NRTOKB'.split('').filter(f=>purity(caps)[f]);return!k.length||k.length>2?'Z':k.join('')},cr=(g,p)=>g.p[p].cr;
const cc=(g,p,c)=>Math.max(0,(c.dc?Math.max(c.min,c.cost-c.dc(g,p)):c.cost)-(c.k=='s'&&cr(g,p)=='NT'?1:0)),swift=(g,p,c)=>c.kw.includes('Swift')||(c.k=='u'&&c.cost<=2&&cr(g,p)=='K');
// ---- helpers
const nm=x=>C[x.c].name,gain=(x,k)=>{x.kx=(x.kx||[]).concat(k)},has=(x,k)=>C[x.c].kw.includes(k)||(x.kx&&x.kx.includes(k))||(k=='Twinstrike'&&!!x.tw)||(k=='Aloft'&&!!(x.ta||x.fl))||(k=='Breach'&&!!x.tb);
const inPlay=(g,p,id,not)=>g.p[p].units.some(x=>x.c==id&&x!=not&&x.z!='C'&&x.hp>0);
const cnt=(g,p,z)=>g.p[p].units.filter(x=>x.z==z).length;
const lead=(g,p,x)=>x.vg!=null?x.vg:(x.z=='A'||x.z=='D')&&g.p[p].units.find(y=>y.z==x.z&&y.hp>0)===x,pw=(g,p,x)=>Math.max(0,x.pow+x.tp+(C[x.c].nk.Vanguard&&lead(g,p,x)?C[x.c].nk.Vanguard:0)+(x.z=='A'?(inPlay(g,p,'n6',x)?2:0)+(g.init==p&&inPlay(g,p,'nk3',x)?1:0)+(cr(g,p)=='NK'&&g.init==p?1:0):0)+(cr(g,p)=='TK'&&has(x,'Aloft')&&x.z!='C'?1:0)+(C[x.c].pb?C[x.c].pb(g,p,x):0));
const arm=(g,p,x)=>C[x.c].arm+(x.z!='C'&&inPlay(g,p,'t6',x)?2:0)+(x.z=='D'&&cr(g,p)=='RT'?2:0)+(cr(g,p)=='TK'&&has(x,'Aloft')?1:0);
function rnd(g){g.rng=(g.rng+0x6D2B79F5)|0;let t=Math.imul(g.rng^g.rng>>>15,1|g.rng);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}
function mk(g,c,z='C'){const f=+c.endsWith('*');c=c.replace('*','');const k=C[c];return{i:++g.nid,c,f,z,pow:k.pow,hp:k.hp,max:k.hp,tp:0,ta:0,fz:0,nw:0}}
const cq=q=>{const c={...q};c.hand=q.hand.map(h=>({...h}));c.deck=q.deck.slice();c.dead=q.dead.slice();c.units=q.units.map(x=>({...x}));c.sites=q.sites.map(x=>({...x}));return c},clone=g=>({...g,ev:null,p:[cq(g.p[0]),cq(g.p[1])]});
function say(g,text,p,i,fx,n,j){if(g.ev)g.ev.push({text,p,i,fx,n,j,s:JSON.stringify({...g,ev:null})})}
function bast(g,p,n){const q=g.p[p];q.bast=Math.min(q.mb,q.bast+n);say(g,`${q.name}'s bastion ${n<0?'takes '+-n+' damage':'is repaired by '+n}.`,p,0,n<0?'bast':'bheal',Math.abs(n))}
function resv(g,p,n){const q=g.p[p];q.res=Math.min(q.mr,q.res+n);say(g,`${q.name} ${n<0?'loses '+-n:'gains '+n} resolve.`,p,0,n<0?'res':'rheal',Math.abs(n))}
function hurt(g,p,x,n,quiet){if(!x||x.hp<=0)return 0;const d=Math.max(0,n-arm(g,p,x));x.hp-=d;if(!quiet)say(g,`${nm(x)} takes ${d} damage.`,p,x.i,'hit',d);return d}
function chill(g,p,x){x.fz=2;say(g,nm(x)+' is chilled.',p,x.i,'chill');if(cr(g,foe(p))=='R')resv(g,p,-1)}
function buff(g,p,x,a,b){x.pow+=a;x.hp+=b;x.max+=b;say(g,`${nm(x)} gains ${a?'+'+a+' power':''}${a&&b?' and ':''}${b?'+'+b+' health':''}.`,p,x.i,'up',[a,b])}
function kill(g,p,x){x.hp=0;say(g,nm(x)+' is destroyed.',p,x.i,'hit',0)}
function draw(g,p,n){const q=g.p[p];for(;n--;){if(!q.deck.length){resv(g,p,-10);continue}const c=q.deck.pop();if(q.hand.length<9)q.hand.push({i:++g.nid,c:c.replace('*',''),f:+c.endsWith('*')});}say(g,q.name+' draws.',p,0,'draw')}
// ---- the Fallen, seizures, and other ways a unit changes hands
function shift(g,p,x,z){const q=g.p[p];q.units=q.units.filter(y=>y!=x);x.z=z;q.units.push(x);say(g,`${nm(x)} moves to ${ZN[z]}.`,p,x.i,'move')}
function toss(g,p){const h=g.p[p].hand;if(!h.length)return;const[k]=h.splice(Math.floor(rnd(g)*h.length),1);say(g,`${g.p[p].name} ${g.p[p].name=='You'?'discard':'discards'} ${C[k.c].name}.`,p,0,'draw')}
function raise(g,p,k,a=0,b=0){const q=g.p[p];if(cnt(g,p,'S')>=8||!q.dead[k])return;const[id]=q.dead.splice(k,1),m=mk(g,id,'S');m.nw=1;m.pow+=a;m.hp+=b;m.max+=b;q.units.push(m);say(g,`${C[id].name} returns from the Fallen.`,p,m.i,'born')}
function seize(g,p,t){const e=foe(p);if(cnt(g,p,'S')>=8)return;g.p[e].units=g.p[e].units.filter(x=>x!=t);t.z='S';t.nw=1;g.p[p].units.push(t);say(g,`${nm(t)} now belongs to ${g.p[p].name=='You'?'you':g.p[p].name}.`,p,t.i,'born')}
function sweep(g){let again=1;while(again){again=0;for(const p of[g.init,foe(g.init)]){const q=g.p[p];const dead=q.units.filter(x=>x.hp<=0);if(!dead.length)continue;again=1;q.units=q.units.filter(x=>x.hp>0);for(const x of dead){const c=C[x.c];q.lost++;const w=q.cr;say(g,nm(x)+' falls.',p,x.i,'die');if(has(x,'Unsettled')&&!x.un)(q.back=q.back||[]).push(x);else if(!c.tok)q.dead.push(x.c);resv(g,p,-(c.mor+(inPlay(g,foe(p),'b6')?3:0)+(cr(g,foe(p))=='RB'?2:0)));if(w=='B'){resv(g,foe(p),-1);resv(g,p,1)}if(w=='TB'&&(q.tb=(q.tb||0)+1)<3){prime(g,p,1);resv(g,p,1)};if(w=='NO'){const t=RU(g,IN(g,p,'ADS'));if(t)buff(g,p,t,2,0)}if(w=='OB'&&x.c!='sh'&&!q.gs){q.gs=1;grow(g,p,'sh')}g.dt=1;if(c.kw.includes('Salvage'))draw(g,p,1);if(c.nk.Toll)resv(g,foe(p),-c.nk.Toll);if(c.death)c.death(g,p,x);for(const y of q.units.slice())if(y.z!='C'&&C[y.c].ally)C[y.c].ally(g,p,y,x);for(const y of g.p[foe(p)].units.slice())if(y.z!='C'&&y.hp>0&&C[y.c].fdie)C[y.c].fdie(g,foe(p),y)}}}}
// ---- setup
function newGame(a,b,seed){const g={turn:0,init:0,rng:seed|0,nid:0,over:null,ev:null,p:[]};for(const d of[a,b]){const q={cr:d.cr??creed(d.caps),name:d.name,bast:d.bast||100,res:d.res||100,mb:Math.max(100,d.bast||0),mr:Math.max(100,d.res||0),sup:0,bonus:0,lv:0,hand:[],deck:d.cards.slice(),units:d.caps.map(c=>({...mk(g,c),cap:1})),sites:(d.sites||[]).map(c=>({i:++g.nid,c})),lost:0,dead:[],oc:0};for(const[c,z]of d.units||[]){const m=mk(g,c,z);q.units.push(m)}for(let i=q.deck.length-1;i>0;i--){const j=Math.floor(rnd(g)*(i+1));[q.deck[i],q.deck[j]]=[q.deck[j],q.deck[i]]}g.p.push(q)}g.init=rnd(g)<.5?0:1;for(const p of[0,1])draw(g,p,g.p[p].cr=='Z'?6:5);for(const q of g.p)if(q.cr=='Z')q.bonus=2;start(g);return g}
function start(g){g.turn++;g.dt=0;g.init=foe(g.init);for(const p of[0,1]){const q=g.p[p];q.sup=Math.min(10,g.turn+1)+q.lv+q.bonus;q.bonus=0;q.tb=q.gs=q.kb=0;draw(g,p,1)}}
// ---- plans. action: {t:'play',i,z,x}|{t:'move',i,z}|{t:'ab',i,x}|{t:'swap',i}|{t:'draw'}|{t:'levy'}|{t:'ord',z,ids}: the order of a line, front first; the last one given for a zone counts
const handC=(g,p,i)=>g.p[p].hand.find(h=>h.i==i),unit=(g,p,i)=>g.p[p].units.find(x=>x.i==i);
const LEVY=3,LVMAX=3;function cost(g,p,a){if(a.t=='ord')return 0;if(a.t=='levy')return LEVY;if(a.t=='play'){const h=handC(g,p,a.i);return h?cc(g,p,C[h.c])+(h.x||0):99}if(a.t=='swap')return cr(g,p)=='TK'?0:1;if(a.t=='draw')return cr(g,p)=='TK'?1:2;const x=unit(g,p,a.i);if(!x)return 99;return a.t=='ab'?C[x.c].ab.cost:x.z=='C'?C[x.c].cost:0}
const spent=(g,p,pl)=>pl.reduce((n,a)=>n+cost(g,p,a),0);
const CAPN={A:7,D:7,S:8};
function zoneAfter(g,p,pl,z){let n=0;for(const x of g.p[p].units){const m=pl.find(a=>a.t=='move'&&a.i==x.i);if((m?m.z:x.z)==z)n++}for(const a of pl)if(a.t=='play'){const c=C[handC(g,p,a.i)?.c];if(c&&c.k=='u'&&(a.z||'S')==z)n++}return n}
function legal(g,p,pl,a){ // returns '' or the reason it cannot be done
 const q=g.p[p];if(spent(g,p,pl)+cost(g,p,a)>q.sup)return'Not enough supply.';
 const tgt=(tg,z,self,nl)=>{if(!tg)return'';const side=tg=='e'?foe(p):p;const t=unit(g,side,a.x);if(t){if(t.z=='C'&&!(tg=='m'&&pl.some(b=>b.t=='move'&&b.i==t.i)))return'Captains in Council cannot be targeted.';if(tg=='e'&&has(t,'Shroud'))return nm(t)+' is shrouded.';if(nl&&C[t.c].uq)return'Leaders cannot be taken.';if(self&&t.i==a.i)return'Choose another unit.';return''}
  if(tg=='m'&&pl.some(b=>b.t=='play'&&b.i==a.x&&C[handC(g,p,b.i).c].k=='u'))return'';return'Choose a target.'};
 if(a.t=='play'){const h=handC(g,p,a.i);if(!h||pl.some(b=>b.i==a.i&&(b.t=='play'||b.t=='swap')))return'Already used.';const c=C[h.c];
  if(c.k=='u'){const z=a.z||'S';if(z!='S'&&!swift(g,p,c))return'New units arrive in Camp. Only Swift units go straight to a line.';if(zoneAfter(g,p,pl,z)>=CAPN[z])return'That zone is full.'}
  if(c.k=='s'&&q.sites.length+pl.filter(b=>b.t=='play'&&C[handC(g,p,b.i).c].k=='s').length>=3)return'You can hold three sites.';
  return c.k=='o'?tgt(c.tg,c.z,0,c.nl):''}
 if(a.t=='move'){const x=unit(g,p,a.i);if(!x)return'Gone.';if(pl.some(b=>b.t=='move'&&b.i==a.i))return'It has its orders already.';if(x.z==a.z)return'It is already there.';if(x.fz)return nm(x)+' is chilled and cannot move.';if(zoneAfter(g,p,pl,a.z)>=CAPN[a.z])return'That zone is full.';return''}
 if(a.t=='ab'){const x=unit(g,p,a.i),b=C[x?.c]?.ab;if(!b)return'No ability.';if(pl.some(d=>d.t=='ab'&&d.i==a.i))return'Once per turn.';if(b.once&&x.oh)return'It has already done this.';if(x.fz)return nm(x)+' is chilled.';return tgt(b.tg,b.z,b.no)}
 if(a.t=='swap'){if(pl.some(b=>b.t=='swap'))return'One refit per turn.';if(!handC(g,p,a.i)||pl.some(b=>b.i==a.i))return'Already used.';return''}
 if(a.t=='levy')return pl.some(b=>b.t=='levy')?'One levy per turn.':q.lv>=LVMAX?'You have raised every levy you can.':'';
 if(a.t=='ord')return(a.z=='A'||a.z=='D')&&Array.isArray(a.ids)&&a.ids.length<=9&&a.ids.every(Number.isInteger)?'':'?';
 if(a.t=='draw')return pl.some(b=>b.t=='draw')?'One scouting per turn.':'';
 return'?'}
// ---- resolution
function setLine(g,p,z,ids){const q=g.p[p],L=q.units.filter(x=>x.z==z),k=x=>{const i=ids.indexOf(x.i);return i<0?99:i},N=L.map((x,i)=>[k(x),i,x]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]).map(x=>x[2]);if(N.every((x,i)=>x==L[i]))return 0;let i=0;q.units=q.units.map(x=>x.z==z?N[i++]:x);return 1}
const ZN={A:'Raid',D:'Guard',S:'Camp',C:'Council'};
// end of turn part of a Creed or Pact
function oath(g,p){const e=foe(p),k=cr(g,p);if(k=='N'&&cnt(g,p,'A'))bast(g,e,-3);
if(k=='T'){const n=Math.min(3,g.p[p].sup);if(n)prime(g,p,n)}
if(k=='O'){const t=IN(g,p,'S').sort((a,b)=>a.pow+a.hp-b.pow-b.hp)[0];if(t)buff(g,p,t,2,2)}
if(k=='NR')IN(g,e,'ADS').forEach(x=>{if(x.fz)hurt(g,e,x,4)});
if(k=='RO'&&cnt(g,p,'D')){const n=Math.min(3,cnt(g,p,'D'));resv(g,e,-n);bast(g,p,n)}
if(k=='RK'&&g.init==e){const t=RU(g,IN(g,e,'S'));if(t){hurt(g,e,t,2);chill(g,e,t)}}
if(k=='OK'&&cnt(g,p,'A')&&cnt(g,p,'D')&&cnt(g,p,'S'))grow(g,p,'sh')}
function resolve(g0,plans,rec){const g=clone(g0);g.ev=rec?[]:null;const od=[g.init,foe(g.init)];
 const pl=[0,1].map(p=>{const ok=[];for(const a of plans[p])if(!legal(g0,p,ok,a))ok.push(a);return ok});
 const card=[0,1].map(p=>Object.fromEntries(g0.p[p].hand.map(h=>[h.i,h.c])));
 const ph=(t,n)=>say(g,t,null,0,'phase',n),any=t=>pl.some(l=>l.some(t));say(g,'Both plans are revealed.',null,0,'phase','reveal');if(any(a=>a.t=='move'))ph('Units move','move');
 for(const p of od){g.p[p].sup-=spent(g0,p,pl[p]);const used=new Set(pl[p].filter(a=>a.t=='play'||a.t=='swap').map(a=>a.i));g.p[p].hand=g.p[p].hand.filter(h=>!used.has(h.i))}
 for(const p of od)for(const a of pl[p])if(a.t=='move'){const q=g.p[p],x=unit(g,p,a.i);const was=x.z;q.units=q.units.filter(y=>y!=x);x.z=a.z;q.units.push(x);say(g,`${nm(x)} ${was=='C'?'takes the field in':'moves to'} ${ZN[a.z]}.`,p,x.i,'move');if(was=='C'&&C[x.c].enter)C[x.c].enter(g,p,x)}
 const setAll=()=>[0,1].map(p=>{let ch=0;for(const z of'AD'){const o=pl[p].filter(a=>a.t=='ord'&&a.z==z).at(-1);if(o)ch|=setLine(g,p,z,o.ids)}return ch}).some(Boolean);if(setAll())ph('The lines are drawn up','line');
 const isO=(p,a)=>a.t=='ab'||(a.t=='play'&&C[card[p][a.i]].k=='o');if(pl.some((l,p)=>l.some(a=>a.t=='play'&&!isO(p,a))))ph('Reinforcements arrive','born');
 for(const p of od)for(const a of pl[p])if(a.t=='play'){const c=C[card[p][a.i]];if(c.k=='u'){const x=mk(g,c.id,a.z||'S');g.nid--;x.i=a.i;x.f=handC(g0,p,a.i).f;x.nw=1;if(cr(g,p)=='TO'){x.pow++;x.hp+=2;x.max+=2}if(cr(g,p)=='T'){x.pow++;x.hp+=2;x.max+=2}g.p[p].units.push(x);say(g,`${c.name} deploys to ${ZN[x.z]}.`,p,x.i,'born');if(c.enter)c.enter(g,p,x)}else if(c.k=='s'){g.p[p].sites.push({i:a.i,c:c.id});say(g,`${c.name} is raised.`,p,a.i,'born',c.id);if(cr(g,p)=='NT'){draw(g,p,1);bast(g,foe(p),-4)}}}
 setAll();
 const all2=[0,1].map(p=>pl[p].filter(a=>a.t=='ab'||(a.t=='play'&&C[card[p][a.i]].k=='o'))),isQ=(p,a)=>(a.t=='ab'?C[unit(g0,p,a.i)?.c]?.ab?.quick:C[card[p][a.i]].kw.includes('Quick'));
 for(const quick of[1,0]){const q2=[0,1].map(p=>all2[p].filter(a=>!!isQ(p,a)==!!quick));if(q2[0].length||q2[1].length)ph(quick?'Quick orders come first':'Orders are carried out','cast');
 while(q2[0].length||q2[1].length)for(const p of od){const a=q2[p].shift();if(!a)continue;
  let c,b,src;if(a.t=='ab'){src=unit(g,p,a.i);if(!src)continue;c=C[src.c];b=c.ab}else{c=C[card[p][a.i]];b=c}
  const t=b.tg?unit(g,b.tg=='e'?foe(p):p,a.x):null;say(g,`${g.p[p].name}: ${c.name}${t?' on '+nm(t):''}.`,p,a.x||a.i,'cast',c.id);if(a.t=='play'){const q=g.p[p],h=handC(g0,p,a.i);q.oc++;if(c.nk.Refrain&&q.hand.length<9)q.hand.push({i:++g.nid,c:c.id,f:h.f,x:(h.x||0)+c.nk.Refrain})}
  if(b.tg&&(!t||t.hp<=0||!b.z.includes(t.z))){say(g,`${c.name} finds nothing. ${t?nm(t)+' is in '+ZN[t.z]+'.':'The target is gone.'}`,p,a.x,'miss',c.id);if(a.t=='play'){for(const x of g.p[p].units.slice())if(x.z!='C'&&x.hp>0&&C[x.c].song)C[x.c].song(g,p,x);sweep(g)}continue}
  if(a.t=='ab'){if(b.once)src.oh=1;b.go(g,p,src,t)}else b.go(g,p,t);if(a.t=='play')for(const x of g.p[p].units.slice())if(x.z!='C'&&x.hp>0&&C[x.c].song)C[x.c].song(g,p,x);sweep(g)}}
 for(const p of od)for(const a of pl[p]){if(a.t=='swap'){const q=g.p[p];q.deck.unshift(card[p][a.i]+(handC(g0,p,a.i).f?'*':''));draw(g,p,1)}if(a.t=='draw')draw(g,p,1);if(a.t=='levy'){g.p[p].lv++;say(g,`${g.p[p].name} ${g.p[p].name=='You'?'raise':'raises'} a levy: 1 more supply every turn.`,p,0,'up',0)}}
 for(const p of od){if(done(g))break;const e=foe(p),used=new Set();const at=g.p[p].units.filter(x=>x.z=='A');if(at.length)say(g,g.p[p].name=='You'?'You storm their gate':`${g.p[p].name} storms ${g.p[e].name=='You'?'your':g.p[e].name+"'s"} gate`,p,0,'lane');
  for(const x of at){if(x.hp<=0||!g.p[p].units.includes(x))continue;const air=has(x,'Aloft');const d=g.p[e].units.find(y=>y.z=='D'&&(!used.has(y.i)||has(y,'Bulwark'))&&(!air||has(y,'Aloft')||has(y,'Skyhook')));let a=x.fz?0:pw(g,p,x);
   const T2=has(x,'Twinstrike')?2:1;if(!d){for(let n=T2;n--&&a&&g.p[p].units.includes(x)&&g.p[e].bast>0;){a=pw(g,p,x)+(C[x.c].nk.Dive||0);say(g,`${nm(x)} strikes ${g.p[e].name}'s bastion for ${a}.`,p,x.i,'lunge',a);bast(g,e,-a);if(C[x.c].hit)C[x.c].hit(g,p,x);if(cr(g,p)=='NB')resv(g,e,-4);if(cr(g,p)=='KB'&&!g.p[p].kb){g.p[p].kb=1;prime(g,p,1)}}continue}
   used.add(d.i);const b=d.fz?0:pw(g,e,d),was=d.hp;let dd=hurt(g,e,d,a,1),da=hurt(g,p,x,b,1);if(T2>1)dd+=d.hp>0?hurt(g,e,d,a,1):a;if(has(d,'Twinstrike')&&x.hp>0)da+=hurt(g,p,x,b,1);if(dd>0&&has(x,'Lethal'))d.hp=Math.min(0,d.hp);if(da>0&&has(d,'Lethal'))x.hp=Math.min(0,x.hp);say(g,`${nm(x)} and ${nm(d)} trade ${dd} for ${da}.`,p,x.i,'fight',[da,dd,a,b,x.c,d.c,x.hp,d.hp],d.i);
   if(has(x,'Breach')&&dd>was)bast(g,e,-(dd-was));if(d.hp<=0&&x.hp>0)won(g,p,x);if(x.hp<=0&&d.hp>0)won(g,e,d);if(x.hp>0&&C[x.c].live)C[x.c].live(g,p,x);if(d.hp>0&&C[d.c].live)C[d.c].live(g,e,d);if(has(x,'Hush')&&d.hp>0)chill(g,e,d);if(has(d,'Hush')&&x.hp>0)chill(g,p,x);if(x.hp<=0&&d.hp>0)used.delete(d.i);sweep(g)}}
 if(!done(g)){say(g,'The turn ends',null,0,'phase','end');for(const p of od){for(const x of g.p[p].units.slice()){if(x.z=='C'||x.hp<=0)continue;const k=C[x.c].nk;if(k.Scorch&&x.z=='A'&&!x.fz){const t=RU(g,IN(g,foe(p),'DS'));if(t)hurt(g,foe(p),t,k.Scorch)}if(k.Bloom)buff(g,p,x,k.Bloom,k.Bloom);if(C[x.c].end)C[x.c].end(g,p,x);if(x.hp<=0||x.z=='C')continue;x.age=(x.age||0)+1;if(k.Ripen==x.age){say(g,nm(x)+' ripens.',p,x.i,'cast');C[x.c].ripe(g,p,x)}if(x.eb)hurt(g,p,x,x.eb);if(k.Burnout&&x.age>=k.Burnout&&x.hp>0){say(g,nm(x)+' burns out.',p,x.i,'hit',0);x.hp=0}}for(const c of g.p[p].dead.slice())if(C[c].rest)C[c].rest(g,p);for(const x of g.p[p].sites.slice())C[x.c].end(g,p,x);oath(g,p)}sweep(g);for(const p of od){const q=g.p[p];for(const x of q.back||[])if(cnt(g,p,'S')<8){const m=mk(g,x.c,'S');m.un=1;m.f=x.f;m.pow=Math.ceil(x.pow/2);m.hp=m.max=Math.ceil(x.max/2);m.kx=x.kx;q.units.push(m);say(g,nm(m)+' is not finished yet. It returns to Camp.',p,m.i,'born')}delete q.back}done(g)}
 for(const q of g.p)for(const x of q.units){x.nw=0;x.tp=0;x.ta=0;x.tb=0;x.tw=0;x.eb=0;if(x.fz)x.fz--}
 if(!g.over){start(g);done(g)}const ev=g.ev;g.ev=null;return rec?{g,ev}:g}
function won(g,p,x){const n=C[x.c].nk.Devour;if(n)buff(g,p,x,n,n);if(C[x.c].slay)C[x.c].slay(g,p,x)}
function done(g){const l=[0,1].map(p=>g.p[p].bast<=0||g.p[p].res<=0);if(l[0]&&l[1]){const w=[0,1].map(p=>Math.min(g.p[p].bast,g.p[p].res));g.over=w[0]==w[1]?'draw':w[0]>w[1]?0:1}else if(l[0]||l[1])g.over=l[0]?1:0;return g.over!=null}
// ---- AI: samples plans for itself against guesses at yours. It never reads your hand or plan.
function sample(g,p,r,vis,mood){const pl=[],q=g.p[p],pick=a=>a[Math.floor(r()*a.length)];const tr=a=>{if(!legal(g,p,pl,a)){pl.push(a);return 1}};
 const mv=[];for(const x of q.units){if(x.z=='C'){if(r()<.55)mv.push({t:'move',i:x.i,z:r()<.12?'S':r()<mood?'A':'D'})}else if(!x.fz){const z=r()<.12?'S':r()<mood?'A':'D';if(z!=x.z)mv.push({t:'move',i:x.i,z})}}
 const E=g.p[foe(p)].units.filter(x=>x.z!='C');const acts=[];
 if(vis){for(const h of q.hand){const c=C[h.c];if(c.k=='o'){if(c.tg){const T=c.tg=='e'?E:q.units.filter(x=>x.z!='C');if(T.length)acts.push({t:'play',i:h.i,x:pick(T).i})}else acts.push({t:'play',i:h.i})}else acts.push({t:'play',i:h.i,z:c.k=='u'&&swift(g,p,c)?pick(['A','A','D']):undefined})}
  if(r()<.2)acts.push({t:'draw'});if(q.sup>=LEVY&&g.turn<9&&r()<.12)acts.push({t:'levy'});if(r()<.12&&q.hand.length)acts.push({t:'swap',i:pick(q.hand).i})}
 for(const x of q.units){const b=C[x.c].ab;if(b&&!b.tg){if(r()<.6)acts.push({t:'ab',i:x.i});continue}if(b&&r()<.6){const T=b.tg=='e'?E:q.units.filter(y=>y.z!='C'&&y!=x);if(T.length)acts.push({t:'ab',i:x.i,x:pick(T).i})}}
 const all=mv.filter(a=>unit(g,p,a.i).z!='C'),rest=acts.concat(mv.filter(a=>unit(g,p,a.i).z=='C'));for(let i=rest.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[rest[i],rest[j]]=[rest[j],rest[i]]}
 all.forEach(tr);rest.forEach(tr);
 for(const z of'AD')if(r()<.6){const L=[];for(const x of q.units){const m=pl.find(a=>a.t=='move'&&a.i==x.i);if((m?m.z:x.z)==z)L.push([x.i,x.pow,x.hp,x.c])}for(const a of pl)if(a.t=='play'&&a.z==z){const c=C[handC(g,p,a.i).c];L.push([a.i,c.pow,c.hp,c.id])}
  if(L.length>1){const k=Math.floor(r()*6),w=L.map(x=>[k==0?-x[2]:k==1?x[2]:k==2?-x[1]:k==3?x[1]:r(),x[0]]);if(r()<.5)L.forEach((x,i)=>{if(C[x[3]].nk.Vanguard)w[i][0]=-1e3});pl.push({t:'ord',z,ids:w.sort((a,b)=>a[0]-b[0]).map(x=>x[1])})}}
 return pl}
function worth(g,p){if(g.over!=null)return g.over==='draw'?-50:g.over==p?900:-900;const v=q=>{let n=q.bast*1.0+q.res*.95-(q.bast<30?(30-q.bast)*.8:0)-(q.res<30?(30-q.res)*.8:0)+Math.min(q.hand.length,7)*3+q.sites.length*9+q.bonus*2+q.lv*3.2*Math.max(0,11-g.turn);for(const x of q.units)n+=(x.pow+(C[x.c].pb?6:0)+x.hp*.8)*(x.z=='C'?.32:C[x.c].nk.Burnout?.3:.62)+(C[x.c].rv&&(x.age||0)<C[x.c].nk.Ripen&&x.z!='C'?C[x.c].rv*(1+(x.age||0)*.35):0)+(C[x.c].uq?4:0)-(x.fz?2:0);return n};return v(g.p[p])-v(g.p[foe(p)])}
// spare supply is never wasted: raise a levy early, scout, or refit the card furthest out of reach
function think(g,p,lvl,r=Math.random){const pl=plan_(g,p,lvl,r);if(!lvl)return pl;const q=g.p[p],lf=()=>q.sup-spent(g,p,pl),ad=a=>{if(!legal(g,p,pl,a))pl.push(a)};if(!q.units.some(x=>x.c=='nt3'&&x.z!='C')){if(g.turn<8&&lf()>=LEVY)ad({t:'levy'});if(q.hand.length<8&&cr(g,p)!='T')ad({t:'draw'});const h=q.hand.filter(h=>!pl.some(a=>a.i==h.i)&&C[h.c].cost>q.sup+2).sort((a,b)=>C[b.c].cost-C[a.c].cost)[0];if(h)ad({t:'swap',i:h.i})}return pl}
function plan_(g,p,lvl,r){g={...g,rng:Math.floor(r()*2**31)};// it does not get to see how the dice will fall
 const N=[16,45,150,420][lvl],M=[1,3,5,7][lvl];const e=foe(p);const opp=[[]];for(let i=1;i<=M;i++)opp.push(sample(g,e,r,false,[.75,.3,.55,.9,.15,.6,.45][i-1]));// Warlord and Eclipse picture your strongest visible replies, not random ones
 if(lvl>1){const mine=[[],sample(g,p,r,true,.6),sample(g,p,r,true,.3)],K=lvl>2?70:36,c=[];for(let i=0;i<K;i++){const o=sample(g,e,r,false,.1+.8*r());let v=0;for(const m of mine){const pp=[];pp[e]=o;pp[p]=m;v+=worth(resolve(g,pp),e)}c.push([v,o])}c.sort((a,b)=>b[0]-a[0]);opp.length=0;for(let i=0;i<M;i++)opp.push(c[Math.floor(i*2.4)][1]);opp.push([])}
 let best=[],bs=-1e9;const all=[];for(let i=0;i<N;i++){const pl=i?sample(g,p,r,true,.15+.75*r()):[];let sum=0,mn=1e9;for(const o of opp){const pp=[];pp[p]=pl;pp[e]=o;const v=worth(resolve(g,pp),p);sum+=v;mn=Math.min(mn,v)}const s=sum/opp.length+(lvl>1?.3:.35)*mn;all.push([s,pl]);if(s>bs){bs=s;best=pl}}if(lvl>1){ // polish the best few by changing one thing at a time
  all.sort((x,y)=>y[0]-x[0]);const score=pl=>{let sum=0,mn=1e9;for(const o of opp){const pp=[];pp[p]=pl;pp[e]=o;const v=worth(resolve(g,pp),p);sum+=v;mn=Math.min(mn,v)}return sum/opp.length+.3*mn};
  const fin=[];for(const[,b0]of all.slice(0,lvl>2?4:2)){let cur=b0,cs=score(cur);for(let k=0;k<(lvl>2?70:24);k++){const m=cur.slice();if(m.length&&r()<.6)m.splice(Math.floor(r()*m.length),1);for(const a of sample(g,p,r,true,r()))if(r()<.5&&!legal(g,p,m,a))m.push(a);const v=score(m);if(v>cs){cs=v;cur=m}}fin.push(cur);if(cs>bs){bs=cs;best=cur}}
  if(lvl>2){ // Eclipse checks its finalists again, against replies it did not plan for
   for(const x of all.slice(4,8))fin.push(x[1]);const c=[];for(let i=0;i<40;i++){const o=sample(g,e,r,false,.1+.8*r());let v=0;for(const m of fin.slice(0,3)){const pp=[];pp[e]=o;pp[p]=m;v+=worth(resolve(g,pp),e)}c.push([v,o])}c.sort((a,b)=>b[0]-a[0]);const o2=opp.slice();for(let i=0;i<9;i++)o2.push(c[i*2][1]);bs=-1e9;for(const pl of fin){let sum=0,mn=1e9;for(const o of o2){const pp=[];pp[p]=pl;pp[e]=o;const v=worth(resolve(g,pp),p);sum+=v;mn=Math.min(mn,v)}const v=sum/o2.length+.3*mn;if(v>bs){bs=v;best=pl}}}
  return best}
 if(!lvl){all.sort((x,y)=>y[0]-x[0]);return all[Math.floor(r()*r()*all.length*.7)][1]}return best}
// opening hand: swap any cards once, before the first plan
function redraw(g0,p,ids){const g=clone(g0),q=g.p[p],out=q.hand.filter(h=>ids.includes(h.i));q.hand=q.hand.filter(h=>!ids.includes(h.i));out.forEach(h=>q.deck.unshift(h.c+(h.f?'*':'')));draw(g,p,out.length);return g}
// two peoples in one deck: two captains of a, one of b
function hybrid(a,b,r=Math.random){const pick=l=>l.splice(Math.floor(r()*l.length),1)[0],pr=LIST.filter(c=>c.f2&&[a,b].includes(c.f)&&[a,b].includes(c.f2)),mix=pr.find(c=>!c.uq&&c.k=='u'&&c.pu==1),lead=pr.find(c=>c.uq&&c.f==a),U=(f,m)=>LIST.filter(c=>c.f==f&&!c.f2&&c.k=='u'&&c.cost>=2&&c.cost<=m&&!c.uq).map(c=>c.id),ua=U(a,4),caps=[lead?lead.id:pick(ua),pick(ua),pick(U(b,4))],cards=pr.filter(c=>c!=lead&&allowed(caps,c)).flatMap(c=>[c.id,c.id,c.id]);const A=LIST.filter(c=>c.f==a&&!c.f2&&c.pu<=2).flatMap(c=>Array(c.pu>1?1:2).fill(c.id)),B=LIST.filter(c=>c.f==b&&!c.f2&&c.pu==1).flatMap(c=>[c.id,c.id]),X=['x1','x3','x22','x2','x4','x5','x6'];while(cards.length<18&&A.length)cards.push(pick(A));while(cards.length<26&&B.length)cards.push(pick(B));while(cards.length<30)cards.push(X.length?pick(X):'x1');return{name:FAC[a].n+' and '+FAC[b].n,caps,cards}}
// ---- decks
function purity(caps){const m={};caps.forEach(c=>{c=c.replace('*','');for(const f of[C[c].f,C[c].f2])if(f&&f!='X')m[f]=(m[f]||0)+1});return m}
const allowed=(caps,c)=>{const m=purity(caps);return Object.entries(c.rq).every(([f,n])=>(m[f]||0)>=n)};
const capOk=c=>c.k=='u'&&!c.tok&&(c.cost<6||!!c.uq);
function check(d){const e=[];if(d.caps.length!=3)e.push('Choose three captains.');else if(new Set(d.caps.map(c=>c.replace('*',''))).size<3)e.push('Your three captains must be different cards.');if(d.caps.some(c=>!capOk(C[c.replace('*','')])))e.push('Only Leaders can be captains at cost 6 or more.');if(d.cards.length!=30)e.push(`${d.cards.length} of 30 cards.`);if(d.cards.some(c=>!allowed(d.caps,C[c])))e.push('Some cards need captains you do not have.');return e}
const D=(name,caps,s)=>({name,caps:caps.split(' '),cards:s.split(' ').flatMap(t=>t.includes(':')?Array(+t.split(':')[1]).fill(t.split(':')[0]):Array(+t[2]).fill(t.slice(0,2)))});
const DECKS=[D('Noon Court: White Heat','n3 n4 n6','n13 n23 n33 n42 n52 n92 n28:2 n30:3 n25:1 x13 x33 x42 x61'),
D('Rime Choir: Slow Hymn','r2 r4 r6','r13 r22 r33 r42 r53 r73 r82 r93 x12 x22 x32 x53'),
D('Tidewrights: High Water','t3 t4 t6','t13 t23 t32 t42 t52 t71 t28:3 t92 x12 x22 x33 x53 x62'),
D('Hollow Orchard: Deep Root','o3 o2 o6','o13 o23 o32 o43 o52 o73 o82 o93 o25:2 x22 x33 x42'),
D('Kiteborn: Storm Season','k3 k4 k6','k13 k23 k33 k42 k53 k73 k82 k93 x12 x32 x42 x62'),
D('Ossuary Bank: Past Due','b2 b4 b6','b13 b23 b33 b42 b52 b71 b83 b92 b25:3 b22:3 b26:2 x43'),
D('Noon Court: Glass Parade','n21 n25 n32','n20:2 n22:3 n23:3 n3:2 n28:2 n30:2 n33:3 n34:2 n36:1 n12 n31:1 n52 x25:2 x43'),
D('Rime Choir: Hold Still','r20 r26 r31','r20:3 r22:2 r25:3 r29:2 r28:3 r26:2 r33:3 r42 r33 r72 r82 r36:2 r51'),
D('Tidewrights: Second Shift','t21 t22 t31','t20:2 t21:2 t22:3 t23:3 t25:2 t27:2 t28:2 t29:2 t30:2 t33:2 t32:1 t36:2 t42 x23'),
D('Hollow Orchard: Small Things','o2 o27 o31','o20:3 o24:2 o23:3 o25:3 o26:2 o27:2 o28:2 o30:3 o34:3 o72 o92 x33'),
D('Kiteborn: West Wind','k21 k25 k31','k20:3 k21:3 k22:2 k25:2 k26:2 k27:3 k28:2 k29:2 k32:2 k33:2 k34:2 k36:1 k42 x25:2'),
D('Ossuary Bank: Hostile Terms','b22 b26 b31','b13 b22:3 b24:3 b25:3 b27:3 b28:2 b29:2 b33 b32:2 b71 b36:1 b81 b42 b51')];
R.DL={RULES:2,FAC,KW,C,LIST,ZN,newGame,resolve,legal,cost,spent,think,purity,allowed,check,DECKS,pw,arm,has,unit,handC,clone,zoneAfter,sample,redraw,hybrid,CREED,creed,cc,swift,LEVY,LVMAX,lead,capOk};
})(typeof window=='undefined'?globalThis:window);
