# ZET-0068 — Campaign A: formal monetary projections of external activity

Date: 2026-12-02. State: High-thinking bootstrap; handoff to Medium pending. Owner explicitly selected this problem for iteration. This is a bounded research campaign, not a currency implementation or product launch.

## Purpose and non-goals

Determine what can be specified, proved or falsified about an external-activity-indexed issuance mechanism when the observation layer, identity layer and monetary policy are separated. Treat the original platform example as motivation; synthetic channels are the only data source in this campaign. The owner's core intentions are (i) no competitive computational work to earn issuance, (ii) relative external activity as one basis for reward, (iii) zero issuance for a genuinely observed zero-activity interval, and (iv) possible independently chosen projections of a common observation record. Do not reinterpret an absence of data as zero.

No economic value, demand, profitability, fairness, secure consensus, complete platform coverage or environmental impact has been established. Do not choose a final currency name, supply policy, jurisdiction, consensus mechanism, oracle vendor, token standard or network topology. No real token issuance, trading, funding, wallets, private keys, production deployment, real platform API calls, scraping, personal data or live identity challenges. No GPU, paid compute, paid APIs or contact with third parties. Adjacent problems ZET-0067 and ZET-0069 stay parked.

## Working layers

1. Observation: typed, versioned records and acceptance criteria. The ledger can preserve evidence of a report, not prove that the report matches reality.
2. Entitlement: source-scoped entity IDs and a separately specified relationship between entities and beneficiaries.
3. Projection: independently parameterized monetary rules, consuming a common finalized observation snapshot and producing an allocation.
4. Settlement: accounting and replay protection per currency and interval. Distinguish pure calculation from committing issuance.
5. Economic interpretation: supply, concentration and incentives; market demand and purchasing power are not inputs supplied by an issuance equation.

Use [MODEL.md](MODEL.md) as the provisional reference model. It is an experimental baseline, not an adopted design. Use [CLAIMS.tsv](CLAIMS.tsv) for falsifiable obligations and results. Candidate paths are not conclusions.

## Bounded work queue (dependency order)

| ID | Question and deliverable | Stop criterion | Starting state |
| --- | --- | --- | --- |
| A01 | Freeze a versioned reference specification of observations, completeness, exact amounts, settlement keys and two issuance policies. Review ambiguity against original motivation; turn TEST-VECTORS.tsv into explicit acceptance criteria. | Write a versioned spec and definitions; every fixture has an expected outcome; all assumptions and exclusions explicit. | ready |
| A02 | Build a small research-only exact-arithmetic reference evaluator (Rust preferred; no blockchain dependencies). Test acceptance, rejection, zero vs missing, determinism, rounding and replay. | Execute committed tests in a real runtime or CI; record commands, toolchain, outputs and any failure. If no execution is available, preserve candidate code and mark unverified, not passed. | queued after A01 |
| A03 | Analyze the two payout policies: fixed positive-activity budget and linear volume-dependent budget. Compare allocation conservation, nonnegativity, scale dependence, independent projections, and rounding effects. | State exact hypotheses and prove or provide counterexamples for the C001–C007 obligations; record proofs separately from tests. Lean only if a pinned toolchain is available and bounded verification is appropriate; otherwise use explicitly labelled informal arguments. | queued after A02 |
| A04 | Investigate sensitivity and manipulation in an abstract finite economy. Examine unilateral changes to measured activity, denominator changes, entity splitting/merging, missing-data policies, and issuance schedule sensitivity. | Deterministic synthetic grid (at most 10,000 cases), examples and counterexamples; no actual platform abuse or instructions for manipulating real metrics. Separate fixed budget redistribution from total supply changes. | queued after A03 |
| A05 | Compare alternative trust and entitlement assumptions at specification level. Examine a shared versioned snapshot, distinct projections, unclaimed entity balances, beneficiary changes, corrections, and replay. Conduct a bounded primary-source literature orientation. | A threat/assumption table, explicit ambiguity decisions, and at most 8 relevant primary sources with verified titles/links and relation to claims; no novelty conclusion, no implementation of identity or consensus. | queued after A04 |
| A06 | Synthesize what was learned, which claims passed/failed/remain unresolved, and whether a subsequent campaign would be useful. | Evidence inventory, concise result/limitations report, final state and proposed next questions. Stop and await owner decision; no autonomous expansion. | queued after A05 |

Boundaries: each work package may be subdivided into at most two implementation/analysis batches; permit at most two repair batches per package for a concrete failure. If still blocked, record the obstacle, mark unresolved, and move to the next independent package or conclude if dependencies fail. No indefinite search for a successful result. Maximum 10,000 synthetic cases per exploratory grid, 100,000 total cases across this campaign, CPU-only, at most 60 seconds per test command excluding one-time toolchain provisioning; use hosted CI with a 10-minute job timeout if needed, no new paid resources. No mandatory Lean formalization. Do not modify the root flake/lock merely to accommodate a research experiment; pin investigation-specific tooling if needed and record its availability.

## Candidate paths after A (not authorized yet)

- B — Oracle and observation integrity: measurement semantics, data availability, independent reporting, conflict resolution, correction/version policy.
- C — Identity and claims: proof-of-control semantics, account ownership changes, unclaimed allocations, custody and privacy.
- D — Multi-projection architecture: deterministic projections, state machines, cross-currency isolation and optional interoperability under an explicit trust model.
- E — Monetary economics: demand, supply trajectories, concentration, strategic behavior, costs, monetary value and possible economic obstructions. Requires separately agreed assumptions; no forecasts of price or personal investment recommendations.
- F — Platform feasibility: provider terms, permitted data access and measurement coverage; separately authorize specific public-source research and any APIs. No attempt to evade platform protections.
- G — Formal verification: decide whether a Lean model of the stabilized core is worthwhile; select theorem statements and scope only after A produces results.

These are distinct future campaigns, not a mandate to do everything. No launch or commercialization is implied.

## Evidence and handoff

Read [QUEUE.tsv](QUEUE.tsv), [MODEL.md](MODEL.md), [CLAIMS.tsv](CLAIMS.tsv), [TEST-VECTORS.tsv](TEST-VECTORS.tsv), PROBLEM.md, LOG.md and repository instructions before each batch. Update the queue, claim ledger, research log and current next action in registry.tsv and STATUS.md; persist artifacts in this problem directory and verify the remote commit. Use immutable commit links for evidence. Record actual executed tests, scope, inputs, outcomes, failure modes, tool versions, and any unverified obligations. Never claim an informal argument or test is a checked Lean proof. Record source provenance for literature and data. No invention of progress.

High/Medium boundary: High bootstrap proposes architecture, scope and starting paths; Medium is authorized to execute the bounded Campaign A queue on the owner's explicit resume after switching. Use Medium for routine formal definitions, fixture-driven exploration, bounded derivations and logs. Escalate to High only for a genuinely ambiguous owner decision, an architectural redesign beyond the baseline, or unresolved proof/semantic conflict that makes the next bounded task impossible. Never request escalation merely because a result is negative. The owner controls model selection; agent cannot switch it. Do not start Campaign B–G without renewed approval.

Progress remains the existing five milestones: intake is done; formalization closes only when A01 exits; investigation when A02–A05 reach documented outcomes (including negative or blocked results within scope); verification when the actual evidence is audited with explicit limitations; conclusion when A06 is recorded. These count documented work, not success probability or feasibility. If any milestone lacks exit evidence, leave it unset. Keep the public page concise, label interim/negative results accurately, and never publish raw logs or unsupported claims. All other 68 questions remain parked.

## Immediate next action

A01: on explicit Medium resume, check this provisional MODEL.md against the original intuition, freeze version A-v1 or document narrowly scoped changes, and reconcile the acceptance fixtures. Record all definitions as stipulations, not findings. No coding before this step's acceptance conditions are satisfied.

## A01 checkpoint

The owner resumed on 2026-12-02. A01 completed with SPEC-v1.md and FIXTURES-v1.md. MODEL.md remains historical A-v0. The next package is A02; QUEUE.tsv is authoritative for task state. No other campaign authorized.

## Follow-on roadmap prepared — 2026-12-02 local date

Owner authorized planning only for campaigns B–G, explicitly postponing research. [Roadmap](roadmap/INDEX.md) contains six independent plans, 36 parked packages, candidate obligations, dependencies, resource ceilings, activation and stop gates. Campaign A remains complete (5/5); final closure structural CI 47013848379 and Pages 47013848375 passed. No research or implementation begun, no campaign selected, no progress reset, no public summary changed. All 69 topics remain parked. Future explicit authorization must identify a campaign; generic continue does not activate one.
