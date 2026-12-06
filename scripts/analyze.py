"""Statistics, tables and figures for the cold-load benchmark. Usage: python analyze.py results_dir out_dir"""
import json, sys, os, itertools
import numpy as np, pandas as pd
from scipy import stats
import matplotlib; matplotlib.use('Agg'); import matplotlib.pyplot as plt

RES, OUT = sys.argv[1], sys.argv[2]; os.makedirs(OUT, exist_ok=True)
rows = []
for prof in ['desktop', 'mobile']:
    p = os.path.join(RES, f'{prof}.jsonl')
    if os.path.exists(p): rows += [json.loads(l) for l in open(p)]
df = pd.DataFrame(rows)
failed = df[~df.ok]; df = df[df.ok].copy()
SPECS = ['g5', 's8', 'g15', 'g30']
SPEC_LABEL = {'g5': 'GitHub subset (4.8 MB)', 's8': 'Stripe (7.9 MB)', 'g15': 'GitHub full (13.9 MB)', 'g30': 'GitHub ×2 (26.9 MB)'}
VARS = ['naive', 'virtual', 'serverindex', 'nextssr']
VAR_LABEL = {'naive': 'A: CSR SPA (no virtualization)', 'virtual': 'B: CSR SPA + virtualization',
             'serverindex': 'C: CSR + virtualization + server-side parsing', 'nextssr': 'D: Proposed (Next.js SSR + virtualization)'}
METRICS = {'fcp': 'FCP (ms)', 'lcp': 'LCP (ms)', 'listReady': 'Time to endpoint list (ms)', 'tbt': 'TBT (ms)',
           'inp': 'INP (ms)', 'heapMB': 'JS heap after GC (MB)', 'domNodes': 'DOM nodes', 'transferKB': 'Transferred (KB)', 'ttfb': 'TTFB (ms)'}
SHORT = {'naive': 'A: CSR SPA', 'virtual': 'B: CSR + virtualization', 'serverindex': 'C: CSR + virt. + server-side parsing', 'nextssr': 'D: Proposed (Next.js SSR + virt.)'}
COLORS = {'naive': '#257de0', 'virtual': '#f47230', 'serverindex': '#00b894', 'nextssr': '#f2a600'}

def cliffs_delta(a, b):
    a, b = np.asarray(a), np.asarray(b)
    gt = sum((x > b).sum() for x in a); lt = sum((x < b).sum() for x in a)
    return (gt - lt) / (len(a) * len(b))
def boot_ci_reduction(base, prop, n=5000, seed=1):
    rng = np.random.default_rng(seed); base, prop = np.asarray(base), np.asarray(prop)
    if np.all(base == 0): return (np.nan, np.nan)
    r = [(1 - rng.choice(prop, len(prop)).mean() / rng.choice(base, len(base)).mean()) * 100 for _ in range(n)]
    r = [x for x in r if np.isfinite(x)]
    return np.percentile(r, [2.5, 97.5])
def holm(ps):
    order = np.argsort(ps); adj = np.empty(len(ps)); m = len(ps); run = 0
    for k, i in enumerate(order): run = max(run, min(1, (m - k) * ps[i])); adj[i] = run
    return adj

# Descriptive statistics
desc = df.groupby(['profile', 'spec', 'variant'])[list(METRICS)].agg(['mean', 'std', 'median', 'count'])
desc.to_csv(f'{OUT}/descriptive_stats.csv')

# Inferential: proposed (D) vs each other variant, per profile x spec x metric; Holm within each profile x spec x metric family
tests = []
for (prof, spec), g in df.groupby(['profile', 'spec']):
    for met in METRICS:
        d = g[g.variant == 'nextssr'][met].values
        if len(d) == 0: continue
        kw = stats.kruskal(*[g[g.variant == v][met].values for v in VARS if (g.variant == v).any()])
        fam = []
        for v in ['naive', 'virtual', 'serverindex']:
            b = g[g.variant == v][met].values
            if len(b) == 0: continue
            if np.all(b == b[0]) and np.all(d == b[0]): u, p = np.nan, 1.0
            else: u, p = stats.mannwhitneyu(b, d, alternative='two-sided')
            lo, hi = boot_ci_reduction(b, d) if b.mean() > 0 else (np.nan, np.nan)
            fam.append(dict(profile=prof, spec=spec, metric=met, baseline=v, n_base=len(b), n_prop=len(d),
                            base_mean=b.mean(), base_sd=b.std(ddof=1), prop_mean=d.mean(), prop_sd=d.std(ddof=1),
                            reduction_pct=(1 - d.mean() / b.mean()) * 100 if b.mean() > 0 else np.nan, red_ci_lo=lo, red_ci_hi=hi,
                            U=u, p=p, cliffs_delta=cliffs_delta(b, d), kruskal_H=kw.statistic, kruskal_p=kw.pvalue))
        adj = holm(np.array([f['p'] for f in fam]))
        for f, a in zip(fam, adj): f['p_holm'] = a; tests.append(f)
tests = pd.DataFrame(tests); tests.to_csv(f'{OUT}/tests_proposed_vs_baselines.csv', index=False)

# Scaling factor (largest / smallest GitHub-derived spec) per variant
scal = (df[df.spec.isin(['g5', 'g30'])].groupby(['profile', 'variant', 'spec'])[['listReady', 'tbt', 'heapMB', 'lcp']].mean()
        .unstack('spec'))
scal_out = pd.DataFrame({m: scal[(m, 'g30')] / scal[(m, 'g5')] for m in ['listReady', 'lcp', 'tbt', 'heapMB']})
scal_out.to_csv(f'{OUT}/scaling_factor_g30_over_g5.csv')

# Markdown tables (mean ± SD, n)
def fmt(m, s, met):
    return f'{m:,.0f} ± {s:,.0f}' if met not in ('heapMB',) else f'{m:,.1f} ± {s:,.1f}'
md = []
for prof in ['desktop', 'mobile']:
    sub = df[df.profile == prof]
    if sub.empty: continue
    md.append(f'\n### Profile: {prof}\n')
    cols = ['fcp', 'lcp', 'listReady', 'tbt', 'inp', 'heapMB', 'domNodes', 'transferKB']
    md.append('| Spec | Variant | n | ' + ' | '.join(METRICS[c] for c in cols) + ' |')
    md.append('|' + '---|' * (len(cols) + 3))
    for spec in SPECS:
        for v in VARS:
            g = sub[(sub.spec == spec) & (sub.variant == v)]
            if g.empty: continue
            md.append(f'| {SPEC_LABEL[spec]} | {VAR_LABEL[v]} | {len(g)} | ' + ' | '.join(fmt(g[c].mean(), g[c].std(ddof=1), c) for c in cols) + ' |')
md.append('\nValues are mean ± SD over n independent cold loads (fresh browser process, cache disabled).\n')
md.append('\n### Proposed (D) vs baselines: reduction of the mean, 95% bootstrap CI, Mann-Whitney U (Holm-adjusted p), Cliff\'s δ\n')
md.append('| Profile | Spec | Metric | vs | Reduction % [95% CI] | p (Holm) | Cliff\'s δ |'); md.append('|---|---|---|---|---|---|---|')
for _, r in tests[tests.metric.isin(['lcp', 'listReady', 'tbt', 'inp', 'heapMB'])].iterrows():
    md.append(f"| {r.profile} | {SPEC_LABEL[r.spec]} | {METRICS[r.metric]} | {r.baseline} | {r.reduction_pct:.1f} [{r.red_ci_lo:.1f}, {r.red_ci_hi:.1f}] | {r.p_holm:.2g} | {r.cliffs_delta:.2f} |")
md.append('\n### Scaling factor (GitHub ×2 / GitHub subset, ratio of means)\n'); md.append(scal_out.round(2).to_markdown())
if len(failed): md.append(f'\nFailed runs: {len(failed)}\n' + failed[['profile', 'spec', 'variant', 'run', 'error']].to_markdown())
open(f'{OUT}/results_tables.md', 'w').write('\n'.join(md))

# Figures: grouped bars (mean ± SD) per metric, one panel per profile
plt.rcParams.update({'font.size': 9, 'axes.spines.top': False, 'axes.spines.right': False, 'axes.edgecolor': '#666666',
                     'axes.labelcolor': '#191919', 'xtick.color': '#666666', 'ytick.color': '#666666'})
for i, met in enumerate(['listReady', 'lcp', 'tbt', 'inp', 'heapMB']):
    profs = [p for p in ['desktop', 'mobile'] if (df.profile == p).any()]
    fig, axes = plt.subplots(1, len(profs), figsize=(max(7.0, 5.2 * len(profs)), 3.6), squeeze=False)
    for ax, prof in zip(axes[0], profs):
        sub = df[df.profile == prof]; x = np.arange(len(SPECS)); w = 0.2
        for j, v in enumerate(VARS):
            m = [sub[(sub.spec == s) & (sub.variant == v)][met].mean() for s in SPECS]
            sd = [sub[(sub.spec == s) & (sub.variant == v)][met].std(ddof=1) for s in SPECS]
            ax.bar(x + (j - 1.5) * w, m, w * 0.9, yerr=sd, color=COLORS[v], label=SHORT[v], capsize=2,
                   error_kw={'elinewidth': 0.8, 'ecolor': '#191919'}, edgecolor='white', linewidth=1)
        ax.set_xticks(x); ax.set_xticklabels([SPEC_LABEL[s].replace(' (', '\n(') for s in SPECS], fontsize=8)
        ax.set_ylabel(METRICS[met]); ax.set_title(f'{"Desktop, no throttling" if prof == "desktop" else "4× CPU slowdown, 10 Mbps / 40 ms RTT"}', fontsize=9)
        ax.yaxis.grid(True, color='#e5e5e5', linewidth=0.6); ax.set_axisbelow(True)
    handles, labels = axes[0][0].get_legend_handles_labels()
    fig.legend(handles, labels, loc='lower center', ncol=2, frameon=False, fontsize=8, bbox_to_anchor=(0.5, -0.02))
    fig.tight_layout(rect=(0, 0.12, 1, 1)); fig.savefig(f'{OUT}/fig{i + 1}_{met}.png', dpi=300); plt.close(fig)
print(open(f'{OUT}/results_tables.md').read()[:6000])
