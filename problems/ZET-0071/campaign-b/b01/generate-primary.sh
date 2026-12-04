#!/usr/bin/env bash
set -euo pipefail
cd -- "$(dirname -- "$0")"
(
  cd ../../a01
  sha256sum -c ../A01-PRIMARY.sha256
  sha256sum -c ../A05-HASHES.sha256
)
cargo run --release --locked --bin generate -- primary generated/primary ../../a01/generated/primary ../../a01/generated/replication
sha256sum generated/primary/*.tsv

cargo run --release --locked --bin audit -- generated/primary ../../a01/generated/primary ../../a01/generated/replication
