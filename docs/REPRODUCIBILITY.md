# Reproducibility

The root flake pins shared development tools. Its initial nixpkgs input and lock are reused from Lemora's nixos-26.05 setup to aid cache reuse; do not assume this is the newest release. Update the pin deliberately, with a recorded reason and successful checks.

## Investigation-specific tooling

Choose the least complex tool appropriate to the problem. Rust experiments should commit Cargo.lock where applicable, tests and a documented command. Lean investigations should commit lean-toolchain, Lake configuration and dependency manifest; pin mathlib if used. Do not depend on a globally installed Lean toolchain for a claimed reproducible result.

Use local CPU-first experiments unless the owner approves another resource plan. Do not commit bulky generated datasets or caches; record checksums and instructions to regenerate them.

## Experiment record

For each result record: question and claim ID, source commit, toolchain and dependencies, exact invocation, input provenance, seed, bounds, time/resource limit, hardware if relevant, output or checksum, exit status and interpretation. Separate measured values from estimates. A timeout or interrupted run must remain explicitly incomplete.

For proofs record source theorem name, exact statement, proof dependencies, actual build command and exit status, and `#print axioms` output where applicable. Unexpected axioms or sorry/admit invalidate a claim of fully checked proof. Distinguish kernel checking from independent review.

## Checks

`bash scripts/check.sh` validates registry syntax, IDs, statuses and required files. It is not a theorem checker. Add problem-specific tests and CI only as actual executable research appears. The initial CI uses the standard hosted runner, not a Nix build. Verify `nix develop` separately when Nix is available.
