# ZET-0007 — Function-Relative Calculus and Coordinate Straightening

- Status: paused (parked candidate).
- Field: Analysis · Differential geometry.
- Owner authorization: historical idea audit and curated backlog intake, 2026-12-02. No research execution authorized.
- Source: [original notes](https://github.com/sguzman/articles/blob/c264c26cdfbeb55fbaa230ab47a3875710cee183/notes/math.md), [complete audit](../../audit/2026-12-02-math-notes/ideas.tsv).
- Next action: none until explicit owner resumption.
- Research budget: not set.

## Original curiosities (verbatim)

- M038: Rigorous formalism for how mapping Reals (and reals subsets) to Reals functions - for example that just take a line and stretch it
- M059: Creating a relativized version of $R^2$ where the identity curve , $f(x)=x$, is equivalent to another function like $x^2$ or $sin(x)$
- M060: Understanding the derivative of a function in reference to another function
- M073: Destructuring function application into eucleaean operations
- M075: Localizing euclidean operations
- M078: Creating an alternative to cartesian coordinate system using dot product and function/vector. Its similar to polar but has two 0s and a 1 and -1
- M089: Nesting euclidean plane and operations into domain specific spaces
- M095: All curves correspond to a straight line in respective space

## Proposed mathematical question

How can one express differentiation and geometric structure relative to a chosen reference function instead of the usual coordinate?

## Candidate formalization

For differentiable f,g on an interval with g a differentiable local coordinate and g' nonzero, define D_g f=(f∘g^{-1})'∘g=f'/g'. Explore how chain rules, higher derivatives and metrics transform. Separately, investigate when an embedded curve can be straightened by a change of coordinates that preserves specified structure.

This is an agent-proposed reconstruction of ambiguous historical notes, not a final owner-approved formal problem.

## Preliminary assessment / known baseline / limitations

For any continuous graph y=f(x), the homeomorphism (x,y)↦(x,y-f(x)+x) sends its graph to y=x. This changes ambient metric properties; it does not straighten arbitrary curves by isometries. The note about two zeros and ±1 does not yet specify a coordinate system.

These are elementary or standard background observations and proposed interpretations, not a completed literature audit, novelty claim, checked Lean proof, or executed experiment.

## Possible first bounded task (not authorized)

Start with invertible reference functions on intervals, then distinguish local versus global transformations, singularities at g'=0, and what geometric invariants survive.

If resumed, confirm the intended question and scope, audit the literature, and agree on stopping criteria before any campaign. A refutation, rediscovery or inconclusive result is acceptable.

## Progress and disposition

Historical intake complete (1/5 milestones). Formalization, investigation, verification and conclusion not started. Parked indefinitely; no obligation to resume.
