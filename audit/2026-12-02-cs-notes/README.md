# Historical computer science idea audit — 2026-12-02

Source: [Computer Research](https://github.com/sguzman/articles/blob/c264c26cdfbeb55fbaa230ab47a3875710cee183/notes/cs.md), original blob 98d54404169260a0bb218b36b234351e69621ad2. The [exact original](sources/cs.md) is preserved. Eight notes, each assigned a stable ID CS001–CS008, with one primary mapping in [ideas.tsv](ideas.tsv).

| Problem | Source IDs | Proposed question |
| --- | --- | --- |
| [ZET-0030 — Typed Resource Compilation and Build-Time Validation](../../problems/ZET-0030/PROBLEM.md) | CS001, CS002, CS003 | Under which conditions can parsing, validation and specialization of external resources be moved from runtime to compilation while preserving observable program semantics? |
| [ZET-0031 — Generational Compilation and Multi-Stage Optimization](../../problems/ZET-0031/PROBLEM.md) | CS004, CS005 | How can compilation be organized into a sequence of stages with progressively available information, while preserving semantics and controlling optimization cost? |
| [ZET-0032 — Static Assurance and Runtime Integrity](../../problems/ZET-0032/PROBLEM.md) | CS006 | Which properties of runtime execution can be established statically, and which require runtime checks or explicit environmental assumptions? |
| [ZET-0033 — Type-System Metamodels and Cross-Language Semantics](../../problems/ZET-0033/PROBLEM.md) | CS007, CS008 | Can different programming-language type systems be specified within one typed metalanguage and compared using precise preservation theorems? |

## Grouping rationale

The first three notes concern statically validated resource acquisition and embedding. The next two concern multiple binding-time stages. Runtime integrity is a separate assurance problem. The final two concern specifying and comparing type systems in a common metalanguage. These four groupings preserve all eight notes, without assuming that a Rust implementation itself constitutes new mathematical research.

Related earlier work: ZET-0016 (semantic compression and normalization), ZET-0020 (valid rewrites), ZET-0027 (formal syntax encoding), ZET-0029 (logical evolution), and ZET-0001 (limits of computability). These are cross-links, not instructions to resume.

## Scope

Preliminary references are established starting points, not a novelty audit. No research execution, Lean checks or implementation. All four candidates parked at 1/5, public summaries retained as drafts. The owner explicitly requested deferring website publication while collecting additional material. A separate notes/treatise.md file was discovered; it is outside this CS-file audit and has not been imported or classified.
