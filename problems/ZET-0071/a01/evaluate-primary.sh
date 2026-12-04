#!/usr/bin/env bash
set -euo pipefail
cd -- "$(dirname -- "$0")"
sha256sum -c ../A01-PRIMARY.sha256
sha256sum -c ../A03-FROZEN.sha256
cargo run --release --locked --bin evaluate_frozen -- generated/primary generated/frozen-primary generated/a04-primary.tsv
sha256sum generated/a04-primary.tsv
