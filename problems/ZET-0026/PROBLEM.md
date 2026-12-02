# ZET-0026 — Unified Arithmetic, Logic and Set Algebra

- Status: paused (parked draft).
- Field: Algebra · Logic · Set representations.
- Owner authorization: draft intake and preliminary mathematical reconstruction only, 2026-12-02.
- Source: [new notes](../../audit/2026-12-02-new-ideas/sources/user-notes.md), [mapping](../../audit/2026-12-02-new-ideas/ideas.tsv).
- Next action: none until explicitly resumed.
- Research budget: none authorized.

## Original intuitions (verbatim)

- N006: find a way to encode logic primitives in arithmaetic. so i can do first order logic by computing arithmaetic.
- N007: finding a way to encode set theoretic operations as artihmaetic. similiar to above
- N008: find a way to encode arithmaetic, logic and set theory with the same formalism. related to the guy named eric who discovered that and operations are basically "min" operation and or is "max". i forgot his name but i saw a youtube vbideo on it

## Proposed question

Which logical and set operations can share a faithful arithmetic representation, and which laws prevent a single ordinary arithmetic from preserving all three structures?

## Candidate formalization

For Boolean a,b in {0,1}, AND=ab=min(a,b), OR=a+b−ab=max(a,b), NOT=1−a. For subsets A of a fixed universe X use characteristic functions χ_A; intersection is pointwise product, union is a+b−ab, complement is 1−a. For a finite domain, evaluate existential and universal quantifiers as 1−∏(1−p_i) and ∏p_i, including empty-domain conventions where applicable. Compare Boolean semiring, min/max lattice and arithmetic polynomial representations; distinguish ordinary number operations from relabeled operations.

## Preliminary context and limitations

The remembered author is very likely Eric C. R. Hehner: [publication list](https://www.cs.toronto.ca/~hehner/publist.html), [Unified Algebra](https://www.cs.toronto.edu/~hehner/UA.pdf), [likely video](https://www.youtube.com/watch?v=niqqm1DRTkE). Also compare [Provenance Analysis and Semiring Semantics for First-Order Logic](https://arxiv.org/abs/2412.07986). Finite model checking by arithmetic does not decide unrestricted first-order validity. Unbounded quantification is not a finite product in general. Boolean operations are idempotent; ordinary addition is not. A characteristic function is a representation on a fixed universe, not an encoding of arbitrary set theory into a single integer.

These are preliminary agent-proposed interpretations and mathematical observations. The linked references are starting points located during intake, not a complete literature audit. No novelty claim, independent review, formal proof check or experiment is asserted.

## Possible first bounded task (not authorized)

Implement no code yet. On resumption, recover Hehner's exact conventions, compare a small finite first-order language and set algebra under compatible representations, and identify a preservation theorem or precise obstruction. Cross-link ZET-0024, ZET-0027, ZET-0029.

## Disposition

Intake complete, 1/5. Formalization, investigation, verification and conclusion not begun. Parked indefinitely. No website publication of this draft without explicit approval.
