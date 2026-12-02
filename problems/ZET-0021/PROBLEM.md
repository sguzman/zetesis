# ZET-0021 — Euler Spectral Calculus for Polynomials

- Status: paused (parked draft).
- Field: Algebra · Differential operators.
- Owner authorization: draft intake and preliminary mathematical reconstruction only, 2026-12-02.
- Source: [new notes](../../audit/2026-12-02-new-ideas/sources/user-notes.md), [mapping](../../audit/2026-12-02-new-ideas/ideas.tsv).
- Next action: none until explicitly resumed.
- Research budget: none authorized.

## Original intuitions (verbatim)

- N001: the idea that b/x is a multiplicative operator for deriving monomials. i was talking to gemini and it mentioned that there arelady is something called a euler operator for extracting the exponent from a monomial so im on to something i think that may or may not have been already formalized. its like x \* d/dx or something like that. and then i would need to extend that to polynomials but it may be easier since multiplication distributes.

## Proposed question

Can differentiation and related operators on polynomial spaces be decomposed into degree-sensitive multiplication and spectral projections?

## Candidate formalization

For a monomial m(x)=a x^b, m'(x)=(b/x)m(x) for x≠0 (integer b≥0, with the derivative at zero handled polynomially). Define E=xD on R[x]. Then E(x^k)=k x^k, and D=x^{-1}E off zero. For p=∑a_k x^k, E p=∑k a_k x^k. On polynomials of degree at most N, the Lagrange spectral projector P_k=∏_{0≤j≤N,j≠k}(E-jI)/(k-j) isolates a_k x^k. Consider how D, scaling and other operators act in this representation.

## Preliminary context and limitations

The Euler operator and its monomial eigenfunctions are established mathematics; see [A new perspective on single and multi-variate differential equations](https://www.sciencedirect.com/science/article/pii/S0377042703006162). The scalar b/x is not one universal multiplier for differentiating every polynomial: D(1)=0 forces any such multiplier to vanish, but D(x)=1. For p nonzero at x, p'/p is a function-specific logarithmic derivative, not a linear universal multiplication operator. Dividing by x must not be taken literally at zero. The spectral projector is elementary finite-dimensional interpolation, not a novelty claim.

These are preliminary agent-proposed interpretations and mathematical observations. The linked references are starting points located during intake, not a complete literature audit. No novelty claim, independent review, formal proof check or experiment is asserted.

## Possible first bounded task (not authorized)

Start with finite-degree polynomial spaces and verify the operator identities and projectors in Lean. Compare degree-dependent multipliers with genuine differential operators; consider multivariate homogeneous components only after the baseline. Related: ZET-0002, ZET-0007, ZET-0025.

## Disposition

Intake complete, 1/5. Formalization, investigation, verification and conclusion not begun. Parked indefinitely. No website publication of this draft without explicit approval.
