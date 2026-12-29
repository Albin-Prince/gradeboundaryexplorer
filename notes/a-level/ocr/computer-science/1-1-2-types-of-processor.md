**Specification:** OCR A-Level Computer Science H446 — 1.1.2 Types of processor (Component 01, Computer systems).

## 1. CISC and RISC

**CISC (Complex Instruction Set Computer)** processors have a large instruction set. Instructions can be long and perform several low-level operations, often with variable length and many addressing modes. CISC aims to reduce the number of instructions a program needs, but instructions may take different numbers of cycles and may be implemented using microcode.

**RISC (Reduced Instruction Set Computer)** processors have a smaller, simpler instruction set. Instructions are usually fixed length, use fewer addressing modes and tend to execute in one clock cycle. RISC relies on the compiler to combine simple instructions efficiently. This can make pipelining simpler and speed up execution, but programs need more instructions.

| Feature | CISC | RISC |
| --- | --- | --- |
| Instruction set | Large and complex | Small and simple |
| Instruction length | Often variable | Usually fixed |
| Execution time | Variable cycles | Often one cycle |
| Compiler role | Less complex code generation | More optimisation by compiler |
| Hardware | More complex control unit | Simpler control unit, more registers |

## 2. Graphics processing units (GPUs)

A **GPU** contains many small processing cores designed for parallel operations on large arrays of data. GPUs are used for graphics rendering and also for **general-purpose computing (GPGPU)** such as machine learning, scientific simulation, image processing and cryptography. They perform many calculations at the same time, but individual cores are simpler than CPU cores, so GPUs are less suitable for tasks with complex branching or serial dependencies. CPU and GPU systems often work together: the CPU handles control and logic while the GPU offloads data-parallel work.

## 3. Multicore and parallel systems

A **multicore** processor places several independent processing cores on one chip. Tasks can be split into threads and run in parallel, improving throughput and responsiveness. Parallel systems may also use multiple processors, clusters or distributed computers.

Parallel processing has limits: some tasks are sequential; threads may need to wait for shared data (synchronisation and locks); communication overhead adds time; and not every algorithm can be split evenly. Amdahl's law summarises the idea that the speed-up is limited by the fraction of work that must remain serial.

## 4. Exam tips and common mistakes

- Compare CISC and RISC with explicit examples, such as instruction length and cycles per instruction.
- Do not say GPUs are always faster than CPUs. They are faster for suitable parallel tasks, not for every workload.
- A multicore CPU does not automatically make a program faster if the program is single-threaded.
- Distinguish hardware parallelism from concurrency in software.

## 5. Specification link

OCR A-Level Computer Science H446, 1.1.2 Types of processor.
