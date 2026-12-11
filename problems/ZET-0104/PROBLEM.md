# ZET-0104 — Neural Approximation Spectroscopy

- Status: paused (parked intake).
- Field: Approximation theory · Neural representations · Mathematical information · Inverse problems.
- Owner authorization: 2026-12-11, register the proposed title and research direction, leave parked.
- Next action: none until explicit owner resumption.
- Research budget: none authorized.

## Original curiosity (verbatim excerpt)

> i have this idea that the function itself is basically infinite resolution. and that the neural network can basically only get a low resolution snapshot. and the idea is what sort of information will different networks encode. and the idea is that represents some sine qua of the substrate of the function.

The motivating example is f(x)=x*x. The owner wants to use constrained networks as instruments to investigate the function, rather than merely improve prediction. Preserve both the encoded information and what fails to be encoded.

## Proposed central question

Can a family of architecture-dependent, capacity-constrained neural representations act as a collection of imperfect measuring instruments whose response profiles reveal intrinsic or otherwise useful structural properties of mathematical functions?

The spectroscopy metaphor is intentional: change the instrument (activation, architecture, budget, objective, sampling or precision), observe its response and infer structural features of the target. Whether those features are intrinsic rather than artifacts of the instrument is an open question. The approved title is a research label, not a novelty claim.

## Candidate formalization (agent proposals, not frozen)

Fix a compact domain D, function space X, norm or loss, and architecture family A with an explicitly defined budget n. Let H(A,n) be the realizable functions. Define

    E_f(A,n) = inf_{g in H(A,n)} ||f-g||_X
    Phi_n(f) = (E_f(A_1,n), ..., E_f(A_k,n)).

The full profile across n may be more informative than one budget. Define residuals R=f-g for exact minimizers when they exist or explicitly epsilon-optimal approximants otherwise. Distinguish empirical training error from best achievable error; an infimum need not be attained. Consider additional response channels: residual frequency/derivative structure, symmetry retention, response to rescaling/translation, and complexity needed for a prescribed accuracy. Compare parameters, function-space equivalence classes and architecture-independent observables; raw weights are not canonical because of permutation and other parameter symmetries.

Potential interpretations of resolution: parameter count, bit precision, sample density, bandwidth, norm tolerance and representation class. These are distinct. Infinite input-output resolution does not imply infinite description length or information: x^2 has a compact exact description, and a quadratic activation can encode it exactly. The research should investigate compressibility and intrinsic structure, not assume all networks are necessarily lossy. For finite ReLU networks on an interval with nonempty interior, the realized function is piecewise affine, unlike x^2; this is an elementary motivating contrast, not a new theorem.

## Questions and controls

- Which function properties persist under deliberately low-capacity representation? Can symmetry, smoothness, periodicity, polynomial degree, discontinuities or compositional structure be recovered?
- Do profiles or residuals distinguish function classes, and under what equivalences? Can structurally distinct functions have identical profiles? For sign-symmetric hypothesis classes and symmetric norms, f and -f already have equal best errors; error alone is not universally identifying.
- Do profiles encode the target itself or architectural inductive bias, training procedure and sampling artifacts? Can ensembles of probes disambiguate them?
- Can approximation spectra predict structural relatedness, complexity or more efficient exact representations? What information is lost irrecoverably under a finite set of measurements?
- How do capacity, precision, data coverage, optimization and generalization interact? Separate information-theoretic and computational limitations.

Initial target suite: x^2, x^3, |x|, exp(x), sin(x), floor(x) on explicitly specified bounded intervals (including a jump for floor), with affine, constant, shifted, rescaled and sign-flipped controls. Compare ReLU, tanh, sinusoidal and quadratic activations and classical polynomial, Fourier and spline baselines. Fix norm and domain, account for output scaling, precision and parameter budgets; discontinuous targets require care in uniform versus L2 error. Use dense independent evaluation with appropriate analytic controls; finite sampling does not certify uniform error.

## Related work (orientation only)

Approximation theory, nonlinear approximation and widths, spectral bias, Barron spaces, rate-distortion theory, implicit neural representations, symbolic regression, and inverse problems are starting points. No targeted literature/novelty audit completed at intake. Prior conceptual plots were illustrations, not measurements. A future review should establish overlap and identify a discriminating question rather than presume novelty.

Related Zetesis entries:
- [ZET-0004 — Curvature, Information and Polygonal Approximation](../ZET-0004/PROBLEM.md)
- [ZET-0025 — Functional Projections and Representation Spaces](../ZET-0025/PROBLEM.md)
- [ZET-0074 — Generating-Function Structural Signatures](../ZET-0074/PROBLEM.md)
- [ZET-0093 — Algebraic Representations of Neural Network Composition](../ZET-0093/PROBLEM.md)
- [ZET-0096 — Structural Coefficient Compression](../ZET-0096/PROBLEM.md)

## Claim ledger

| ID | Statement | Evidence type | Verification / limitations |
| --- | --- | --- | --- |
| C001 | Approximation error profiles are defined relative to architecture, budget, domain and loss. | Proposed definition | No measured profile. |
| C002 | Infinite graph resolution need not imply infinite description length; x^2 is a compact exact expression. | Elementary example | No universal information measure assumed. |
| C003 | Quadratic activation represents x^2 exactly; finite ReLU networks on an interval are piecewise affine. | Elementary examples | Assumes standard activations and appropriate output; no new proof artifact. |
| C004 | Sign-symmetric hypothesis classes give equal best norm errors for f and -f. | Informal argument | Map g to -g; not a claim about other response channels. |
| C005 | Multi-architecture constrained encodings may reveal structural signatures. | Conjecture / open question | No evidence of general identifiability or novelty. |

## Proposed research roadmap (not authorized)

A. Literature and definitions: establish related theory, specify resolution, function class, probes and identifiability criteria; identify known counterexamples and a discriminating question.
B. Analytical calibration: compute or bound approximation profiles for simple targets and baselines; separate exact representability, approximation rates and finite-precision limits.
C. Controlled empirical spectroscopy: train matched-budget models with fixed splits, repeated seeds, held-out evaluation and residual diagnostics; compare optimization gaps and sampling effects. Use a small CPU-only pilot only after explicit scope and budget approval.
D. Invariance and discrimination: test symmetry, translation, scaling, composition, collisions and architecture confounds; evaluate against non-neural baselines.
E. Inverse reconstruction: ask which structural features can be inferred from profiles/residuals, seek identifiability conditions or counterexamples, and distinguish useful classification from impossible universal reconstruction.

Stop after intake now. Future campaigns require explicit owner authorization, a bounded queue, resource limits, evidence and acceptance criteria. No training, experiments, implementation, proofs, external publication or website PUBLIC.md authorized.

## Progress

Intake complete (1/5); remaining milestones not started. See PROGRESS.tsv. No research result or novelty claim.
