## Motivation and proposed question

What can an interface verifier infer about hidden computation from a restricted stream of observations?

## Proposed model

Define a transition system with an observation map obs:S→O and an allowed set of traces. A verifier sees only observable traces and decides whether a specified safety predicate can be certified. Study indistinguishability between compliant and noncompliant hidden traces.

## Preliminary limits

If two traces with identical observations differ on the target property, no deterministic verifier using only those observations can distinguish both correctly. This is an abstract impossibility statement, not an anti-cheat bypass or an authorization for security testing.

## Status

Parked candidate, intake only. No novelty, empirical or proof claim.
