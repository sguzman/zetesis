# E03 batch 2 — provisional exclusion review

Source pin: sguzman/MathematicaMathFun at f8cd2d6bd96ec6e356c4067e959504919bccf427. Read-only textual screening; no execution. This supplementary ledger records nine provisional exclusions reviewed for independent material; inventory labels are retained as original classification until reconciliation. No new problem IDs.

## H40 — Independent symbolic iteration and expression structure

- [backtomath.wls, lines 130–216 and 342–394](https://github.com/sguzman/MathematicaMathFun/blob/f8cd2d6bd96ec6e356c4067e959504919bccf427/wls/backtomath.wls#L130-L216): nested sine, point-dependent ratio sin(sin(x))/sin(x), and expanded iterations of x²+x. The ratio is not evidence of a constant eigenvalue. The polynomial cells are an independent example of symbolic expression growth.
- [discrete-alge.wls, lines 98–110](https://github.com/sguzman/MathematicaMathFun/blob/f8cd2d6bd96ec6e356c4067e959504919bccf427/wls/discrete-alge.wls#L98-L110): rational recurrence (2x+3)/(x+4), RSolve, NestList and Composition. A standard Möbius matrix-power baseline is a proposed interpretation, not a recovered result.
- [trees.wls, lines 29–85](https://github.com/sguzman/MathematicaMathFun/blob/f8cd2d6bd96ec6e356c4067e959504919bccf427/wls/trees.wls#L29-L85): expression trees of compositions and higher derivatives.
- [iteration_as_FSM.wls, lines 44–253](https://github.com/sguzman/MathematicaMathFun/blob/f8cd2d6bd96ec6e356c4067e959504919bccf427/wls/iteration_as_FSM.wls#L44-L253): expression graphs, affine substitution, simplification and graph edge comparisons. Graph edge sets alone need not encode multiplicity, operand order or semantic equivalence.

Crosswalk: ZET-0002 explicitly investigates transfer of iteration formulas between families; ZET-0016 explicitly distinguishes canonicalization from compact representations; ZET-0020 investigates valid rewrites with side conditions. Preserve these as antecedents, not new registrations.

## H41 — Sequence grammar as compression baseline

[grammar_fun.wls, lines 9–21, 92–185, 188–253](https://github.com/sguzman/MathematicaMathFun/blob/f8cd2d6bd96ec6e356c4067e959504919bccf427/wls/grammar_fun.wls#L9-L253) contains digit counts for pi, Wikipedia text character windows, frequency times substring length rankings and token substitution. Independently relevant to H31, ZET-0016 and potential ZET-0071 feature extraction. The frequency-times-length score is not actual compression gain: overlaps, dictionary overhead and token encoding costs must be accounted for. No corpus was fetched or compression measured.

## Review ledger

| File | Disposition |
|---|---|
| backtomath.wls | Mixed; H40 |
| discrete-alge.wls | Mixed; H40; generic transform scratch cells not a new problem |
| grammar_fun.wls | Independent sequence grammar cells; H41 |
| grammar_new_measure_metric.wls | Retrieved; output truncation prevented reliable classification; revisit |
| iteration_as_FSM.wls | Mixed/independent expression graph cells; H40 |
| lang_id_at_limit.wls | Exclude: reviewed sequence statistics depend on Collatz |
| log-props.wls | Exclude as research candidate: generic fractional logarithm plots embedded in Collatz investigation; no distinct question established |
| tick_tock.wls | Exclude: Collatz-specific interpolation |
| trees.wls | Independent composition/derivative tree cells; H40 |

Eight dispositions assessed; one retrieved but not fully assessed. Nineteen other provisional exclusions remain unreviewed. Next: complete selective review of ambiguous grammar and algebra files in small chunks; reconcile inventory after review. No new experimental or novelty claim. No changes to registered problems. Structural check not run in this connector-only batch.
