**Specification:** AQA A-Level Computer Science 7517 — 4.1.1.15 Role of stack frames in subroutine calls.

## 1. Specification content

Be able to explain how a stack frame is used with subroutine calls to store: return addresses parameters local variables.

## 2. Detail and application

- **Subroutines** are named blocks that perform a task. Parameters pass data in; functions return a value. Local variables exist only during a call; global variables are visible across the program and make debugging harder.
- A **stack frame** stores the return address, parameters and local variables for each call. Recursion needs a **base case** to stop and a **general case** that moves towards it.
- **Applied example:** Factorial(4) calls factorial(3), then 2, then 1. The base case returns 1, and each frame multiplies on the way back: 2 × 1 = 2, 3 × 2 = 6, 4 × 6 =…

## 3. Exam tip and common mistake

- **Exam tip:** Trace recursive calls by listing each call, its arguments and its return value.
- **Common mistake:** Writing a recursive subroutine with no base case, causing stack overflow.

## 4. Specification link

AQA A-Level Computer Science 7517, 4.1.1.15 Role of stack frames in subroutine calls.