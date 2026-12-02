# ZET-0053 — Granular Type Safety and Dependent Bounds

- Status: paused (parked draft).
- Field: Type theory · Program verification.
- Owner authorization: selective historical treatise audit and draft intake across formalizable disciplines, 2026-12-02.
- Source: [original treatise titles](https://github.com/sguzman/articles/blob/c264c26cdfbeb55fbaa230ab47a3875710cee183/notes/treatise.md), [audit](../../audit/2026-12-02-treatise-notes/README.md).
- Next action: none until explicitly resumed.
- Research budget: none authorized.

## Original motivations (verbatim titles)

- T142: [ ] Dependent type theory for safety: create array index type from array + Length type
- T143: [ ] Granular type theory: enabling granular type safety incrementally

Only titles are available in this source; no claim is made about the contents of any underlying essay. The following is an agent-proposed formalization, not an attribution of these definitions or claims to the owner.

## Proposed question

Can programmers strengthen static guarantees incrementally while preserving a defined relationship to earlier less precise programs?

## Candidate mathematical model

For a vector v:Vec A n, use indices Fin n and total lookup Vec A n→Fin n→A. Introduce a precision order between unchecked, checked and statically refined interfaces, plus elaboration rules for runtime guards and proof obligations. Ask which strengthening steps preserve successful behavior.

## Preliminary context and limitations

Dependent indexing and gradual typing are established. The gradual guarantee relates programs differing in annotation precision: https://drops.dagstuhl.de/entities/document/10.4230/LIPIcs.SNAPL.2015.274 . Arbitrary refinements can reject formerly valid programs; a stronger static type does not automatically preserve semantics.

No novelty, empirical finding, verified theorem, or completed literature review is claimed. Any economic, social or scientific application needs explicit assumptions, valid measurement and evidence. The model is not a validation of the historical title.

## Possible first bounded task (not authorized)

Start with bounded indexing and a tiny refinement calculus; prove totality of lookup and a restricted precision/behavior theorem. Compare ZET-0032 and ZET-0033.

## Disposition

Intake complete (1/5). All subsequent milestones parked. No implementation, external data collection or publication authorized. No obligation to resume.
