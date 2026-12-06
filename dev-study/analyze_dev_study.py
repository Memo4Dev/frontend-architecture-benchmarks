"""Developer study analysis (RQ2). Paired within-subjects design.
Input CSV columns: participant,order,scenario,condition,time_min,correct
  condition: manual | ai_ui     order: manual_first | ai_first     correct: 1/0
Usage: python analyze_dev_study.py dev_study_data.csv
Reports per scenario: median [IQR], mean ± SD, time saved %, Wilcoxon signed-rank (exact when n<=25),
matched-pairs rank-biserial r, Holm-adjusted p across scenarios, plus an order-effect check."""
import sys, numpy as np, pandas as pd
from scipy import stats
df = pd.read_csv(sys.argv[1])
df = df[df.correct == 1]  # timing stops only on a correct answer; incorrect/abandoned trials are reported separately
rows = []
for sc, g in df.groupby('scenario'):
    w = g.pivot_table(index='participant', columns='condition', values='time_min').dropna()
    m, a = w['manual'].values, w['ai_ui'].values; d = m - a; n = len(d)
    res = stats.wilcoxon(m, a, alternative='two-sided', method='exact' if n <= 25 else 'approx')
    nz = d[d != 0]; ranks = stats.rankdata(np.abs(nz))
    r_rb = (ranks[nz > 0].sum() - ranks[nz < 0].sum()) / ranks.sum()
    rows.append(dict(scenario=sc, n=n, manual_median=np.median(m), manual_iqr=f'{np.percentile(m,25):.2f}-{np.percentile(m,75):.2f}',
                     ai_median=np.median(a), ai_iqr=f'{np.percentile(a,25):.2f}-{np.percentile(a,75):.2f}',
                     manual_mean=m.mean(), manual_sd=m.std(ddof=1), ai_mean=a.mean(), ai_sd=a.std(ddof=1),
                     time_saved_pct_median=(1 - np.median(a) / np.median(m)) * 100, W=res.statistic, p=res.pvalue, r_rank_biserial=r_rb))
out = pd.DataFrame(rows).sort_values('p'); k = len(out)
out['p_holm'] = np.minimum(1, np.maximum.accumulate((k - np.arange(k)) * out.p.values)); out = out.sort_values('scenario')
print(out.round(3).to_string(index=False)); out.to_csv('dev_study_results.csv', index=False)
# Order (learning) effect: compare paired differences between the two counterbalanced groups
diff = df.pivot_table(index=['participant', 'order', 'scenario'], columns='condition', values='time_min').dropna()
diff['d'] = diff['manual'] - diff['ai_ui']; dd = diff.reset_index()
if dd.order.nunique() == 2:
    g1, g2 = [x.d.values for _, x in dd.groupby('order')]
    print('\nOrder effect (Mann-Whitney on manual-minus-AI differences):', stats.mannwhitneyu(g1, g2))
