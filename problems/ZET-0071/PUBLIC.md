## Motivation and proposed question

Can large integers be treated as structured sequences, and convolution-like kernels used to extract features related to their factors? The idea borrows the feature-extraction perspective of computer vision without requiring a visual representation: an integer might remain a one-dimensional sequence, be reshaped into a two-dimensional array, or be represented by other arithmetic encodings.

## Candidate framework

For $n\ge2$, let $E(n)$ be a computable representation and let $K$ be a candidate feature kernel. A simple example of the proposed operation is

$$y_i=\sum_{j=0}^{w-1}K_j E(n)_{i+j}.$$

The kernel could be fixed, trained across integers, or tailored to the input. The desired output is either a factor or a useful partial feature of the factorization: a size interval, residue constraint, or candidate ranking. Kernel construction and all preprocessing costs must count toward any eventual performance claim. Rearranging digits cannot by itself add information, and features need not reveal factors.

The central investigation is whether such representations and operators provide meaningful information beyond inexpensive arithmetic baselines, and whether any information survives evaluation on unseen integers. A partial reduction in factor-search uncertainty could be useful even if full factorization is impractical. No encoding or kernel family has been selected.

## Research status

Parked at intake. This is a proposed research direction, not a demonstrated factoring algorithm, predictive result, or novelty claim. No experiments or literature search have been performed.
