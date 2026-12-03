# Research log

## 2026-12-02 — Historical notes audit

- Source: articles commit c264c26cdfbeb55fbaa230ab47a3875710cee183; idea IDs M057.
- Original lines preserved; grouped by mathematical relationship in the audit. Candidate question and possible starting definitions recorded, with domain qualifications and elementary obstacles where applicable.
- Owner approved the audit and curated backlog; this does not authorize research execution or establish novelty.
- No external literature audit, Lean checks, experiments or formal research performed.
- Intake milestone complete. Parked. Explicit owner resumption required.

## 2026-12-02 — Public archive publication

- Owner authorized public presentation of all 64 existing ideas, delegated minimal editorial decisions, and expressly excluded research or solution work.
- Public page presents an AI-assisted provisional question, starting model and preliminary context. No novelty, feasibility, open-literature status or verified research result is asserted.
- Parked; intake only. Existing milestone ledger and historical sources unchanged.

## 2026-12-03 — Campaign A activation and bounded setup

Owner explicitly requested development of this historical nested Riemann-sum idea, including formalization, research, Lean and a paper. Original M057 line reopened and verified at pinned source commit. Proposed local residual refinement on uniform left grids, exact identity and Lipschitz certificate targets, and a finite-sample obstruction. Six packages defined, with isolated Lean verification and concise manuscript as explicit deliverables. No new proof or literature review undertaken; proposed statements unverified. Local PATH checked: no Lean/Lake/elan/Nix/Rust tools; latexmk/pdflatex present. Hosted CI is candidate for actual Lean verification. A01 ready on next continuation; progress 1/5, formalizing. Other 69 topics parked. No external submission authorized.

## 2026-12-03 — A01 specification freeze

Owner explicitly resumed on Medium. Frozen SPEC-v1.md: signed local residuals, uniform left rule, exact indexing, dyadic telescoping, supplied-Lipschitz certificate, finite-sample noncertification and explicit degenerate interval convention. Twelve expected fixtures in FIXTURES-v1.md; no executions or proofs yet. Clarified absolute versus signed residual and sharpened noncertification target. A-v0 and original historical wording preserved. Setup structural CI 47130438269 and Pages 47130438316 passed. Formalization complete (2/5); A02 ready. All other 69 topics paused. No Lean or manuscript work begun.

## 2026-12-03 — A02 complete

Recorded C001–C006 elementary deductive arguments and C007 three-source orientation in results/A02.md. Exact rational fixtures: 12/12 passed in JavaScript BigInt tool runtime; saved candidate reproduction script and actual result table. No standalone Node rerun or Lean verification. Local residual correction equals ordinary uniform left-grid refinement; supplied Lipschitz certificate sharp for linear functions; finite sample-only obstruction proved informally with scaled polynomial witness. No novelty claim. A01 structural and Pages checks 47131654093 and 47131654128 passed. Progress remains 2/5; A03 ready. Other 69 topics parked.

## 2026-12-03 — A03 proof candidate and CI dispatch

Created isolated Lean v4.19.0 project with mathlib release commit c44e0c8ee63ca166450922a373c7409c5d26b00b, upstream compatible toolchain and transitive manifest retrieved. Authored seven finite theorem candidates including explicit rectangular-to-global index equivalence and real sample-coordinate refinement; finite telescoping is abstract over sequence/correction, not yet instantiated at dyadic grid sizes. Dedicated 10-minute hosted workflow runs cache provisioning, pinned-manifest check and 60-second proof/build commands with axiom prints. No local Lean run, no proof or cache success claimed. A03 remains ready pending actual CI evidence; A04 not started. A02 structural/site workflows 47134421655 and 47134421822 succeeded.

## A03 repair 1 — 2026-12-03

Initial dedicated run 47135709036, job 144357108589: Lean 4.19.0 (6caaee842e94), Lake 5.0.0, all 6641 cache files retrieved and decompressed, manifest check passed. Proof command exited 1 at line 66 (`exact refinement s _ _`): deterministic isDefEq timeout at 200000 heartbeats. Six other theorem axiom reports contain only propext, Classical.choice and Quot.sound; uniform_refinement contains sorryAx due to failed elaboration. Full build did not run. Repair supplies explicit N/r and both function arguments to refinement, retaining theorem statement, pins, heartbeat and wall-clock ceilings. No full verification claimed until new CI passes. Structural and site workflows 47135709001 and 47135709004 passed. A03 remains pending.

## 2026-12-03 — A03 complete

Repaired Lean run 47158516537, job 144439119737, passed both direct checking and Lake build. All seven finite theorems report only propext, Classical.choice, Quot.sound. Evidence in results/A03.md. Real-coordinate refinement checked; endpoint normalization and dyadic specialization not separately formalized. A04 ready for actual interval-integral and Lipschitz claims. Progress remains 2/5; other 69 topics parked. Structural and Pages checks for repair commit passed (47158516653, 47158516592).

## A04 candidate — 2026-12-03

Authored separate analytic module with actual interval-integral residual identity, single-cell Lipschitz bound, finite adjacent-interval decomposition and composite uniform-step bound. Uses pinned mathlib interval integral APIs inspected at v4.19.0. Composite target uses h>=0, endpoint a+N*h and bound N*L*h²/2; normalization to h=(b-a)/N remains an elementary specialization unless separately checked. Dedicated CI now checks the analytic module after the existing finite core build. No analytic theorem accepted until actual compiler and axiom evidence; A04 remains ready. No change to pinned dependencies or previously checked source.

## A04 repair 1 — 2026-12-03

Run 47160677575 job 144446939865: pinned cache, seven finite proofs and build succeeded. Analytic check exited 1. local_residual accepted with standard axioms; local_lipschitz failed due to implicit measure metavariable, residual_decomposition due to endpoint parser ambiguity (`0..x` parsed as float field) and Set versus Finset membership, composite_bound cascaded from malformed decomposition. Repair explicitly types measure as volume, parenthesizes functional endpoints, uses Set.mem_Ico. All four statements retain intended mathematical meaning; no proof assumptions weakened. First of two authorized repair batches. No full analytic verification claimed until new CI. Structural/site checks 47160677371 and 47160677501 passed.

## A04 repair 2 — 2026-12-03

Run 47161478226 job 144449846682: finite core and Lake build passed; local_residual and residual_decomposition have only standard axioms. Remaining failure at local_lipschitz line 33: rewrite could not match `id x` against lambda expression `x`. Composite bound elaborated except transitive sorryAx from local_lipschitz; unused hL warning. Repair uses explicitly typed identity and constant interval-integrability witnesses, then a separately typed subtraction integral equality before rewriting. Renamed unused hL parameter to _hL, retaining hypothesis and statement. Second and final authorized repair batch; new CI pending. If unsuccessful, report partial evidence and close A04 without further repairs. Structural/site workflows 47161478239 and 47161478482 passed.

## 2026-12-03 — A04 complete

Final repair CI 47164081092 job 144459210911 passed. All eleven Lean theorems report only standard axioms propext, Classical.choice, Quot.sound. Four real interval-integral theorems directly checked after finite Lake build. Evidence results/A04.md. Endpoint normalization, combined corrected certificate, dyadic specialization, convergence and finite-sample obstruction remain human-readable derivations, not separate checked declarations. Investigation and verification milestones complete (4/5). A05 ready: concise paper. Structural and Pages 47164081151 and 47164081065 passed. Other 69 topics parked. No external submission authorized.

## 2026-12-03 — A05 complete

Five-page LaTeX manuscript compiled locally; rendered pages inspected, overfull line repaired, one underfull bibliography line remains. Three numerical-analysis sources reopened on 2026-12-03. Source includes mathematical derivations, eleven checked theorem names, exact limitations, six bibliography entries (three literature, three provenance/evidence), reproducibility instructions and AI disclosure. Neutral project byline chosen pending any personal author-byline decision. Local PDF provided to owner; durable source and CI build workflow committed, hosted PDF artifact pending. See paper/README.md for exact local hashes and build provenance. No external submission or transfer. Latest previous Lean 47173194931, structural 47173194714, Pages 47173194724 all passed. A06 ready for final evidence audit; no further research campaign. Separate ZET-0071 factoring-kernel idea parked at owner request.

## 2026-12-03 — A06 concluded

Final archival audit complete; see results/A06.md. Six packages complete, five milestones complete. Eleven checked Lean declarations, twelve exact rational fixtures, five-page manuscript and successful hosted PDF artifact 15769375490 (expires 2027-03-03). Durable LaTeX source and rebuild recipe remain in repo; PDF binary not committed. Source/hash and artifact metadata verified; artifact ZIP not independently rehashed. Owner wants this informal draft retained, publication editing later in math-papers. No transfer or external submission. ZET-0071 factoring-kernel idea preserved and parked. Stop: no active campaigns, 70 paused topics and one concluded. Closure commit CI pending until verified.
