**Specification:** OCR A-Level Computer Science H446 — 2.1.4 Thinking logically (Component 02, Algorithms and programming).

## 1. Decision points and logical conditions

**Logical thinking** identifies where a solution must make a decision and expresses the conditions that determine the outcome. A decision point occurs whenever different inputs or states require different actions: checking a password, validating an age, choosing a delivery charge or stopping a loop.

Conditions are built from comparisons (`=`, `<>`, `<`, `<=`, `>`, `>=`) joined by Boolean operators (`AND`, `OR`, `NOT`). For example, a student passes if `mark >= 40 AND attendance >= 80`. An OR condition succeeds if at least one part is true; NOT reverses a condition. Parentheses make precedence explicit: `(age >= 13 AND age < 20) OR guardianConsent` is different from `age >= 13 AND (age < 20 OR guardianConsent)`.

## 2. Decision tables and truth tables

A **decision table** lists conditions and the actions for each combination, which is useful when rules are complex and easy to get wrong. For example:

| Member? | Order over £50? | Action |
| --- | --- | --- |
| Yes | Yes | Free delivery |
| Yes | No | £3 delivery |
| No | Yes | £3 delivery |
| No | No | £5 delivery |

A **truth table** checks every combination of Boolean variables. Decision tables make missing or contradictory rules visible; truth tables verify that a Boolean expression gives the intended result.

## 3. How decisions affect flow

In a program, an `IF` statement executes a block only when its condition is true; `ELSE` handles the false case; `ELSE IF` chains evaluate conditions in order and stop at the first true one. A `CASE` statement selects among several values. Loops also depend on conditions: a `WHILE` loop checks before each iteration, a `REPEAT UNTIL` loop checks after, and a `FOR` loop repeats a fixed number of times.

**Worked example:** A login routine checks `username exists`, then `password correct`, then `account active`. Each decision sends flow to an error message or to the next check. Putting the cheapest or most common test first can improve efficiency, but the order must preserve correct behaviour.

## 4. Common logic errors

- Using `OR` when both conditions must hold (`AND`).
- Off-by-one errors in boundary comparisons (`>` instead of `>=`).
- Writing `IF x > 10 OR x < 5` when `x` can be any value, producing unintended results if conditions overlap.
- Forgetting to handle all cases in a decision table, leaving a path undefined.
- Assuming `NOT (A AND B)` is the same as `NOT A AND NOT B`; it is `NOT A OR NOT B` by De Morgan.

## 5. Exam tips and common mistakes

- Write conditions using the exact variables and operators from the question.
- Test boundary values (equal, just below, just above) for every condition.
- Draw a decision table when the question gives several interacting rules.
- State how each outcome changes program flow, not only what the condition means.

## 6. Specification link

OCR A-Level Computer Science H446, 2.1.4 Thinking logically.
