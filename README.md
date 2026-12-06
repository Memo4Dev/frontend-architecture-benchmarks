# Frontend architectures for large OpenAPI specifications: reproducible benchmark

Controlled reproduction of the performance experiment (RQ1) in *Optimizing Frontend Architectures for Data-Intensive AI-Driven Automation Platforms*. The `dev-study/` folder holds the protocol for a planned task-based study with developers (future work; no data have been collected).

## What is compared

All four variants use the **same UI components** (`shared/ui.jsx`), the **same OpenAPI processing code** (`shared/process.mjs`), the same state store (Zustand), and React 19. Only the place where the specification is parsed and the way the endpoint list is rendered change.

| ID | Variant | Where the spec is parsed | Endpoint list | Served by |
|---|---|---|---|---|
| A | CSR SPA (naive baseline) | browser (full document downloaded) | every row in the DOM | Express + Vite build |
| B | CSR SPA + virtualization (strong baseline) | browser (full document downloaded) | `react-window`, visible rows only | Express + Vite build |
| C | **Proposed core architecture**: server-side parsing + virtualization, client rendering | server, browser fetches a light JSON index | `react-window` | Express + Vite build |
| D | Core + **optional SSR add-on** (Next.js SSR of the first screen) | server; first screen server-rendered; index passed as props | `react-window` | Next.js 15 (`next start`) |

Operation details are derived from the full spec in the browser (A, B) or fetched from `/api/op/...` (C, D). Both servers use gzip and `Cache-Control: no-store`. The server-side parse result is cached in memory (an imported spec is parsed once), so the browser measurements are cold for the **browser**; the server's cold parse cost is measured separately (`scripts/server_cost.mjs`).

## Architecture

![Proposed frontend architecture](docs/architecture.png)

The core architecture parses the OpenAPI document on the server and sends the browser only a lightweight endpoint index, which the browser renders as a virtualized list. Server-side rendering of the first screen (dashed) is an optional add-on for slow devices.

## Results (run 2, 640 cold loads)

Four OpenAPI documents (4.8–26.9 MB) × four variants × two device profiles × 20 cold loads. Mean ± SD; error bars are SD.

| | vs A (CSR SPA) | vs B (CSR + virtualization) |
|---|---|---|
| Time to endpoint list, core (C) | −51% to −82% | −36% to −71% |
| JavaScript heap, core (C) | −66% to −88% | −58% to −83% |

All differences: Holm-adjusted p < 0.001. Full statistics: [`results/run-2/analysis-core/tests_core_vs_baselines.csv`](results/run-2/analysis-core/tests_core_vs_baselines.csv).

**Time until the endpoint list is displayed**

![Time to endpoint list](results/run-2/analysis-core/fig1_listReady.png)

**Interaction to Next Paint (INP)**

![INP](results/run-2/analysis-core/fig4_inp.png)

**JavaScript heap after garbage collection**

![JS heap](results/run-2/analysis-core/fig5_heapMB.png)

**Largest Contentful Paint (LCP)**

![LCP](results/run-2/analysis-core/fig2_lcp.png)

**Total Blocking Time (TBT)**

![TBT](results/run-2/analysis-core/fig3_tbt.png)

The optional SSR add-on (D) paints first content 38–185 ms earlier than the core on the throttled profile, but shows the full list later and adds 109–129 ms of hydration blocking time.


## Test data

| Key | Document | Size (as published, pretty-printed) | Operations |
|---|---|---|---|
| g5 | GitHub REST API, first N paths + only the components they reference | 4.8 MB | 496 |
| s8 | Stripe API (`spec3.json`), unchanged | 7.9 MB | 612 |
| g15 | GitHub REST API (`api.github.com.json`), unchanged | 13.9 MB | 1,288 |
| g30 | GitHub REST API duplicated (paths prefixed `/v1`, components renamed) | 26.9 MB | 2,576 |

`specs/fetch_specs.sh` downloads and rebuilds them; `specs/SHA256SUMS` identifies the exact files used.

## Metrics (per run)

FCP, LCP (PerformanceObserver), **time to endpoint list** (custom mark after the list's first paint), **TBT** (sum of long-task time above 50 ms from FCP until a 3 s quiet window after the list is ready), **INP** (max Event Timing duration per interaction over a scripted sequence: click a row, type a 4-character filter, delete it, click another row), **JS heap after forced GC** (CDP `HeapProfiler.collectGarbage` + `Performance.getMetrics`), DOM nodes, transferred bytes, TTFB.

Each run launches a **fresh Chrome process** with cache disabled (cold load). Conditions are interleaved in a new random order in every round to spread drift across conditions. Two profiles: `desktop` (no throttling) and `mobile` (4× CPU slowdown, 10 Mbps down / 40 ms RTT via CDP).

## Run

```bash
npm ci
npx vite build --config spa/vite.config.mjs
(cd next-app && ln -s ../node_modules node_modules && npx next build)
bash specs/fetch_specs.sh
node server.mjs &                                # port 4001 (A, B, C)
(cd next-app && npx next start -p 4002) &        # port 4002 (D)
CHROME=/path/to/chrome node scripts/measure.mjs results/desktop.jsonl 20 desktop g5,s8,g15,g30 naive,virtual,serverindex,nextssr
node scripts/measure.mjs results/mobile.jsonl 20 mobile g5,s8,g15,g30 naive,virtual,serverindex,nextssr
node scripts/server_cost.mjs > results/server_cost.json
python scripts/analyze.py results results/analysis     # needs numpy pandas scipy matplotlib tabulate
```

## Statistics

Mean ± SD and median per condition. Two-sided Mann–Whitney U tests, Holm correction within each profile × spec × metric family, Cliff's δ as effect size, and percentage reduction of the mean with a 95 % bootstrap CI (5,000 resamples).

- **Paper comparisons** (core architecture C vs baselines A and B, and the optional SSR add-on D vs C): `scripts/analyze_core.py` → `results/run-2/analysis-core/tests_core_vs_baselines.csv`. Figures with the paper's variant labels are in the same folder.
- **D vs each other variant** (earlier framing, also reported in the paper's artifact): `scripts/analyze.py` → `results/run-2/analysis/tests_proposed_vs_baselines.csv`.

Note: A–C are served by Express and D by Next.js, so part of the D–C difference may come from the server framework rather than SSR itself.

## Planned developer study (future work)

`dev-study/PROTOCOL.md` and `dev-study/analyze_dev_study.py` describe a planned study of the presentation of AI-generated results. It has not been run; no data are included.

## Important

This is a **controlled reproduction** of the architectures described in the paper, not the authors' production platform. Report it as such.

## Run on GitHub Actions (no local machine needed)

`Actions → Benchmark (RQ1) → Run workflow`. The job uses a pinned environment (Ubuntu 24.04 runner, Node 22, Chrome for Testing at a fixed version, dependencies from `package-lock.json`, and the exact archived OpenAPI documents in `specs/archived/`, checked against `specs/SHA256SUMS`). Raw data, `environment.txt`, statistics and figures are committed to `results/run-<N>/` and uploaded as an artifact.

Note: GitHub-hosted runners are shared virtual machines, so absolute times can vary between runs. Compare variants **within** one run (conditions are interleaved in random order for this reason) and report the runner's CPU from `environment.txt`.
