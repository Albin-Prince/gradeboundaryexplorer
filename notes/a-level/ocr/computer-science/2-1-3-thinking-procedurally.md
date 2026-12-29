**Specification:** OCR A-Level Computer Science H446 — 2.1.3 Thinking procedurally (Component 02, Algorithms and programming).

## 1. Breaking a problem into components

**Procedural thinking** identifies the parts of a problem and arranges them into a sequence of steps. A large problem is broken into smaller sub-problems that can be solved independently, then combined. Each sub-problem can become a procedure or function with a clear purpose, inputs and outputs.

For example, a school results system could be decomposed into: read student marks, validate marks, calculate totals and percentages, assign grades, produce reports, and save results. Each component can be written, tested and maintained separately.

## 2. Ordering steps and control flow

Once the components are known, decide the order and the control structures:

- **Sequence:** steps run in order.
- **Selection:** choose a path using `IF`/`ELSE` or `CASE`.
- **Iteration:** repeat steps using `FOR`, `WHILE` or `REPEAT UNTIL`.
- **Subroutines:** call reusable blocks; use parameters to pass data and return values.

Draw a structure diagram or hierarchy chart to show modules and a flowchart or pseudocode to show control flow. Check that every path reaches an output or a stopping condition and that loops cannot run forever.

## 3. Designing a procedure

A good procedure has **high cohesion** (it does one job) and **low coupling** (it depends on few external details). Define its interface: name, parameters (with types), return value and any side effects. For example:

```
FUNCTION calculateGrade(totalMark, maxMark)
    IF maxMark <= 0 THEN
        RETURN "invalid"
    END IF
    percentage <- (totalMark / maxMark) * 100
    IF percentage >= 80 THEN
        RETURN "A"
    ELSE IF percentage >= 70 THEN
        RETURN "B"
    ELSE
        RETURN "C"
    END IF
END FUNCTION
```

The procedure validates preconditions, calculates the percentage and selects a grade. Testing each branch ensures correctness.

## 4. Worked decomposition

A library booking system can be split into `searchBook(title)`, `checkAvailability(bookID)`, `reserveBook(bookID, memberID)` and `sendConfirmation(memberID)`. `reserveBook` calls `checkAvailability` and updates the data store; this keeps the availability rule in one place. If the rule changes, only one module needs updating.

## 5. Exam tips and common mistakes

- Do not just list steps; explain how the steps are identified as components and how they interact.
- Use meaningful procedure names and state inputs and outputs.
- Avoid duplicating logic: factor repeated steps into a function.
- Check all branches and loop termination conditions.

## 6. Specification link

OCR A-Level Computer Science H446, 2.1.3 Thinking procedurally.
