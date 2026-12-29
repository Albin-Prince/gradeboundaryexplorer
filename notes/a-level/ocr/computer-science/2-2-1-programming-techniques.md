**Specification:** OCR A-Level Computer Science H446 — 2.2.1 Programming techniques (Component 02, Algorithms and programming).

## 1. Programming constructs

All programs use three basic constructs:

- **Sequence:** statements execute in order.
- **Selection:** a condition chooses between paths (`IF`, `ELSE`, `CASE`).
- **Iteration:** a block repeats (`FOR`, `WHILE`, `REPEAT UNTIL`).

For example, to find the largest value in a list: set `max <- list[0]`, then iterate through the remaining items and update `max` if the item is larger. The loop must visit every item exactly once.

## 2. Recursion versus iteration

A **recursive** function calls itself with a smaller problem until it reaches a **base case**. For example, `factorial(n)` returns 1 when `n <= 1`, otherwise `n * factorial(n - 1)`. Recursion can make divide-and-conquer algorithms and tree traversals concise and clear. Each call uses a stack frame, so deep recursion risks stack overflow and uses more memory.

**Iteration** uses loops, avoids call overhead and usually uses constant extra space. Recursion is preferable for naturally recursive structures (trees, fractals) and when clarity matters; iteration is preferable for simple repetition and performance-critical code. Any recursive solution can be rewritten iteratively with an explicit stack.

## 3. Variables, modularity and parameters

A **local variable** is declared inside a function and exists only during that call; it cannot be accessed outside and avoids unintended interference. A **global variable** is declared outside functions and can be read or modified anywhere, which is convenient for shared constants but risks accidental changes and makes testing harder.

**Modularity** divides a program into functions and procedures with a single responsibility. **Parameters** pass data in. **Pass by value** copies the value, so changes inside the function do not affect the caller's variable. **Pass by reference** passes a reference to the original, so changes affect the caller; it is useful for large objects or when returning multiple values, but creates side effects. Functions return a value; procedures do not.

## 4. IDEs and object-oriented techniques

An **IDE** provides a code editor, syntax highlighting, debugger (breakpoints, stepping, watches), compiler/interpreter, error messages and version control integration, speeding development and debugging. In **object-oriented programming**, classes define attributes and methods; objects are instances. Encapsulation hides data, inheritance reuses behaviour, and polymorphism allows subclasses to override methods.

## 5. Exam tips and common mistakes

- Every recursive function needs a base case that stops recursion; check that recursive calls move toward it.
- Do not confuse pass by value with pass by reference; say whether the original changes.
- Global variables are not always wrong, but explain the risk of unintended modification.
- Trace recursive calls, showing values at each level.

## 6. Specification link

OCR A-Level Computer Science H446, 2.2.1 Programming techniques and Appendix 5d.
