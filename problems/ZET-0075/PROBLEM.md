# ZET-0075 — Complex Potential-Field Representations

- Status: paused (parked candidate).
- Field: Complex analysis · Geometry.
- Owner authorization: historical excavation and curated intake only, 2026-12-03 local date; no research execution authorized.
- Source: H27, H29, H37; [excavation ledger](../../audit/2026-12-03-historical-excavation/CONSOLIDATION.tsv), [candidate comparison](../../audit/2026-12-03-historical-excavation/CANDIDATE-COMPARISON.md).
- Next action: none until explicitly resumed.
- Research budget: none authorized.

## Original motivation and provenance

Historical [what_even_are_complex_nums.wls](https://github.com/sguzman/MathematicaMathFun/blob/f8cd2d6bd96ec6e356c4067e959504919bccf427/wls/what_even_are_complex_nums.wls#L425-L519) overlays complex plots and stream plots using (Re f,-Im f). [complex_visual.wls](https://github.com/sguzman/MathematicaMathFun/blob/f8cd2d6bd96ec6e356c4067e959504919bccf427/wls/complex_visual.wls#L1404-L1468) compares modulus/phase channels.

## Proposed question

Which features of polynomial or rational functions can be reliably reconstructed from sampled potential-field and domain-coloring representations, and which features are lost?

## Candidate formalization

For holomorphic f on a domain U define W_f=(Re f,-Im f). On a simply connected domain with primitive F, W_f=grad Re F. Specify sampling region, normalization, feature map and error metric. Start with bounded-degree polynomials and rational functions without poles in the sampling region.

Agent-proposed reconstruction, not a claim that the owner specified these exact definitions.

## Preliminary context and limitations

Full exact W_f determines f pointwise; the interesting issue is partial or compressed observations. Zeros are stationary points, winding can count zeros minus poles under argument-principle hypotheses, and primitive existence is not global on every domain. Standard potential theory is not a novelty claim. Distinct from real-curve encodings (ZET-0018) and flow distortion (ZET-0019).

No novelty claim, literature audit, executed experiment, independently verified theorem or checked formal proof is asserted. Historical scratch cells are not verified results.

## Possible first bounded task (not authorized)

If resumed, compare finite sampled field features against direct complex samples and known polynomial interpolation, identify nonidentifiability and noise limits before proposing new representations.

## Disposition

Intake complete (1/5 milestones); all subsequent milestones parked. No implementation or external publication authorized. No obligation to resume.
