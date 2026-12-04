#!/usr/bin/env bash
set -euo pipefail
cd -- "$(dirname -- "$0")"
(
  cd ../../a01
  sha256sum -c ../A01-PRIMARY.sha256
  sha256sum -c ../A05-HASHES.sha256
)
sha256sum -c ../B01-PRIMARY.sha256
sha256sum -c ../B03-HASHES.sha256
sha256sum -c ../B04-HASHES.sha256
for p in generated/replication generated/frozen-replication generated/b05-predictions.tsv generated/b05-summary.tsv generated/b05-dataset.sha256 generated/b05-models.sha256; do test ! -e "$p"; done
cargo build --release --locked --bins
(
  ulimit -v 1048576
  timeout 900 bash -e -o pipefail -c '
    target/release/generate replication generated/replication ../../a01/generated/primary ../../a01/generated/replication generated/primary
    sha256sum generated/replication/*.tsv | tee generated/b05-dataset.sha256
    target/release/audit generated/replication ../../a01/generated/primary ../../a01/generated/replication generated/primary
    sha256sum -c generated/b05-dataset.sha256
    target/release/refit_shared generated/replication generated/frozen-primary/selection.tsv generated/frozen-replication
    sha256sum generated/frozen-replication/* | tee generated/b05-models.sha256
    sha256sum -c generated/b05-models.sha256
    sha256sum -c generated/b05-dataset.sha256
    target/release/evaluate_shared generated/replication generated/frozen-replication generated/b05-predictions.tsv
  '
) | tee generated/b05-summary.tsv
sha256sum generated/b05-predictions.tsv generated/b05-summary.tsv generated/b05-dataset.sha256 generated/b05-models.sha256
