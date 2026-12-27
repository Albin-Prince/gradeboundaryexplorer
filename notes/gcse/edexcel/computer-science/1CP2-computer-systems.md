**Specification:** Pearson Edexcel GCSE (9–1) Computer Science 1CP2 · **Topic:** Computer Systems, Architecture and Boolean Logic

This note covers the hardware and software inside a computer, how the CPU runs instructions, how programs are translated, and the Boolean logic that appears in truth-table questions. In the 1CP2 specification, computer architecture and software are Topic 3, while Boolean logic and truth tables are assessed under Topic 1.3.

## 1. At a glance

| Item | Detail |
| --- | --- |
| Paper | Paper 1: Principles of Computer Science (1CP2/01) |
| Specification | Topic 3 Computers: 3.1 Hardware, 3.2 Software, 3.3 Programming languages; plus Topic 1 Section 1.3 Truth tables |
| Question styles | Label or describe components, sequence the fetch-decode-execute cycle, compare storage or translators, explain operating system roles, complete truth tables |
| Key vocabulary | Control unit, ALU, register, clock, address bus, data bus, control bus, RAM, embedded system, compiler, interpreter |
| Calculator | Not allowed |

## 2. What you need to know

### Von Neumann architecture and the stored-program concept

Most general-purpose computers use the **von Neumann architecture**. The stored-program concept means that both **data and program instructions** are stored in the same main memory (RAM), so instructions can be fetched and executed one at a time.

| Component | Role |
| --- | --- |
| Main memory (RAM) | Holds the programs and data currently in use. RAM is volatile, so it loses its contents when power is switched off. |
| Control unit (CU) | Fetches and decodes instructions, sends control signals and directs the flow of data. |
| Arithmetic logic unit (ALU) | Performs arithmetic calculations (add, subtract and so on) and logic comparisons (AND, OR, NOT). |
| Registers | Very small, very fast storage inside the CPU. The program counter holds the address of the next instruction, and other registers hold the current instruction, addresses and data being worked on. |
| Clock | Generates regular pulses that synchronise the components. A faster clock means more cycles per second, so more instructions can be processed each second. |
| Address bus | Carries memory addresses from the CPU to memory, telling memory which location is wanted. |
| Data bus | Carries data and instructions between the CPU, memory and other components in both directions. |
| Control bus | Carries control signals, such as read and write commands, between components. |

### The fetch-decode-execute cycle

The CPU repeatedly runs a three-stage cycle:

1. **Fetch.** The program counter holds the address of the next instruction. This address is placed on the address bus to memory. The control unit sends a read signal on the control bus, and the instruction is returned over the data bus into a register.
2. **Decode.** The control unit examines the instruction's opcode to find out what operation is needed and what data or address it uses. The program counter is updated to point to the next instruction.
3. **Execute.** The CPU carries out the instruction. The ALU may perform an arithmetic or logic operation, or data may be moved between registers and memory. The result is stored, and the cycle starts again.

### Secondary storage and embedded systems

**Secondary storage** keeps data permanently when the power is off. Main memory is fast but small and volatile; secondary storage is slower, non-volatile and much larger.

| Storage type | Examples | Strengths | Weaknesses |
| --- | --- | --- | --- |
| Magnetic | Hard disk drive (HDD), tape | High capacity, low cost per gigabyte | Moving parts, slower random access, damaged by shocks |
| Optical | CD, DVD, Blu-ray | Portable, cheap to distribute, good for archiving | Limited capacity, slower, easily scratched, needs a drive |
| Solid state | SSD, SD card, USB flash drive | Fast, no moving parts, quiet, durable, low power | More expensive per gigabyte than magnetic storage |

An **embedded system** is a computer built into a larger device to carry out a specific control task. Examples include a washing machine controller, a car engine management system, a microwave, a pacemaker and a traffic light controller. Embedded systems usually have limited memory and processing power, run one fixed program, often respond in real time and are not used as general-purpose computers.

### Operating systems and utility software

An **operating system (OS)** is system software that manages hardware and provides a platform for applications. Its main roles in 1CP2 are:

- **File management:** organising, naming, saving, moving and deleting files and folders, and managing permissions.
- **Process management:** loading programs, allocating CPU time and memory, managing multitasking and closing processes.
- **Peripheral management:** communicating with input, output and storage devices through device drivers.
- **User management:** creating user accounts, handling login and passwords, and setting access permissions.

**Utility software** helps maintain and protect the computer. The specification names:

| Utility | Purpose |
| --- | --- |
| File repair | Checks a damaged file system and tries to repair corrupted files or disk structures. |
| Backup | Copies important files or whole systems so they can be restored after loss or damage. |
| Data compression | Reduces file size to save storage space or speed up transfer. |
| Disk defragmentation | Rearranges fragmented file blocks on a magnetic hard disk so files are stored closer together, improving read speed. It is not needed for SSDs. |
| Anti-malware | Scans files and memory for malicious software and removes or quarantines it. |

### Robust software and identifying vulnerabilities

**Robust software** works correctly under normal and unexpected conditions. It validates input, handles errors without crashing, and has been tested. Two methods of identifying vulnerabilities named in the specification are:

- **Audit trails:** records or logs of who accessed or changed data and when. They help detect unusual activity, support investigations and make users accountable.
- **Code reviews:** another programmer reads and checks the code for bugs, logic errors, security problems and poor practice before it is released. Two people are more likely to spot a flaw than one.

### Low-level and high-level languages, compilers and interpreters

| Feature | Low-level language | High-level language |
| --- | --- | --- |
| Examples | Machine code, assembly language | Python, Java, C# |
| Relationship to hardware | Close to the machine; instructions match the CPU's own operations | Abstract; one statement can do a lot of work |
| Readability | Difficult for humans to read and write | Easier to read, write and maintain |
| Portability | Usually tied to one type of processor | Portable across different processors with a suitable translator |
| Control | Direct control over hardware and memory | Less direct control over hardware |
| Translation | Assembly needs an assembler; machine code runs directly | Needs a compiler or interpreter |

- A **compiler** translates the whole high-level program into machine code or an executable file before it runs. It reports errors after analysing the whole program, and the compiled program usually runs faster because translation is already done. If the source changes, it must be recompiled.
- An **interpreter** translates and executes the program line by line while it runs. It stops when it reaches an error, which makes testing and debugging easier, but translation happens every time the program runs, so execution is usually slower. No separate executable file is produced.

### Boolean logic and truth tables

**Boolean logic** uses values that are either True (1) or False (0). The three operators in 1CP2 are:

- **AND:** the output is 1 only when **both** inputs are 1.
- **OR:** the output is 1 when **at least one** input is 1.
- **NOT:** the output is the opposite of the input.

| A | B | A AND B | A OR B | NOT A |
| --- | --- | --- | --- | --- |
| 0 | 0 | 0 | 0 | 1 |
| 0 | 1 | 0 | 1 | 1 |
| 1 | 0 | 0 | 1 | 0 |
| 1 | 1 | 1 | 1 | 0 |

Logic gates are electronic components that implement these operations. An AND gate has a flat-backed D shape, an OR gate has a curved input side and pointed output, and a NOT gate is a triangle with a small circle at its output. For an expression with three inputs, draw a column for each intermediate part and include all 2³ = 8 input rows. For example, for `Q = (A AND B) OR NOT C`, first work out `A AND B` and `NOT C`, then OR the two results.

## 3. What the examiner wants

- **Correct names for components and buses.** Say "address bus carries addresses from the CPU to memory", not just "it sends data".
- **The cycle in the right order.** Fetch, decode, execute. Include the program counter, memory, control unit and buses where relevant.
- **Comparisons with reasons.** For storage or translators, give a clear feature and say why it matters, such as "SSDs have no moving parts, so they are more resistant to shock and have faster access times".
- **Roles matched to the right OS or utility function.** Do not describe defragmentation as a backup tool.
- **Truth tables with all rows and intermediate columns.** Show your working so partial credit can be awarded.

## 4. Mark scheme in plain words

| Question type | How marks are earned |
| --- | --- |
| State or name (1 mark) | One correct component, example or purpose. |
| Describe the fetch-decode-execute cycle (3–4 marks) | One mark per correct stage or role: address of instruction fetched from RAM using the address bus; instruction decoded by the control unit; operation carried out by ALU or data moved; program counter updated. |
| Explain why a system uses SSDs or an embedded system (2–4 marks) | A feature plus a consequence; for example "no moving parts, so more reliable in a moving vehicle" or "fixed program, so it can respond quickly in real time". |
| Compare compiler and interpreter (4 marks) | Two developed comparisons: whole program versus line by line; executable produced versus none; execution speed; error reporting. |
| Complete or construct a truth table | Marks for every correct row and output column. Include all eight rows for three inputs. |

## 5. Worked example

**Question:** Describe how the CPU fetches and executes an instruction stored in main memory. (4 marks)

**Model answer:** The program counter holds the address of the next instruction, and this address is sent to main memory along the address bus. The control unit sends a read signal on the control bus, so the instruction at that address is copied over the data bus into a CPU register. The control unit decodes the instruction to work out which operation is needed. The ALU then carries out the arithmetic or logic operation, or data is moved, and the result is stored in a register or memory. The program counter is incremented so the CPU can fetch the next instruction.

## 6. Exam tips

- Learn the fetch-decode-execute cycle as a story with five or six steps, and practise writing it in under four minutes.
- Link each bus to its job: address bus carries addresses to memory; data bus carries data and instructions; control bus carries read, write and control signals.
- For storage comparisons, use the three criteria that examiners reward most: speed, capacity and cost, plus reliability and portability.
- Remember that embedded systems are dedicated computers, not desktop PCs; always give a concrete example device.
- For translators, mention both the moment of translation (whole program before running versus line by line at run time) and the effect on speed and debugging.
- In truth tables, use 0 and 1 consistently and add intermediate columns for expressions inside brackets.
- If a question asks about identifying vulnerabilities, mention audit trails, code reviews, penetration testing and ethical hacking where appropriate.

## 7. Common mistakes

- **Saying RAM stores files permanently.** RAM is volatile main memory; secondary storage is non-volatile.
- **Mixing up the ALU and control unit.** The ALU calculates and compares; the control unit decodes instructions and sends control signals.
- **Leaving out the program counter or buses in a fetch-decode-execute answer.** These are often worth marks.
- **Forgetting the clock.** The clock synchronises the fetch-decode-execute cycle; it does not execute instructions itself.
- **Calling a compiler an interpreter.** A compiler translates the whole program before execution; an interpreter translates line by line during execution.
- **Claiming low-level languages are always faster to write.** They are harder for humans but give closer hardware control.
- **Describing disk defragmentation as a utility for SSDs.** It is only useful for magnetic hard disks.
- **Putting fewer than eight rows in a three-input truth table.** Always include every combination of 0s and 1s.

## 8. Key terms

| Term | Simple definition |
| --- | --- |
| Von Neumann architecture | A computer design where data and instructions share main memory and are fetched one at a time. |
| Stored-program concept | The idea that program instructions are stored in memory like data. |
| Fetch-decode-execute cycle | The repeating process the CPU uses to run instructions. |
| RAM | Volatile main memory that holds programs and data currently in use. |
| Register | A small, very fast storage location inside the CPU. |
| Address bus | Carries memory addresses from the CPU to memory. |
| Data bus | Carries data and instructions between components. |
| Clock | Generates pulses that synchronise computer operations; measured in Hz or GHz. |
| Embedded system | A dedicated computer built into another device to control a specific task. |
| Operating system | System software that manages hardware, files, processes, peripherals and users. |
| Utility software | Software that maintains, repairs, backs up or protects a computer. |
| Compiler | A translator that converts a whole high-level program into machine code before it runs. |
| Interpreter | A translator that converts and runs a high-level program line by line. |
| Truth table | A table showing the output of a Boolean expression for every input combination. |

## 9. Specification links

- Topic 3 Computers: 3.1.1 von Neumann stored-program concept and fetch-decode-execute cycle; 3.1.2 secondary storage; 3.1.3 embedded systems.
- 3.2.1 operating system functions; 3.2.2 utility software; 3.2.3 robust software, audit trails and code reviews.
- 3.3.1 low-level and high-level programming languages; 3.3.2 compilers and interpreters.
- Topic 1 Section 1.3.1 Boolean operators AND, OR and NOT in truth tables with up to three inputs.
- Confirm with your teacher any updates to the Edexcel 1CP2 specification, particularly register names and storage topics.
