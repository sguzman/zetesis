# Medium handoff — Campaign A

High setup is complete once this bootstrap commit and its structural/site checks are verified. Do not confuse setup with completion of formalization or research. No executable monetary evaluator or Lean proof exists yet.

## Resume

The owner should select Medium thinking and send "Continue ZET-0068 Campaign A, starting with A01." Read AGENTS.md, STATUS.md, PROBLEM.md, CAMPAIGN.md, MODEL.md, QUEUE.tsv, CLAIMS.tsv and TEST-VECTORS.tsv. Execute the next ready bounded task only. Keep original text immutable. Use separate files for formal specification and results.

The local assistant execution environment was checked during bootstrap: rustc, cargo, lean, lake, elan and nix were not on PATH; python3 was present but is not the preferred implementation choice. No actual Nix shell startup was verified. Use repository Nix environment when available or a pinned Rust toolchain in CI; do not claim local compilation. A02 may add a research-only dependency-minimal crate with its own pinned toolchain and bounded hosted CI, but no production blockchain or platform integration. No proof checker was run.

## Session protocol

- Pick the next QUEUE.tsv item; read its dependencies and stop criterion in CAMPAIGN.md.
- Perform one bounded batch; save the actual artifact, expected versus observed results, evidence class, and any failure.
- Update QUEUE.tsv, CLAIMS.tsv, LOG.md, STATUS.md and registry next action as appropriate; do not increment milestones without documented exit evidence.
- Commit and verify persistence; run appropriate checks, report only real outcomes.
- Continue only within the approved Campaign A. If a dependency is externally pending, use the waiting marker; if a meaningful owner decision is needed, stop for input. Never initiate Campaign B–G automatically.
- Stop at A06 even if the conclusion is negative or unresolved. No forced proof, no token launch.

No new research has been performed by this bootstrap. Twenty test vectors are written expectations, ten claim rows are unverified/deferred. The only active topic is ZET-0068.

## Current checkpoint — A01 complete

Use SPEC-v1.md rather than MODEL.md for implementation. Read FIXTURES-v1.md and original TEST-VECTORS.tsv. A02 is ready; 40 expected cases, zero executed; no claim verified. A-v0 and original motivation preserved. Do not reinterpret the earlier resume command as restarting A01. Proceed on next explicit continuation.

## A02 implementation checkpoint

Evaluator and 40 named tests are in evaluator/. Verify the dedicated ZET-0068 workflow on the implementation commit; record actual test outcomes and repair within campaign bounds if required. A03 remains queued until A02 exit evidence. No verified claims yet.

## A02 verification complete (2026-12-02 UTC)

All 40 acceptance tests passed on pinned Rust 1.85.1 in hosted CI, confirmed from actual job logs; no failures or repairs. Evidence: results/A02.md and results/A02-tests.tsv. A02 complete, A03 ready. C001–C007 have finite test evidence only, no general proof. Research progress remains 2/5. All other investigations stay parked.

## A03 complete — 2026-12-02 (owner local date)

Recorded seven deductive arguments for C001–C007 under frozen A-v1 assumptions in results/A03.md. Clarified fresh-key zero settlement and pure-calculation scope. No machine-checked proof, new execution or implementation refinement proof. A02 evidence publication workflows 47001786606 and 47001786592 passed. A04 ready; progress remains 2/5, three of six packages complete. Other 68 questions parked.

## A04 complete — 2026-12-02 local date

Executed 7670 bounded synthetic comparisons in JavaScript, preserved script and full output. Split comparisons: 385 gains, 224 losses, 3141 unchanged. Unilateral increments: 0 focal losses, 46 unchanged competitors gaining. Deductive sensitivity, missing-data and supply/concentration examples recorded in results/A04.md. Independent small-integer evaluator, not Rust execution; no real platform data or economic viability claim. A05 ready; milestone remains 2/5.

## A05 complete — 2026-12-02 local date

Recorded conditional indistinguishability argument, threat/assumption table, entitlement and correction alternatives, and three primary-source orientations in results/A05.md. No real oracle, identity or correction implementation and no final design decision. A03 and A04 structural/site workflows passed (47005886225, 47005886212, 47007348888, 47007349355). All investigation packages A02–A05 documented; progress 3/5. A06 ready for evidence audit and conclusion. Other 68 questions remain parked.

## Campaign A closure — 2026-12-02 local date

A06 evidence inventory and synthesis recorded in results/A06.md. Recounted persisted grid and fixture-result rows, verified A05 CI/site success, reopened three primary sources. Six packages complete, five milestones complete for Campaign A. No new tests or machine-checked proofs; broader research remains open. Paused awaiting explicit owner authorization; no B–G campaign started. Closure publication checks pending.

## Follow-on roadmap prepared — 2026-12-02 local date

Owner authorized planning only for campaigns B–G, explicitly postponing research. [Roadmap](roadmap/INDEX.md) contains six independent plans, 36 parked packages, candidate obligations, dependencies, resource ceilings, activation and stop gates. Campaign A remains complete (5/5); final closure structural CI 47013848379 and Pages 47013848375 passed. No research or implementation begun, no campaign selected, no progress reset, no public summary changed. All 69 topics remain parked. Future explicit authorization must identify a campaign; generic continue does not activate one.
