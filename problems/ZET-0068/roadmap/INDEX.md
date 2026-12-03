# ZET-0068 — follow-on research roadmap

Prepared at owner request on 2026-12-02 local date (2026-12-03 UTC), after completed Campaign A. **Planning only. All B–G campaigns parked and unauthorized for execution.** This directory is the durable future-work inventory; Campaign A's original queue, claims, specification, results and 5/5 milestones remain intact. No new research, experiments, literature review, proof work, or implementation performed in this setup.

## Campaign map

| Campaign | Focus | Suggested dependency | Status |
| --- | --- | --- | --- |
| [B](campaign-B/PLAN.md) | Observation integrity and oracle semantics | A complete; no other campaign required | parked |
| [C](campaign-C/PLAN.md) | Identity, entitlement and beneficiary claims | A complete; B's observation contract preferred; can use A-v1 assumed finality if B is not run | parked |
| [D](campaign-D/PLAN.md) | Independent monetary projections and distributed architecture | A complete; B/C interfaces preferred; missing interfaces may be explicitly modeled as assumptions, never as established guarantees | parked |
| [E](campaign-E/PLAN.md) | Monetary economics, demand and incentive compatibility | A complete; B/C/D scenarios preferred but not prerequisites for a clearly conditional economy model | parked |
| [F](campaign-F/PLAN.md) | External-platform feasibility and measurement coverage | A complete; B's observation requirements preferred; explicit provider-specific scope authorization required at activation | parked |
| [G](campaign-G/PLAN.md) | Lean formal verification of stabilized mathematical core | A complete; begin with frozen A-v1 independent of B–F; any extension requires stable spec and explicit scope at activation | parked |

Suggested sequence (not mandatory or authorized): B first for observation semantics; C and D can use B's contract; E can start sooner with explicit conditional assumptions; F can identify feasibility constraints once B defines requirements; G can independently verify the frozen A-v1 core now when authorized. Do not force a dependency on all previous letters. If a preferred dependency is absent, use a clearly labeled assumed interface, narrow the work, or stop for a material owner decision. A later result may revise the roadmap only with recorded rationale and authorization.

## Activation and execution gate

1. Owner explicitly names the campaign to resume, e.g. “Authorize ZET-0068 Campaign B and begin B01.” A generic continue while all are parked authorizes no new campaign. This planning request is not execution approval.
2. Reopen the chosen PLAN.md, QUEUE.tsv and CANDIDATES.md, Campaign A final synthesis and relevant evidence. Resolve any essential scope gate (especially F provider/access choices, E material economic assumptions, G pinned toolchain). Confirm proposed bounds or tighten them; any expansion needs approval.
3. Record activation in the problem log, registry, STATUS and campaign index; change only the selected campaign's first package to ready; retain others parked. Establish campaign-specific milestone ledger without resetting historical A completion. Clarify site progress labeling if later publishing a new campaign status.
4. Medium can execute one bounded next package after owner authorization; High is appropriate for ambiguity or architecture decisions. No automatic selection of next campaign or subtask after terminal package. Preserve all negative and failed results.
5. Conclude at package 06, audit evidence and park again. Completion counts work, not solution probability.

## Default proposed ceilings (per activated campaign)

CPU only; no paid compute, GPU, real funds or live service actions. At most two analysis/implementation batches and two concrete repair batches per package. At most 10,000 comparisons per grid and 100,000 total synthetic cases per campaign, 60 seconds per test command excluding one-time provisioning, hosted CI job <=10 minutes. For G, use <=60-second bounded proof/test invocations and report timeouts rather than expanding search; project provisioning/build limits must be explicitly recorded on activation. For F, documentation cap is eight primary documents per selected provider (up to three providers); otherwise at most eight primary sources per campaign. No external research during roadmap creation. Pin investigation-specific tooling, preserve commands/versions and distinguish CI, local, simulated and formal evidence. If bounds are insufficient, close with limitations or request approval for revised scope.

## Durable artifacts

Each campaign has PLAN.md, QUEUE.tsv and CANDIDATES.md. Queue rows are all parked, with explicit local predecessor and output. Candidate IDs are namespaced (B-C01 etc.) and are **unverified questions/obligations**, not findings or additions to A's claim ledger. Store future evidence within the respective campaign directory only upon activation. Preserve A's existing files and public summary. No active investigation is authorized.
