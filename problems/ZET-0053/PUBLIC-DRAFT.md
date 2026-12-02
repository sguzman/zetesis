## Motivation and proposed question

Can programmers strengthen static guarantees incrementally while preserving a defined relationship to earlier less precise programs?

## Proposed model

For a vector v:Vec A n, use indices Fin n and total lookup Vec A n→Fin n→A. Introduce a precision order between unchecked, checked and statically refined interfaces, plus elaboration rules for runtime guards and proof obligations. Ask which strengthening steps preserve successful behavior.

## Preliminary limits

Dependent indexing and gradual typing are established. The gradual guarantee relates programs differing in annotation precision: https://drops.dagstuhl.de/entities/document/10.4230/LIPIcs.SNAPL.2015.274 . Arbitrary refinements can reject formerly valid programs; a stronger static type does not automatically preserve semantics.

## Status

Parked candidate, intake only. No novelty, empirical or proof claim.
