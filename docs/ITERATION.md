# Iteration protocol for Zetesis

Established 2026-12-02 during the first resumed question, ZET-0068. Apply to subsequent investigations only when the owner explicitly resumes them. This is an operating procedure, not a blanket authorization for research.

## Setup and execution phases

Use High thinking for conceptualization, scope, ambiguous interpretations, research architecture and handoff design; use Medium for routine bounded exploration once the owner switches. The owner controls the setting. No model is required for every individual task; escalate only for a documented material blocker or owner decision.

Before iteration, preserve the original idea; identify a campaign question, assumptions and non-goals; separate a minimal experimental baseline from final design choices. Create a finite work queue, candidate claims with evidence class, resource bounds and stop criteria, and a handoff. Avoid making setup appear as proof or experimental progress.

During iteration, read current state and perform the next bounded authorized task. Keep all results, including negative findings, in durable project files. Record actual verification, not projected verification. Update current task and dependencies. An unverified result stays unverified; a blocked result must not be promoted to a positive result. A failed branch may be closed with an explicit limitation. Do not invent additional work to prolong the campaign.

A campaign can conclude with an obstruction, an already-known result, or no resolution. Stop at its acceptance criteria; ask the owner before expanding scope or graduating. A parked question never resumes just because its candidate paths exist.

## Suggested file layout

- PROBLEM.md and LOG.md: canonical raw motivation, status and dated history.
- CAMPAIGN.md: scope, authorized work queue and acceptance criteria.
- MODEL.md or versioned specification: explicit objects, assumptions and candidate rules.
- QUEUE.tsv: next bounded work and dependencies.
- CLAIMS.tsv: exact claims/questions, assumptions, evidence state and artifact pointers.
- TEST-VECTORS.tsv or fixtures: expected outcomes distinct from actual observations.
- HANDOFF.md: model-independent resumption instructions, tool limitations and owner decisions.
- results/ or appropriately scoped research code: measured results, proof candidates, checked proofs and negative findings as they arise.

These files are optional until an investigation is activated. Do not retroactively scaffold parked entries. A problem's progress bar records completion of the five lifecycle milestones, not confidence, commercial readiness or likelihood of solution. Mark milestones only with explicit exit evidence.

## Publication

Keep all owner-approved questions on the site. Update status and progress from the canonical registry and ledger. Public summaries must distinguish provisional models, computational tests, counterexamples, informal arguments, checked proofs and open questions. Publication of a question is not validation. Do not expose private data, draft proof logs or internal work queues. External submissions and deployment of actual products require separate approval.

For a campaign-specific decision, follow its scope document and the repository charter. For the first example see [ZET-0068 Campaign A](../problems/ZET-0068/CAMPAIGN.md).
