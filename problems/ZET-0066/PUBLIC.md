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
