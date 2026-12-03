## Historical motivation

This research question arose from the author's historical mathematical notes (M057).

## Proposed mathematical question

Can multilevel or nested Riemann sums provide a rigorous error estimate for an integral?

For an integral over [a,b], define Q_k using a specified nested quadrature grid and consider estimators derived from Q_(k+1)-Q_k. Determine assumptions under which a computable estimator bounds |I-Q_k|, and construct failure cases without those assumptions.

## Preliminary context

A smooth nonnegative bump supported between all finitely sampled nodes can make both sample sums zero while its integral is positive. Agreement of two nested sums alone is not a certificate. For Lipschitz functions, mesh-size error bounds give a baseline; adaptive quadrature and extrapolation are established topics.

## Status

The owner resumed this question for a bounded study of local residual refinement, rigorous error estimates, Lean verification and a short mathematical note. Campaign setup only; no new proof or checked formalization yet. This is a candidate formulation, not an established open problem or a claimed novel result.

The nested local residual specification is now frozen. It distinguishes signed correction from absolute error, specifies a uniform left-endpoint refinement, and identifies a supplied Lipschitz bound as a candidate basis for certification. Twelve expected examples are documented, but proofs and executed checks remain pending.

A02 records elementary deductive arguments: the signed local residual correction exactly equals the change to the uniform refined left sum, and a supplied Lipschitz constant gives a worst-case error radius that shrinks inversely with the refinement factor. A finite-sample polynomial witness shows that sample agreement alone cannot certify unrestricted continuous integrals. 12/12 exact rational fixtures passed. These are not yet machine-checked proofs. The bounded literature orientation places the construction within established quadrature methods.

The finite refinement core now has seven checked Lean theorems, including real-coordinate refinement and abstract telescoping. Actual interval-integral error bounds remain human-readable arguments pending analytic formalization.

All eleven Lean declarations now pass, including the four real interval-integral theorems establishing local residual and composite error bounds under explicit hypotheses. The geometric step-size bound is checked; endpoint normalization, corrected-certificate corollary and finite-sample obstruction remain human-readable arguments. A manuscript is next.

The five-page manuscript, *Nested Riemann Sums: Local Residual Refinement and Certified Quadrature Error*, has been compiled locally. [Manuscript source](https://github.com/sguzman/zetesis/blob/main/problems/ZET-0014/paper/main.tex) and [reproduction notes](https://github.com/sguzman/zetesis/blob/main/problems/ZET-0014/paper/README.md) are available; final evidence audit remains pending.

## Campaign concluded

The bounded research investigation is complete. The [draft manuscript source](https://github.com/sguzman/zetesis/blob/main/problems/ZET-0014/paper/main.tex), [reproduction notes](https://github.com/sguzman/zetesis/blob/main/problems/ZET-0014/paper/README.md) and [evidence audit](https://github.com/sguzman/zetesis/blob/main/problems/ZET-0014/results/A06.md) are retained in the archive. The [compiled manuscript artifact](https://github.com/sguzman/zetesis/actions/runs/47193397851/artifacts/15769375490) expires March 3, 2027; the source remains rebuildable. Eleven checked declarations establish the finite and analytic cores, with the remaining corollaries and obstruction documented as conventional proofs. No novelty or independent publication-readiness claim is made.
