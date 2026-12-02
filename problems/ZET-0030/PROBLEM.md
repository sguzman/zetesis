# ZET-0030 — Typed Resource Compilation and Build-Time Validation

- Status: paused (parked draft).
- Field: Programming languages · Verified parsing · Build systems.
- Owner authorization: historical CS-note audit and draft reconstruction only, 2026-12-02. No research execution authorized.
- Source: [original file](https://github.com/sguzman/articles/blob/c264c26cdfbeb55fbaa230ab47a3875710cee183/notes/cs.md), [complete audit](../../audit/2026-12-02-cs-notes/README.md).
- Next action: none until explicitly resumed.
- Research budget: none authorized.

## Original curiosities (verbatim)

- CS001: Rust compiler macro that imports file resources so that comptime optimizations can be done
- CS002: Defining grammars for data files (JSON, CSV, HTTP Request) and slurping data into file (failing on bad parse)
- CS003: Rust compiler macro that imports HTTP requests into source code for comptime optimizations

## Proposed question

Under which conditions can parsing, validation and specialization of external resources be moved from runtime to compilation while preserving observable program semantics?

## Candidate formalization

Model a resource snapshot as an immutable byte string b with a declared identity and a schema S. Define a parser parse_S : Bytes → Result Error (Value S), a reifier embed_S from validated values to typed code, and a runtime evaluator. Candidate correctness statement: when parse_S(b)=Ok(v), evaluating the generated code embed_S(v) yields v (up to a specified observational equivalence); malformed resources are rejected by the build. Distinguish parse errors, schema errors, and user-defined invariants. Compare runtime parsing of a fixed snapshot against compile-time validation and embedding. For HTTP-derived inputs, freeze bytes as a declared build input; reproducibility is relative to pinned inputs, toolchain and deterministic processing, not to a mutable URL.

## Preliminary context and limitations

Rust already provides [include_str!](https://doc.rust-lang.org/stable/core/macro.include_str.html) and [procedural macros](https://doc.rust-lang.org/stable/reference/procedural-macros.html) that execute at compile time. The research contribution would need to be more precise than importing a file: e.g. a typed staging semantics, verification of the parser/reifier boundary, or a characterization of safe specialization. A build-time network fetch may change or fail between builds. Moving runtime I/O to build time changes behavior if runtime data would differ. A syntactically valid JSON or CSV document need not satisfy the application schema. No general optimization or reproducibility guarantee follows from moving the computation earlier.

The question, definitions and baseline are proposed interpretations, not historical claims or an audited literature review. No novelty claim, checked proof, implementation or experiment is asserted.

## Possible first bounded task (not authorized)

Begin with a tiny JSON-like grammar, a typed schema and a pure evaluator. Prove parse/reify correctness in Lean for that model, including rejection of invalid inputs. A Rust demonstration may follow only if separately authorized. Model HTTP resources as pinned snapshots, not as live network access.

## Disposition

Intake complete (1/5). All subsequent milestones parked; no obligation to resume. Website publication deferred.
