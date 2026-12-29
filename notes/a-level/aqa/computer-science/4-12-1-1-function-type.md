**Specification:** AQA A-Level Computer Science 7517 — 4.12.1.1 Function type.

## 1. Specification content

Know that a function, f, has a function type f: A B (where the type is A B, A is the argument type, and B is the result type). Know that A is called the domain and B is called the co-domain. Know that the domain and co-domain are always subsets of objects in some data type. Loosely speaking, a function is a rule that, for each element in some set A of inputs, assigns an output chosen from set B, but without necessarily using every member of B. For example, f: {a,b,c,...z} {0,1,2,...,25} could…

## 2. Detail and application

- **Applied example:** Define double(x) = x * 2 and increment(x) = x + 1. Composing increment after double gives (increment ∘ double)(5) = increment(double(5)) = 11. Composing double after increment gives 12. Partial application of a…

## 3. Exam tip and common mistake

- **Exam tip:** Partial application is not the same as calling a function with missing arguments and getting an error; it returns a new function.
- **Common mistake:** Do not use mutable state or loops when explaining a purely functional solution.

## 4. Specification link

AQA A-Level Computer Science 7517, 4.12.1.1 Function type.