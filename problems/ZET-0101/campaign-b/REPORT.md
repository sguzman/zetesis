# Campaign B — Constructive analytic discovery: final report

Closed 2026-12-10 local date. All five bounded packages completed. The campaign achieved its constructive acceptance criteria: explicit exact compilers from finite program descriptions, independent bounded controls, actual integral evaluation and operation-count comparisons. No solution of the unrestricted research question, general efficiency theorem, or novelty claim. Zero/nonzero is the minimum outcome; computing the entire integral remains a legitimate objective.

## What works

| Input class | Output derived from program rules | Evaluation / certification |
| --- | --- | --- |
| [Residue-additive scalar maps with finite exceptions](B01.md) | Ultimately periodic coefficients; exact rational G | Finite low graph and cycle acceleration; exact zero |
| [Compact local-period construction](B02.md) | Sum of disjoint monomials and arithmetic-progression rational terms | Roots-of-unity symbolic integration formula; implemented certified dyadic interval |
| [Finite-control one-counter maps](B03.md) | One compact rational G per initial control | Pair-cycle acceleration; exact zero and certified integration |
| [Finite-control digit recursion](B04.md) | Coupled analytic equations G(x)=P(x)+A(x)G(x^k), potentially nonrational | Exact zero via reverse graph reachability; sparse recursive support enumeration and certified integration |

The distinguishing feature relative to Campaign A is that coefficient structure is derived from finite transition tables rather than assumed or supplied by an oracle. Termination and nontermination are both classified in the stated classes. The original analytic residual J=integral_0^(1/2) G(x)dx is retained, not replaced with an unrelated surrogate. These are restricted-class constructions, not arbitrary-program translators.

## Concrete computational evidence

All four archived scripts at commit 4ce9c7b733a009fde6eea439d57cdcac45a3d0a9 reran in the V8 isolate and reproduced all six result TSVs byte-for-byte. [Audit](AUDIT.tsv) records blob identifiers. No Node CLI, independent implementation, or wall-clock benchmark claimed. B01 and B02 reuse the same small input domain; aggregate counts are test executions rather than distinct systems.

- B01: 5,580 maps, 85,104 coefficient comparisons.
- B02: same 5,580 maps, 85,104 coefficient comparisons, 11,160 small integral interval comparisons; nine stress rows.
- B03: 7,380 programs, 14,760 residuals, 109,790 coefficient comparisons, 14,760 integral interval comparisons.
- B04: 5,898 programs, 17,626 residuals, 1,128,064 coefficient comparisons, 17,626 integral interval comparisons, four sparse stress rows.

Total 1,408,062 coefficient comparison groups and 43,546 small integral interval comparison groups, excluding separately recorded stress/witness checks. Interval comparisons share the mathematically derived rounding/tail rule, so agreement validates coefficient support and implementation consistency, not independent proof of the tail inequality.

B02 coprime4: 70 measured compact point queries vs 4,840 measured global; 23 vs 1,604 output terms. Coprime6: 186 measured compact queries vs calculated 9,700,488 global expansion requirement (global run not performed). Compact construction at 512-bit precision used 72 high transition evaluations, 186 low-edge visits, 12 residue steps and 188 evaluation scans, vs direct 2,087 transitions and 512 scans; shared 170 weight computations. These categories cannot be converted to a time ratio. At low precision direct may win. B04 powers-of-two case at 4,096-bit precision: 13 retained integral terms, 104 recursive visits (including intermediate controls), 91 emissions vs 45,070 direct digit transitions. Zero-graph construction is finite and not included in those visit counters; bit arithmetic and output cost also not counted. No general runtime bound stronger than the stated class analysis.

## Formal verification

Campaign A core Lean proof package was rechecked after adding the missing dependency-free Lake manifest. Original run 48691394155 failed at setup before elaboration. Repaired run 48694574233 succeeded on Lean 4.19.0; job 149678332865 completed both lake build and lake env lean ZeroCertificates.lean. Actual axiom output in [FORMAL-AUDIT.txt](FORMAL-AUDIT.txt). Five theorems checked, no sorryAx or unexpected axioms. This validates natural-number AND/OR, rank-bound and termination, and closed nonterminal-set lemmas only, NOT B01–B04 periodicity, compiler correctness, analytic equations, or integral convergence. Those remain informal derivations plus finite computational evidence. B04 structural workflow 48694574291 and existing approved Pages workflow 48694574268 succeeded; no PUBLIC.md added or expanded. B05 closure CI not yet observed.

## Prior art (targeted, not exhaustive)

Searches 2026-12-10: one-counter reachability and cycle acceleration; automatic sequences and Mahler functional equations; rational power series and eventual periodicity.
- Haase, Kreutzer, Ouaknine, Worrell, Reachability in Succinct and Parametric One-Counter Automata (2009), author abstract https://people.mpi-sws.org/~joel/publications/onecounter09abs.html and Oxford record https://ora.ox.ac.uk/objects/uuid%3A18ad460c-18d3-482b-bb90-393904c57087. Established one-counter reachability and succinct arithmetic approaches; B01–B03 use a particularly simple deterministic high graph with additive drift, and add the residual/integral output. No general one-counter complexity improvement established. Abstract/record inspected, not a line-by-line proof comparison.
- Allouche and Shallit, Automatic Sequences: Theory, Applications, Generalizations (2003), author book page https://cs.uwaterloo.ca/~shallit/asas.html and k-regular chapter https://www.cambridge.org/core/books/abs/automatic-sequences/kregular-sequences/474383BEAD7CF7CFFC5C406CDE05D1FF. B04 digit rules are finite automaton computations on canonical digit words (least significant first), with output in {0,1}. Their coefficient functions are automatic: the finite collection of state-dependent sequences plus possible exceptional n=0 adjustments yields a finite digit kernel. The class and its basic generating-function theory are established.
- Bell, Chyzak, Coons, Dumas, Criteria for regularity of Mahler power series and Becker's conjecture, journal abstract https://www.sciencedirect.com/science/article/pii/S0022314X17300021. The abstract describes the established relationship between regular series and Mahler equations. B04's finite system of polynomial dilation equations is an elementary instance of this mathematical framework, not a new discovery of Mahler equations. Its use here as a termination residual compiler and exact integral evaluator is an application/prototype; novelty of that application is unassessed. Full articles not reviewed.

These antecedents are useful tools for continuing constructive work, not counterexamples to the obtained compiler results. No universal impossibility result was needed to close B.

## Remaining directions (not active)

A useful next investigation would bridge the two constructive mechanisms rather than merely adding more examples: programs that interleave bounded additive loops with digit-consuming operations. Seek a finite description of the residual via a sound phase decomposition, finite summaries of additive loops, and recursive functional equations when the digit consumption decreases a suitable well-founded measure. Establish exact semantics and output extraction before evaluating performance. Test whether the hybrid class yields functions outside the two current compiler templates, with independent counterexample and cost controls. Do not assume closure under arbitrary composition. Alternatively consider deriving a tractable residual via certified approximation when no exact symbolic class is known. Both require explicit owner authorization; no automatic Campaign C, no Collatz-specific work.

Campaign B complete. General research question remains open; the attained positive restricted-class constructions, tests, and selected core Lean results are preserved.
