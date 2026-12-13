# Campaign E — Identity, eligibility and privacy-preserving attestations

Owner explicitly authorized 2026-12-13. A–D remain frozen; D closure structural and Pages checks passed (49129839387, 49129839262). 54 earlier scoped Lean declarations preserved. Research question: under what explicit trust, coverage and privacy assumptions can a recurring person-based entitlement be claimed once per eligible physical person, without tying income to work or unnecessary disclosure?

## Bounded roadmap
| Package | Work and acceptance |
|---|---|
| E01 | Typed identity and trust model, truth vs credential vs eligibility distinction, threat/failure taxonomy, conditional safety and inclusion claims and deterministic expected fixtures |
| E02 | Synthetic registration, replay, account rotation and duplicate-person/false-merge controls; quantify soundness vs completeness under modeled issuer and registry faults |
| E03 | Lifecycle and composition: snapshots, birth/death/entry/exit, age/attribute transitions, overlapping families, policy changes and delayed/corrected claims; stable event keys and baseline isolation |
| E04 | Compare privacy architectures: central canonical registry, compartmentalized identifiers, scoped nullifiers with abstract credential proofs; bounded primary standards/literature audit; explicit observer leakage and trust assumptions, no custom cryptography or actual biometric system |
| E05 | Synthetic revocation, recovery, exclusion, conflicting evidence, authority failures and collusion sensitivity; quantify false rejection, false acceptance, duplicate and withheld grants, privacy leakage boundaries; preserve negative results |
| E06 | Reproduce archived controls, Lean-check tractable structural invariants with pinned toolchain and axiom audit, synthesize tradeoffs and park |

## Bounds and non-goals
CPU only, <=10,000 cases per grid, <=100 synthetic persons, <=10 issuers, <=100 periods, <=5 families and <=10,000 transitions per trajectory. <=60s per invocation after provisioning, <=10-minute hosted job, <=2 concrete repair batches per blocker. Deterministic finite controls; dependency-free exact integer scripts acceptable for small cases (record rationale), Rust default for substantial experiments, Lean 4.19.0 core or explicitly pinned dependencies for proofs. At most eight primary sources for E04. No real personal or demographic records, biometrics, identity lookups, actual credential collection, live identity-provider integration, account access, monetary implementation, external submission, new PUBLIC.md, paid resources or GPU. No implementation of cryptographic primitives, no real authentication bypass testing. Model faults as synthetic abstract inputs and evaluate defenses and harms. No chosen demographic, verification or governance policy. E06 is hard stop; further research requires explicit owner approval.

E01 completed with MODEL.md, CLAIMS.tsv and results/E01.md. E02–E05 complete; E06 in progress; standalone reproduction and 20 candidate Lean declarations staged. Synthetic registration/replay controls executed; standalone reproduction and Lean pending.
