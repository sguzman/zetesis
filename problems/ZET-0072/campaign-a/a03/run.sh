#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
mkdir -p generated
cargo test --locked
timeout 120s cargo run --release --locked > generated/coefficients.tsv
test "$(wc -l < generated/coefficients.tsv)" -eq 2211
sha256sum generated/coefficients.tsv
cp Cargo.lock generated/Cargo.lock
timeout 120s cargo run --release --locked -- arithmetic > generated/valuations.tsv
test "$(wc -l < generated/valuations.tsv)" -eq 7489
timeout 120s cargo run --release --locked -- cost > generated/cost.tsv
test "$(wc -l < generated/cost.tsv)" -eq 31
sha256sum generated/valuations.tsv generated/cost.tsv
