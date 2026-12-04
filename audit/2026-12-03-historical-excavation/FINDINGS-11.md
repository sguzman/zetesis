# E03 batch 4 — final provisional exclusion screen

Source pin: sguzman/MathematicaMathFun at f8cd2d6bd96ec6e356c4067e959504919bccf427. Twelve remaining files retrieved and sampled, with targeted rereads of independent cells. No execution or claim of exhaustive line coverage.

## H44 — Gaussian probes and operation-rank transfers

[collatz-op.wls, 57–119](https://github.com/sguzman/MathematicaMathFun/blob/f8cd2d6bd96ec6e356c4067e959504919bccf427/wls/collatz-op.wls#L57-L119) independently explores Gaussian-weighted polynomial integrals in t, plots and gradients. This is concrete historical provenance for ZET-0003 (M001–M002): the Gaussian factor is independent of t, so these particular integrals alone do not implement moving-window localization. [Lines 227–335](https://github.com/sguzman/MathematicaMathFun/blob/f8cd2d6bd96ec6e356c4067e959504919bccf427/wls/collatz-op.wls#L227-L335) encode distributivity with ranked operators C[1], C[2], C[3] and explore exponentiation of symbolic identities. This reinforces ZET-0002; the registered manuscript assessment already distinguishes valid conjugacy from invalid unrestricted rank shifts. No new theorem or ID.

## H45 — Automated equational reasoning

[proofs_and_stuff.wls, 328–348](https://github.com/sguzman/MathematicaMathFun/blob/f8cd2d6bd96ec6e356c4067e959504919bccf427/wls/proofs_and_stuff.wls#L328-L348) requests axiomatic theories, a quantified implication example and double negation under three explicitly listed addition/inverse axioms. The variable name presburgerArithmetic is not evidence that those axioms characterize Presburger arithmetic; they omit essential structure. Related to ZET-0020 and ZET-0036, but mapping remains provisional until consolidation. A FindEquationalProof invocation is not a verified proof.

## H46 — Independent variational scratch work

[more_collatz_and_analysis.wls, 102–118](https://github.com/sguzman/MathematicaMathFun/blob/f8cd2d6bd96ec6e356c4067e959504919bccf427/wls/more_collatz_and_analysis.wls#L102-L118) requests Euler equations for the graph arc-length integrand sqrt(1+y'^2) and a differential-equation solution. Standard baseline: smooth stationary graphs for fixed endpoints have zero second derivative; the cells do not establish a novel variational principle. Preserve as related to curve geometry (ZET-0004); no new registration.

## Final twelve dispositions

| File | Outcome |
|---|---|
| collatz-log-counting.wls | Exclude; sampled logarithm, factor and count cells tied to Collatz |
| collatz-op.wls | Mixed; H44 |
| collatz_grammar_almost_done.wls | Exclude; orbit grammar and cardinality |
| collatz_grammar_fix_this.wls | Exclude; orbit grammar |
| collatz_grammar_methods_perfected.wls | Exclude; orbit grammar scoring |
| collatz_grammar_new_rules.wls | Exclude; orbit substitution rules |
| collatz_log_stuff.wls | Exclude; orbit grammar and logarithmic weights |
| collatz_template.wls | Exclude; orbit setup and substitution |
| enough_grammars_for_now.wls | Exclude; sampled grammar cells tied to orbit data |
| more_collatz_and_analysis.wls | Mixed; H46 |
| odd_even_odd_eq_proof.wls | Exclude as distinct candidate; parity proof exercises in Collatz context, not validated |
| proofs_and_stuff.wls | Mixed; H45 |

Combined with FINDINGS-09 and FINDINGS-10, all 28 provisional exclusions now have selective dispositions: ten contain retained independent material (including mixed files), eighteen excluded after screening. These are screening decisions, not proof that excluded files contain no other mathematics. No Collatz research is imported. No new problem IDs, execution, literature audit or proof verification. Next E04: screen remaining 19 articles and seven portfolio queued sources, compare expanded research list and existing problem definitions, deduplicate semantically.
