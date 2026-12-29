import json,sys,collections as K,math,glob
import numpy as np
tag,mode=sys.argv[1:3];full=len(sys.argv)>3
import os
D=os.environ.get('SIM','/tmp/ft-sim')
G=[json.loads(l) for f in glob.glob(f'{D}/{tag}.{mode}.*.jsonl') for l in open(f)]
n=len(G);dec=[g for g in G if g['o'] in(0,1)]
print(tag,mode,'games',n,'undecided/draw',n-len(dec),'| turns mean %.1f p10 %d p50 %d p90 %d'%((np.mean([g['t'] for g in G]),)+tuple(np.percentile([g['t'] for g in G],[10,50,90]))),'| ends',dict(K.Counter(g['how'] for g in G)),'| 1st-prio win %.1f%%'%(100*np.mean([g['o']==g['first'] for g in dec])),'| lead swaps %.2f'%np.mean([g['flips'] for g in G]))
A=K.Counter()
for g in G:A.update(g['act'])
T=sum(g['t']-1 for g in G)*2;print('actions/player-turn',{k:round(v/T,2) for k,v in A.items()})
W=K.defaultdict(lambda:[0,0,0]);
names=['N heat','R hymn','T high','O deep','K storm','B past','N glass','R still','T shift','O small','K west','B terms']
for g in G:
  for p,k in((0,g['a']),(1,g['b'])):
    w=W[k];w[1]+=1;w[0]+=1 if g['o']==p else .5 if g['o'] not in(0,1) else 0;w[2]+=g['o']==p and g['how']=='res'
print('  '.join(f"{names[k] if mode=='pre' else k}:{100*w[0]/w[1]:.0f}%({w[1]},r{100*w[2]/max(1,w[0]):.0f})" for k,w in sorted(W.items(),key=lambda x:-x[1][0]/x[1][1])))
print('sd of deck winrates %.1f'%np.std([100*w[0]/w[1] for w in W.values()]))
if mode=='pre' and full:
  M=K.defaultdict(lambda:[0,0])
  for g in dec:M[g['a'],g['b']][0]+=g['o']==0;M[g['a'],g['b']][1]+=1;M[g['b'],g['a']][0]+=g['o']==1;M[g['b'],g['a']][1]+=1
  print('\n'.join(names[i].ljust(8)+' '.join('%4d'%(100*M[i,j][0]/M[i,j][1]) if M[i,j][1] else '   .' for j in range(12)) for i in range(12)))
if mode=='rnd':
  # card effect: win rate when PLAYED vs merely seen is biased by game length, so ridge-logit on deck contents + creed
  ids=sorted({c for g in G for d in g['cards'] for c in d}|{'cap:'+c for g in G for d in g['caps'] for c in d});ks=sorted(W);ix={c:i for i,c in enumerate(ids+['k:'+k for k in ks])}
  X=np.zeros((len(dec),len(ix)),np.float32);y=np.array([g['o']==0 for g in dec],float)
  for r,g in enumerate(dec):
    for p,sg in((0,1),(1,-1)):
      for c in g['cards'][p]:X[r,ix[c]]+=sg
      for c in g['caps'][p]:X[r,ix['cap:'+c]]+=sg
      X[r,ix['k:'+(g['a'] if p==0 else g['b'])]]+=sg
  b=np.zeros(X.shape[1]);lam=6.
  for _ in range(12):
    q=1/(1+np.exp(-X@b));H=X.T@(X*(q*(1-q))[:,None])+lam*np.eye(len(b));b+=np.linalg.solve(H,X.T@(y-q)-lam*b)
  se=np.sqrt(np.diag(np.linalg.inv(H)));eff=25*b
  cs=[(eff[ix[c]],25*se[ix[c]],c) for c in ids];S=K.Counter();Pl=K.Counter()
  WR=K.defaultdict(lambda:[0,0])
  for g in dec:
    for p in(0,1):
      for c,v in g['seen'][p].items():
        S[c]+=1
        WR[c][1]+=1;WR[c][0]+=(g['o']==p)
        if v==2:Pl[c]+=1
  json.dump({c:[e,s,S[c],Pl[c]/max(1,S[c]),WR[c][0]/max(1,WR[c][1])] for e,s,c in cs},open(f'{D}/{tag}.cards.json','w'))
  main=[x for x in cs if not x[2].startswith('cap:')];main.sort(reverse=True)
  f=lambda x:f"{x[2]} {x[0]:+.1f}±{x[1]:.1f} gih{100*WR[x[2]][0]/max(1,WR[x[2]][1]):.0f} pl{100*Pl[x[2]]/max(1,S[x[2]]):.0f}"
  print('TOP per-copy %pts:',' | '.join(map(f,main[:28])));print('BOTTOM:',' | '.join(map(f,main[-28:])))
  cp=sorted([x for x in cs if x[2].startswith('cap:')],reverse=True);print('CAPS top',' '.join(f'{x[2][4:]} {x[0]:+.1f}' for x in cp[:14]),'| bottom',' '.join(f'{x[2][4:]} {x[0]:+.1f}' for x in cp[-14:]))
  print('sd card effect %.2f'%np.std([x[0] for x in main]))
