# ZET-0079 — Real-Valued Conditional Operators and Arithmetic Encodings of If

- Status: paused (owner requested intake only).
- Field: Real analysis · Mathematical logic.
- Source: owner conversation, 2026-12-03 local date.
- Authorization: record the idea, do not pursue it.
- Research budget: none. Resume only on explicit owner authorization.

## Original motivation (verbatim)

> i want to formalize if on the real line. like a function that acts like an if operator. i already sort of do that with -1 to the i and other ways. but i still need to formalize it. not sure if this is a open oproblem or not

## Proposed question (provisional agent interpretation)

How can conditional selection and predicates on the real line be represented as real-valued mathematical functions or arithmetic operators, and what restrictions on the representation make the question substantive?

## Preliminary vocabulary (intake only)

The ordinary Boolean selector is already representable as S(b,x,y)=b*x+(1-b)*y for b in {0,1}, selecting x for b=1 and y for b=0. Indicator and piecewise-defined functions are established mathematical ways to encode predicates; this is general background, not a novelty assessment. The owner's reference to (-1)^i may refer to parity of an integer index i or another encoding; preserve that notation without deciding its meaning. For a real rather than integer index, (-1)^i is not in general a real-valued expression under the usual real exponentiation conventions.

Unresolved choices include whether the aim is a selector on an existing truth value, an operator that turns a real-valued comparison into a truth value, or an exact expression using only a specified class of arithmetic operations. Continuity, differentiability, permitted primitives, equality at a boundary, and exact versus approximate semantics are possible future specification dimensions. These are agent-proposed distinctions, not commitments by the owner.

## Disposition

Intake complete (1/5). No formalization campaign, literature search, proof, computational experiment, novelty claim or website publication in this batch. Whether a restricted variant is open is unassessed. Do not pursue until explicitly resumed. ZET-0071 remains the active investigation.

## Conditional and residual research intake — 2026-12-06

Add exact conditional masks and branch composition: S(b,u,v)=bu+(1-b)v for Boolean b, and distinguish selector construction from exact real predicate representation. Arbitrary threshold indicators are not continuous polynomials. See [ZET-0099](../ZET-0099/PROBLEM.md) and [ZET-0029](../ZET-0029/PROBLEM.md).

Owner-approved intake only; existing status, progress and campaign authorization unchanged.

## Central synthesis — 2026-12-10
The owner activated [ZET-0101](../ZET-0101/PROBLEM.md) for finite representations of unbounded logical computation and exact integral zero detection. This entry remains parked; no separate campaign or progress change.
