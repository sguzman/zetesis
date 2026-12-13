# E04 — Bounded primary-source audit

Accessed 2026-12-13. Six primary specifications/guideline sets/project documentation; search themes: credential verification vs truth, selective disclosure vs unlinkability, credential-status correlation, identity resolution and redress, scoped one-use identifiers. Targeted sections only, not exhaustive conformance or literature review. No novelty claim, cryptographic implementation or provider selection.

| Source | Relevant finding | Boundary for ZET-0067 |
|---|---|---|
| [W3C Verifiable Credentials Data Model 2.0](https://www.w3.org/TR/vc-data-model-2.0/), Recommendation 15 May 2025, verification and §8 | Verification does not establish truth; stable identifiers and metadata can correlate presentations. | Separate issuer accuracy, unique enrollment, current eligibility and public observability. |
| [W3C Data Integrity BBS Cryptosuites 1.0](https://www.w3.org/TR/2026/CRD-vc-di-bbs-20260407/), dated Candidate Recommendation Draft 7 April 2026 | BBS-derived proofs support selective disclosure and unlinkable proof values. | Work in progress in cited revision; no claim that it is the latest revision. Revealed values and surrounding metadata may still link holders. Does not supply physical-person uniqueness. |
| [IETF RFC 9901 SD-JWT](https://www.rfc-editor.org/rfc/rfc9901.html), November 2025, privacy considerations | Selective disclosure of JWT claims; reuse of issuer-signed material can allow correlation, particularly with colluding issuer/verifier. | Data minimization is not equivalent to unlinkable presentation. |
| [W3C Bitstring Status List 1.0](https://www.w3.org/TR/vc-bitstring-status-list/), §6 | Batched status publication can reduce individualized lookups; status identifiers, small groups and access patterns still create linkage risks. | Revocation freshness, observer visibility and data minimization must be modeled together. |
| [NIST SP 800-63A-4](https://pages.nist.gov/800-63-4/sp800-63a.html), introduction/proofing/privacy | Identity resolution is scoped to a served population; proofing incorporates privacy and accessible redress. | Not worldwide uniqueness or a UBI eligibility mandate. Need inclusion and appeal constraints. |
| [Semaphore V4 FAQ](https://docs.semaphore.pse.dev/faq), scope/nullifier section | Public scoped nullifier supports detecting repeated participation by one enrolled identity. | Group membership is not unique physical personhood. Scope and enrollment continuity remain separate obligations. |

These sources motivate design requirements, not an endorsement or proof of compatibility. No source establishes the complete combination of global uniqueness, private membership, revocation and inclusive universal entitlement. No PDF analysis or full protocol audit undertaken.
