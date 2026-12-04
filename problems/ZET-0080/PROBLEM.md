# ZET-0080 — DNA as a Computer Storage Medium

- Status: paused (owner requested intake and parking).
- Field: Storage systems · Computer engineering · Molecular information storage.
- Source: owner conversation, 2026-12-03 local date.
- Authorization: capture the idea and propose a provisional framing only.
- Research budget: none. No implementation, procurement, wet-lab work or research campaign authorized.

## Original curiosity

> Using DNA as a computer storage medium.

The owner wants to explore the complete engineering stack, potentially including Verilog, hardware, PCB designs, PCI connections, SATA or other interfaces. These are examples of possible directions, not selected requirements. The exact meaning of the spoken “sad” is uncertain; SATA is a provisional interpretation.

## Proposed question (agent interpretation, not a final specification)

How could digital data be encoded into DNA, retained, retrieved and decoded reliably, and how could such a medium be exposed to conventional computers through a practical storage-system architecture?

Investigate the boundary between the molecular medium and the digital controller rather than assuming that DNA can directly attach to an electrical bus. A conceptual system might contain a host-facing interface, controller and buffer, an encoding/decoding and error-management layer, a write/read service or instrument boundary, and the DNA archive. The actual technologies and division of responsibilities remain open.

## Candidate requirements and tradeoffs

- Workload: archival or cold storage initially considered, but not selected; evaluate random access, bulk reads and updates separately.
- Data integrity: bit-exact recovery, error detection/correction, metadata and addressing; define failure models before testing.
- Performance: usable capacity, density, retention, read/write latency, throughput, cost per stored/retrieved byte, energy and endurance.
- Compatibility: consider file/object interfaces, block-device semantics, USB, SATA, PCIe/NVMe or an appliance/network interface; no protocol assumed.
- Implementation boundaries: simulation and software reference model; possible Verilog/SystemVerilog RTL, FPGA controller, digital interfaces, PCB schematics/layout and instrument integration; each requires separate justification and approval.
- Constraints: feasibility, availability of components/services, physical packaging, safety, environmental stability and total system cost. No biological sequences or living-organism manipulation specified.

## Proposed future investigation tracks (not authorized)

| Track | Scope | Candidate deliverable |
| --- | --- | --- |
| A | Requirements and literature survey | Existing approaches, bottlenecks, workload and measurable targets |
| B | Digital representation and reliability | Simulated byte-to-symbol codec and round-trip/error tests |
| C | Storage architecture and emulation | Virtual DNA-backed storage model, latency/cost assumptions and interface tradeoffs |
| D | Digital controller and HDL | Candidate RTL modules, testbenches and interface simulations |
| E | Electrical design | Conceptual block diagram, schematic, PCB design and component/interface review if justified |
| F | System integration and validation | End-to-end model or separately approved prototype plan; compare measured or simulated results with targets |

No track is active. Track ordering and applicability may change after the initial survey. The first bounded action on explicit resumption is Track A planning: establish a research budget and compare existing DNA storage approaches, use cases and integration boundaries. A simulation-only or digital design-only campaign is a valid outcome; physical implementation is not presumed.

## Claim ledger and review status

| ID | Statement | Evidence type | Verification |
| --- | --- | --- | --- |
| Q001 | Can DNA serve as the medium in a computer-accessible storage system meeting an explicitly chosen workload and requirements? | Open engineering question for the owner | Unassessed |
| H001 | A layered architecture separating molecular operations from host interfaces is a candidate starting point. | Design hypothesis | Not evaluated |

No literature review, novelty claim, feasibility conclusion, code, HDL, circuit design or experiment has been completed. DNA data storage is an existing research area; this investigation concerns understanding and designing a system, not claiming invention of the medium.

## Disposition

Intake complete (1/5). Parked until explicit named resumption. Public website presentation not approved in this batch; a draft summary may be reviewed later. No automatic continuation.
