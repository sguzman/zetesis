# A01 generator
Run from this directory with the existing Rust environment:
```sh
cargo test --locked
cargo run --release --locked -- primary generated/primary
sha256sum generated/primary/*.tsv
```
Primary only at this stage; replication deferred to A05. Tests use the same primary seed (not a third realization). Do not inspect test prediction metrics before A04. Generated labels and inputs are separated, but file separation is not a security boundary; inference code must accept only N and frozen parameters. Test fixtures deliberately corrupt a row, label or split and require rejection. SplitMix64 wrapping arithmetic; seed-keyed prime partition mix(p XOR seed) mod 10. Draw p uniformly from eligible split bit-length interval and q uniformly from exact half-open product interval and same split, rejecting unavailable or duplicate pairs; capped per stratum. Shuffle accepted rows deterministically. No external dependencies. The generator must fail on underfill or invalid counts; no silent quota change. Record hashes and summary outputs after actual execution.
