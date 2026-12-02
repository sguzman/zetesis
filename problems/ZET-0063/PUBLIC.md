## Motivation and proposed question

Which recursive specifications permit an infinite process whose every finite observation is computable?

## Proposed model

For streams over an alphabet A, use guarded equations s=a::F(s) with a precise productivity discipline. Distinguish structural termination, guarded corecursion, finite observation, and general partial computation. Model 'fastened anchor points' as a proposed guarded constructor or state invariant, not a settled interpretation.

## Preliminary limits

Productivity is not termination of an infinite stream. General recursion cannot be made universally halting by re-encoding it. Restricted guarded systems can guarantee finite prefixes; a universal halting decider remains impossible. Related ZET-0001.

## Status

Parked candidate, intake only. No novelty, empirical or proof claim.
