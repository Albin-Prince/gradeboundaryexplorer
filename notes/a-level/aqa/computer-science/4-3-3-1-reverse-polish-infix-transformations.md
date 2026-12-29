**Specification:** AQA A-Level Computer Science 7517 — 4.3.3.1 Reverse Polish - infix transformations.

## 1. Specification content

Be able to convert simple expressions in infix form to Reverse Polish notation (RPN) form and vice versa. Be aware of why and where it is used. Eliminates need for brackets in sub- expressions. Expressions in a form suitable for evaluation using a stack. Used in interpreters based on a stack for example Postscript and bytecode. 52 Visit for the most up-to-date specification, resources, support and administration

## 2. Detail and application

- **Reverse Polish notation (RPN)**, or postfix notation, writes an operator after its operands. The infix expression 3 + 4 becomes 3 4 +. RPN removes the need for brackets because operator order is unambiguous.…
- **Applied example:** Convert 6 + 2 * (5 - 3). Output: 6; push +; output 2; push *; push (; output 5; push -; output 3; bracket closes so pop - to output; end so pop…

## 3. Exam tip and common mistake

- **Exam tip:** In a 4.3.3.1 answer, trace the algorithm on a small example and state its time complexity.
- **Common mistake:** Do not give only the name of an algorithm; show the steps or trace the values at each pass.

## 4. Specification link

AQA A-Level Computer Science 7517, 4.3.3.1 Reverse Polish - infix transformations.