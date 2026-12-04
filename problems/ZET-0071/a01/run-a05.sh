#!/usr/bin/env bash
set -euo pipefail
cd -- "$(dirname -- "$0")"
sha256sum -c ../A01-PRIMARY.sha256
sha256sum -c ../A03-FROZEN.sha256
test ! -e generated/replication
test ! -e generated/frozen-replication
test ! -e generated/a05-replication.tsv
test ! -e generated/a05-cost.tsv
cargo run --release --locked --bin zet0071-campaign-a -- replication generated/replication
sha256sum generated/replication/*.tsv
cargo run --release --locked --bin replicate_frozen -- generated/replication generated/frozen-replication
sha256sum generated/frozen-replication/*
cargo run --release --locked --bin evaluate_frozen -- generated/replication generated/frozen-replication generated/a05-replication.tsv
cargo run --release --locked --bin benchmark_search -- generated/primary generated/frozen-primary generated/replication generated/frozen-replication generated/a05-cost.tsv
sha256sum generated/a05-replication.tsv generated/a05-cost.tsv
