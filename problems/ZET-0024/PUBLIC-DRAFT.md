## Motivation and candidate question

How can truth degrees or evidence weights be represented numerically while preserving explicitly chosen logical laws?

## Proposed mathematical starting point

Separate truth degree from evidence strength, probability and counts of witnesses. Candidate truth scale [0,1] with min/max and 1−x, or signed real score s with positive/negative values and zero neutral; use an explicitly chosen order or monotone map into [0,1]. Candidate evidence model on nonnegative numbers or semirings. Test which operations preserve the Boolean endpoints, distributivity, idempotence, negation and implication.

## Preliminary context

Fuzzy logic and many-valued semantics already study graded truth; see [Fuzzy Logic](https://plato.stanford.edu/archives/spr2017/entries/logic-fuzzy/). Ordinary addition on {0,1} is not OR, since 1+1=2; as a count of witnesses this is meaningful but loses Boolean idempotence. A min/max algebra with 1−x on [0,1] satisfies De Morgan laws but not excluded middle at intermediate values. Truth, confidence, and evidence count are not interchangeable.

## Status

Parked draft; historical/intuitive intake only. No novelty or formal verification claim.
