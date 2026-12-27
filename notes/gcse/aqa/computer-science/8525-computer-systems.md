**Specification:** AQA GCSE Computer Science 8525 · **Topic:** Computer Systems, Architecture and Boolean Logic

This topic explains what is inside a computer, how the processor follows instructions, how Boolean logic works, and how different types of software and storage are used. Paper 2 often asks you to apply these ideas to a scenario, such as choosing storage for a school or explaining why one computer is faster than another.

## 1. At a glance

| Item | Detail |
| --- | --- |
| Section | 3.4 Computer systems: 3.4.1 Hardware and software, 3.4.2 Boolean logic, 3.4.3 Software classification, 3.4.4 Programming languages and translators, 3.4.5 Systems architecture |
| Exam | Paper 2: Computing Concepts (1 hour 45 minutes, 90 marks, 50%) |
| Typical questions | Complete truth tables, interpret Boolean expressions, compare translators, explain CPU performance, describe memory and storage, explain embedded systems |
| Notes for 2027 exams | The current specification no longer names the Von Neumann architecture and no longer requires optical storage. Solid state and magnetic storage are still required |

## 2. What you need to know

### Hardware and software

**Hardware** is the physical equipment in a computer system, such as the CPU, memory, keyboard and screen. **Software** is the set of programs or instructions that tell the hardware what to do, such as an operating system or a web browser. Hardware cannot work without software, and software needs hardware on which to run.

### Boolean logic

Logic gates process binary inputs (0 = false, 1 = true) and produce an output. AQA requires NOT, AND, OR and XOR; NAND and NOR are not required.

| Gate | Rule | Example |
| --- | --- | --- |
| NOT | Output is the opposite of the input | NOT 0 = 1; NOT 1 = 0 |
| AND | Output 1 only when both inputs are 1 | 1 AND 1 = 1; all other pairs = 0 |
| OR | Output 1 when at least one input is 1 | 0 OR 1 = 1; 1 OR 1 = 1; 0 OR 0 = 0 |
| XOR | Output 1 when the inputs are different | 1 XOR 0 = 1; 0 XOR 1 = 1; 1 XOR 1 = 0; 0 XOR 0 = 0 |

A truth table lists every possible input combination and the output. For two inputs A and B there are four rows; for three inputs there are eight rows.

**Worked Boolean example:** construct the truth table for `Q = (A AND B) OR (NOT C)`.

| A | B | C | A AND B | NOT C | Q |
| --- | --- | --- | --- | --- | --- |
| 0 | 0 | 0 | 0 | 1 | 1 |
| 0 | 0 | 1 | 0 | 0 | 0 |
| 0 | 1 | 0 | 0 | 1 | 1 |
| 0 | 1 | 1 | 0 | 0 | 0 |
| 1 | 0 | 0 | 0 | 1 | 1 |
| 1 | 0 | 1 | 0 | 0 | 0 |
| 1 | 1 | 0 | 1 | 1 | 1 |
| 1 | 1 | 1 | 1 | 0 | 1 |

In Boolean expressions, AQA uses `.` for AND, `+` for OR, `⊕` for XOR and an overbar for NOT. For example, `A . B + NOT C` means (A AND B) OR (NOT C). You must also be able to draw or interpret simple logic circuits with up to three inputs.

### Software classification

**System software** manages the computer and provides a platform for applications. It includes the operating system and utility programs. **Application software** performs tasks for the end user, such as word processing, browsing or playing a game.

The operating system (OS) manages the processor, memory, input/output devices, applications and security. Utility programs perform maintenance or protection tasks, such as antivirus scanning, backup, file compression and disk clean-up.

### Programming languages and translators

Assembly language is a low-level language using mnemonics that correspond closely to machine code instructions. High-level languages such as Python are easier for people to read and write and are not tied to one processor design. A translator converts program code into a form the computer can run.

| Translator | How it works | Typical use |
| --- | --- | --- |
| Compiler | Translates the whole high-level program into machine code at once before it runs; reports errors after compiling the whole program | Programs that are run many times, where fast execution is important |
| Interpreter | Translates and executes the program line by line; stops when it meets an error | Learning, testing and debugging code |
| Assembler | Translates assembly language into machine code, usually one assembly instruction per machine code instruction | Low-level programs such as embedded systems and device drivers |

### Systems architecture: the CPU and the fetch-decode-execute cycle

The central processing unit (CPU) fetches and executes instructions. Its main components are:

- **Arithmetic logic unit (ALU):** carries out arithmetic calculations and logical comparisons.
- **Control unit (CU):** decodes instructions and controls the sequence of operations in the CPU.
- **Clock:** sends regular pulses that synchronise operations; clock speed is measured in hertz (GHz = billions of cycles per second).
- **Registers:** small, very fast storage locations inside the CPU that hold the current instruction, data and addresses.
- **Buses:** collections of wires that carry data, addresses and control signals between components.

The **fetch-decode-execute cycle** repeats continuously:

1. **Fetch:** the next instruction is fetched from main memory into the CPU.
2. **Decode:** the control unit works out what the instruction means.
3. **Execute:** the instruction is carried out, which may involve the ALU, registers or reading and writing main memory.

CPU performance is affected by **clock speed** (more cycles per second means more instructions can be processed each second), the **number of processor cores** (more cores allow tasks to run in parallel) and **cache size** (a larger cache holds more frequently used instructions and data close to the CPU, reducing slow accesses to RAM).

### Memory and storage

- **RAM:** main memory; volatile, so its contents are lost when power is off; holds currently running programs and data.
- **ROM:** non-volatile; stores permanent start-up instructions and settings.
- **Cache:** fast volatile memory, usually on or near the CPU, storing frequently used instructions and data.
- **Registers:** the fastest storage, inside the CPU, holding values being worked on immediately.

Secondary storage is needed because RAM is volatile and limited in size. It is non-volatile and keeps data and programs when the computer is switched off.

| Storage type | How it works | Advantages | Disadvantages |
| --- | --- | --- | --- |
| Solid state (flash, SSD) | Stores data using electrical circuits and flash memory; no moving parts | Fast access, silent, durable, low power use | More expensive per gigabyte than magnetic storage |
| Magnetic (hard disk drive) | Uses a moving read/write head over spinning magnetic platters | Lower cost per gigabyte and high capacity | Slower, makes noise, moving parts can be damaged |

**Cloud storage** keeps data on remote servers owned by a provider, using magnetic and solid state storage. It is accessed over the internet. Advantages include access from anywhere, easy sharing and automatic backup. Disadvantages include needing an internet connection, ongoing subscription costs, slower transfers for large files, and concerns about security, privacy and control of data.

**Embedded systems** are computer systems built into a larger device to perform a dedicated function, such as a microwave, washing machine or car engine control unit. Unlike a general-purpose computer, an embedded system usually has limited hardware and software, performs one main task and has a simple or no user interface.

## 3. What the examiner wants

Use the correct term for the job. For Boolean questions, show every input combination and intermediate column so you can earn method marks. For translator questions, compare like with like (how translation happens, when errors are found, speed of execution). For CPU performance, link each feature to fewer waits or more work per second. For storage choices, match the device to the job: fast, portable and durable for a phone; cheap, high-capacity magnetic storage for a school's backups.

## 4. Mark scheme in plain words

- **Definitions:** one mark for a precise meaning. Hardware is the physical components; software is the programs or instructions.
- **Truth tables:** one mark for the correct output column for each input row, or for a correct intermediate column. Fill every row systematically.
- **Explain CPU performance:** one mark per feature plus its effect. "More cores means more instructions can be processed at the same time" earns a mark; "it is better" does not.
- **Compare translators:** marks for a difference in how they translate and a consequence, such as an interpreter stopping at the first error while a compiler reports errors after translating the whole program.
- **Storage scenarios:** select a type and justify with at least one specific advantage and one limitation. A full-mark answer matches the justification to the scenario.

## 5. Worked example

**Question (4 marks):** A school is buying new desktop computers for its computer room. One model has a 4-core CPU with a clock speed of 3.2 GHz and 8 MB cache; another has a 2-core CPU with a clock speed of 2.4 GHz and 2 MB cache. Explain why the first computer is likely to run programs faster. [4 marks]

**Model answer:** The first computer has a higher clock speed, so its CPU can carry out more fetch-decode-execute cycles each second and process more instructions in the same time. It also has more processor cores, so several tasks or parts of a program can be processed in parallel. Its larger cache can hold more frequently used instructions and data close to the CPU, so the CPU waits less often for slower main memory. Together these features are likely to make programs run faster, although the actual speed also depends on the programs and other components such as RAM.

## 6. Exam tips

1. For truth tables with three inputs, list the rows in binary counting order (000, 001, 010 and so on) so you do not miss a combination.
2. Remember that XOR gives 1 only when the inputs are different; students often confuse it with OR.
3. When explaining a translator, say what it translates from and to, and when errors are reported.
4. Link every CPU feature to a clear effect: clock speed = cycles per second; cores = parallel work; cache = fewer waits for RAM.
5. Read storage scenario questions carefully and mention both an advantage and a limitation of your choice.
6. Use examples of embedded systems that clearly contain a computer, such as a washing machine or a car's engine control unit, not a laptop or smartphone.
7. Check whether the question asks about memory or storage. RAM is volatile working memory; secondary storage is non-volatile long-term storage.

## 7. Common mistakes

- **Thinking RAM keeps data when the power is off.** RAM is volatile; ROM and secondary storage are non-volatile.
- **Confusing ROM with secondary storage.** ROM holds permanent start-up instructions; secondary storage holds files and programs long term.
- **Saying a compiler runs the program.** A compiler translates the whole program; the resulting machine code runs afterwards. An interpreter translates and executes line by line.
- **Confusing the control unit and the ALU.** The control unit decodes and directs; the ALU performs calculations and logical comparisons.
- **Giving a storage advantage without a reason.** "Solid state is better" is incomplete; say it has no moving parts, so it is more durable and faster.
- **Writing invalid XOR outputs.** 1 XOR 1 is 0 because the inputs are the same.
- **Revising removed content as required.** The current specification for 2027 exams does not name the Von Neumann architecture and does not require optical storage; focus on the content listed above.

## 8. Key terms

| Term | Simple definition |
| --- | --- |
| Hardware | The physical components of a computer system |
| Software | The programs and instructions that tell hardware what to do |
| Logic gate | A device or operation that takes binary inputs and produces a binary output |
| Truth table | A table showing every input combination and the resulting output |
| Operating system | System software that manages hardware, applications and security |
| Compiler | A translator that converts a whole high-level program into machine code before execution |
| Interpreter | A translator that translates and executes a program line by line |
| Assembler | A translator that converts assembly language into machine code |
| CPU | The central processing unit; fetches, decodes and executes instructions |
| ALU | The part of the CPU that performs arithmetic and logical operations |
| Cache | Fast memory close to the CPU that stores frequently used instructions and data |
| Solid state storage | Non-volatile storage using electrical circuits with no moving parts |
| Cloud storage | Storage on remote servers accessed over the internet |
| Embedded system | A computer built into a larger device to perform a dedicated function |

## 9. Specification links

- 3.4 Computer systems: 3.4.1 Hardware and software, 3.4.2 Boolean logic, 3.4.3 Software classification, 3.4.4 Classification of programming languages and translators, 3.4.5 Systems architecture.
- Assessed on Paper 2 (8525/2).
- This note matches AQA GCSE Computer Science 8525 specification version 1.5 (November 2026) for exams from summer 2027, which removed the Von Neumann architecture reference and optical storage. Confirm any specification updates with your teacher.
