# ZET-0014 — Nested Quadrature and Certified Error

- Status: concluded (Campaign A; A01–A06 complete).
- Field: Numerical analysis.
- Owner authorization: historical intake 2026-12-02; explicitly resumed 2026-12-03 for bounded mathematical research, Lean verification and a paper.
- Source: [original notes](https://github.com/sguzman/articles/blob/c264c26cdfbeb55fbaa230ab47a3875710cee183/notes/math.md), [complete audit](../../audit/2026-12-02-math-notes/ideas.tsv).
- Next action: none; archived research draft.
- Research budget: bounded CPU-only campaign; see CAMPAIGN.md.

## Original curiosities (verbatim)

- M057: Nested riemann sum: While taking a riemann sum, use another riemann to calculate the error of the raw sum

## Proposed mathematical question

Can multilevel or nested Riemann sums provide a rigorous error estimate for an integral?

## Candidate formalization

For an integral over [a,b], define Q_k using a specified nested quadrature grid and consider estimators derived from Q_(k+1)-Q_k. Determine assumptions under which a computable estimator bounds |I-Q_k|, and construct failure cases without those assumptions.

This is an agent-proposed reconstruction of ambiguous historical notes, not a final owner-approved formal problem.

## Preliminary assessment / known baseline / limitations

A smooth nonnegative bump supported between all finitely sampled nodes can make both sample sums zero while its integral is positive. Agreement of two nested sums alone is not a certificate. For Lipschitz functions, mesh-size error bounds give a baseline; adaptive quadrature and extrapolation are established topics.

These are elementary or standard background observations and proposed interpretations, not a completed literature audit, novelty claim, checked Lean proof, or executed experiment.

## Possible first bounded task (not authorized)

Begin with Lipschitz or C² function classes and a known derivative bound. Compare rigorous upper bounds with heuristic difference estimates; preserve adversarial examples.

If resumed, confirm the intended question and scope, audit the literature, and agree on stopping criteria before any campaign. A refutation, rediscovery or inconclusive result is acceptable.

## Progress and disposition

Historical intake complete (1/5 milestones). Formalization, investigation, verification and conclusion not started. Parked indefinitely; no obligation to resume.

## 2026-12-03 — Campaign A activation and bounded setup

Owner explicitly requested development of this historical nested Riemann-sum idea, including formalization, research, Lean and a paper. Original M057 line reopened and verified at pinned source commit. Proposed local residual refinement on uniform left grids, exact identity and Lipschitz certificate targets, and a finite-sample obstruction. Six packages defined, with isolated Lean verification and concise manuscript as explicit deliverables. No new proof or literature review undertaken; proposed statements unverified. Local PATH checked: no Lean/Lake/elan/Nix/Rust tools; latexmk/pdflatex present. Hosted CI is candidate for actual Lean verification. A01 ready on next continuation; progress 1/5, formalizing. Other 69 topics parked. No external submission authorized.

[Campaign](CAMPAIGN.md) · [Candidate model](MODEL.md) · [Queue](QUEUE.tsv) · [Claims](CLAIMS.tsv) · [Handoff](HANDOFF.md)

## 2026-12-03 — A01 specification freeze

Owner explicitly resumed on Medium. Frozen SPEC-v1.md: signed local residuals, uniform left rule, exact indexing, dyadic telescoping, supplied-Lipschitz certificate, finite-sample noncertification and explicit degenerate interval convention. Twelve expected fixtures in FIXTURES-v1.md; no executions or proofs yet. Clarified absolute versus signed residual and sharpened noncertification target. A-v0 and original historical wording preserved. Setup structural CI 47130438269 and Pages 47130438316 passed. Formalization complete (2/5); A02 ready. All other 69 topics paused. No Lean or manuscript work begun.

## 2026-12-03 — A02 complete

Recorded C001–C006 elementary deductive arguments and C007 three-source orientation in results/A02.md. Exact rational fixtures: 12/12 passed in JavaScript BigInt tool runtime; saved candidate reproduction script and actual result table. No standalone Node rerun or Lean verification. Local residual correction equals ordinary uniform left-grid refinement; supplied Lipschitz certificate sharp for linear functions; finite sample-only obstruction proved informally with scaled polynomial witness. No novelty claim. A01 structural and Pages checks 47131654093 and 47131654128 passed. Progress remains 2/5; A03 ready. Other 69 topics parked.

## 2026-12-03 — A03 complete

Repaired Lean run 47158516537, job 144439119737, passed both direct checking and Lake build. All seven finite theorems report only propext, Classical.choice, Quot.sound. Evidence in results/A03.md. Real-coordinate refinement checked; endpoint normalization and dyadic specialization not separately formalized. A04 ready for actual interval-integral and Lipschitz claims. Progress remains 2/5; other 69 topics parked. Structural and Pages checks for repair commit passed (47158516653, 47158516592).

## 2026-12-03 — A04 complete

Final repair CI 47164081092 job 144459210911 passed. All eleven Lean theorems report only standard axioms propext, Classical.choice, Quot.sound. Four real interval-integral theorems directly checked after finite Lake build. Evidence results/A04.md. Endpoint normalization, combined corrected certificate, dyadic specialization, convergence and finite-sample obstruction remain human-readable derivations, not separate checked declarations. Investigation and verification milestones complete (4/5). A05 ready: concise paper. Structural and Pages 47164081151 and 47164081065 passed. Other 69 topics parked. No external submission authorized.

## 2026-12-03 — A05 complete

Five-page LaTeX manuscript compiled locally; rendered pages inspected, overfull line repaired, one underfull bibliography line remains. Three numerical-analysis sources reopened on 2026-12-03. Source includes mathematical derivations, eleven checked theorem names, exact limitations, six bibliography entries (three literature, three provenance/evidence), reproducibility instructions and AI disclosure. Neutral project byline chosen pending any personal author-byline decision. Local PDF provided to owner; durable source and CI build workflow committed, hosted PDF artifact pending. See paper/README.md for exact local hashes and build provenance. No external submission or transfer. Latest previous Lean 47173194931, structural 47173194714, Pages 47173194724 all passed. A06 ready for final evidence audit; no further research campaign. Separate ZET-0071 factoring-kernel idea parked at owner request.

## 2026-12-03 — A06 concluded

Final archival audit complete; see results/A06.md. Six packages complete, five milestones complete. Eleven checked Lean declarations, twelve exact rational fixtures, five-page manuscript and successful hosted PDF artifact 15769375490 (expires 2027-03-03). Durable LaTeX source and rebuild recipe remain in repo; PDF binary not committed. Source/hash and artifact metadata verified; artifact ZIP not independently rehashed. Owner wants this informal draft retained, publication editing later in math-papers. No transfer or external submission. ZET-0071 factoring-kernel idea preserved and parked. Stop: no active campaigns, 70 paused topics and one concluded. Closure commit CI pending until verified.
