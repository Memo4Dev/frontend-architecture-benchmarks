
### Profile: desktop

| Spec | Variant | n | FCP (ms) | LCP (ms) | Time to endpoint list (ms) | TBT (ms) | INP (ms) | JS heap after GC (MB) | DOM nodes | Transferred (KB) |
|---|---|---|---|---|---|---|---|---|---|---|
| GitHub subset (4.8 MB) | A: CSR SPA (no virtualization) | 20 | 182 ± 37 | 438 ± 50 | 416 ± 49 | 22 ± 11 | 44 ± 4 | 7.3 ± 0.0 | 11,048 ± 0 | 368 ± 0 |
| GitHub subset (4.8 MB) | B: CSR SPA + virtualization | 20 | 188 ± 38 | 341 ± 47 | 317 ± 47 | 2 ± 4 | 24 ± 0 | 6.0 ± 0.0 | 556 ± 0 | 368 ± 0 |
| GitHub subset (4.8 MB) | C: CSR + virtualization + server-side parsing | 20 | 177 ± 27 | 231 ± 34 | 204 ± 32 | 0 ± 0 | 24 ± 0 | 2.5 ± 0.0 | 556 ± 0 | 87 ± 0 |
| GitHub subset (4.8 MB) | D: Proposed (Next.js SSR + virtualization) | 20 | 174 ± 28 | 306 ± 34 | 280 ± 33 | 0 ± 0 | 24 ± 2 | 3.0 ± 0.0 | 578 ± 0 | 129 ± 0 |
| Stripe (7.9 MB) | A: CSR SPA (no virtualization) | 20 | 192 ± 24 | 586 ± 41 | 574 ± 42 | 112 ± 22 | 42 ± 4 | 9.6 ± 0.0 | 12,187 ± 0 | 556 ± 0 |
| Stripe (7.9 MB) | B: CSR SPA + virtualization | 20 | 183 ± 35 | 506 ± 43 | 482 ± 45 | 80 ± 19 | 24 ± 0 | 8.0 ± 0.0 | 393 ± 0 | 556 ± 0 |
| Stripe (7.9 MB) | C: CSR + virtualization + server-side parsing | 20 | 176 ± 36 | 245 ± 47 | 209 ± 38 | 0 ± 0 | 32 ± 7 | 2.8 ± 0.0 | 393 ± 0 | 110 ± 0 |
| Stripe (7.9 MB) | D: Proposed (Next.js SSR + virtualization) | 20 | 204 ± 26 | 377 ± 45 | 354 ± 44 | 2 ± 6 | 24 ± 0 | 3.3 ± 0.0 | 426 ± 1 | 158 ± 0 |
| GitHub full (13.9 MB) | A: CSR SPA (no virtualization) | 20 | 180 ± 42 | 712 ± 44 | 702 ± 43 | 187 ± 32 | 84 ± 7 | 14.7 ± 0.0 | 29,352 ± 0 | 765 ± 0 |
| GitHub full (13.9 MB) | B: CSR SPA + virtualization | 20 | 191 ± 36 | 542 ± 36 | 523 ± 38 | 83 ± 14 | 24 ± 0 | 11.0 ± 0.0 | 556 ± 0 | 765 ± 0 |
| GitHub full (13.9 MB) | C: CSR + virtualization + server-side parsing | 20 | 198 ± 117 | 245 ± 107 | 218 ± 110 | 0 ± 0 | 24 ± 2 | 2.7 ± 0.0 | 556 ± 0 | 103 ± 0 |
| GitHub full (13.9 MB) | D: Proposed (Next.js SSR + virtualization) | 20 | 198 ± 35 | 345 ± 48 | 322 ± 47 | 0 ± 0 | 24 ± 0 | 3.2 ± 0.0 | 577 ± 1 | 147 ± 0 |
| GitHub ×2 (26.9 MB) | A: CSR SPA (no virtualization) | 20 | 195 ± 39 | 1,018 ± 33 | 1,004 ± 32 | 367 ± 29 | 149 ± 7 | 25.5 ± 0.0 | 58,620 ± 0 | 1,308 ± 0 |
| GitHub ×2 (26.9 MB) | B: CSR SPA + virtualization | 20 | 196 ± 41 | 673 ± 56 | 658 ± 56 | 95 ± 40 | 24 ± 0 | 18.0 ± 0.0 | 556 ± 0 | 1,308 ± 0 |
| GitHub ×2 (26.9 MB) | C: CSR + virtualization + server-side parsing | 20 | 161 ± 20 | 225 ± 21 | 199 ± 21 | 0 ± 0 | 24 ± 0 | 3.0 ± 0.0 | 556 ± 0 | 125 ± 0 |
| GitHub ×2 (26.9 MB) | D: Proposed (Next.js SSR + virtualization) | 20 | 235 ± 38 | 435 ± 45 | 413 ± 44 | 2 ± 5 | 24 ± 2 | 3.5 ± 0.0 | 577 ± 1 | 176 ± 0 |

### Profile: mobile

| Spec | Variant | n | FCP (ms) | LCP (ms) | Time to endpoint list (ms) | TBT (ms) | INP (ms) | JS heap after GC (MB) | DOM nodes | Transferred (KB) |
|---|---|---|---|---|---|---|---|---|---|---|
| GitHub subset (4.8 MB) | A: CSR SPA (no virtualization) | 20 | 533 ± 32 | 1,157 ± 58 | 1,143 ± 58 | 269 ± 26 | 137 ± 11 | 7.3 ± 0.0 | 11,048 ± 0 | 368 ± 0 |
| GitHub subset (4.8 MB) | B: CSR SPA + virtualization | 20 | 526 ± 40 | 921 ± 56 | 903 ± 56 | 81 ± 8 | 56 ± 6 | 6.0 ± 0.0 | 556 ± 0 | 368 ± 0 |
| GitHub subset (4.8 MB) | C: CSR + virtualization + server-side parsing | 20 | 494 ± 34 | 586 ± 43 | 562 ± 43 | 0 ± 1 | 57 ± 7 | 2.5 ± 0.0 | 556 ± 0 | 87 ± 0 |
| GitHub subset (4.8 MB) | D: Proposed (Next.js SSR + virtualization) | 20 | 309 ± 53 | 745 ± 37 | 730 ± 36 | 129 ± 25 | 57 ± 8 | 3.0 ± 0.0 | 578 ± 0 | 129 ± 0 |
| Stripe (7.9 MB) | A: CSR SPA (no virtualization) | 20 | 559 ± 42 | 1,591 ± 71 | 1,583 ± 74 | 538 ± 41 | 154 ± 17 | 9.6 ± 0.0 | 12,187 ± 0 | 556 ± 0 |
| Stripe (7.9 MB) | B: CSR SPA + virtualization | 20 | 552 ± 36 | 1,336 ± 58 | 1,317 ± 56 | 298 ± 16 | 56 ± 4 | 8.0 ± 0.0 | 393 ± 0 | 556 ± 0 |
| Stripe (7.9 MB) | C: CSR + virtualization + server-side parsing | 20 | 526 ± 39 | 619 ± 48 | 597 ± 51 | 2 ± 7 | 65 ± 20 | 2.8 ± 0.0 | 393 ± 0 | 110 ± 0 |
| Stripe (7.9 MB) | D: Proposed (Next.js SSR + virtualization) | 20 | 401 ± 63 | 846 ± 65 | 825 ± 63 | 122 ± 30 | 51 ± 6 | 3.4 ± 0.0 | 427 ± 0 | 158 ± 0 |
| GitHub full (13.9 MB) | A: CSR SPA (no virtualization) | 20 | 575 ± 37 | 2,193 ± 112 | 2,193 ± 110 | 912 ± 92 | 335 ± 20 | 14.7 ± 0.0 | 29,352 ± 0 | 765 ± 0 |
| GitHub full (13.9 MB) | B: CSR SPA + virtualization | 20 | 574 ± 41 | 1,569 ± 48 | 1,562 ± 48 | 300 ± 11 | 55 ± 6 | 11.0 ± 0.0 | 556 ± 0 | 765 ± 0 |
| GitHub full (13.9 MB) | C: CSR + virtualization + server-side parsing | 20 | 495 ± 38 | 591 ± 44 | 568 ± 44 | 0 ± 0 | 55 ± 5 | 2.7 ± 0.0 | 556 ± 0 | 103 ± 0 |
| GitHub full (13.9 MB) | D: Proposed (Next.js SSR + virtualization) | 20 | 381 ± 49 | 812 ± 69 | 789 ± 68 | 114 ± 27 | 59 ± 11 | 3.2 ± 0.0 | 578 ± 0 | 147 ± 0 |
| GitHub ×2 (26.9 MB) | A: CSR SPA (no virtualization) | 20 | 599 ± 47 | 3,327 ± 92 | 3,319 ± 93 | 1,544 ± 57 | 624 ± 28 | 25.4 ± 0.0 | 58,620 ± 0 | 1,308 ± 0 |
| GitHub ×2 (26.9 MB) | B: CSR SPA + virtualization | 20 | 603 ± 57 | 2,031 ± 64 | 2,007 ± 66 | 274 ± 20 | 52 ± 4 | 17.9 ± 0.0 | 556 ± 0 | 1,308 ± 0 |
| GitHub ×2 (26.9 MB) | C: CSR + virtualization + server-side parsing | 20 | 509 ± 28 | 615 ± 32 | 591 ± 33 | 0 ± 0 | 51 ± 5 | 3.0 ± 0.0 | 556 ± 0 | 125 ± 0 |
| GitHub ×2 (26.9 MB) | D: Proposed (Next.js SSR + virtualization) | 20 | 471 ± 74 | 925 ± 69 | 905 ± 68 | 109 ± 21 | 58 ± 6 | 3.5 ± 0.0 | 578 ± 0 | 176 ± 0 |

Values are mean ± SD over n independent cold loads (fresh browser process, cache disabled).


### Proposed (D) vs baselines: reduction of the mean, 95% bootstrap CI, Mann-Whitney U (Holm-adjusted p), Cliff's δ

| Profile | Spec | Metric | vs | Reduction % [95% CI] | p (Holm) | Cliff's δ |
|---|---|---|---|---|---|---|
| desktop | GitHub full (13.9 MB) | LCP (ms) | naive | 51.5 [48.3, 54.5] | 2e-07 | 1.00 |
| desktop | GitHub full (13.9 MB) | LCP (ms) | virtual | 36.2 [31.7, 40.1] | 2e-07 | 1.00 |
| desktop | GitHub full (13.9 MB) | LCP (ms) | serverindex | -41.2 [-65.6, -15.1] | 1.2e-06 | -0.90 |
| desktop | GitHub full (13.9 MB) | Time to endpoint list (ms) | naive | 54.2 [51.0, 57.0] | 2e-07 | 1.00 |
| desktop | GitHub full (13.9 MB) | Time to endpoint list (ms) | virtual | 38.4 [33.8, 42.4] | 2e-07 | 1.00 |
| desktop | GitHub full (13.9 MB) | Time to endpoint list (ms) | serverindex | -47.9 [-77.0, -17.5] | 1.2e-06 | -0.90 |
| desktop | GitHub full (13.9 MB) | TBT (ms) | naive | 100.0 [100.0, 100.0] | 2.4e-08 | 1.00 |
| desktop | GitHub full (13.9 MB) | TBT (ms) | virtual | 100.0 [100.0, 100.0] | 2.4e-08 | 1.00 |
| desktop | GitHub full (13.9 MB) | TBT (ms) | serverindex | nan [nan, nan] | 1 | 0.00 |
| desktop | GitHub full (13.9 MB) | INP (ms) | naive | 71.6 [70.6, 72.6] | 1.8e-08 | 1.00 |
| desktop | GitHub full (13.9 MB) | INP (ms) | virtual | 0.0 [0.0, 0.0] | 1 | 0.00 |
| desktop | GitHub full (13.9 MB) | INP (ms) | serverindex | 1.6 [0.0, 4.8] | 0.68 | 0.05 |
| desktop | GitHub full (13.9 MB) | JS heap after GC (MB) | naive | 78.2 [78.2, 78.2] | 2e-07 | 1.00 |
| desktop | GitHub full (13.9 MB) | JS heap after GC (MB) | virtual | 70.8 [70.8, 70.8] | 2e-07 | 1.00 |
| desktop | GitHub full (13.9 MB) | JS heap after GC (MB) | serverindex | -19.7 [-19.7, -19.6] | 2e-07 | -1.00 |
| desktop | GitHub ×2 (26.9 MB) | LCP (ms) | naive | 57.2 [55.2, 59.1] | 2e-07 | 1.00 |
| desktop | GitHub ×2 (26.9 MB) | LCP (ms) | virtual | 35.3 [31.5, 38.8] | 2e-07 | 1.00 |
| desktop | GitHub ×2 (26.9 MB) | LCP (ms) | serverindex | -93.7 [-105.7, -83.2] | 2e-07 | -1.00 |
| desktop | GitHub ×2 (26.9 MB) | Time to endpoint list (ms) | naive | 58.9 [56.8, 60.8] | 2e-07 | 1.00 |
| desktop | GitHub ×2 (26.9 MB) | Time to endpoint list (ms) | virtual | 37.3 [33.5, 40.7] | 2e-07 | 1.00 |
| desktop | GitHub ×2 (26.9 MB) | Time to endpoint list (ms) | serverindex | -107.7 [-121.5, -95.7] | 2e-07 | -1.00 |
| desktop | GitHub ×2 (26.9 MB) | TBT (ms) | naive | 99.3 [98.7, 99.8] | 8.8e-08 | 1.00 |
| desktop | GitHub ×2 (26.9 MB) | TBT (ms) | virtual | 97.4 [95.0, 99.3] | 8.8e-08 | 1.00 |
| desktop | GitHub ×2 (26.9 MB) | TBT (ms) | serverindex | nan [nan, nan] | 0.02 | -0.25 |
| desktop | GitHub ×2 (26.9 MB) | INP (ms) | naive | 83.6 [82.9, 84.1] | 2.1e-08 | 1.00 |
| desktop | GitHub ×2 (26.9 MB) | INP (ms) | virtual | -1.7 [-5.0, 0.0] | 0.68 | -0.05 |
| desktop | GitHub ×2 (26.9 MB) | INP (ms) | serverindex | -1.7 [-5.0, 0.0] | 0.68 | -0.05 |
| desktop | GitHub ×2 (26.9 MB) | JS heap after GC (MB) | naive | 86.2 [86.2, 86.2] | 1.9e-07 | 1.00 |
| desktop | GitHub ×2 (26.9 MB) | JS heap after GC (MB) | virtual | 80.5 [80.4, 80.5] | 1.9e-07 | 1.00 |
| desktop | GitHub ×2 (26.9 MB) | JS heap after GC (MB) | serverindex | -17.7 [-17.7, -17.6] | 1.9e-07 | -1.00 |
| desktop | GitHub subset (4.8 MB) | LCP (ms) | naive | 30.1 [25.3, 34.6] | 5.3e-07 | 0.97 |
| desktop | GitHub subset (4.8 MB) | LCP (ms) | virtual | 10.2 [3.3, 16.8] | 0.013 | 0.46 |
| desktop | GitHub subset (4.8 MB) | LCP (ms) | serverindex | -32.2 [-43.2, -22.4] | 2.9e-06 | -0.89 |
| desktop | GitHub subset (4.8 MB) | Time to endpoint list (ms) | naive | 32.6 [27.7, 37.2] | 3.7e-07 | 0.98 |
| desktop | GitHub subset (4.8 MB) | Time to endpoint list (ms) | virtual | 11.6 [4.3, 18.5] | 0.0084 | 0.49 |
| desktop | GitHub subset (4.8 MB) | Time to endpoint list (ms) | serverindex | -37.4 [-49.6, -26.4] | 2.4e-06 | -0.90 |
| desktop | GitHub subset (4.8 MB) | TBT (ms) | naive | 100.0 [100.0, 100.0] | 3.1e-07 | 0.90 |
| desktop | GitHub subset (4.8 MB) | TBT (ms) | virtual | 100.0 [100.0, 100.0] | 0.009 | 0.35 |
| desktop | GitHub subset (4.8 MB) | TBT (ms) | serverindex | nan [nan, nan] | 1 | 0.00 |
| desktop | GitHub subset (4.8 MB) | INP (ms) | naive | 44.5 [41.5, 47.0] | 1.9e-08 | 1.00 |
| desktop | GitHub subset (4.8 MB) | INP (ms) | virtual | -1.7 [-5.0, 0.0] | 0.68 | -0.05 |
| desktop | GitHub subset (4.8 MB) | INP (ms) | serverindex | -1.7 [-5.0, 0.0] | 0.68 | -0.05 |
| desktop | GitHub subset (4.8 MB) | JS heap after GC (MB) | naive | 58.8 [58.8, 58.8] | 1.9e-07 | 1.00 |
| desktop | GitHub subset (4.8 MB) | JS heap after GC (MB) | virtual | 49.3 [49.3, 49.3] | 1.9e-07 | 1.00 |
| desktop | GitHub subset (4.8 MB) | JS heap after GC (MB) | serverindex | -21.0 [-21.0, -21.0] | 1.9e-07 | -1.00 |
| desktop | Stripe (7.9 MB) | LCP (ms) | naive | 35.7 [31.8, 39.4] | 2e-07 | 1.00 |
| desktop | Stripe (7.9 MB) | LCP (ms) | virtual | 25.5 [20.7, 30.0] | 4.3e-07 | 0.96 |
| desktop | Stripe (7.9 MB) | LCP (ms) | serverindex | -53.9 [-69.1, -39.7] | 4.3e-07 | -0.95 |
| desktop | Stripe (7.9 MB) | Time to endpoint list (ms) | naive | 38.4 [34.5, 42.0] | 2e-07 | 1.00 |
| desktop | Stripe (7.9 MB) | Time to endpoint list (ms) | virtual | 26.6 [21.5, 31.3] | 2.6e-07 | 0.95 |
| desktop | Stripe (7.9 MB) | Time to endpoint list (ms) | serverindex | -69.0 [-85.0, -53.9] | 2e-07 | -0.99 |
| desktop | Stripe (7.9 MB) | TBT (ms) | naive | 98.0 [95.2, 99.9] | 7.3e-08 | 1.00 |
| desktop | Stripe (7.9 MB) | TBT (ms) | virtual | 97.2 [93.3, 99.9] | 7.3e-08 | 1.00 |
| desktop | Stripe (7.9 MB) | TBT (ms) | serverindex | nan [nan, nan] | 0.04 | -0.20 |
| desktop | Stripe (7.9 MB) | INP (ms) | naive | 42.9 [41.2, 45.0] | 7.7e-09 | 1.00 |
| desktop | Stripe (7.9 MB) | INP (ms) | virtual | 0.0 [0.0, 0.0] | 1 | 0.00 |
| desktop | Stripe (7.9 MB) | INP (ms) | serverindex | 24.1 [15.5, 31.0] | 0.00012 | 0.60 |
| desktop | Stripe (7.9 MB) | JS heap after GC (MB) | naive | 65.2 [65.2, 65.2] | 2e-07 | 1.00 |
| desktop | Stripe (7.9 MB) | JS heap after GC (MB) | virtual | 58.1 [58.1, 58.1] | 2e-07 | 1.00 |
| desktop | Stripe (7.9 MB) | JS heap after GC (MB) | serverindex | -21.4 [-21.5, -21.4] | 2e-07 | -1.00 |
| mobile | GitHub full (13.9 MB) | LCP (ms) | naive | 62.9 [61.3, 64.5] | 2e-07 | 1.00 |
| mobile | GitHub full (13.9 MB) | LCP (ms) | virtual | 48.2 [46.2, 50.2] | 2e-07 | 1.00 |
| mobile | GitHub full (13.9 MB) | LCP (ms) | serverindex | -37.4 [-44.2, -31.1] | 2e-07 | -1.00 |
| mobile | GitHub full (13.9 MB) | Time to endpoint list (ms) | naive | 64.0 [62.5, 65.5] | 2e-07 | 1.00 |
| mobile | GitHub full (13.9 MB) | Time to endpoint list (ms) | virtual | 49.5 [47.5, 51.4] | 2e-07 | 1.00 |
| mobile | GitHub full (13.9 MB) | Time to endpoint list (ms) | serverindex | -39.0 [-46.0, -32.4] | 2e-07 | -1.00 |
| mobile | GitHub full (13.9 MB) | TBT (ms) | naive | 87.5 [86.1, 88.8] | 1.3e-07 | 1.00 |
| mobile | GitHub full (13.9 MB) | TBT (ms) | virtual | 62.1 [58.1, 65.9] | 1.3e-07 | 1.00 |
| mobile | GitHub full (13.9 MB) | TBT (ms) | serverindex | nan [nan, nan] | 2.4e-08 | -1.00 |
| mobile | GitHub full (13.9 MB) | INP (ms) | naive | 82.3 [80.7, 83.7] | 1.7e-07 | 1.00 |
| mobile | GitHub full (13.9 MB) | INP (ms) | virtual | -7.2 [-17.9, 2.1] | 0.39 | -0.18 |
| mobile | GitHub full (13.9 MB) | INP (ms) | serverindex | -8.0 [-18.2, 0.7] | 0.39 | -0.23 |
| mobile | GitHub full (13.9 MB) | JS heap after GC (MB) | naive | 78.2 [78.1, 78.2] | 2e-07 | 1.00 |
| mobile | GitHub full (13.9 MB) | JS heap after GC (MB) | virtual | 70.7 [70.7, 70.7] | 2e-07 | 1.00 |
| mobile | GitHub full (13.9 MB) | JS heap after GC (MB) | serverindex | -19.9 [-19.9, -19.8] | 2e-07 | -1.00 |
| mobile | GitHub ×2 (26.9 MB) | LCP (ms) | naive | 72.2 [71.2, 73.1] | 2e-07 | 1.00 |
| mobile | GitHub ×2 (26.9 MB) | LCP (ms) | virtual | 54.4 [52.8, 56.0] | 2e-07 | 1.00 |
| mobile | GitHub ×2 (26.9 MB) | LCP (ms) | serverindex | -50.5 [-56.6, -44.5] | 2e-07 | -1.00 |
| mobile | GitHub ×2 (26.9 MB) | Time to endpoint list (ms) | naive | 72.7 [71.8, 73.7] | 2e-07 | 1.00 |
| mobile | GitHub ×2 (26.9 MB) | Time to endpoint list (ms) | virtual | 54.9 [53.3, 56.5] | 2e-07 | 1.00 |
| mobile | GitHub ×2 (26.9 MB) | Time to endpoint list (ms) | serverindex | -53.1 [-59.5, -46.8] | 2e-07 | -1.00 |
| mobile | GitHub ×2 (26.9 MB) | TBT (ms) | naive | 92.9 [92.4, 93.5] | 1.3e-07 | 1.00 |
| mobile | GitHub ×2 (26.9 MB) | TBT (ms) | virtual | 60.3 [56.8, 63.7] | 1.3e-07 | 1.00 |
| mobile | GitHub ×2 (26.9 MB) | TBT (ms) | serverindex | nan [nan, nan] | 2.4e-08 | -1.00 |
| mobile | GitHub ×2 (26.9 MB) | INP (ms) | naive | 90.7 [90.2, 91.1] | 1.2e-07 | 1.00 |
| mobile | GitHub ×2 (26.9 MB) | INP (ms) | virtual | -11.5 [-18.1, -5.3] | 0.0025 | -0.53 |
| mobile | GitHub ×2 (26.9 MB) | INP (ms) | serverindex | -13.3 [-20.9, -6.2] | 0.0025 | -0.54 |
| mobile | GitHub ×2 (26.9 MB) | JS heap after GC (MB) | naive | 86.2 [86.1, 86.2] | 2e-07 | 1.00 |
| mobile | GitHub ×2 (26.9 MB) | JS heap after GC (MB) | virtual | 80.3 [80.3, 80.3] | 2e-07 | 1.00 |
| mobile | GitHub ×2 (26.9 MB) | JS heap after GC (MB) | serverindex | -17.9 [-17.9, -17.8] | 2e-07 | -1.00 |
| mobile | GitHub subset (4.8 MB) | LCP (ms) | naive | 35.6 [33.7, 37.5] | 2e-07 | 1.00 |
| mobile | GitHub subset (4.8 MB) | LCP (ms) | virtual | 19.0 [16.4, 21.7] | 2e-07 | 0.99 |
| mobile | GitHub subset (4.8 MB) | LCP (ms) | serverindex | -27.3 [-32.3, -22.5] | 2e-07 | -1.00 |
| mobile | GitHub subset (4.8 MB) | Time to endpoint list (ms) | naive | 36.1 [34.2, 38.0] | 2e-07 | 1.00 |
| mobile | GitHub subset (4.8 MB) | Time to endpoint list (ms) | virtual | 19.2 [16.5, 21.9] | 2e-07 | 0.99 |
| mobile | GitHub subset (4.8 MB) | Time to endpoint list (ms) | serverindex | -29.8 [-35.1, -24.8] | 2e-07 | -1.00 |
| mobile | GitHub subset (4.8 MB) | TBT (ms) | naive | 51.9 [47.7, 56.4] | 1.4e-07 | 1.00 |
| mobile | GitHub subset (4.8 MB) | TBT (ms) | virtual | -59.3 [-73.5, -44.9] | 1.7e-06 | -0.89 |
| mobile | GitHub subset (4.8 MB) | TBT (ms) | serverindex | -42950.0 [-45983.3, -11233.3] | 3.4e-08 | -1.00 |
| mobile | GitHub subset (4.8 MB) | INP (ms) | naive | 58.2 [55.2, 61.1] | 1.5e-07 | 1.00 |
| mobile | GitHub subset (4.8 MB) | INP (ms) | virtual | -2.1 [-10.4, 5.7] | 1 | -0.07 |
| mobile | GitHub subset (4.8 MB) | INP (ms) | serverindex | 0.0 [-8.8, 8.1] | 1 | 0.01 |
| mobile | GitHub subset (4.8 MB) | JS heap after GC (MB) | naive | 58.7 [58.7, 58.7] | 2e-07 | 1.00 |
| mobile | GitHub subset (4.8 MB) | JS heap after GC (MB) | virtual | 49.2 [49.2, 49.2] | 2e-07 | 1.00 |
| mobile | GitHub subset (4.8 MB) | JS heap after GC (MB) | serverindex | -21.3 [-21.3, -21.3] | 2e-07 | -1.00 |
| mobile | Stripe (7.9 MB) | LCP (ms) | naive | 46.8 [44.8, 48.8] | 2e-07 | 1.00 |
| mobile | Stripe (7.9 MB) | LCP (ms) | virtual | 36.7 [34.3, 39.1] | 2e-07 | 1.00 |
| mobile | Stripe (7.9 MB) | LCP (ms) | serverindex | -36.8 [-43.2, -30.5] | 2e-07 | -1.00 |
| mobile | Stripe (7.9 MB) | Time to endpoint list (ms) | naive | 47.9 [45.9, 49.8] | 2e-07 | 1.00 |
| mobile | Stripe (7.9 MB) | Time to endpoint list (ms) | virtual | 37.4 [35.0, 39.7] | 2e-07 | 1.00 |
| mobile | Stripe (7.9 MB) | Time to endpoint list (ms) | serverindex | -38.2 [-44.9, -31.6] | 2e-07 | -0.99 |
| mobile | Stripe (7.9 MB) | TBT (ms) | naive | 77.4 [74.9, 79.8] | 1.4e-07 | 1.00 |
| mobile | Stripe (7.9 MB) | TBT (ms) | virtual | 59.3 [54.7, 63.6] | 1.4e-07 | 1.00 |
| mobile | Stripe (7.9 MB) | TBT (ms) | serverindex | -7263.6 [-7972.7, -1863.5] | 3.4e-08 | -1.00 |
| mobile | Stripe (7.9 MB) | INP (ms) | naive | 66.8 [64.6, 69.0] | 1.4e-07 | 1.00 |
| mobile | Stripe (7.9 MB) | INP (ms) | virtual | 9.2 [4.2, 14.5] | 0.0069 | 0.48 |
| mobile | Stripe (7.9 MB) | INP (ms) | serverindex | 21.5 [9.7, 31.4] | 0.013 | 0.44 |
| mobile | Stripe (7.9 MB) | JS heap after GC (MB) | naive | 65.1 [65.1, 65.1] | 2e-07 | 1.00 |
| mobile | Stripe (7.9 MB) | JS heap after GC (MB) | virtual | 58.0 [58.0, 58.0] | 2e-07 | 1.00 |
| mobile | Stripe (7.9 MB) | JS heap after GC (MB) | serverindex | -21.6 [-21.7, -21.6] | 2e-07 | -1.00 |

### Scaling factor (GitHub ×2 / GitHub subset, ratio of means)

|                            |   listReady |   lcp |    tbt |   heapMB |
|:---------------------------|------------:|------:|-------:|---------:|
| ('desktop', 'naive')       |        2.41 |  2.32 |  16.48 |     3.47 |
| ('desktop', 'nextssr')     |        1.47 |  1.42 | inf    |     1.16 |
| ('desktop', 'serverindex') |        0.97 |  0.97 | nan    |     1.2  |
| ('desktop', 'virtual')     |        2.07 |  1.98 |  38.12 |     3.02 |
| ('mobile', 'naive')        |        2.91 |  2.87 |   5.75 |     3.47 |
| ('mobile', 'nextssr')      |        1.24 |  1.24 |   0.84 |     1.16 |
| ('mobile', 'serverindex')  |        1.05 |  1.05 |   0    |     1.2  |
| ('mobile', 'virtual')      |        2.22 |  2.21 |   3.39 |     3    |