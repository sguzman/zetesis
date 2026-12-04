# A01 primary dataset verification

Owner supplied two local run transcripts, 2026-12-03 local date. First run's Git pull failed with a connection reset; second reported "Already up to date". Both compiled or reused the Rust binaries, passed 2/2 tests (fixtures and primary_valid_and_mutations_rejected), generated 4,608 validated rows with seed 5a45543030373101, and reported identical six SHA-256 digests. The second test run took 0.33 s. Local commit SHA and toolchain version not printed; exact checkout identity not independently attested. Evidence is owner-reported terminal output, not an agent rerun or direct file inspection.

| File | SHA-256 |
|---|---|
| test-inputs.tsv | 3f8943a6cf5bf5c464f1748d132958efae6d99ed569c1bc18d2899ef84f31224 |
| test-labels.tsv | e9017de598971f1dd738fd126ddd37e4a74102c50ae3c2d7b97cbae50bbfde64 |
| train-inputs.tsv | 61a992f4b6d2c749147b418bd933e4f8e0b72285d8da9fadfd719a82b78abf8e |
| train-labels.tsv | efd052624cac3793dd1fd87f1cc2111d8c44b8d7667039ac981fb1eb1f40f01b |
| validation-inputs.tsv | 455a50b3e5e85b5fbad187ca3e60b5997d992095a391e53dbce2cc382c8dd4b4 |
| validation-labels.tsv | acc5cda9453a5d72f4486584be58990657c065b2f432cc29375ffb8708407523 |

All 28 nonempty size/class/split groups reported intended quotas. Minimum realized distinct p=6 (24-bit, y=3, validation); maximum p repeats=27 in that group. Maximum q repeats=9 (24-bit y=0 test). This supports clustered uncertainty rather than independent-row assumptions. Counts: train 2048, validation 1024, matched test 1024, unseen-size test 512. Generator validation enforces factor-disjoint splits and arithmetic invariants. Feature/inference leakage checks remain pending. No predictive holdout metrics inspected; replication not generated.

Related-work orientation: initial search leads recorded in HANDOFF.md. Conventional trial division is a standard baseline; no comprehensive literature audit or novelty claim. Additional literature verification deferred rather than inventing results.

Structural CI for generator commit: https://github.com/sguzman/zetesis/actions/runs/47246442288 . Owner run establishes dataset validity within the specified model. A01 exit accepted; A02 ready. 
