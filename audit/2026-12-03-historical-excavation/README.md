# Historical research excavation

Owner request 2026-12-03: study MathematicaMathFun, articles, math-portfolio, math-research for promising original ideas before working on the factoring kernel; ignore Collatz because it has a separate project. collatz-junk excluded entirely. Original repositories read-only; no execution or claims of mathematical novelty. This is a bounded archival review, not a research campaign on every candidate.

Pinned source trees in SOURCES.tsv; exact blob inventory in INVENTORY.tsv. Screened-content means retrieved content and inspected selected relevant cells or passages, not exhaustive proof or line-by-line review. Excluded-collatz-provisional uses filename and portfolio categorization, so mixed non-Collatz cells may still need selective screening; do not treat filename classification as proof of sole content. No Wolfram execution. Duplicate detection is within each repository by blob hash. Generated documents and nonmath materials lower priority. Counts:

```json
{
  "MathematicaMathFun": {
    "total": 133,
    "metadata": 2,
    "queued": 79,
    "screened-content": 18,
    "excluded-collatz-provisional": 28,
    "duplicate": 5,
    "mixed-collatz-screened": 1
  },
  "articles": {
    "total": 103,
    "metadata": 15,
    "nonmath-or-low-priority": 16,
    "derived-or-binary": 35,
    "queued": 19,
    "duplicate": 15,
    "screened-content": 3
  },
  "math-portfolio": {
    "total": 17,
    "metadata": 3,
    "screened-content": 6,
    "queued": 7,
    "excluded-collatz": 1
  },
  "math-research": {
    "total": 6,
    "metadata": 2,
    "screened-content": 1,
    "derived-or-binary": 3
  }
}
```

First findings: FINDINGS-01.md. Continue with E02 in QUEUE.tsv. No new problem IDs yet. Before registering a new question compare exact existing PROBLEM.md, not titles alone. Distinguish original source from proposed formalization and standard baseline, and retain exact source path, commit, lines. Stop after coverage audit; no autonomous expansion to other repos. No GPU, external submissions or paid resources. Source retrieval batches bounded to approximately 10–15 files per turn; large notebook inputs inspect text/cell structure in chunks and report inaccessible material. User asked for broad excavation; do not start factoring implementation until this review is concluded.

## E02 batch 1

Ten additional unique scripts screened; MathematicaMathFun now 28 screened-content + 1 mixed screened, 69 queued. See FINDINGS-02.md. E02 remains ready. The original JSON counts above are the E01 snapshot, not current counts.

## E02 batch 2

Twelve additional sources screened (nine non-Collatz content screens, three mixed/provisional). MathematicaMathFun now 37 screened-content + 4 mixed screened; 57 queued. Findings H12–H16 in FINDINGS-03.md. E02 remains ready. No new IDs or executed experiments.

## E02 batch 3

Twelve further source screens (eleven content, one mixed/provisional), MathematicaMathFun now 48 screened-content + 5 mixed screened, 45 queued. Findings H17–H21 in FINDINGS-04.md. Embedded image data not decoded. E02 remains ready.

## E02 batch 4

Twelve additional sources screened (ten content, two mixed). MathematicaMathFun now 58 screened-content + 7 mixed screened, 33 queued. Findings H22–H25 in FINDINGS-05.md. H22 clarifies the original curvature-2 claim using horizontal-coordinate integration rather than standard arc-length curvature. No new IDs; E02 remains ready.

## E02 batch 5

Twelve additional sources screened (eleven content, one mixed). MathematicaMathFun now 69 screened-content + 8 mixed screened, 21 queued. Findings H26–H30 in FINDINGS-06.md. E02 remains ready. No executed experiments or new IDs.

## E02 batch 6

Fourteen additional queued sources screened, one mixed/provisional, plus direct reread of units-as-context. MathematicaMathFun now 82 screened-content + 9 mixed screened, 7 queued. Findings H31–H35 in FINDINGS-07.md. E02 complete; E03 ready for larger notebooks and ambiguous mixed-file review. No new IDs or executed experiments.

## E03 batch 1

Seven remaining queued sources screened, including the 2.96 MB connections.wls export. No queued MathematicaMathFun files remain: 89 screened-content + 9 mixed screened, 28 provisional Collatz exclusions, 5 duplicates, 2 metadata. Findings H36–H39 in FINDINGS-08.md. E03 remains ready to review ambiguous exclusions. Notebook scanner was heuristic; compressed outputs not decoded.

## E03 batches 2–4 — complete

All 28 provisional exclusions selectively reviewed; ten retained as mixed-screened (including independently useful cells), eighteen excluded after screening. See FINDINGS-09.md through FINDINGS-11.md (H40–H46). Reconciled MathematicaMathFun inventory: 89 screened-content, 19 mixed-collatz-screened, 18 excluded-collatz, 5 duplicate, 2 metadata; total 133, no queued or provisional entries. Screening is not exhaustive proof of content absence. E03 complete; E04 ready with 19 queued articles and 7 queued math-portfolio sources, plus crosswalk of math-research and existing problems. No experiments or new registrations. Structural CI/local checks unverified in this batch.

## E04 batch 1

Seven queued math-portfolio notes screened and reconciled; no queued portfolio sources remain. FINDINGS-12.md records semantic crosswalk and unverified index-only leads. The expanded portfolio math note has 110 headings, compared with the existing 110-entry ledger without asserting exact bijection. E04 remains ready: 19 articles entries and math-research crosswalk pending. No new problems or experiments; structural tests not run.

## E04 batch 2

Eleven articles inventory entries resolved: three manuscript originals, seven alternate/derived manuscript versions, and one empty postamble. H47 in FINDINGS-13.md recovers the normalized impulse model and identifies a possible distinct hybrid-dynamics question for E05 comparison, without registering or activating it. Eight queued articles entries remain; math-research semantic crosswalk pending. No experiments, novelty claim or local structural tests.

## E04 batch 3 — complete

All eight remaining articles entries resolved. H48 and source dispositions in FINDINGS-14.md; MATH-RESEARCH-CROSSWALK.tsv indexes all 194 bullet entries with source lines and provisional semantic dispositions. All 259 source inventory entries classified, zero queued. E04 complete; E05 ready for exact problem-definition comparisons and shortlist consolidation. No new registrations or experiments; structural tests not run.

## E05 candidate comparison

CONSOLIDATION.tsv verified at 48 findings. CANDIDATE-COMPARISON.md records expanded-list decisions and two additional provisional candidates C06–C07; total shortlist seven. Remaining E05 work: finalize and register justified distinct parked entries, preserve provenance, and verify registry consistency. No campaigns activated or structural tests run.

## E05 registration — complete

Seven historical candidates registered as ZET-0072–0078, intake only, paused. See REGISTRATION.tsv. No active investigations or website publication. Registry now 78 entries; E06 ready for final audit and ZET-0071 handoff. Structural CI pending verification.

## E06 — complete

[Final audit](FINAL-AUDIT.md) verifies all inventory and registry counts at the registration commit. Seven new candidates remain parked. [ZET-0071 provenance handoff](../../problems/ZET-0071/HISTORICAL-ANTECEDENTS.md) complete, no kernel implementation or research authorized. All six stages concluded; stop excavation. Registration CI and website workflow passed; closure CI pending verification at write time.
