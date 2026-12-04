#!/usr/bin/env bash
set -euo pipefail
cd -- "$(dirname -- "$0")"
sha256sum -c ../B01-PRIMARY.sha256
test ! -e generated/b02
test ! -e generated/b02-summary.tsv
# One CPU worker; bound release execution separately from compilation.
cargo build --release --locked --bin inverse
(
  ulimit -v 1048576
  timeout 900 target/release/inverse generated/primary generated/b02
) | tee generated/b02-summary.tsv
sha256sum generated/b02/coefficients.tsv generated/b02-summary.tsv
