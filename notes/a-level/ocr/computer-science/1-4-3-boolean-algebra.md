**Specification:** OCR A-Level Computer Science H446 — 1.4.3 Boolean algebra (Component 01, Computer systems).

## 1. Boolean operators and truth tables

Boolean variables take the values 0 (false) and 1 (true). The basic operators are **NOT** (negation, $\overline{A}$), **AND** ($A \cdot B$, true only when both inputs are true), **OR** ($A + B$, true when at least one input is true) and **XOR** ($A \oplus B$, true when inputs differ). A **truth table** lists every input combination and the output; a two-input table has 4 rows, and a three-input table has 8 rows.

Logic gate diagrams represent the same expressions: NOT is a triangle with a bubble, AND is a D shape, OR is a curved input shape, XOR adds a second curved line, NAND and NOR are inverted AND/OR.

## 2. Boolean laws

Useful identities include:

- **Double negation:** $\overline{\overline{A}} = A$.
- **Commutation:** $A + B = B + A$ and $A \cdot B = B \cdot A$.
- **Association:** $(A + B) + C = A + (B + C)$ and $(A \cdot B) \cdot C = A \cdot (B \cdot C)$.
- **Distribution:** $A \cdot (B + C) = A \cdot B + A \cdot C$ and $A + (B \cdot C) = (A + B)(A + C)$.
- **De Morgan's laws:** $\overline{A \cdot B} = \overline{A} + \overline{B}$ and $\overline{A + B} = \overline{A} \cdot \overline{B}$.
- **Identity and annulment:** $A + 0 = A$, $A \cdot 1 = A$, $A + 1 = 1$, $A \cdot 0 = 0$, $A + A = A$, $A \cdot A = A$, $A + \overline{A} = 1$, $A \cdot \overline{A} = 0$.

**Worked example:** Simplify $\overline{A \cdot B} + A$. By De Morgan, this is $\overline{A} + \overline{B} + A = (\overline{A} + A) + \overline{B} = 1 + \overline{B} = 1$.

## 3. Karnaugh maps

A **Karnaugh map** lays out truth-table outputs in a grid ordered by Gray code (adjacent cells differ by one bit). Group 1s in rectangles of size 1, 2, 4, 8 and so on, choosing the largest groups and overlapping if it helps. Each group eliminates the variable that changes within it. For example, a 2-variable map with 1s in cells `(A=0,B=0)`, `(0,1)`, `(1,0)`, `(1,1)` is all 1, so the expression is simply `1`. K-maps give a minimal sum-of-products expression but require care with wrap-around edges and don't-care conditions.

## 4. Combinational and sequential logic

A **half adder** adds two single bits: Sum = $A \oplus B$ and Carry = $A \cdot B$. A **full adder** adds three bits (including carry-in) using two half adders and an OR gate: Sum = $A \oplus B \oplus C_{in}$ and Carry = $A \cdot B + C_{in} \cdot (A \oplus B)$. A **D-type flip-flop** is a sequential memory element: on the active clock edge it stores the value of D and outputs it as Q, so it can hold one bit and is used in registers and counters.

## 5. Exam tips and common mistakes

- De Morgan: break the bar and change AND ↔ OR.
- In truth tables, use all $2^n$ input rows in binary order and check each gate step.
- K-map groups must have sizes that are powers of two and must be rectangular; wrap-around groups are allowed.
- Do not treat XOR as inclusive OR: XOR is false when both inputs are true.

## 6. Specification link

OCR A-Level Computer Science H446, 1.4.3 Boolean algebra and Appendix 5d.
