#!/usr/bin/env bash
set -euo pipefail
cd -- "$(dirname -- "$0")"
sha256sum -c ../B01-PRIMARY.sha256
sha256sum -c ../B03-HASHES.sha256
test ! -e generated/b04-predictions.tsv
test ! -e generated/b04-summary.tsv
cargo build --release --locked --bin evaluate_shared
(
  ulimit -v 1048576
  timeout 900 target/release/evaluate_shared generated/primary generated/frozen-primary generated/b04-predictions.tsv
) | tee generated/b04-summary.tsv
sha256sum generated/b04-predictions.tsv generated/b04-summary.tsv
