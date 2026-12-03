# Lean verification candidate

Lean v4.19.0 and mathlib commit c44e0c8ee63ca166450922a373c7409c5d26b00b (release v4.19.0). The compatibility file and upstream dependency manifest were retrieved from that release. The local manifest is assembled from the upstream manifest with mathlib added and transitive packages inherited; actual Lake acceptance remains pending. Cache availability is not established. Commands: lake exe cache get; timeout 60s lake env lean NestedQuadrature.lean; timeout 60s lake build. CI job limit 10 minutes. No checked theorem claimed until logs are inspected. Finite algebra uses block cancellation and explicit finProdFinEquiv reindexing; real interval integrals deferred to A04. No root flake change. Bootstrap elan via upstream installer; Lean itself pinned.

A03 verification succeeded on repair commit 393617cde28991b23c24357388c87d164e3203b6; see ../results/A03.md for checked theorem inventory and limitations.


A04: after lake build, run `timeout 60s lake env lean NestedQuadrature/Analytic.lean`. All four analytic declarations passed on 073d35a07b35c2c76613b53225483467db3bd595; see ../results/A04.md.
