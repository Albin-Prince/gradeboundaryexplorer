**Specification:** AQA A-Level Computer Science 7517 — 4.12.1.2 First-class object.

## 1. Specification content

Know that a function is a first-class object in functional programming languages and in imperative programming languages that support such objects. This means that it can be an argument to another function as well as the result of a function call. First-class objects (or values) are objects which may: appear in expressions be assigned to a variable be assigned as arguments be returned in function calls. For example, integers, floating-point values, characters and strings are first class objects in many programming languages.

## 2. Detail and application

- **Applied example:** Define double(x) = x * 2 and increment(x) = x + 1. Composing increment after double gives (increment ∘ double)(5) = increment(double(5)) = 11. Composing double after increment gives 12. Partial application of a…

## 3. Exam tip and common mistake

- **Exam tip:** In a 4.12.1.2 answer, show the function type and evaluate a short expression using the functional rules.
- **Common mistake:** Do not use mutable state or loops when explaining a purely functional solution.

## 4. Specification link

AQA A-Level Computer Science 7517, 4.12.1.2 First-class object.