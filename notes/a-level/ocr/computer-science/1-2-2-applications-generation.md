**Specification:** OCR A-Level Computer Science H446 — 1.2.2 Applications generation (Component 01, Computer systems).

## 1. Applications and utilities

An **application** is software that performs a task for a user. Choosing or justifying an application requires matching features to purpose, cost, usability, compatibility, security and support needs. Applications may be **off-the-shelf** (ready-made, cheaper, well tested but less tailored), **bespoke** (written for one organisation, expensive and slower to produce but fits exact requirements), or **open source** versus **closed source**.

**Utilities** are small system tools that maintain or optimise the computer: antivirus scanners, disk defragmenters, backup tools, compression software, file managers and system monitors. They differ from applications because they support the system rather than a user's direct productive task.

## 2. Open source and closed source

**Open source** software publishes its source code under a licence, so anyone can inspect, modify and redistribute it. Advantages include transparency, community improvements, no licence fees and freedom from vendor lock-in. Drawbacks include inconsistent support, possible security risks from unvetted changes and the need for technical skill.

**Closed source** software hides its source code and is sold or licensed. It often has professional support, polished documentation and controlled updates, but users cannot modify it, may pay licence fees and depend on the vendor.

## 3. Translators and compilation

A **translator** converts source code into a form a computer can execute:

- An **assembler** translates assembly language into machine code.
- A **compiler** translates the whole high-level program into machine code or bytecode before execution; it reports errors after analysing the whole program and produces fast executable code.
- An **interpreter** translates and executes one statement at a time; it is useful for development and portability but usually slower at runtime because translation happens repeatedly.

The stages of compilation include **lexical analysis** (source is split into tokens; whitespace and comments are removed), **syntax analysis** (tokens are checked against grammar and an abstract syntax tree is built), **code generation** (intermediate representation is converted to target machine code) and **optimisation** (code is made faster or smaller without changing behaviour). Semantic checks and error reporting happen alongside these stages.

## 4. Linkers, loaders and libraries

A **library** is pre-written code that programs can reuse. **Static linking** copies library code into the executable at build time, making the program self-contained but larger. **Dynamic linking** links to shared libraries at run time, reducing file size and allowing updates, but the correct library version must be present. A **linker** combines object files and libraries, resolves external references and produces an executable. A **loader** loads the executable and required libraries into memory and starts execution.

## 5. Exam tips and common mistakes

- Compiler versus interpreter: both translate, but only a compiler translates the whole program before execution.
- Do not confuse lexical analysis with syntax analysis: lexical analysis forms tokens; syntax analysis checks grammar.
- Linker resolves symbols and combines files; loader places the program in memory.
- State one benefit and one drawback when comparing open and closed source.

## 6. Specification link

OCR A-Level Computer Science H446, 1.2.2 Applications generation.
