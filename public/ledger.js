// The ledger. Each entry reads a counter in the save, or a function of the save, and pays out in steps.
// Rewards: a number is marks, 'p' a pack, 'f' a foil of a card you own, 'T:...' a title.
const LQ=[];{const add=(cat,id,t,d,k,...tiers)=>LQ.push({cat,id,t,d,k,tiers});const F6='NRTOKB'.split(''),nF=k=>DL.FAC[k].n;
add('Battles','win','Still on the Line','Win {n} battles','wins',[1,50],[10,150],[25,'p'],[60,'f'],[150,'T:Keeper of the Line']);
add('Battles','play','Another long dusk','Finish {n} battles','played',[5,60],[25,150],[75,'p'],[200,'f']);
add('Battles','t0','Drill yard','Beat {n} Recruits','win0',[3,40],[15,120],[40,'p']);
add('Battles','t1','Worth a salute','Beat {n} Captains','win1',[3,80],[15,200],[40,'p'],[100,'f']);
add('Battles','t2','They wrote songs about him','Beat {n} Warlords','win2',[1,100],[8,250],[25,'p'],[60,'f']);
add('Battles','t3','Blot out the sun','Beat {n} Eclipses','win3',[1,200],[5,'p'],[15,'f'],[40,'T:Eclipse-Breaker']);
add('Battles','str','No retreat','Win {n} battles in a row','M_streak',[3,100],[5,'p'],[8,'f'],[12,'T:The Unmoved']);
add('Battles','los','The dead keep count','Lose {n} battles and come back','loss',[1,40],[10,120],[40,'p']);
add('Battles','gau','Forty miles on foot','Win {n} battles in the Long March','march',[3,100],[12,'p'],[30,'f'],[60,'T:Marcher']);
add('Battles','gaw','All the way around','Finish the Long March {n} time(s)','marchw',[1,'f'],[5,'T:Around the World']);
add('Battles','sto','Six sides of one spring','Win {n} campaign chapters',S=>Object.values(S.won).reduce((a,b)=>a+b,0),[3,80],[10,'p'],[20,'f'],[30,'T:The Whole Story']);
const PN={N:['Daylight robbery','A window for every war'],R:['Hold that note','Four hundred and one voices'],T:['Preventive maintenance','Correctly missed'],O:['Good soil','All their birthdays'],K:['West wind','Another square on the sail'],B:['Compound interest','Withdrawals only']};
for(const k of F6){add('Peoples','pf'+k,PN[k][0],`Play {n} ${nF(k)} cards`,'pf_'+k,[20,60],[100,180],[300,'p'],[800,'f']);add('Peoples','wf'+k,PN[k][1],`Win {n} battles with two or more ${nF(k)} captains`,'wf_'+k,[3,100],[12,'p'],[30,'f'],[75,`T:Voice of the ${nF(k)}`]);add('Peoples','cf'+k,`The ${nF(k)} shelf`,`Find {n} different ${nF(k)} cards`,S=>DL.LIST.filter(c=>c.f==k&&S.own[c.id]).length,[8,80],[16,'p'],[27,'f'])}
add('Combat','dmg','Brick by brick','Deal {n} damage to enemy bastions','dmg',[200,60],[1000,150],[4000,'p'],[15000,'f']);
add('Combat','res','Break the heart first','Make enemies lose {n} resolve','resd',[150,60],[800,150],[3000,'p'],[12000,'f']);
add('Combat','kil','Empty chairs','Destroy {n} enemy units','kills',[20,60],[120,180],[500,'p'],[2000,'f']);
add('Combat','los','Names for the window','Lose {n} of your own units','lost',[20,60],[150,180],[700,'p']);
add('Combat','hit','One good swing','Hit for {n} in a single strike','M_hit',[12,60],[20,150],[28,'p'],[36,'f']);
add('Combat','trn','What a morning','Deal {n} bastion damage in one turn','M_turn',[20,80],[35,200],[50,'f']);
add('Combat','grd','Not one step','Meet {n} raiders with your guards','met',[20,60],[120,180],[500,'p']);
add('Combat','hld','The wall held','Take no bastion damage in {n} turns','held',[10,60],[60,180],[250,'p']);
add('Combat','mis','He was never there','Have {n} enemy orders find nothing','dodge',[1,60],[10,180],[40,'p']);
add('Combat','mov','Feet first','Give {n} movement orders','moves',[30,60],[250,180],[1000,'p']);
add('Craft','uni','Muster','Deploy {n} units','units',[25,60],[200,180],[900,'p'],[3000,'f']);
add('Craft','cap','Lead from the front','Send {n} captains into the field','caps',[10,60],[60,180],[250,'p']);
add('Craft','ord','In writing','Give {n} orders','orders',[15,60],[120,180],[500,'p']);
add('Craft','sit','Somewhere to stand','Raise {n} sites','sites',[5,60],[40,180],[150,'p']);
add('Craft','abi','Special training','Use {n} unit abilities','abil',[8,60],[60,180],[250,'p']);
add('Craft','big','Something enormous','Deploy {n} units that cost 6 or more','big',[3,80],[25,'p'],[100,'f']);
add('Craft','chi','Cold hands','Chill {n} enemy units','chills',[8,60],[50,180],[200,'p']);
add('Craft','buf','Well fed','Strengthen your units {n} times','buffs',[15,60],[120,180],[500,'p']);
add('Craft','alo','Nothing under them','Deploy {n} Aloft units','k_Aloft',[8,60],[50,180],[200,'p']);
add('Craft','bul','Built to be hit','Deploy {n} Bulwark units','k_Bulwark',[5,60],[30,180],[120,'p']);
add('Craft','bre','Straight through','Deploy {n} Breach units','k_Breach',[5,60],[40,180],[150,'p']);
add('Craft','sco','Slow burn','Deploy {n} Scorch units','k_Scorch',[5,60],[40,180],[150,'p']);add('Craft','hus','Say nothing','Deploy {n} Hush units','k_Hush',[5,60],[40,180],[150,'p']);add('Craft','sal','Nothing wasted','Deploy {n} Salvage units','k_Salvage',[5,60],[40,180],[150,'p']);add('Craft','blo','Give it a week','Deploy {n} Bloom units','k_Bloom',[5,60],[40,180],[150,'p']);add('Craft','div','Straight down','Deploy {n} Dive units','k_Dive',[5,60],[40,180],[150,'p']);add('Craft','tol','Final account','Deploy {n} Toll units','k_Toll',[5,60],[40,180],[150,'p']);add('Craft','swi','Already gone','Deploy {n} Swift units','k_Swift',[5,60],[40,180],[150,'p']);
add('Collection','all','A museum of one war','Find {n} different cards',S=>DL.LIST.filter(c=>S.own[c.id]).length,[40,80],[80,'p'],[130,'f'],[180,'T:The Archivist']);
add('Collection','foi','It caught the light','Own {n} different foils',S=>Object.values(S.foil).filter(Boolean).length,[1,80],[12,'p'],[50,'f'],[120,'T:Gilded']);
add('Collection','mkf','Gold leaf','Turn {n} cards into foils yourself','foiled',[1,80],[10,'p'],[40,'f']);
add('Collection','pls','Dressed for the occasion','Play {n} foil cards','foilp',[5,80],[60,'p'],[250,'f']);
add('Collection','pac','Smell of fresh ink','Open {n} packs','packs',[1,40],[10,150],[40,'f']);
add('Collection','dks','Drawer of bad ideas','Keep {n} decks at once',S=>S.decks.length,[2,60],[4,'p']);
add('Collection','lea','A table for thirteen','Own {n} different leaders',S=>DL.LIST.filter(c=>c.uq&&S.own[c.id]).length,[2,100],[6,'p'],[13,'f']);
add('Collection','day','The lamp is lit','Play on {n} different days','days',[2,60],[7,'p'],[30,'f'],[100,'T:Lamplighter']);}
// feats: done in one battle you win. Each test gets (battle counters, you, them, info)
const FEATS=[['clean','Not a scratch','Win with your bastion at full',(s,m)=>m.bast>=m.mb,'p'],['thread','By one brick','Win with 10 bastion or less',(s,m)=>m.bast<=10,150],['heart','Running on spite','Win with 10 resolve or less',(s,m)=>m.res<=10,150],['fast','Home by supper','Win by turn 6',(s,m,e,i)=>i.turn<=6,'p'],['slow','Until the lamps go out','Win on turn 14 or later',(s,m,e,i)=>i.turn>=14,150],['rout','They simply left','Win by breaking resolve, not the bastion',(s,m,e)=>e.res<=0&&e.bast>0,120],['noord','Not a word','Win without giving an order card',s=>!s.orders,120],['nolos','Everybody goes home','Win without losing a unit',s=>!s.lost,'f'],['nokil','Mostly paperwork','Win without destroying a unit',s=>!s.kills,150],['cap3','All hands','Win with all three captains in the field',(s,m)=>m.units.filter(u=>u.cap&&u.z!='C').length==3,150],['capn','They also serve','Win without sending out a captain',s=>!s.caps,150],['site3','Property developer','Win with three sites standing',(s,m)=>m.sites.length==3,150],['wide','Standing room only','Win with 8 units in the field',(s,m)=>m.units.filter(u=>u.z!='C').length>=8,'p'],['alone','One was enough','Win with exactly one unit in the field',(s,m)=>m.units.filter(u=>u.z!='C').length==1,150],['hit30','The gate is over there now','Strike for 30 or more and win',s=>s.M_hit>=30,'f'],['kill12','Twelve empty chairs','Destroy 12 units and win',s=>s.kills>=12,'p'],['turn40','What was that noise','Deal 40 bastion damage in one turn and win',s=>s.M_turn>=40,'f'],['dodge3','Somewhere else entirely','Have 3 enemy orders find nothing, and win',s=>s.dodge>=3,'p'],['chill8','Everyone stand still','Chill 8 units and win',s=>s.chills>=8,150],['foil6','Best clothes','Play 6 foils and win',s=>s.foilp>=6,150],['deck0','Read to the last page','Win with no cards left in your deck',(s,m)=>!m.deck.length,200],['mirror','Family argument','Win against your own people',(s,m,e,i)=>i.me==i.foe,100],['ecl','Noon at midnight','Beat an Eclipse without dropping below 50 bastion',(s,m,e,i)=>i.lv==3&&m.bast>=50,'f'],['late','Four in the morning','Win a battle between 3 and 5 in the morning',()=>[3,4].includes(new Date().getHours()),150]];
const DAILY=[['wins',2,'Win 2 battles',70],['played',3,'Finish 3 battles',60],['units',12,'Deploy 12 units',50],['orders',6,'Give 6 orders',50],['dmg',120,'Deal 120 damage to bastions',60],['resd',80,'Make enemies lose 80 resolve',60],['kills',10,'Destroy 10 units',55],['win1',1,'Beat a Captain',60],['win2',1,'Beat a Warlord',100],['caps',4,'Send out 4 captains',50],['sites',2,'Raise 2 sites',50],['met',10,'Meet 10 raiders',55],['moves',15,'Give 15 movement orders',45],['big',2,'Deploy 2 units that cost 6 or more',60],['march',2,'Win 2 battles in the Long March',90],['packs',1,'Open a pack',40],...'NRTOKB'.split('').map(k=>['pf_'+k,8,`Play 8 ${DL.FAC[k].n} cards`,60])];
const WEEKLY=[['wins',12,'Win 12 battles','p'],['dmg',900,'Deal 900 damage to bastions','p'],['win1',6,'Beat 6 Captains','p'],['win2',4,'Beat 4 Warlords','f'],['win3',1,'Beat an Eclipse','f'],['kills',70,'Destroy 70 units','p'],['units',80,'Deploy 80 units','p'],['march',6,'Win 6 battles in the Long March','f'],['orders',40,'Give 40 orders','p'],['played',18,'Finish 18 battles','p']];
const RANKS=['Straggler','Watcher','Lineman','Sergeant','Captain','Marshal','Warden','Dusklord'],rankNeed=n=>90+n*22,rankAt=x=>{let n=0;while(n<50&&x>=rankNeed(n))x-=rankNeed(n++);return[n,x,rankNeed(n)]},rankPay=n=>n%10==0?'f':n%4==0?'p':50+n*5;
