# Project state

Last updated: 2026-12-02.

## Scope

Bootstrap a durable, agent-friendly laboratory for owner-defined mathematical questions. No research problem has yet been approved.

## Bootstrap: complete

- Research charter and evidence standards.
- Canonical problem registry, intake and log templates.
- Reproducibility policy and pinned Nix development shell.
- Structural validation script and GitHub Actions workflow.
- Resumption instructions and publication/graduation policy.

The initial repository license and Lean-oriented .gitignore are preserved.

## Verification

- Remote bootstrap tree and validator commit confirmed on main.
- [GitHub Actions structural check passed](https://github.com/sguzman/zetesis/actions/runs/46902889092) at commit `948f1fe13a764dec83bda70563a4abb9871de06b`.
- Local fixture tests of the identical validator blob `020b547859a3885770fa0bca59da378791675858` passed: Bash syntax, empty registry, valid problem, missing files (including final row without newline), duplicate ID, invalid status, and unregistered directory.
- Nix shell uses Lemora's existing nixos-26.05 lock; actual Nix evaluation and shell startup remain unverified because Nix was unavailable in the testing environment. No mathematical claims, proof builds, or experiment results exist yet.

## Next authorized action

Bootstrap is finished. The next research task requires the owner to supply or approve a question. Read AGENTS.md and problems/registry.tsv, allocate ZET-0001, preserve the raw curiosity, and begin formalization within the authorized scope. Empty registry is intentional; do not invent research topics.

No outstanding bootstrap action. Do not start a research campaign autonomously.
