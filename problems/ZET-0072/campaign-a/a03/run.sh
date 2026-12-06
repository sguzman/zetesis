#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
mkdir -p generated
cargo generate-lockfile
cargo test --locked
timeout 120s cargo run --release --locked > generated/coefficients.tsv
test "$(wc -l < generated/coefficients.tsv)" -eq 2211
sha256sum generated/coefficients.tsv
cp Cargo.lock generated/Cargo.lock
