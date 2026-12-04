#!/usr/bin/env bash
set -euo pipefail
cd -- "$(dirname -- "$0")"
# Check train/validation only; holdout files are not read even by checksum in B03.
grep -E 'generated/primary/(train|validation)-' ../B01-PRIMARY.sha256 | sha256sum -c -
test ! -e generated/frozen-primary
test ! -e generated/b03-summary.tsv
cargo build --release --locked --bin validate_shared
(
  ulimit -v 1048576
  timeout 900 target/release/validate_shared generated/primary generated/frozen-primary
) | tee generated/b03-summary.tsv
sha256sum generated/frozen-primary/* generated/b03-summary.tsv
