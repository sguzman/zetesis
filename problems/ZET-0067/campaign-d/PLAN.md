# Campaign D — Endogenous economic feedback and productive demand

Explicitly authorized by owner 2026-12-13. Preserve A, B, C models, queues, evidence and checked source unchanged. C closure structural and Pages checks passed (49119691094, 49119691105). Campaign D tests the proposition that unconditional currency grants can stimulate productive activity and generate demand for currency rather than merely allocate fixed resources. No claim of real-world efficacy or novelty.

## Scope and bounded acceptance
| Package | Work and acceptance |
|---|---|
| D01 | Freeze a finite stock-flow economy with households, producer and merchant accounts, monetary and physical transitions, deterministic ordering, controls and candidate claims |
| D02 | Implement a minimal deterministic circulation and production model; check material and money conservation, no-credit feasibility, resource exhaustion, wage/grant distinction, idle-capacity and saturated-capacity controls |
| D03 | Introduce explicit merchant acceptance and optional exchange; compare voluntary acceptance, direct settlement and limited redemption under equal exogenous resources; test rejection, demand and acceptance feedback without assuming universal acceptance |
| D04 | Introduce bounded price and output adaptation, lagged expectations and feedback; derive tractable stability/instability conditions; test controls and sensitivity including demand collapse and supply bottlenecks |
| D05 | Compare independent issue, funded transfer, and reserve-backed alternatives on paired initial conditions, matched funding/resource envelopes, explicit outside flows and policy-specific liabilities; deterministic scenario matrix and negative results |
| D06 | Reproduce archived controls; check a tractable subset in Lean with actual axiom audit; synthesize boundaries, preserve evidence and stop |

## Resource rules
CPU only. At most 10,000 cases per grid, at most 200 periods per simulation, at most 100 households, 20 producers and 20 merchants, at most five goods and five currencies; no external calibration. At most 60 seconds per invocation after provisioning, 10-minute hosted job, at most two concrete repair batches per blocker. Rust is default for substantial simulation; simple Python Fraction or integer controls permitted when rationale recorded. Pin dependencies if any, deterministic seeds (none needed for initial deterministic model), exact commands and outputs. No real money, live trading, actual identity data, deployment, public-summary changes, external submission, paid services or GPU. No policy adopted. A bounded negative result is acceptable. D06 is hard stop; no next campaign without authorization.

D01 completed with MODEL.md, results/D01.md and CLAIMS.tsv. D02–D05 complete; D06 in progress; standalone reproduction and 17 candidate Lean declarations staged. Executed integer stock-flow controls; standalone reproduction and Lean checks pending.
