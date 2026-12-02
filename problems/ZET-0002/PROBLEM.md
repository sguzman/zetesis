# ZET-0002 — Iterated Function Algebra

- Status: paused (parked).
- Owner authorization: historical intake, preservation of errors and preliminary counterexamples, and archive listing only, 2026-12-02.
- Next bounded action: none until explicitly resumed.
- Research budget: none authorized.

## Original curiosity

The owner's 2023 manuscript *The Iterated Romance of Syntax: Capturing the Compositional Dynamics of Polynomials In Syntax* attempts to derive iteration formulas from the relationships between ranked operations rather than solve every function family separately. The original ambition includes reducing higher operations to iterates of lower operations, manipulating operation sequences, and transferring solutions by incrementing operation ranks.

Original author: Salvador Guzman. Date: April 16, 2023. Repository directory: iterated-function-algebra.
[Original PDF](https://github.com/sguzman/articles/blob/c264c26cdfbeb55fbaa230ab47a3875710cee183/data/done/iterated-function-algebra/build/default/default.pdf) · [Original LaTeX](https://github.com/sguzman/articles/blob/c264c26cdfbeb55fbaa230ab47a3875710cee183/data/done/iterated-function-algebra/src/index.tex).
The original LaTeX is preserved unmodified in [sources/index.tex](sources/index.tex), source blob 1de2a9ec8f4c146302c978d1be7bbc6cdeb81175.

## Preliminary reconstruction

Let $f^{\circ n}$ mean n-fold self-composition, including the identity at n=0. Two correct elementary formulas in the manuscript motivate the proposed rank shift:

$$f(x)=\alpha x+\beta,\qquad f^{\circ n}(x)=\alpha^n x+\beta\sum_{k=0}^{n-1}\alpha^k.$$

$$g(x)=\beta x^\alpha,\qquad g^{\circ n}(x)=\beta^{\sum_{k=0}^{n-1}\alpha^k}x^{\alpha^n}.$$

The first holds over the reals; the second holds for positive real x and beta and real alpha. The geometric quotient requires alpha != 1; the sum also covers alpha=1. These are mathematical intake observations, not checked Lean results.

The positive-real monomial is conjugate to the affine map y -> alpha*y + log(beta) via logarithm. This explains the structural correspondence without assuming a universal syntactic rank-shift principle.

## Recovered central question (candidate, not final)

Under which algebraic conditions can closed-form iteration formulas be transferred between families of operations or functions? What information must a symbolic expression retain for such a transfer to preserve its meaning?

The original manuscript's unrestricted rank-shift proposal is false under the standard right-associated tetration interpretation. Its general ambition is not thereby disproved. Preserve the exact failed claims instead of silently weakening them.

## Claim ledger and evidence

See [ASSESSMENT.md](ASSESSMENT.md) for original claims, domain qualifications, elementary derivations, and the explicit counterexamples. No new proof campaign or machine verification was authorized.

## Possible future work (not authorized)

1. Define typed syntax, semantics, operation ranks, and a precise meaning of closed form; separate parameterized iteration from fixed function composition.
2. Recover and formalize the valid affine and monomial formulas and explicit refutations in Lean.
3. Audit related work on function conjugacy, hyperoperations, composition monoids, symbolic iteration and term rewriting; establish what is already known.
4. If approved, identify conditions for a repaired transfer theorem, or document why the proposed approach cannot be extended.
5. Consider a manuscript for math-papers only after a bounded campaign and verification.

## Stop condition

Parked. No research is scheduled or expected. Intake is complete; formalization, investigation, verification and conclusion remain open milestones. A future negative or inconclusive conclusion is acceptable.
