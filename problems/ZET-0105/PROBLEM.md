# ZET-0105 — Temporal Distributional Spectroscopy

- Status: paused (parked intake).
- Field: Probability · Time-series analysis · Financial mathematics · Statistical learning.
- Owner authorization: 2026-12-12, register the idea and future research direction only.
- Next action: none until explicit owner resumption.
- Research budget: none authorized.

## Original curiosity (verbatim)

> do i have already a zetesis item for breaking down quantitiave or finance data using different probabilty signals. like a rolling window of how much of a given time serious reflects normal distributed data. and then use mutiple different distributions. so you get a value per distro going from 0 to 1 across a window fo time. this doesnt relally rpedict anything yet but could be fed intoa  alrger system that could profit from those signals

> yes please add this. and make it clear this doesnt relaly "prove" anything. like be humble about it. a future research campaign for this what is its singifincnant and what i can use it for

## Proposed central question

Can a bank of rolling distributional resemblance measurements provide a useful representation of changing statistical behavior in a time series? What information does it preserve or discard, and does it offer incremental descriptive or predictive utility over simpler features?

The proposed title is a metaphor for probing data with multiple imperfect statistical instruments, not a claim of a new mathematical method. A high score is descriptive, conditional on the data transformation, window, fitted family, distance and calibration; it does not prove a generating law, identify a causal mechanism, forecast an outcome or imply a profitable strategy.

## Candidate formalization (agent proposal, not frozen)

For a causal window W(t,w) = (x[t-w+1], ..., x[t]), let Fhat(t,w) denote its empirical distribution. For each candidate family d, fit parameters theta(d,t,w) using only data available at t. Define a candidate score

    Phi(d,w,t) = exp(-lambda_d * D(Fhat(t,w), F_d(theta(d,t,w))))

for a nonnegative distance D and positive scaling lambda_d. Alternatively investigate 1 minus a bounded distance, and complexity-adjusted predictive density scores calibrated to a bounded scale. A score of one indicates zero distance under the chosen measure, not certainty. Scores need not sum to one; they are not mixture fractions, posterior model probabilities, or p-values. A fitted continuous distribution is generally not exactly equal to a finite empirical distribution; calibration and finite-sample effects matter.

Candidate probes: Gaussian, Student's t, Laplace, Cauchy, skew-normal, uniform and constrained Gaussian mixtures. Respect support and estimation conditions (e.g. no finite Cauchy variance, positive-support families require suitable inputs). Compare Kolmogorov-Smirnov distance, Cramer-von Mises, Wasserstein where moments exist, and tail-sensitive measures. Distinguish goodness-of-fit statistics from valid hypothesis tests: fitted parameters, dependence and overlapping windows change null distributions; use appropriate calibration and block/bootstrap or simulation controls. More flexible families can fit better without conveying useful information; compare penalties and held-out fit. Compare fixed-reference versus refitted family scores; record fitted parameters separately because refitting can hide changes in location and scale.

The multiscale representation Phi(d,w,t) is a distribution-by-window-by-time tensor. Possible additional channels include lagged differences, rate of change, cross-scale disagreement, score uncertainty and inter-family redundancy. Specify timestamp availability and missing-value handling. In financial applications start with returns/log returns where defined, standardized residuals, or other justified observable transforms rather than assuming raw price levels are stationary. Consider realized volatility, volume or other suitably transformed series separately.

## Significance and possible applications (hypotheses, not demonstrated benefits)

- Descriptive regime profiling: visualize whether local marginal shape changes across timescales; distinguish quiet, skewed or heavy-tailed samples without assigning causal regime labels.
- Change and anomaly detection: monitor departures from a reference profile; compare detection delays and false alarms against simple change-point methods.
- Risk and uncertainty: test whether profiles help select conditional density models or forecast future volatility, quantiles and tail events; assess calibration and proper scores.
- Feature engineering: supply the profile, changes and cross-scale interactions to an otherwise unchanged forecasting model, rather than treating resemblance scores as predictions.
- Model diagnostics: inspect residual distributions and identify candidate model misspecification; marginal shape alone cannot establish independence or correct conditional dynamics.
- Nonfinancial transfer: consider sensor, energy or other quantitative series after the initial controls. Any Aevral integration or eventual Kairon paper-only evaluation would require separate approval and evidence; no trade or deployment authorized.

## Limitations and counterexamples

A window's empirical marginal distribution discards ordering: permutations yield identical scores under permutation-invariant fitting and distances. An IID Gaussian sequence and a stationary autocorrelated Gaussian process can have the same population marginal distribution but different predictive structure. Finite-sample profiles can differ, but marginal fit alone does not identify dynamics. Add explicit order-sensitive baselines or optional probes of increments, lags or residuals. High resemblance to multiple families can coexist, and none may fit adequately. Flexible models, small windows, overlapping windows, nonstationarity, parameter estimation, multiple comparisons, feature redundancy and arbitrary score transformations can generate spurious patterns. Goodness-of-fit p-values are not probabilities that a family is true. No fraction of observations 'generated by' a family is identified without a separately justified mixture model. Historical statistical association does not establish causation, future stability or economic value.

## Related work (orientation only)

Rolling goodness-of-fit, empirical distribution distances, distributional feature engineering, change-point and regime detection, conditional heteroskedasticity, density forecasting, distributional time-series representations and multiscale analysis are known starting points. No targeted literature review or novelty audit has been performed. Related Zetesis items: [ZET-0091](../ZET-0091/PROBLEM.md) (distribution evolution), [ZET-0041](../ZET-0041/PROBLEM.md) (financial dynamics), [ZET-0003](../ZET-0003/PROBLEM.md) (local probes), [ZET-0104](../ZET-0104/PROBLEM.md) (instrument-response profiles). Distinct scope: rolling empirical distribution resemblance as a representation.

## Claim ledger

| ID | Statement | Evidence type | Verification / limitations |
| --- | --- | --- | --- |
| C001 | Nonnegative finite distance and positive scaling yield a score in (0,1]; zero may be defined for infinite distance. | Proposed definition / elementary observation | Not a probability of membership; calibration untested. |
| C002 | Marginal empirical-CDF-based probes with permutation-invariant fitting discard sample order. | Informal argument | Permutations preserve the empirical CDF; not a claim about order-sensitive probes. |
| C003 | A multiscale probe bank may identify useful distributional changes. | Open question | No synthetic or real data measurements. |
| C004 | Profiles may improve conditional forecasts beyond standard features. | Open question | Requires locked out-of-sample ablations, uncertainty and replication. |
| C005 | Profiles may contribute to economically useful decisions. | Open question | No demonstrated edge, costs, tradability, or profitability. |

## Proposed future research roadmap (not authorized)

A. Literature and specification: review established methods and closely related implementations; define estimands, score scales, parameter constraints, reference vs fitted models, missingness, data availability, baselines and stopping criteria. Deliver a prior-work map and falsifiable questions, not a novelty assertion.

B. Synthetic calibration and identifiability: generate known Gaussian, heavy-tailed, skewed, mixture and changing-regime processes, plus stationary nulls, autocorrelated Gaussian controls and shuffled windows. Vary sample sizes, dependence and change magnitude; quantify discrimination, false positives, delay, uncertainty and redundancy. Compare empirical moments, quantiles, autocorrelation and standard change detectors. First pilot CPU-only, bounded and reproducible after approval.

C. Descriptive real-data utility: choose freely accessible, licensed, timestamped data with documented provenance; initially a small panel of liquid instruments and returns. Test robustness across assets, horizons and transformations. Produce descriptive visualizations, stability and redundancy estimates; no prediction or causal claims from this stage.

D. Incremental predictive utility: preregister targets (e.g. future realized volatility, tail exceedance, and return distribution), horizons, losses and splits. Compare naive and conventional baselines (historical volatility, moments, quantiles, momentum, autocorrelation, appropriate GARCH/density models) to the same model plus probe features. Use chronological walk-forward splits, purge overlapping labels where needed, fit preprocessing/tuning only on training data, lock a final test and quantify paired uncertainty with dependence-aware methods and multiplicity controls. Test cross-asset/time replication and report negative/null outcomes. Directional returns are optional secondary targets, not assumed predictable.

E. Economic relevance and transfer: only if D supplies robust incremental utility and separately authorized, evaluate a paper-only decision rule against a realistic benchmark, including latency, bid/ask, fees, slippage, turnover, capacity and risk. Distinguish statistical from economic significance; no capital allocation or execution. Assess whether an Aevral feature interface is justified; Kairon consumption remains conditional. If results are null, retain any descriptive use and stop rather than search indefinitely for profit.

Acceptance for a future campaign is a transparent, reproducible assessment (positive, negative or inconclusive), not a guaranteed predictive gain. Scope, compute limits, precise thresholds and data sources must be approved before execution. No research, data gathering, implementation, experiments, formal proof, website PUBLIC.md or external publication authorized at intake.

## Progress

Intake complete (1/5); formalization, investigation, verification and conclusion not started.
