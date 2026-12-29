**Specification:** AQA A-Level Computer Science 7517 — 4.6.2 Classification of programming languages.

## 1. Low-level languages

**Machine-code language** consists directly of binary instructions for a specific processor. Each instruction has an opcode and operands, and the code runs directly on the hardware without translation. It is difficult for humans to read or debug and is tied to one instruction set architecture.

**Assembly language** uses short mnemonics for machine instructions, such as LDA, ADD and STA, together with symbolic labels and names. An **assembler** translates assembly language into machine code. Assembly is still processor-specific and low-level, but easier to read and write than binary machine code. Low-level programming gives precise control over hardware, registers and memory, which is useful for embedded systems, device drivers and code where speed or size is critical.

## 2. High-level and imperative languages

**High-level languages** use abstractions such as variables, expressions, control structures, subroutines, functions and data structures, making programs easier to write, read, debug and maintain. They are usually portable across different processors, though they need translation.

An **imperative high-level language** describes a computation as a sequence of statements that change a program's state: assignment, selection and iteration, supported by subroutines. It is closer to the way a processor executes instructions than declarative or functional languages, and it can be compiled to machine code or executed by an interpreter.

## 3. Comparison

| Feature | Low-level | High-level |
| --- | --- | --- |
| Readability | Difficult | Easier |
| Portability | Processor-specific | Generally portable |
| Control of hardware | Direct and precise | Hidden by abstraction |
| Translation | Assembler or none | Compiler or interpreter |
| Development speed | Slow | Faster |
| Typical uses | Drivers, embedded, boot code | Applications, web, games, business systems |

## 4. Exam tips and common mistakes

- "Low-level" does not mean bad; it means close to the hardware.
- Assembly is specific to a processor family and uses an assembler.
- Imperative languages use assignment, sequence, selection and iteration; do not confuse them with functional languages.
- High-level languages can call low-level code through libraries or system calls.

## 5. Specification link

AQA 7517, 4.6.2 Classification of programming languages (4.6.2.1): low-level machine code and assembly, high-level imperative languages, and the advantages and disadvantages of each.
