**Specification:** OCR GCSE (9–1) Computer Science J277 · **Topic:** Computer Systems, Architecture and Boolean Logic

This note covers the CPU and how it executes instructions, primary and secondary storage, the operating system and utility software, and Boolean logic. Most of this content is examined in Paper 1; Boolean logic is examined in Paper 2 Section A.

## 1. At a glance

| Item | Detail |
| --- | --- |
| Where assessed | J277/01 Computer systems: 1.1 Systems architecture, 1.2.1 Primary storage, 1.2.2 Secondary storage (Paper 1). Boolean logic 2.4.1 is assessed in J277/02 Section A (Paper 2) |
| Papers | J277/01: 1 hour 30 minutes, 80 marks, 50%. J277/02: 1 hour 30 minutes, 80 marks, 50% |
| Calculator | Not allowed on either paper |
| Key sub-topics | 1.1.1 Architecture of the CPU, 1.1.2 CPU performance, 1.1.3 Embedded systems, 1.2.1 Primary storage (memory), 1.2.2 Secondary storage, 1.5.1 Operating systems, 1.5.2 Utility software, 2.4.1 Boolean logic |
| Question styles | Short definitions, explain questions, comparisons, truth tables and logic diagrams, plus a possible 8-mark extended response in Paper 1 |

## 2. What you need to know

### CPU architecture and the fetch-execute cycle (1.1.1)
The **Central Processing Unit (CPU)** fetches instructions from memory, decodes them and executes them. In **Von Neumann architecture**, instructions and data are stored together in the same main memory.

| CPU component | Purpose |
| --- | --- |
| Arithmetic Logic Unit (ALU) | Carries out arithmetic calculations and logical comparisons. |
| Control Unit (CU) | Decodes instructions and controls the timing and flow of data between parts of the CPU. |
| Cache | Small, very fast memory close to the CPU that stores frequently used instructions and data. |
| Registers | Very fast storage locations inside the CPU that hold addresses, data and results during processing. |

| Register | What it stores |
| --- | --- |
| Program Counter (PC) | The address of the next instruction to be fetched. |
| Memory Address Register (MAR) | The address of the memory location that is about to be read from or written to. |
| Memory Data Register (MDR) | The data or instruction that has just been read from memory, or is about to be written to memory. |
| Accumulator (ACC) | The result of calculations performed by the ALU. |

**The fetch-execute cycle:**
1. The PC holds the address of the next instruction. This address is copied to the MAR.
2. The CU fetches the instruction from that memory location. The instruction arrives in the MDR.
3. The instruction is copied to the CU, which decodes it to work out what operation is needed.
4. The instruction is executed. The ALU may perform an arithmetic or logic operation, with the result held in the ACC.
5. The PC is updated to point to the next instruction, and the cycle repeats.

You need to know the role of each register and the difference between storing data and storing an address. You do not need the detailed internal data paths between every register at every stage.

### CPU performance and embedded systems (1.1.2, 1.1.3)
Three factors affect CPU performance:
- **Clock speed:** how many cycles the CPU performs per second. A faster clock means more instructions can be processed per second.
- **Cache size:** a larger cache can hold more frequently used data close to the CPU, reducing how often slower main memory must be accessed.
- **Number of cores:** more cores allow more than one set of instructions to be processed at the same time, which can improve performance for suitable tasks.

An **embedded system** is a computer built into a larger device to perform a dedicated function, such as a washing machine controller, a microwave or a car's engine management system. Embedded systems usually have a CPU, memory and input/output interfaces, and are designed for a specific task rather than general use.

### Primary storage (1.2.1)
**Primary storage** is memory that the CPU can access directly. It includes RAM, ROM and cache.

| Feature | RAM | ROM |
| --- | --- | --- |
| Volatility | Volatile: contents are lost when power is turned off | Non-volatile: contents are kept when power is turned off |
| Read or write? | Read and write | Read-only during normal use |
| Main purpose | Stores currently running programs and data | Stores boot-up instructions (the bootstrap/BIOS) and start-up settings |
| Capacity and speed | Larger than ROM and faster than secondary storage | Small and fast |

**Cache** is small, fast primary memory that stores recent or frequently used instructions and data so the CPU spends less time waiting for slower RAM.

**Virtual memory** is used when RAM is full. The operating system splits memory into blocks called pages. Pages that are not currently needed are moved from RAM to a swap file on secondary storage, freeing RAM for the active program. When a page is needed again, it is copied back into RAM. This lets a computer run programs that need more memory than the available RAM, or run more programs at once, but it is much slower than using RAM alone. If too much swapping happens, the computer slows down.

### Secondary storage (1.2.2)
Secondary storage keeps data and programs permanently when the power is off. It is non-volatile and slower than primary storage.

| Type | Examples | Typical characteristics |
| --- | --- | --- |
| Magnetic | Hard disk drive (HDD) | Large capacity, relatively low cost per GB; moving parts, so slower and less durable than solid state |
| Optical | CD, DVD, Blu-ray | Portable and cheap for distributing data; lower capacity and slower than hard drives or SSDs |
| Solid state | SSD, USB flash drive, SD card | Fast, durable and silent with no moving parts; often more expensive per GB than magnetic storage |

When choosing storage, compare capacity, speed, durability, portability, cost and reliability.

### Systems software: the operating system (1.5.1)
**Systems software** manages the computer and provides services for application software. The operating system has five main functions:
- **User interface:** lets the user interact with the computer, for example a graphical user interface (GUI) with windows and icons, or a command-line interface (CLI).
- **Memory management and multitasking:** allocates memory to programs, transfers data between memory and the CPU, and lets several programs appear to run at once.
- **Peripheral management and drivers:** communicates with input, output and storage devices through device drivers.
- **User management:** creates accounts, sets access rights and protects each user's files and settings.
- **File management:** names, saves, moves, organises and retrieves files in folders.

### Utility software (1.5.2)
**Utility software** performs housekeeping tasks that help maintain the computer:
- **Encryption software:** scrambles data using a key so only someone with the correct key can read it.
- **Defragmentation software:** rearranges fragmented files on a magnetic hard drive so that the parts of each file are stored together, improving read speed. It is not needed for SSDs.
- **Data compression software:** reduces file sizes to save storage space and speed up file transfers. Lossless compression allows exact recovery; lossy compression removes some data.

### Boolean logic (2.4.1)
Boolean logic uses values that are true (1) or false (0). The three gates are **AND**, **OR** and **NOT**.

| Gate | Meaning | Truth table |
| --- | --- | --- |
| AND | Output is 1 only when **both** inputs are 1 | 0 AND 0 = 0; 0 AND 1 = 0; 1 AND 0 = 0; 1 AND 1 = 1 |
| OR | Output is 1 when **at least one** input is 1 | 0 OR 0 = 0; 0 OR 1 = 1; 1 OR 0 = 1; 1 OR 1 = 1 |
| NOT | Output is the opposite of the input | NOT 0 = 1; NOT 1 = 0 |

For a combined expression, work out intermediate columns first. For `Q = (A AND B) OR NOT C`, there are 8 rows because there are 3 inputs:

| A | B | C | A AND B | NOT C | Q = (A AND B) OR NOT C |
| --- | --- | --- | --- | --- | --- |
| 0 | 0 | 0 | 0 | 1 | 1 |
| 0 | 0 | 1 | 0 | 0 | 0 |
| 0 | 1 | 0 | 0 | 1 | 1 |
| 0 | 1 | 1 | 0 | 0 | 0 |
| 1 | 0 | 0 | 0 | 1 | 1 |
| 1 | 0 | 1 | 0 | 0 | 0 |
| 1 | 1 | 0 | 1 | 1 | 1 |
| 1 | 1 | 1 | 1 | 0 | 1 |

```python
# Python check of the last row: A=1, B=1, C=1
A, B, C = True, True, True
result = (A and B) or (not C)
print(result)  # True
```

## 3. What the examiner wants

- **Precise roles, not vague descriptions.** For example, "the MAR holds the address of the memory location" is better than "the MAR helps the CPU find things".
- **A clear sequence for processes.** For the fetch-execute cycle and virtual memory, describe the stages in the correct order.
- **Comparisons with both sides.** When asked to compare RAM and ROM or magnetic and solid-state storage, give a point about each and say how they differ.
- **Complete truth tables.** Show every input combination, include intermediate columns for combined expressions, and check whether the output matches the gate rules.
- **Correct use of gate symbols and notation.** Know the standard shapes for AND, OR and NOT, and remember that NOT has one input while AND and OR have two.
- **Linked explanations.** Explain how a factor, such as larger cache or more RAM, improves performance, rather than just naming it.

## 4. Mark scheme in plain words

Most questions in this topic use a **points-based mark scheme**. Definitions need the key term and its function. "Explain" questions need a point plus a consequence, for example: "Virtual memory moves pages from RAM to secondary storage, which frees RAM so a larger program can run, but it is slower because secondary storage takes longer to access."

For comparisons, marks are given for paired points. For example, "RAM is volatile and loses its contents when power is off, whereas ROM is non-volatile and keeps its contents."

In truth tables, each correct output value earns a mark. A complete truth table includes every input row (2 to the power of the number of inputs: 4 rows for 2 inputs, 8 rows for 3 inputs) and the correct output for each row. Logic diagrams must use the correct gate shape and correct connections.

A high-scoring answer is accurate, complete and explains effects. A middle-scoring answer names the right parts but misses a register's specific role, a step in a process, or some rows of a truth table.

## 5. Worked example

**Question:** (a) Describe what happens during the fetch-execute cycle, including the roles of the PC, MAR, MDR and ACC. (6 marks) (b) Complete the truth table for `Q = (A OR B) AND NOT A`. (4 marks)

**Model answer:**

**(a)** The Program Counter holds the address of the next instruction to be fetched. This address is copied into the Memory Address Register. The Control Unit then fetches the instruction from that address in main memory, and the instruction is stored in the Memory Data Register. The instruction is passed to the Control Unit, which decodes it to find out what needs to be done. During execution, the Arithmetic Logic Unit may carry out an arithmetic or logical operation, and the result is stored in the Accumulator. The Program Counter is then updated to the address of the next instruction, and the fetch-execute cycle repeats.

**(b)**

| A | B | A OR B | NOT A | Q = (A OR B) AND NOT A |
| --- | --- | --- | --- | --- |
| 0 | 0 | 0 | 1 | 0 |
| 0 | 1 | 1 | 1 | 1 |
| 1 | 0 | 1 | 0 | 0 |
| 1 | 1 | 1 | 0 | 0 |

`Q` is 1 only when `A` is 0 and `B` is 1. With 2 inputs there are 4 rows, one for each combination of 0 and 1.

## 6. Exam tips

- Make a register table with three columns: register name, what it stores, and whether it stores data or an address.
- Practise writing the fetch-execute cycle as five short numbered steps.
- For virtual memory, remember the sequence: RAM full, pages moved to secondary storage, RAM freed, pages copied back when needed.
- Learn exactly five operating system functions and three utility programs, with a purpose for each one.
- For truth tables, add intermediate columns for each gate before the final output column.
- Remember that Boolean logic sits in Paper 2 Section A, even though it is often revised with systems topics.
- Use the correct gate shapes: AND is D-shaped, OR has a curved input side and pointed output, and NOT is a triangle with a small circle at the output.

## 7. Common mistakes

- **Saying the MAR stores data.** The MAR stores an address; the MDR stores data or an instruction.
- **Saying the PC stores the current instruction.** The PC stores the address of the next instruction.
- **Calling ROM volatile.** ROM is non-volatile; RAM is volatile.
- **Saying virtual memory makes the computer faster.** It allows more memory to be used, but it is slower than RAM because it uses secondary storage.
- **Saying defragmentation is needed for SSDs.** Defragmentation is for magnetic hard drives; solid-state drives do not need it.
- **Forgetting user management as an operating system function.** Accounts, access rights and security are part of it.
- **Missing rows in a truth table.** Three inputs need 8 rows; two inputs need 4 rows.
- **Confusing AND with OR.** AND requires both inputs to be 1; OR requires at least one input to be 1.
- **Forgetting that NOT reverses the input.** NOT 0 = 1 and NOT 1 = 0.

## 8. Key terms

| Term | Simple definition |
| --- | --- |
| CPU | The central processing unit; it fetches, decodes and executes instructions. |
| Arithmetic Logic Unit (ALU) | The CPU component that carries out calculations and logic operations. |
| Control Unit (CU) | The CPU component that decodes instructions and coordinates the fetch-execute cycle. |
| Register | A small, fast storage location inside the CPU. |
| Program Counter (PC) | The register that holds the address of the next instruction. |
| Memory Address Register (MAR) | The register that holds the address of a memory location being accessed. |
| Memory Data Register (MDR) | The register that holds data or an instruction moving to or from memory. |
| Accumulator (ACC) | The register that holds the result of an ALU calculation. |
| Von Neumann architecture | A design where instructions and data share the same main memory. |
| RAM | Volatile primary memory that stores running programs and data. |
| ROM | Non-volatile memory that stores start-up instructions. |
| Virtual memory | A section of secondary storage used as extra memory when RAM is full. |
| Embedded system | A computer built into a device to perform one dedicated function. |
| Operating system | Systems software that manages hardware, files, memory and users. |
| Utility software | Software that performs housekeeping tasks, such as encryption or defragmentation. |
| Boolean logic | A system of logic using true/false values and AND, OR and NOT operations. |
| Truth table | A table showing the output of a logic expression for every possible input combination. |

## 9. Specification links

This note covers **J277/01 Computer systems**: 1.1.1 Architecture of the CPU, 1.1.2 CPU performance, 1.1.3 Embedded systems, 1.2.1 Primary storage (memory), 1.2.2 Secondary storage, 1.5.1 Operating systems and 1.5.2 Utility software. It also covers **J277/02 Section A**: 2.4.1 Boolean logic. OCR J277 has no optional units: both J277/01 and J277/02 are compulsory. Confirm your entry and any specification updates with your teacher.
