**Specification:** AQA A-Level Computer Science 7517 — 4.12.1.4 Partial function application.

## 1. Specification content

Know what is meant by partial function application for one, two and three argument functions and be able to use the notations shown opposite. The function add takes two integers as arguments and gives an integer as a result. Viewed as follows in the partial function application scheme: add: integer (integer integer) add 4 returns a function which when applied to another integer adds 4 to that integer. The brackets may be dropped so function add becomes add: integer integer integer The function add is now viewed as taking one argument after another and returning…

## 2. Detail and application

- **Applied example:** Define double(x) = x * 2 and increment(x) = x + 1. Composing increment after double gives (increment ∘ double)(5) = increment(double(5)) = 11. Composing double after increment gives 12. Partial application of a…

## 3. Exam tip and common mistake

- **Exam tip:** Partial application is not the same as calling a function with missing arguments and getting an error; it returns a new function.
- **Common mistake:** Do not use mutable state or loops when explaining a purely functional solution.

## 4. Specification link

AQA A-Level Computer Science 7517, 4.12.1.4 Partial function application.