# Campaign B — Observation integrity and oracle semantics

**State: parked; planning only; execution requires explicit owner authorization.**

## Research question

Which properties of external activity can an observation acceptance protocol guarantee, under explicitly stated trust and availability assumptions?

## Dependencies and baseline

A complete; no other campaign required.

A-v1 accepted snapshots and A05 indistinguishability boundary. Model a finite synthetic source, versioned measurement definitions, reporter identities and discrete periods. Distinguish reported values, accepted values and latent truth.

## Work packages and exit criteria

| Package | Investigation | Deliverable and stopping condition |
| --- | --- | --- |
| B01 | Freeze observation vocabulary, adversary and measurement semantics; compare cumulative versus incremental counts, missing versus zero, cohort coverage and revisions. | B-SPEC.md; explicit latent-world/report model, failure taxonomy, candidate claims and exact bounds. |
| B02 | Compare single authorized reporter, multiple reporters, quorum certificates and genuinely independent evidence. Derive conditional intersection/safety/liveness arguments and counterexamples. | B-TRUST.md; hypotheses and boundaries for each rule; no consensus claim. |
| B03 | Build bounded synthetic reference acceptance evaluator for duplicates, conflicts, delays, omissions, equivocation and version transitions. | B-FIXTURES.tsv and research-only Rust tests; actual CI evidence or explicit blocked result. |
| B04 | Explore small reporter/fault/quorum grids and correlated-error scenarios. Compare acceptance, rejection, ambiguity and latency in discrete steps. | B-EXPERIMENT.md plus deterministic script/output; at most 10,000 comparisons; state assumptions, not empirical reliability. |
| B05 | Compare pre-finalization revision, defer-until-final and immutable first settlement with explicit correction events. Orient against at most eight primary sources. | B-REVISIONS.md and B-SOURCES.md; formal version lifecycle, trust matrix and verified source provenance. |
| B06 | Audit claims, decide which observation contract variants survive and produce interface candidates for C/D/E/F/G. | B-CONCLUSION.md and evidence inventory; record unresolved truth/availability assumptions; stop. |

## Scope and bounds

No actual platform accounts, APIs, scraping, signed real metrics, networked oracle or production consensus. No claim that quorum makes a shared upstream report true.

Apply [roadmap resource ceilings and activation gate](../INDEX.md). Use [candidate obligations](CANDIDATES.md) and [parked queue](QUEUE.tsv). At activation, freeze exact definitions and hypotheses, assign evidence classes, and resolve material owner choices before executing the affected package. Results belong to this campaign; do not retroactively alter A-v1 or its evidence. A new model variant must be separately versioned. Stop after B06, even if all attempted results are negative or blocked. No future campaign is implied by completion.
