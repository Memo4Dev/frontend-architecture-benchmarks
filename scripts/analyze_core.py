"""Statistics for the paper (core architecture framing): C vs A, C vs B, and D vs C, Holm within each profile x spec x metric family.
Usage: python analyze_core.py results/run-2 results/run-2/analysis-core/tests_core_vs_baselines.csv"""
import json,numpy as np,pandas as pd
from scipy import stats
import sys; R=sys.argv[1].rstrip('/')+'/'
df=pd.DataFrame([json.loads(l) for p in ['desktop','mobile'] for l in open(R+p+'.jsonl')]); df=df[df.ok]
def cd(a,b):
    a,b=np.asarray(a),np.asarray(b); return (sum((x>b).sum() for x in a)-sum((x<b).sum() for x in a))/(len(a)*len(b))
def boot(b,d,n=5000,seed=1):
    rng=np.random.default_rng(seed); r=[(1-rng.choice(d,len(d)).mean()/rng.choice(b,len(b)).mean())*100 for _ in range(n)]
    r=[x for x in r if np.isfinite(x)]; return np.percentile(r,[2.5,97.5])
def holm(ps):
    o=np.argsort(ps);adj=np.empty(len(ps));m=len(ps);run=0
    for k,i in enumerate(o): run=max(run,min(1,(m-k)*ps[i]));adj[i]=run
    return adj
out=[]
for (prof,spec),g in df.groupby(['profile','spec']):
    for met in ['fcp','lcp','listReady','tbt','inp','heapMB']:
        fam=[]
        for base,prop in [('naive','serverindex'),('virtual','serverindex'),('serverindex','nextssr')]:
            b=g[g.variant==base][met].values; d=g[g.variant==prop][met].values
            if np.all(b==b[0]) and np.all(d==b[0]): p=1.0
            else: p=stats.mannwhitneyu(b,d,alternative='two-sided').pvalue
            lo,hi=boot(b,d) if b.mean()>0 else (np.nan,np.nan)
            fam.append(dict(profile=prof,spec=spec,metric=met,base=base,prop=prop,base_mean=b.mean(),prop_mean=d.mean(),red=(1-d.mean()/b.mean())*100 if b.mean()>0 else np.nan,lo=lo,hi=hi,p=p,delta=cd(b,d)))
        for f,a in zip(fam,holm(np.array([f['p'] for f in fam]))): f['p_holm']=a; out.append(f)
t=pd.DataFrame(out); t.to_csv(sys.argv[2],index=False)
for (base,prop),g in t.groupby(['base','prop']):
    print('==',prop,'vs',base)
    for (prof,met),h in g.groupby(['profile','metric']):
        print(f"{prof:8}{met:10} red {h.red.min():6.1f}..{h.red.max():6.1f}  pmax {h.p_holm.max():.2g}  |d|min {h.delta.abs().min():.2f} dmin {h.delta.min():.2f} dmax {h.delta.max():.2f}")
