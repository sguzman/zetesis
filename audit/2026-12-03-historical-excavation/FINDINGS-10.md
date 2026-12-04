# E03 batch 3 — independent grammar and arithmetic cells

Pinned source: sguzman/MathematicaMathFun at f8cd2d6bd96ec6e356c4067e959504919bccf427. Selective text screening, not execution. Eight previously unresolved exclusions assessed; no new registrations.

## H42 — Length-aware grammar scores and factor sequences

[grammar_new_measure_metric.wls](https://github.com/sguzman/MathematicaMathFun/blob/f8cd2d6bd96ec6e356c4067e959504919bccf427/wls/grammar_new_measure_metric.wls#L13-L492) independently examines pi digits (13–87), synthetic symbol sequences (91–131), prime-factor lists with multiplicity and logarithms for integers 1–20 (148–240), and imported text (245–265). Later score variants at 445–492 compare L*f, (L-1)*L*f and (L-1)*f for substring length L and occurrence frequency f. This extends H41 with explicit alternative objectives and H31 with factor-sequence representations. Proposed interpretation: for nonoverlapping replacements of length L by one token, (L-1)*f is gross symbol saving before dictionary overhead; overlapping matches invalidate direct use of raw window frequency. Factor lists computed using FactorInteger are target-side information, not admissible input features for a factoring algorithm unless their computational cost is included. Preserve as candidate baselines for ZET-0016 and ZET-0071; no implementation or claimed gain.

## H43 — Arithmetic indicators and analytic zero detection

[int-trans-logic.wls, 5–203 and 207–235](https://github.com/sguzman/MathematicaMathFun/blob/f8cd2d6bd96ec6e356c4067e959504919bccf427/wls/int-trans-logic.wls#L5-L235) explores factorial divisibility, cosine-squared and floor indicators, sums versus integrals, and Dirac delta applied to algebraic expressions and primality predicates. It also requests digit entropy for a factorial and its square root (207–211). Existing ZET-0015 explicitly concerns delta-based zero detection, so this is historical provenance rather than a new ID. Standard baseline: Wilson's theorem makes the factorial divisibility test a primality indicator for integers j>1. Exact floor of cos²(pi*((j-1)!+1)/j) agrees with that indicator in exact arithmetic; floating-point rounding and continuous integration do not automatically preserve it. Gamma interpolation and discrete counting are distinct. This is an explanatory reconstruction, not an executed result. Entropy cells offer a separate H31 feature baseline, not evidence of predictability.

## Dispositions

| File | Selective review outcome |
|---|---|
| grammar_new_measure_metric.wls | Independent cells; H42; resolves batch 2 truncation |
| int-trans-logic.wls | Mixed; independent arithmetic/analysis cells H43 |
| grammar_deconstruction.wls | Exclude; reviewed grammar operations depend on Collatz sequence |
| grammar_minimal.wls | Exclude; reviewed grammar operations depend on Collatz sequence |
| grammar_stuff.wls | Exclude; reviewed factor and log analysis depends on Collatz |
| grammars_build_up.wls | Exclude; reviewed grammar operations depend on Collatz sequence |
| i_am_a_grammarian_now.wls | Exclude; reviewed grammar operations depend on Collatz sequence |
| grammar_but_it_doesnt_end.wls | Exclude; reviewed grammar operations depend on Collatz sequence |

Cumulative selective dispositions: 16/28. Remaining 12: collatz-log-counting, collatz-op, collatz_grammar_almost_done, collatz_grammar_fix_this, collatz_grammar_methods_perfected, collatz_grammar_new_rules, collatz_log_stuff, collatz_template, enough_grammars_for_now, more_collatz_and_analysis, odd_even_odd_eq_proof, proofs_and_stuff. Review selectively, then reconcile ledger. No exhaustive cell review, no corpus downloads, no execution or novelty validation. Structural tests not run in this connector-only batch.
