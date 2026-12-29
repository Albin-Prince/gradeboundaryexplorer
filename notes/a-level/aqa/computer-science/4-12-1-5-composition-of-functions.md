**Specification:** AQA A-Level Computer Science 7517 — 4.12.1.5 Composition of functions.

## 1. Specification content

Know what is meant by composition of functions. The operation functional composition combines two functions to get a new function. Given two functions f: A B g: B C function g f, called the composition of g and f, is a function whose domain is A and co-domain is C. If the domain and co-domains of f and g are , and f(x) = (x + 2) and g(y) = y3. Then g f = (x + 2)3 f is applied first and then g is applied to the result returned by f.

## 2. Detail and application

- **Applied example:** Define double(x) = x * 2 and increment(x) = x + 1. Composing increment after double gives (increment ∘ double)(5) = increment(double(5)) = 11. Composing double after increment gives 12. Partial application of a…

## 3. Exam tip and common mistake

- **Exam tip:** Do not confuse composition order: g ∘ f means f first.
- **Common mistake:** Do not use mutable state or loops when explaining a purely functional solution.

## 4. Specification link

AQA A-Level Computer Science 7517, 4.12.1.5 Composition of functions.