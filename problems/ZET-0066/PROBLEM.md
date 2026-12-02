# ZET-0066 — Portable Execution and Migratory Process Calculi

- Status: paused (parked candidate).
- Field: Programming languages · distributed systems · operational semantics.
- Source: owner's new intuition, 2026-12-02.
- Owner authorization: minimal intake and public archive inclusion under the standing all-questions publication preference; no implementation or research campaign.
- Next action: none until explicitly resumed.
- Research budget: none authorized.

## Original intuition (verbatim)

> oh i have an idea for like a programming language being to target and inerop and pause and resume across remote machines tasks. like you can pick the runtime. is it native linux, native windows, emulated windows on linux, isit docker, is it nix service, fireracker (that rust vm thing), qemu, nano service, something else? and then you hav ea rich set of operations you can do on a running process. like you can pause it (thats normal) but you can also transmit it to another machine and have it resume it from where it was paused. obviously you have to take strong inventory of assumptions and what env needs to be carreied over. and you can do even do things like say using threads that are actualy threads or then spin off each thread on its own machine as its own proces. there its very rough but thats it

The preceding cryptocurrency idea was expressly deferred by the owner; it is not part of this investigation.

## Motivation and proposed question

Can a programming language expose execution placement, suspension, state transfer, resumption and distributed concurrency as first-class operations, with explicit conditions under which a computation preserves its semantics when its execution environment changes?

The ambition is not simply to deploy the same program to different machines. It is to manipulate a running computation as a transferable object, and to choose where and how its remaining execution takes place.

## Candidate specification

Distinguish three independent dimensions of an execution target:

- Host and platform: a remote machine, operating system and instruction architecture.
- Execution mechanism: native execution, compatibility or emulation, container isolation, microvirtual machine or full virtual machine. Linux, Windows, Windows compatibility on Linux, Docker, Firecracker and QEMU are illustrative target families, not a promise of interoperability.
- Environment and lifecycle management: reproducible dependencies, service configuration, resource limits and orchestration. Nix-managed services are an example of this dimension. The intended meaning of "nano service" remains unspecified.

Represent a running computation provisionally by a state $C=(P,K,M,R,E)$: program or code identity, control state (including continuations), mutable state, resource bindings, and execution-environment requirements. Let $T$ describe the destination capabilities.

Candidate language-level operations include `spawn`, `pause`, `checkpoint`, `transfer`, `resume`, `migrate`, `fork` and `join`. Each operation has explicit preconditions and a specified result or failure. The exact syntax, type system and backend interfaces are open design questions.

A checkpoint must identify which state is serialized, which resources are reconstructed, which remain remotely accessible, and which make the computation ineligible for migration. A compatibility predicate $\operatorname{Compatible}(C,T)$ is a proposed precondition, not a known universally decidable property.

A candidate correctness obligation compares the observable behavior of an uninterrupted computation with suspension and resumption from its checkpoint on a compatible target. Equivalence must specify which observations, scheduling differences, timing and external effects count. In particular, transferring a computation should not silently repeat a committed external effect or create two independently active owners of a supposedly unique computation.

## Distributed concurrency

An explicit abstraction could permit a task to execute as a local thread, a local isolated process, or a remote process. Thread-to-process conversion is a proposed operation with restrictions, not a transparent conversion for every existing thread.

The core question is which communication and shared-state semantics survive changes in placement. A restricted message-passing model may serve as a starting point; arbitrary shared-memory accesses, locks, pointer identity, atomics and operating-system thread-local state require separate semantics or emulation. Possible research directions include capability types, placement annotations, communication contracts, and a distinction between movable and non-movable computations.

## Preliminary limits

A portable language-level continuation differs from a native process checkpoint or a virtual machine snapshot. These are alternative representations with different portability requirements. Capturing memory alone does not preserve open files, sockets, device state, pending I/O, synchronization, credentials, external services, or irreversible effects. Moving across architectures, operating systems or isolation mechanisms may require translation or may be unsupported.

Network interruption, concurrent updates, checkpoint consistency, secure handling of state, resource ownership and recovery are unresolved. No universal migration mechanism, implementation feasibility, performance result or novelty is asserted. The language could reject unsupported migrations rather than pretending that every process can be moved.

Related questions include [ZET-0033 (type-system metamodels)](https://sguzman.github.io/zetesis/problems/ZET-0033/), [ZET-0054 (service composition)](https://sguzman.github.io/zetesis/problems/ZET-0054/) and [ZET-0063 (productive infinite processes)](https://sguzman.github.io/zetesis/problems/ZET-0063/).

## Research status

Parked; intake only. AI-assisted provisional specification of the owner's intuition. No literature review, implementation, theorem, experiment or feasibility study has been undertaken.

## Candidate claim ledger

- C001 (definition, provisional): execution state is represented by a tuple of program identity, control state, mutable state, resource bindings and environmental requirements. Representation is a proposed abstraction, not an implemented format.
- C002 (research question): under what compatibility and effect assumptions does migration preserve the specified observable behavior? No proof or test.
- C003 (research question): under what restrictions does a local-thread placement admit a remote-process realization preserving its communication semantics? No proof or test.

## Possible first bounded task (not authorized)

Specify a finite, deterministic message-passing task calculus on two abstract machines. Introduce explicit checkpoints at safe suspension points, a destination capability check, and a migration transition transferring unique task ownership. Define a trace-equivalence obligation for uninterrupted versus migrated executions. Only subsequently consider external effects, shared memory, real backends, failure recovery and cross-platform state. No backend compatibility or feasibility is assumed.
