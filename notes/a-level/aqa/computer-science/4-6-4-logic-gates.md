**Specification:** AQA A-Level Computer Science 7517 — 4.6.4 Logic gates.

## 1. Gate functions

| Gate | Boolean expression | Output is 1 when |
| --- | --- | --- |
| NOT | ¬A or A' | A is 0 |
| AND | A · B | both inputs are 1 |
| OR | A + B | at least one input is 1 |
| XOR | A ⊕ B | exactly one input is 1 |
| NAND | ¬(A · B) | not both inputs are 1 |
| NOR | ¬(A + B) | neither input is 1 |

Know the standard distinctive-shape symbols and be able to draw circuits combining gates. NAND and NOR are called universal gates because either can be used to build any other logic function. A truth table lists every input combination and the corresponding output.

## 2. From circuits to expressions

Label intermediate outputs, write an expression for each gate from its inputs, and combine them. For example, a circuit that computes (A AND B) OR (NOT C) has output 1 when A = 1, B = 1 or C = 0. To draw a circuit from an expression, work from the innermost operations outward.

## 3. Adders

A **half-adder** adds two bits A and B. It has two outputs: Sum = A XOR B and Carry = A AND B. A **full-adder** adds three bits A, B and Carry-in. It can be built from two half-adders and an OR gate: the first half-adder combines A and B; the second combines that Sum with Carry-in; the final Carry-out is the OR of the two half-adders' carries. Full-adders are chained to add multi-bit binary numbers, with each carry-out feeding the next carry-in.

## 4. Memory

An **edge-triggered D-type flip-flop** stores one bit of data. When the clock edge arrives, the value at D is captured and held at Q until the next triggering edge. It is used for registers, memory and synchronising signals. Questions only require knowing its role as a memory unit, not its internal transistor circuit.

## 5. Worked example and exam tips

Complete a truth table for F = (A NAND B) XOR C. First compute NAND for each A, B, then XOR with C. Check rows systematically in binary order 000 to 111. Common mistakes are swapping XOR (exactly one) with OR (at least one), and forgetting the carry for a half-adder.

## 6. Specification link

AQA 7517, 4.6.4 Logic gates (4.6.4.1): NOT, AND, OR, XOR, NAND and NOR, truth tables, circuits, Boolean expressions, half- and full-adders and the D-type flip-flop.
