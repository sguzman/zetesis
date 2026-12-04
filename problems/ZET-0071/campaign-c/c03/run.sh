#!/usr/bin/env bash
set -euo pipefail
cd -- "$(dirname -- "$0")"
test ! -e generated
cargo test --locked
cargo build --release --locked
(ulimit -v 1048576; timeout 900 /usr/bin/time -v target/release/zet0071-c03) | tee c03-summary.tsv
sha256sum generated/*.tsv c03-summary.tsv
