**Specification:** OCR A-Level Computer Science H446 — 1.1.1 Structure and function of the processor (Component 01, Computer systems).

## 1. Key facts

The **processor (CPU)** fetches, decodes and executes instructions. Its main components are:

- **Arithmetic Logic Unit (ALU):** performs arithmetic (add, subtract) and logical operations (AND, OR, NOT, comparisons).
- **Control Unit (CU):** decodes instructions, sends control signals and coordinates the fetch-decode-execute cycle.
- **Registers:** small, very fast storage inside the CPU.
- **Buses:** data bus (carries data and instructions), address bus (carries memory addresses, one direction) and control bus (carries control signals such as read/write).

Key registers include the **Program Counter (PC)** holding the address of the next instruction, **Memory Address Register (MAR)** holding the address to read or write, **Memory Data Register (MDR)** holding data moving to or from memory, **Current Instruction Register (CIR)** holding the instruction being decoded, and **Accumulator (ACC)** storing intermediate results.

## 2. Fetch-decode-execute cycle

1. The address in the PC is copied to the MAR.
2. The instruction at that address is read from memory into the MDR, using the data bus.
3. The instruction is copied from the MDR to the CIR; the PC is incremented.
4. The CU decodes the opcode in the CIR.
5. The instruction is executed, using the ALU or moving data between registers and memory.

## 3. Performance, pipelining and architecture

CPU performance is affected by **clock speed** (more cycles per second), **number of cores** (more instructions processed in parallel) and **cache size** (more fast local storage reduces slower main-memory access).

**Pipelining** overlaps the stages of several instructions: while one instruction is executed, the next is decoded and another is fetched. This improves throughput, although hazards such as data dependencies and branch prediction errors can cause stalls.

**Von Neumann** architecture stores instructions and data in the same memory and shares buses, creating a bottleneck. **Harvard** architecture has separate instruction and data memories and buses, allowing simultaneous access. Contemporary processors often combine features, using multiple caches and split L1 caches while retaining a shared main memory.

## 4. Worked example

If a program has a data dependency, the next instruction needs a value not yet stored by the previous instruction. The pipeline must stall or use forwarding, so the speed-up is less than the ideal one instruction per clock cycle. With a branch, the processor may predict the path and discard wrong-path instructions if the prediction is wrong.

## 5. Exam tips and common mistakes

- Learn the role of each register and the direction of each bus; do not call the address bus bidirectional.
- Describe the FDE cycle in order and state which register is updated at each stage.
- Distinguish **clock speed** from **instructions per second**: pipelining and cores also change throughput.
- Do not state that RISC uses microcode like CISC or that cache replaces RAM.

## 6. Specification link

OCR A-Level Computer Science H446, 1.1.1 Structure and function of the processor.
