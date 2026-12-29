**Specification:** AQA A-Level Computer Science 7517 — 4.6.5 Boolean algebra.

## 1. Key identities

Let + mean OR, · mean AND and ' mean NOT. You must know and use:

- Identity: A + 0 = A and A · 1 = A.
- Null (annihilation): A + 1 = 1 and A · 0 = 0.
- Idempotence: A + A = A and A · A = A.
- Complement: A + A' = 1 and A · A' = 0.
- Double negation: (A')' = A.
- Commutative: A + B = B + A; A · B = B · A.
- Associative: (A + B) + C = A + (B + C); (A · B) · C = A · (B · C).
- Distributive: A · (B + C) = A·B + A·C; A + (B·C) = (A + B)·(A + C).
- Absorption: A + A·B = A; A · (A + B) = A.

## 2. De Morgan's laws

De Morgan's laws turn a NOT over a compound expression into NOTs on the individual terms with the operator swapped:

    (A · B)' = A' + B'
    (A + B)' = A' · B'

In words: the complement of an AND is the OR of the complements, and the complement of an OR is the AND of the complements. They are proved by truth tables and allow circuits to be converted to use only NAND or only NOR gates.

## 3. Worked example

Simplify F = A·B + A·B'. Factor out A: F = A·(B + B'). Since B + B' = 1, F = A·1 = A. A circuit with two AND gates, a NOT and an OR gate therefore reduces to a single wire A.

Another example: F = (A + B)' + A. Apply De Morgan: (A + B)' = A'·B'. Then F = A'·B' + A. By absorption style reasoning, use X + X'·Y = X + Y: F = A + B'. Check with A = 1: original (1 + B)' + 1 = 0 + 1 = 1; simplified 1 + B' = 1. With A = 0: original B' + 0 = B'; simplified 0 + B' = B'.

## 4. Exam tips and common mistakes

- Apply one identity per line and quote its name; this earns method marks and avoids slips.
- Do not distribute OR over AND incorrectly: A + B·C ≠ (A + B)·C.
- Remember that A + A' = 1, not 0.
- Check simplifications with a small truth table when possible.

## 5. Specification link

AQA 7517, 4.6.5 Boolean algebra (4.6.5.1): Boolean identities and De Morgan's laws to manipulate and simplify Boolean expressions.
