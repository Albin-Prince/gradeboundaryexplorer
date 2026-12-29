**Specification:** AQA A-Level Computer Science 7517 — 4.12.1.3 Function application.

## 1. Specification content

Know that function application means a function applied to its arguments. The process of giving particular inputs to a function is called function application, for example add(3,4) represents the application of the function add to integer arguments 3 and 4. The type of the function is f: integer x integer integer where integer x integer is the Cartesian product of the set integer with itself. Although we would say that function f takes two arguments, in fact it takes only one argument, which is a pair, for example (3,4).

## 2. Detail and application

- **Applied example:** Define double(x) = x * 2 and increment(x) = x + 1. Composing increment after double gives (increment ∘ double)(5) = increment(double(5)) = 11. Composing double after increment gives 12. Partial application of a…

## 3. Exam tip and common mistake

- **Exam tip:** Partial application is not the same as calling a function with missing arguments and getting an error; it returns a new function.
- **Common mistake:** Do not use mutable state or loops when explaining a purely functional solution.

## 4. Specification link

AQA A-Level Computer Science 7517, 4.12.1.3 Function application.