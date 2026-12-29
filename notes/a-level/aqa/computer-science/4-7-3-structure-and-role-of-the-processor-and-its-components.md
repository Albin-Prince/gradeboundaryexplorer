**Specification:** AQA A-Level Computer Science 7517 — 4.7.3 Structure and role of the processor and its components.

## 1. Processor components

- **Arithmetic logic unit (ALU):** performs arithmetic and logical operations and sets status flags.
- **Control unit (CU):** decodes instructions and sends control signals to coordinate the datapath and buses.
- **Clock:** generates regular pulses that synchronise the fetch–execute cycle; higher clock speed can mean more cycles per second.
- **General-purpose registers:** hold temporary data and intermediate results during processing.
- **Dedicated registers:** the **program counter (PC)** holds the address of the next instruction; the **current instruction register (CIR)** holds the instruction being executed; the **memory address register (MAR)** holds an address being read or written; the **memory buffer register (MBR)** holds data/instruction moving to or from memory; the **status register** holds condition flags such as zero, carry, negative and overflow.

## 2. Fetch–execute cycle

**Fetch:** copy the address in PC to MAR; read the memory location into MBR; copy MBR to CIR; increment PC. **Decode:** the control unit splits the instruction into opcode and operand and interprets the addressing mode. **Execute:** fetch any operand, carry out the operation (for example ALU arithmetic, load/store or branch), and store the result, updating flags and PC as required.

## 3. Instruction set and addressing

A **processor instruction set** is the set of machine instructions a particular processor supports; it is processor-specific. An instruction has an **opcode** (operation) and one or more **operands** (a value, address or register). With k opcode bits there are 2ᵏ possible opcodes. **Immediate addressing** uses the operand as the actual value. **Direct addressing** uses the operand as the address of the value in memory or a register. Instructions may load, add, subtract, store, compare, branch conditionally or unconditionally, apply bitwise logical operators, shift left or right, and halt.

## 4. Interrupts and performance

An **interrupt** is a signal that temporarily suspends the current program so an **interrupt service routine (ISR)** can handle an event such as I/O completion or a timer. The processor saves the volatile environment (registers and status) before the ISR and restores it afterwards, then resumes.

Performance is affected by **multiple cores** (parallel execution), **cache memory** (fast access to frequently used data), **clock speed**, **word length** (bits processed at once), and **address/data bus widths** (more addressable memory and more bits per transfer, though wider buses may need more lines or transfers).

## 5. Exam tips and common mistakes

- Do not confuse MAR (address) with MBR (data/instruction).
- In a trace, show each register after every micro-step of fetch and execute.
- Immediate means the operand is the value; direct means the operand is an address.
- Saving the volatile environment is essential before servicing an interrupt.

## 6. Specification link

AQA 7517, 4.7.3 (4.7.3.1–4.7.3.7): processor components, fetch–execute cycle, instruction set, addressing modes, machine/assembly operations, interrupts and performance factors.
