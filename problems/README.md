# Problem registry

[registry.tsv](registry.tsv) is the canonical inventory. Columns are ID, lifecycle status, title, and next action. Use literal tab separators; no embedded tabs or newlines in fields. IDs are ZET-0001, ZET-0002, etc.; never recycle them.

To register an owner-supplied question, create a directory matching its ID, copy [the intake template](../templates/PROBLEM.md) and [log template](../templates/LOG.md) as PROBLEM.md and LOG.md, then add a row. Replace placeholders, record approval or pending approval, and run `bash scripts/check.sh`. Additional files (proofs, experiments, papers, bibliography, results) live in that directory as needed.

The registry starts empty on purpose.
