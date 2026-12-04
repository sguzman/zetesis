# C02 verification — 2026-12-04
Source d737f100eb4cafdbabfd898f6f6761f2a6792872. Hosted Lean verification [47391147122](https://github.com/sguzman/zetesis/actions/runs/47391147122), job 145244546262 succeeded. Lean 4.19.0 commit 6caaee842e94, Lake 5.0.0-6caaee8, mathlib c44e0c8ee63ca166450922a373c7409c5d26b00b. Dependency/cache step and manifest guard succeeded. Actual commands: timeout 90s lake env lean FactoringKernels.lean; sorryAx log guard; timeout 90s lake build. Both direct check and build completed successfully. One of two repair batches consumed, no statement weakened.

| Declaration | Verified scope | Axioms |
|---|---|---|
| fiberEquiv | G equivalent to product fiber over x | propext |
| fiber_card | finite group and finite fiber cardinalities agree | propext, Quot.sound |
| unique_complement | unique b for fixed a,x with ab=x | propext |
| compatible_iff | existence of complement in S iff inverse product belongs to S | propext |
| known_complement | a=x*b^-1 given ab=x | propext |
| product_collision | distinct a1,a2 admit same product x | propext |
| no_exact_decoder | distinct group elements preclude universal decoder of first factor | propext |
| fixture01–04 | exact finite residue list, compatibility, known complement and equal counts modulo 8 | none |

All eleven audited declarations contain no sorryAx or unexpected axioms. Probability statements about independent uniform complements, exact-guess and squared-loss bounds, mod-2^k specialization and cardinality of restricted complement sets remain human-readable derivations in C02-DERIVATION.md, not separate checked probability theorems. No universal factoring-hardness claim. Structural CI 47391147949 passed; website workflow 47391147271 in progress at audit time. C02 closed; C03 ready.
