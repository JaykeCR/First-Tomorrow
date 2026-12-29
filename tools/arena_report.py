# Reads the output of arena.js. python3 arena_report.py jobs.json out1.jsonl [out2.jsonl ...]
import json,sys,collections as K,math
import numpy as np
J=json.load(open(sys.argv[1]));G=[json.loads(l) for f in sys.argv[2:] for l in open(f) if l.strip().endswith('}')]
nm=lambda i:J[i[0]][i[1]]['name'] if isinstance(i,tuple) else i
dec=[g for g in G if g['w']!=.5];se=lambda p,n:100*math.sqrt(max(p*(1-p),.01)/max(n,1))
print(len(G),'games | turns %.1f (p10 %d, p90 %d)'%((np.mean([g['t'] for g in G]),)+tuple(np.percentile([g['t'] for g in G],[10,90]))),'| ends',dict(K.Counter(g['how'] for g in G)),'| first-priority wins %.1f%%'%(100*np.mean([(g['w']==0)==(g['first']==0) for g in dec])),'| lead changes %.2f'%np.mean([g['fl'] for g in G]))
W=K.defaultdict(lambda:[0,0,0,0]);M=K.defaultdict(lambda:[0,0])
for g in G:
  a,b=J[g['x']]['a']['name'],J[g['x']]['b']['name']
  for me,ot,win in((a,b,1-g['w']),(b,a,g['w'])):
    w=W[me];w[0]+=win;w[1]+=1;w[2]+=win==1 and g['how']!='bast';M[me,ot][0]+=win;M[me,ot][1]+=1;w[3]+=g['t']
o=sorted(W,key=lambda k:-W[k][0]/W[k][1])
for k in o:
  w=W[k];print('%-34s %5.1f%% ±%.1f  n=%d  by resolve %d%%  turns %.1f'%(k,100*w[0]/w[1],se(w[0]/w[1],w[1]),w[1],100*w[2]/max(1,w[0]),w[3]/w[1]))
if len(o)<=14:
  print('\nrow beats column, %');print(' '*20+' '.join('%4s'%k.split(':')[-1].strip()[:4] for k in o))
  for a in o:print('%-20s'%a.split(':')[-1].strip()[:19]+' '.join('%4d'%(100*M[a,b][0]/M[a,b][1]) if M[a,b][1] else '   .' for b in o))
A=[K.Counter(),K.Counter()]
for g in G:
  for p in(0,1):A[p].update(g['act'][p])
T=sum(g['t'] for g in G);print('\nper player-turn',{k:round((A[0][k]+A[1][k])/2/T,2) for k in A[0]})
# levies: win rate by number raised
L=K.defaultdict(lambda:[0,0])
for g in dec:
  for p in(0,1):n=g['act'][p].get('levy',0);L[n][0]+=g['w']==p;L[n][1]+=1
print('win rate by levies raised',{n:f'{100*v[0]/v[1]:.0f}% ({v[1]})' for n,v in sorted(L.items())})
