# Zetesis

A personal laboratory and general problem registry for owner-defined questions in mathematics, computing, science, finance, economics, engineering, design and other fields. Practical problems, vague curiosities and existing technologies are welcome; formal mathematical novelty is not required.

A question does not need academic prestige, commercial value, novelty, or a prospective publication to belong here. The purpose is to understand things that are interesting to the owner.

## Start here

- [Research charter and workflow](docs/RESEARCH.md)
- [Historical mathematical idea audit](audit/2026-12-02-math-notes/README.md) — source notes and curated parked candidates.
- [New mathematical intuition intake](audit/2026-12-02-new-ideas/README.md) — 13 new notes and nine draft problems.
- [Historical computer science idea audit](audit/2026-12-02-cs-notes/README.md) — eight notes and four draft investigations.
- [Historical treatise-title audit](audit/2026-12-02-treatise-notes/README.md) — 189 titles, 31 parked multidisciplinary draft investigations.
- [Problem registry](problems/registry.tsv) — canonical list of active, parked and concluded investigations.
- [Problem intake](templates/PROBLEM.md) and [research log](templates/LOG.md)
- [Project state](STATUS.md) — current scope, progress and resumption instructions.
- [Agent instructions](AGENTS.md)

## Public website

[Visit the Zetesis problem archive](https://sguzman.github.io/zetesis/). The [website guide](docs/WEBSITE.md) explains owner-approved publication, local builds and deployment. Only problems with approved `PUBLIC.md` files appear on the site. Browse by discipline, title/ID search and lifecycle status. Each question has a milestone progress bar; publication is not research progress, and parked entries have no obligation to resume.

## Research lifecycle

Curiosity → specification or formalization → exploration → evidence, prototypes, proofs or other results → optional publication.

A negative result, rediscovery of known mathematics, or a well-documented unresolved question is a legitimate outcome. Progress is measured by understanding, not by number of papers.

Zetesis is an incubator, not a publication index. Research artifacts live with their investigations; mature work may graduate to a dedicated repository, and selected results may be indexed or presented in the owner's math-papers repository.

## Local setup

On a machine with Nix and flakes enabled:

```sh
nix develop
bash scripts/check.sh
```

The initial shell provides Git, Rust/Cargo, elan (Lean toolchain manager), and basic CLI utilities. No Rust or Lean project is imposed on all investigations. Pin additional dependencies, including a Lean toolchain and mathlib when required, within the relevant investigation. See [reproducibility](docs/REPRODUCIBILITY.md).

The structural check also runs with Bash and standard Linux utilities without Nix. CI validates repository structure; it does not certify mathematical correctness.

## Add a problem

Start with the owner's raw question, allocate the next unused ID in the registry, copy the intake, log and PROGRESS.tsv templates into `problems/ZET-NNNN/`, and record a bounded next action. Preserve the original wording and mark ambiguous interpretations explicitly. Do not begin a new research campaign without owner authorization.

See [LICENSE](LICENSE) for the existing repository license.
