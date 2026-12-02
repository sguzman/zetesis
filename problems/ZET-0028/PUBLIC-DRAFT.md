## Motivation and candidate question

Can a common typed construction turn specified state spaces and evolution laws into composable operators and kernels with explicit conditions for integration, iteration and approximation?

## Proposed mathematical starting point

On a measurable space X and measurable deterministic map T:X→X, define K(x,A)=1_A(T(x)) (Dirac probability measure at T(x)); U f(x)=∫f(y)K(x,dy)=f(T(x)). On measures the dual pushforward is (Pμ)(A)=∫K(x,A)dμ(x). For stochastic transitions replace the point mass by a probability kernel. Kernel composition integrates over intermediate states, and K^n gives n-step evolution. For finite states this is matrix multiplication. Study typed inputs (state space, law, observables, measures) and criteria for continuity, approximation, generators and composition.

## Preliminary context

Koopman composition operators are established; see [Koopman form of nonlinear systems with inputs](https://doi.org/10.1016/j.automatica.2024.111525). A transition kernel is not automatically a density relative to a reference measure; the Dirac measure need not have a Lebesgue density. Choosing a useful representation, spectral basis or tractable integration algorithm is a separate mathematical problem. Infinite-time limits require convergence hypotheses. No generic shortcut to arbitrary evolution is established.

## Status

Parked draft; historical/intuitive intake only. No novelty or formal verification claim.
