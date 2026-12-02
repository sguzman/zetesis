## Motivation and candidate question

Which logical and set operations can share a faithful arithmetic representation, and which laws prevent a single ordinary arithmetic from preserving all three structures?

## Proposed mathematical starting point

For Boolean a,b in {0,1}, AND=ab=min(a,b), OR=a+b−ab=max(a,b), NOT=1−a. For subsets A of a fixed universe X use characteristic functions χ_A; intersection is pointwise product, union is a+b−ab, complement is 1−a. For a finite domain, evaluate existential and universal quantifiers as 1−∏(1−p_i) and ∏p_i, including empty-domain conventions where applicable. Compare Boolean semiring, min/max lattice and arithmetic polynomial representations; distinguish ordinary number operations from relabeled operations.

## Preliminary context

The remembered author is very likely Eric C. R. Hehner: [publication list](https://www.cs.toronto.ca/~hehner/publist.html), [Unified Algebra](https://www.cs.toronto.edu/~hehner/UA.pdf), [likely video](https://www.youtube.com/watch?v=niqqm1DRTkE). Also compare [Provenance Analysis and Semiring Semantics for First-Order Logic](https://arxiv.org/abs/2412.07986). Finite model checking by arithmetic does not decide unrestricted first-order validity. Unbounded quantification is not a finite product in general. Boolean operations are idempotent; ordinary addition is not. A characteristic function is a representation on a fixed universe, not an encoding of arbitrary set theory into a single integer.

## Status

Parked draft; historical/intuitive intake only. No novelty or formal verification claim.
