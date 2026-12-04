#!/usr/bin/env bash
set -euo pipefail
cd -- "$(dirname -- "$0")"
test ! -e generated
rustc --version
cargo --version
cargo test --locked
cargo build --release --locked
(
  ulimit -v 1048576
  if type -P time >/dev/null; then
    timeout 900 "$(type -P time)" -v target/release/zet0071-c04
  else
    echo "GNU time unavailable; RSS not measured" >&2
    time timeout 900 target/release/zet0071-c04
  fi
) 2>&1 | tee c04-summary.tsv
sha256sum generated/*.tsv c04-summary.tsv
