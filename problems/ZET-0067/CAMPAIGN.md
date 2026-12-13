# Campaign A — Axiomatic foundations of existence-based monetary systems

Authorized 2026-12-12. Completed 2026-12-12 local; parked at decision gate. Develop the theory inside Zetesis, not a standalone repository, product, or currency launch. The owner has asked for mathematical rigor and Lean proofs before considering graduation.

## Objective and limits

Determine which properties follow from issuance and entitlement rules alone, which require identity or economic assumptions, and which cannot be jointly guaranteed. UBI is the objective; fixed-rate, freely granted, potentially compositional currencies are candidate mechanisms, not a claim that minting creates wealth.

Scope: finite discrete-time models, exact arithmetic, small synthetic examples, informal proofs and counterexamples, pinned Lean verification of a tractable core, and bounded primary-source orientation. No real funds, real identity data, token deployment, trading, platform integration, contacts, paid resources, or external publication. Existing approved public summary remains unchanged. ZET-0068 remains parked.

## Queue

| ID | Deliverable | Acceptance |
| --- | --- | --- |
| A01 | Baseline model and scope | Typed objects, explicit hypotheses, distinguish nominal from real guarantees; preserve ambiguities |
| A02 | Issuance invariants and obstructions | Exact statements and proofs or witnesses for A-C01 through A-C05; finite examples and boundary cases |
| A03 | Entitlement composition and fairness | Define baseline versus supplements; analyze overlaps, partitions, duplicate identities and lifetime accumulation with explicit assumptions |
| A04 | Lean formalization | Pin a reproducible toolchain; check a minimal core of A02/A03, audit axioms and record actual commands and results; if unavailable, report unverified |
| A05 | Bounded literature orientation and assumptions audit | At most eight primary sources, including Circles; identify what is established elsewhere and what remains open; no novelty claim |
| A06 | Synthesis and decision gate | Evidence ledger, reproducibility, residual questions and a precise proposal for the next campaign; stop |

A01–A06 complete. See results/A04.md for scoped successful Lean checks and results/A06.md for synthesis and proposed B. No further campaign active.

## Candidate roadmap (not activated)

B: multiple currencies, cross-currency settlement, entitlement composition and isolation.
C: identity, credentials, external attestations, privacy, inclusion and adversarial reporting.
D: stock-flow economics, demand, redemption, real purchasing power and inflation.
E: transfer restrictions, concentration, liquidity, speculation and limits of short-sale prevention.
F: distributive and intergenerational fairness, demographic partitions, developmental incentives and competing axioms.
G: finite-economy simulation and equilibrium/stress analysis.
H: verified architecture synthesis, specification-to-implementation obligations and graduation criteria.

These are research directions, not promises of feasibility. Lean work can occur in every campaign; H is the eventual cross-layer synthesis. Each follow-on campaign requires explicit activation.

A05 completed independently while A04 CI queued. A04 subsequently passed; A06 complete. Original campaign bounds preserved in historical activation commit and A06 proposal.
