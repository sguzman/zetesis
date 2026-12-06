# ZET-0025 — Functional Projections and Representation Spaces

- Status: paused (parked draft).
- Field: Functional analysis · Representation theory.
- Owner authorization: draft intake and preliminary mathematical reconstruction only, 2026-12-02.
- Source: [new notes](../../audit/2026-12-02-new-ideas/sources/user-notes.md), [mapping](../../audit/2026-12-02-new-ideas/ideas.tsv).
- Next action: none until explicitly resumed.
- Research budget: none authorized.

## Original intuitions (verbatim)

- N005: you may already ahve this. but treating a dot product of real functions as alternativfe way to represent functions. but idk what the "problem" here is. like maybe a formal way to explore alternative representations or treating the "base" function as a projection space? idk

## Proposed question

Which families of inner-product probes provide faithful, stable and efficient representations of real functions?

## Candidate formalization

Let H=L²(I) for a finite interval. Given probes φ_j in H, define A(f)=(⟨f,φ_j⟩)_j. A single nonzero probe yields the orthogonal projection ⟨f,φ⟩φ/||φ||² onto its span. An orthonormal basis gives coefficients and norm-convergent reconstruction f=∑⟨f,φ_j⟩φ_j. Generalize to finite-dimensional subspaces, dictionaries and frames, with a defined norm and stability criterion.

## Preliminary context and limitations

This is the established theory of Hilbert-space expansions; see [Hilbert Spaces and Vector Integrals](https://bookdown.org/d1barturbo/fda_course_notes_clean/hilbert-spaces-and-vector-integrals.html). A single dot product cannot distinguish all functions in a space of dimension greater than one. A finite probe family generally has an orthogonal complement. L² equality is almost everywhere, not pointwise; reconstructing arbitrary point values needs additional regularity.

These are preliminary agent-proposed interpretations and mathematical observations. The linked references are starting points located during intake, not a complete literature audit. No novelty claim, independent review, formal proof check or experiment is asserted.

## Possible first bounded task (not authorized)

Choose a restricted function class and compare monomials, orthogonal polynomials, trigonometric bases and Gaussian probes for uniqueness, conditioning and approximation error. Distinguish this global representation question from the local scanning question ZET-0003 and exponential approximation ZET-0013.

## Disposition

Intake complete, 1/5. Formalization, investigation, verification and conclusion not begun. Parked indefinitely. No website publication of this draft without explicit approval.

## Coefficient dynamics program intake — 2026-12-06

Owner approved preserving these selected directions as future tracks of this existing problem, not resuming it or authorizing a campaign. Existing status, milestones and completed evidence remain unchanged.

- 31. Automatic optimal basis discovery — Find the representation that makes a particular mathematical operation simplest or cheapest.

Related: [ZET-0028](../ZET-0028/PROBLEM.md), [ZET-0095](../ZET-0095/PROBLEM.md), [ZET-0096](../ZET-0096/PROBLEM.md). [Program index](../../docs/research-programs/coefficient-dynamics/README.md) · [complete selection ledger](../../docs/research-programs/coefficient-dynamics/INTAKE.tsv). No new research or website publication.
