**Specification:** AQA A-Level Computer Science 7517 — 4.7.2 The stored program concept.

## 1. Key definition

The **stored program concept** means that machine-code instructions are stored in the same main memory as the data they operate on. A processor fetches these instructions one after another and executes them serially, performing arithmetic and logical operations and controlling the flow of execution.

Before stored-program computers, machines had to be rewired or loaded with plugboards for each task. Storing programs in memory made computers general-purpose: changing the program is simply a matter of loading different instructions into memory.

## 2. How it works

Instructions and data are both binary patterns in memory. The processor does not know which is which in advance; it uses the address in the **program counter** to fetch what it treats as the next instruction. The instruction is decoded, operands are fetched if necessary, the operation is carried out by the ALU under control of the control unit, and the result is stored back to memory or a register. The program counter is updated to point to the next instruction, or to a branch target if a jump is taken.

This sequential fetch–execute cycle relies on a von Neumann-style shared memory and buses. Instructions can be stored in any order, and data values can be read, modified and written by the running program.

## 3. Worked example

Suppose main memory holds the machine instructions LOAD 10, ADD 11, STORE 12 at consecutive addresses 0, 1 and 2, with data values 5 and 7 at addresses 10 and 11. The processor fetches the instruction at address 0 into the current instruction register, decodes LOAD, and copies the contents of address 10 into an accumulator. It increments the program counter to 1, fetches ADD, and adds the contents of address 11. It fetches STORE and writes the accumulator (12) to address 12.

## 4. Exam tips and common mistakes

- State that instructions and data share memory and are both stored in binary.
- Emphasise serial fetching and execution under control of the program counter.
- Do not say the processor stores the program permanently in RAM after power-off; main memory is usually volatile and programs are loaded from secondary storage.
- Do not confuse the stored program concept with the separate idea of a stored-program computer's hardware design; link it to instructions in memory being fetched and executed.

## 5. Specification link

AQA 7517, 4.7.2 The stored program concept (4.7.2.1): machine code instructions stored in main memory, fetched and executed serially by a processor performing arithmetic and logical operations.
