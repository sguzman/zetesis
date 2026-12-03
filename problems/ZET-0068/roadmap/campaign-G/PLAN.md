# Campaign G — Lean formal verification of stabilized mathematical core

**State: parked; planning only; execution requires explicit owner authorization.**

## Research question

Which mathematical guarantees of the frozen accounting model can be expressed and kernel-checked in Lean, and what remains outside the formalization?

## Dependencies and baseline

A complete; begin with frozen A-v1 independent of B–F; any extension requires stable spec and explicit scope at activation.

A03 human-readable arguments C001–C007, A-v1 exact integer allocation and abstract serial settlement. Formalization does not prove Rust refinement or real-network behavior.

## Work packages and exit criteria

| Package | Investigation | Deliverable and stopping condition |
| --- | --- | --- |
| G01 | Map A03 arguments to exact theorem statements; freeze model scope, finite cohort representation, arithmetic and intended axiom set. | G-THEOREMS.md; dependency DAG, theorem-to-claim mapping and pinned Lean/mathlib availability plan. |
| G02 | Create isolated pinned Lean project; implement definitions and small evaluated examples; prove basic arithmetic lemmas. | lean-toolchain, Lake manifest and source; actual build evidence or toolchain blocker; no root flake changes. |
| G03 | Prove allocation conservation, residual bound, zero cases, exact linear and scaling properties; record failed obligations honestly. | Lean theorem files, build output and axiom inventory; no sorry/admit in claimed checked results. |
| G04 | Formalize canonical sorting and abstract settlement transitions; attempt replay and isolation invariants plus split counterexample. | Lean theorem files and checked examples; explicit separation between abstract transition and implementation. |
| G05 | Audit formal assumptions and proof dependencies; rerun pinned build and print axioms for every claimed checked theorem. | G-VERIFICATION.md; per-theorem status, exact commands and limitations; no blanket correctness claim. |
| G06 | Synthesize checked, partial, blocked and unresolved obligations; preserve failed attempts and identify optional extension interfaces. | G-CONCLUSION.md; no automatic formalization of B–F or Rust refinement; stop. |

## Scope and bounds

Lean only with verified pinned environment; CPU-only, no root dependency changes, no assumed successful download or cache, no unbounded proof search. If checker unavailable, preserve candidates and report unverified.

Apply [roadmap resource ceilings and activation gate](../INDEX.md). Use [candidate obligations](CANDIDATES.md) and [parked queue](QUEUE.tsv). At activation, freeze exact definitions and hypotheses, assign evidence classes, and resolve material owner choices before executing the affected package. Results belong to this campaign; do not retroactively alter A-v1 or its evidence. A new model variant must be separately versioned. Stop after G06, even if all attempted results are negative or blocked. No future campaign is implied by completion.
