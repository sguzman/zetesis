#!/usr/bin/env bash
set -euo pipefail
cd -- "$(dirname -- "$0")"
test ! -e generated
export CARGO_BUILD_JOBS=2
rustc --version
cargo test --locked
cargo build --release --locked
(
 ulimit -v 1048576
 if type -P time >/dev/null; then
  timeout 900 "$(type -P time)" -v target/release/zet0071-d05
 else
  timeout 900 target/release/zet0071-d05
 fi
) 2>&1 | tee d05-summary.tsv
cat generated/certificates.tsv
sha256sum generated/*.tsv d05-summary.tsv
