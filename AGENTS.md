# Agent operating instructions

Read README.md, STATUS.md, docs/RESEARCH.md, docs/REPRODUCIBILITY.md and problems/registry.tsv before changing the repository. For active problems, read their PROBLEM.md and LOG.md plus linked artifacts.

## Scope and iteration

- The owner chooses questions and authorizes research campaigns. Do not manufacture problems or select unrelated work to keep execution going.
- An explicit continuation resumes the next unfinished authorized task. If the registry has no authorized active work, ask for a question; do not expand scope.
- Preserve the raw question and distinguish the owner's intended meaning from agent-proposed formalizations. Ask for a decision only where materially different interpretations prevent meaningful work; otherwise record assumptions and proceed within scope.
- Bound each research batch by a question, method, stopping criterion and resource budget. Do not launch unbounded compute or use paid services, GPU, or external publication without explicit authorization.
- Use Rust for substantial computational experiments by default when suitable, Lean for formal proof when appropriate, and simple text/shell for coordination. Choose other tools only with a recorded rationale. No mandatory language for every problem.

## Evidence and integrity

- Never fabricate citations, search results, computations, proofs, commits, test outcomes or verification. A failed or interrupted run is not a result.
- Label claims as definitions, examples, computational evidence, conjectures, informal arguments, checked formal proofs, counterexamples, negative results or open questions.
- For theorem claims provide exact hypotheses, proof or proof artifact, and verification status. A Lean theorem with sorry, admitted assumptions, or unexpected axioms is not a verified proof. Record toolchain, imports and axiom audit.
- Record bounds, seeds, exact commands, versions, data provenance and limitations for experiments; preserve failed approaches and contradictory evidence.
- Do not claim novelty without a literature review; even a review is not proof of novelty. Attribute known work accurately, and disclose substantive AI assistance in publication drafts.
- This repository is public. Do not commit secrets, private correspondence or personal data. Do not publish externally or contact researchers without approval.

## Handoff

After each meaningful batch, update the relevant LOG.md, PROBLEM.md, registry and STATUS.md as applicable; record completed, pending, blocked and unverified items. Run bash scripts/check.sh and relevant investigation tests. Commit cohesive changes and verify the remote ref when possible. Distinguish remote CI from local tests.

Report concise changes, links, verification and blockers. Stop when the authorized acceptance criteria are met. For ongoing project responses use exactly one terminal status marker from the owner's protocol (CONTINUE, ALL_DONE, QA_REQUIRED, INPUT_REQUIRED, BLOCKED, CONTEXT_LIMIT, WAITING); optionally precede it with MILESTONE. These are reporting markers, not permission to initiate new work.

## Public website

Read docs/WEBSITE.md before creating or modifying PUBLIC.md. Publish only with explicit owner approval recorded in the relevant problem log. Do not copy internal research materials or next-action fields to the site. Run bash scripts/test-site.sh and bash scripts/build-site.sh for website changes; distinguish a passing build from live deployment and human visual inspection.

## Parked work and progress

A paused problem is a backlog entry, never an actionable task without explicit owner resumption. Keep PROGRESS.tsv in sync with documented milestone completion; do not inflate progress or treat it as a probability of solving a problem. No deadlines are implied.

## Iteration setup

Read [docs/ITERATION.md](docs/ITERATION.md) when activating or resuming a campaign. Use a bounded campaign queue and evidence ledger, distinguish setup from research, and follow any recorded High-to-Medium handoff gate. Do not begin a queued task before the owner explicitly resumes after a requested model switch. Do not scaffold or resume other parked problems.
