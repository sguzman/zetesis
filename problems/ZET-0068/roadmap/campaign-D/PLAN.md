# Campaign D — Independent monetary projections and distributed architecture

**State: parked; planning only; execution requires explicit owner authorization.**

## Research question

Can independently governed monetary state machines share observation records without hidden coupling, ambiguous settlement or unsafe interoperability?

## Dependencies and baseline

A complete; B/C interfaces preferred; missing interfaces may be explicitly modeled as assumptions, never as established guarantees.

A-v1 per-currency isolation and A05 revision arithmetic. Compare abstract topology and finality models; do not select a production chain.

## Work packages and exit criteria

| Package | Investigation | Deliverable and stopping condition |
| --- | --- | --- |
| D01 | Freeze observation identity, currency configuration, policy versions, event identity, settlement keys and abstract finality interfaces. | D-SPEC.md; state transition definitions and dependencies on B/C or explicit stubs. |
| D02 | Compare shared append-only event log, independent projections and separate replicated ledgers; identify trust domains and coupling. | D-ARCHITECTURE.md; comparative design matrix, conditional isolation and replay arguments. |
| D03 | Implement small local deterministic multi-projection state machine with independent histories, versioned policies and replay checks. | D-FIXTURES.tsv and Rust research tests; actual execution evidence, no network deployment. |
| D04 | Explore bounded synthetic interleavings, divergent snapshots, late events, corrections and state reconstruction. | D-EXPERIMENT.md and reproducible traces; compare outcomes against declared finality rules. |
| D05 | Study optional interoperability as abstract atomic or compensating transitions; analyze failure assumptions and orient against up to eight primary sources. | D-INTEROP.md and D-SOURCES.md; conservation, rollback and trust boundaries, no actual bridge. |
| D06 | Audit state-machine claims; identify which topology choices are distinguishable and which remain assumptions. | D-CONCLUSION.md; candidate interfaces for E/G, explicit exclusions and stop. |

## Scope and bounds

No actual blockchain, consensus deployment, bridge, exchange, transaction signing, token standard choice, real funds or production infrastructure.

Apply [roadmap resource ceilings and activation gate](../INDEX.md). Use [candidate obligations](CANDIDATES.md) and [parked queue](QUEUE.tsv). At activation, freeze exact definitions and hypotheses, assign evidence classes, and resolve material owner choices before executing the affected package. Results belong to this campaign; do not retroactively alter A-v1 or its evidence. A new model variant must be separately versioned. Stop after D06, even if all attempted results are negative or blocked. No future campaign is implied by completion.
