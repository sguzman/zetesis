# Research charter

Zetesis is for personal mathematical inquiry, including invented mathematical systems, recreational questions, computational experiments, algorithms, and questions already studied elsewhere.

## Lifecycle

| State | Meaning | Exit evidence |
| --- | --- | --- |
| inbox | Raw question captured | Intent and ambiguities recorded |
| formalizing | Definitions and precise questions under development | Explicit objects, assumptions and target question |
| exploring | Examples, computations or literature exploration | Reproducible evidence and candidate directions |
| proving | Proof, counterexample or rigorous obstruction sought | Checked proof, counterexample, or bounded attempt report |
| paused | Deliberately suspended | Reason and restart criterion |
| concluded | Current campaign finished, including negative or unresolved outcomes | Result summary, limitations and evidence links |
| graduated | Research moved to a dedicated repository | Destination and exact transferred scope |

States describe work, not the truth of claims. A campaign may return to a prior state; note why in its log. Only owner-approved work is active. In the registry, the next-action field must identify authorization and the next bounded step or state that approval is pending.

## Intake and formalization

1. Preserve the original question verbatim where appropriate; avoid private information in this public repo.
2. Separate motivation from mathematical content. List competing interpretations and choose or ask the owner where necessary.
3. Specify objects, domain, definitions, examples, assumptions, quantifiers and target question. Record known special cases.
4. Identify a tractable first investigation and stopping criteria. Establish the compute and tool budget.
5. Search relevant literature before novelty claims; record primary sources, search terms and dates. Rediscovery is valuable too.
6. Obtain owner authorization for a campaign before moving beyond intake and agreed formalization.

## Claim ledger

Each problem maintains a local claim ledger in PROBLEM.md or a separate linked file. Give claims stable IDs (e.g. C001), exact statement, evidence type, provenance, dependencies, limitations and verification status. Use these evidence types:

- Definition or convention: stipulation, not theorem.
- Example or computational evidence: finite scope only unless exhaustive coverage of a precise domain is proved.
- Conjecture: unproved statement.
- Informal argument: proof candidate or derivation, not independently verified.
- Formal proof: name proof artifact, toolchain and axiom audit; state whether it actually checked.
- Counterexample: witness plus verification of assumptions and failure of conclusion.
- Negative result: precise excluded method or proven impossibility, not a blanket impossibility claim.
- Open question: unresolved, with the best known boundary.

A failed proof attempt is not a counterexample. A bounded search with no witness is not a universal theorem. Separate mathematical validity from novelty and peer review.

## Conclude or graduate

Stop at the agreed success/stop criterion; record outcome, residual questions, reproducibility and known limitations. Concluded does not mean solved. Preserve unsuccessful work and never silently replace earlier evidence.

For graduation, record the destination repository and commit, link back to the original problem, and preserve provenance. For publication, prepare a self-contained candidate with theorem statements, evidence, references, AI contribution disclosure and review status. The owner approves any external submission; the math-papers index is a downstream presentation layer, not the canonical workspace.

## Iteration protocol

See [ITERATION.md](ITERATION.md) for bounded campaigns, durable research handoff, evidence tracking and the High/Medium setup boundary.
