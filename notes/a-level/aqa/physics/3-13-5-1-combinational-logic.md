**Specification:** AQA A-Level Physics 7408 — 3.13.5.1 Combinational logic.

## Key facts

Combinational logic circuits have outputs that depend only on the present inputs, with no memory. Basic gates are NOT (inversion), AND (output 1 only if all inputs 1), OR (output 1 if any input 1), NAND, NOR and XOR (output 1 if inputs differ). Truth tables list every input combination and the corresponding output. Boolean algebra simplifies expressions: De Morgan's laws state that NOT(A AND B) = (NOT A) OR (NOT B), and NOT(A OR B) = (NOT A) AND (NOT B). NAND and NOR are universal gates because any logic function can be built from them. Examples of combinational circuits include adders, multiplexers, decoders and comparators.

## Equations and relationships

- AND: Y = A·B; OR: Y = A + B; NOT: Y = Ā
- XOR: Y = A⊕B = A B̄ + Ā B; NAND: Y = overline(A·B)
- De Morgan: overline(A·B) = Ā + B̄; overline(A + B) = Ā·B̄
- Half adder: Sum = A⊕B; Carry = A·B

## Worked example

A half adder adds two binary bits A and B. With A = 1 and B = 1, Sum = A⊕B = 0 and Carry = A·B = 1, giving binary 10. Connecting both inputs of a NAND gate together gives NOT: Y = overline(A·A) = Ā.

## Exam tips and common mistakes

**Exam tips**

- Write a truth table for every input combination and check against gate definitions; simplify expressions with Boolean laws and De Morgan's theorem.
- Remember XOR is 1 only when inputs are different, and NAND/NOR are universal gates.

**Common mistakes**

- Confusing XOR with OR; XOR gives 1 only when the inputs differ.
- Thinking combinational logic has memory; its output depends only on current inputs.

## Specification link

AQA A-Level Physics 7408, 3.13.5.1 Combinational logic. Examined in Paper 3 Section B, optional unit 3.13: Electronics.
