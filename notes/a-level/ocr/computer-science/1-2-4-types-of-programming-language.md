**Specification:** OCR A-Level Computer Science H446 — 1.2.4 Types of programming language (Component 01, Computer systems).

## 1. Programming paradigms

A **programming paradigm** is a style or approach to structuring programs. Different paradigms suit different problems:

- **Procedural/imperative** programs are sequences of instructions organised into procedures or functions; they are natural for step-by-step algorithms.
- **Object-oriented** programs model data and behaviour as objects that communicate; they suit large, evolving systems.
- **Assembly language** gives direct control of registers and memory and is used in firmware, device drivers and embedded systems.
- **Declarative** approaches describe what result is wanted rather than every step; they are common in databases and functional programming.

## 2. Assembly language and the Little Man Computer

Assembly uses mnemonics such as `LDA`, `STA`, `ADD`, `SUB`, `INP`, `OUT`, `HLT`, `BRA`, `BRZ` and `BRP`. In the **Little Man Computer (LMC)**, the accumulator holds values, the program counter holds the next mailbox address, and instructions are stored in mailboxes with data. There are 100 mailboxes (00–99), each holding a three-digit value: an instruction opcode plus a two-digit address.

A simple LMC program to add two inputs is:

```
INP        // input first number
STA 10     // store at address 10
INP        // input second number
ADD 10     // add stored number
OUT        // output sum
HLT        // stop
```

## 3. Modes of addressing memory

- **Immediate addressing:** the operand is the value itself; for example `LDA #5` loads 5.
- **Direct addressing:** the operand is the memory address holding the value; `LDA 10` loads the contents of address 10.
- **Indirect addressing:** the operand is the address of a location that holds the address of the value; it is useful for pointers and arrays.
- **Indexed addressing:** an index register is added to the operand to form the effective address; `LDA 100,X` accesses `100 + X`, useful for stepping through an array.

## 4. Object-oriented programming

A **class** is a blueprint defining **attributes** (data) and **methods** (behaviour). An **object** is an instance of a class. **Encapsulation** keeps attributes private and exposes controlled methods, so internal state is protected. **Inheritance** lets a subclass reuse and extend a superclass, promoting reuse. **Polymorphism** lets different classes respond to the same method call in different ways, often through overriding. For example, a `Shape` superclass can define `area()`, and `Circle` and `Rectangle` subclasses override it.

## 5. Exam tips and common mistakes

- Do not confuse immediate and direct addressing: immediate uses the value itself; direct uses the memory address.
- In LMC, remember the accumulator and the instruction cycle; label data addresses clearly to avoid overwriting instructions.
- Define inheritance as an "is-a" relationship and encapsulation as hiding data behind methods.
- Learn the OCR pseudocode conventions for OOP and assembly.

## 6. Specification link

OCR A-Level Computer Science H446, 1.2.4 Types of programming language and Appendix 5d.
