## Motivation and proposed question

How can proof verification be decomposed into small units, and when can previously checked results be reused safely after a change?

## Proposed model

Represent declarations and theorem dependencies as a directed acyclic graph with explicit context fingerprints. Define a trusted checker for a small proof language. On an edit, invalidate the changed declaration and transitive dependents whose certified contexts no longer match; distinguish kernel checking from elaboration caches.

## Preliminary limits

Reuse is valid only if relevant assumptions, definitions, transparency settings and checker semantics remain compatible. A dependency graph may omit hidden elaboration dependencies unless carefully constructed. Incrementality is not automatically a proof of correctness.

## Status

Parked candidate, intake only. No novelty, empirical or proof claim.
