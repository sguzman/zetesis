# Campaign F — External-platform feasibility and measurement coverage

**State: parked; planning only; execution requires explicit owner authorization.**

## Research question

Can candidate public or permitted provider interfaces supply the measurement semantics, coverage, provenance and revision behavior required by a selected observation contract?

## Dependencies and baseline

A complete; B's observation requirements preferred; explicit provider-specific scope authorization required at activation.

A-v1 finite cohort and missing-data rule. Candidate provider examples are only research targets, not confirmed access rights or actual data availability.

## Work packages and exit criteria

| Package | Investigation | Deliverable and stopping condition |
| --- | --- | --- |
| F01 | Obtain explicit selection of up to three provider/metric pairs and authorized source-access scope; freeze requirements checklist. | F-SCOPE.md; named metric, provider, docs-only baseline and separate gate for any live access. |
| F02 | Review dated official documentation, permitted use, data semantics, update timing and relevant terms; verify links and record date. | F-SOURCES.md and F-METRICS.tsv; at most eight primary documents per provider; flag unknowns, no legal assurance. |
| F03 | Compare observed documented interfaces against required cohort coverage, historical availability, missingness, revisions and provenance. | F-GAP.md; requirement-to-evidence matrix; no inferred undocumented endpoints. |
| F04 | Model request and storage requirements using synthetic cohort sizes, published quota assumptions and hypothetical schedules. | F-COSTS.md and bounded calculation script/results; no actual paid usage, clearly label estimates. |
| F05 | Specify minimal permitted validation experiment and expected evidence; perform only if separately authorized and within allowed interfaces, otherwise leave explicitly unexecuted. | F-PILOT.md; proposed or measured result distinguished; no credentials in repo; no collection of personal data. |
| F06 | Audit provider-specific feasibility, residual uncertainties and necessary model changes. | F-CONCLUSION.md; conditional go/no-go/unknown per requirement, not a launch decision; stop. |

## Scope and bounds

Default documentation-only; no live API calls, scraping, bypassing provider restrictions, private data, third-party contact or paid access absent separate explicit approval. No claim of legal compliance.

Apply [roadmap resource ceilings and activation gate](../INDEX.md). Use [candidate obligations](CANDIDATES.md) and [parked queue](QUEUE.tsv). At activation, freeze exact definitions and hypotheses, assign evidence classes, and resolve material owner choices before executing the affected package. Results belong to this campaign; do not retroactively alter A-v1 or its evidence. A new model variant must be separately versioned. Stop after F06, even if all attempted results are negative or blocked. No future campaign is implied by completion.
