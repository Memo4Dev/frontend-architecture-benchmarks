# Developer study protocol (RQ2) — to be run by the authors with human participants

**Nothing in this folder contains participant data. All numbers must come from your own sessions.**

## Design
- Within-subjects, 2 conditions: (M) manual review of raw JSON responses + execution logs; (AI) the platform's interactive UI (categorized AI explanations, collapsible JSON trees).
- Optional 3rd condition to separate the AI explanation from its presentation (a limitation reviewers will raise): (T) the same AI explanation shown as plain text next to the raw logs.
- 3 scenarios × 2 equivalent instances (instance A / B). Each participant sees each scenario once per condition, with a different instance in each condition.
- Counterbalancing: half the participants start with M, half with AI (alternate P01, P02…). Also alternate which instance (A/B) goes with which condition. Randomize scenario order per participant (or use a Latin square).

## Sample size
- Wilcoxon signed-rank, two-sided, α = 0.05, power 0.80, large paired effect (d_z = 0.8): about 15 pairs for a paired t-test, ÷ 0.955 asymptotic relative efficiency ≈ **16 participants minimum; 20 recommended** (lets you drop incomplete sessions).
- Report exact recruitment numbers, inclusion criteria (e.g. ≥ 1 year API development/testing), and how many were excluded and why.

## Scenarios (prepare a known, deliberately injected root cause for each instance)
| ID | Failure type | Example instance A | Example instance B |
|---|---|---|---|
| S1 | Missing required parameter | POST /orders without `customerId` → 400 | PUT /users/{id} without `email` → 422 |
| S2 | Contract violation | response `price` returned as string, schema says number | `createdAt` missing from response though `required` |
| S3 | Edge-case failure | pagination `limit=0` returns 500 | Unicode in `name` truncated → mismatch in later GET |

Match A and B in difficulty: same log length (± 10%), same number of endpoints involved, same depth of JSON nesting. Pilot each instance with 2 people who are not participants.

## Procedure per participant (~45 min)
1. Consent form (anonymous ID only), demographics (years of experience, role, familiarity with OpenAPI).
2. 5-minute training on both conditions with a practice failure (not timed, not analysed).
3. For each scenario × condition: start the timer when the failing test is displayed; the participant states the root cause aloud; stop the timer when the answer is correct. Cap each trial at 20 minutes (record as not solved, `correct = 0`).
4. Optional after each condition: NASA-TLX (raw) for subjective workload; at the end SUS for the interface.
5. Record AI explanation correctness per instance (was the LLM's explanation right? report "k of 6 explanations correct").

## Data & analysis
- Fill `dev_study_data_TEMPLATE.csv` (one row per trial). Then: `python analyze_dev_study.py your_data.csv`
- The script reports per scenario: median [IQR], mean ± SD, time saved %, exact Wilcoxon signed-rank, matched-pairs rank-biserial r, Holm-adjusted p across the 3 scenarios, and an order-effect check.
- Report unsolved trials separately (they are excluded from the timing test); if many, also run a sensitivity analysis treating them as 20 min.

## Ethics
Ask your institution whether ethics approval is needed for anonymous, minimal-risk usability studies; add the approval number or the exemption statement to Section 2.7.
