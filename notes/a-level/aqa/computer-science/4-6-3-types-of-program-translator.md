**Specification:** AQA A-Level Computer Science 7517 — 4.6.3 Types of program translator.

## 1. The three translators

- An **assembler** translates assembly-language mnemonics into machine code. It resolves labels and symbolic addresses and produces object code.
- A **compiler** translates the whole high-level source program into object or executable code before it runs. It checks syntax and reports errors, often listing several errors at once. The compiled executable can run without the compiler and usually runs faster than interpreted code.
- An **interpreter** translates and executes source code one statement at a time while the program runs. It stops at the first runtime or syntax error it reaches. It is useful for development and learning because it allows quick testing without a separate compile step, but execution is generally slower and the source or interpreter is needed to run the program.

## 2. Compilation versus interpretation

Compilation spends time before execution and can optimise the whole program; changes require recompilation. Interpretation spreads translation across execution and allows rapid iteration and platform independence through an interpreter for each platform. Debugging is often easier with an interpreter because errors can be located in the original source line. A hybrid approach compiles to an intermediate form.

## 3. Bytecode and object code

**Source code** is the program written by a programmer, for example Python or Java. **Object code** is the machine code output of a translator, ready to be linked with libraries into an executable. Some compilers produce **bytecode**, an intermediate language such as Java bytecode or Python bytecode, which is not direct machine code. A virtual machine or interpreter then executes the bytecode on a particular platform. This gives portability: the same bytecode runs anywhere with the right virtual machine, while still allowing ahead-of-time checks and optimisations.

## 4. Worked example

A Java program is compiled from .java source into .class bytecode. The Java Virtual Machine interprets or just-in-time compiles that bytecode for the local processor. By contrast, a C compiler produces native machine code for one architecture, and a Python interpreter reads source statements and runs them directly.

## 5. Exam tips and common mistakes

- Do not say an interpreter produces no translation; it translates at runtime.
- Bytecode is neither high-level source nor final native machine code.
- State why bytecode helps portability and what still must be installed.
- Report the actual difference in when translation happens.

## 6. Specification link

AQA 7517, 4.6.3 Types of program translator (4.6.3.1): assembler, compiler and interpreter, compilation versus interpretation, bytecode, and source versus object code.
