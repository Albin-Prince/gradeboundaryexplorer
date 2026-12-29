**Specification:** AQA A-Level Computer Science 7517 — 4.1.1.13 Local variables in subroutines.

## 1. Specification content

Know that subroutines may declare their own variables, called local variables, and that local variables: exist only while the subroutine is executing are accessible only within the subroutine. Be able to use local variables and explain why it is good practice to do so.

## 2. Detail and application

- **Subroutines** are named blocks that perform a task. Parameters pass data in; functions return a value. Local variables exist only during a call; global variables are visible across the program and make debugging harder.
- A **stack frame** stores the return address, parameters and local variables for each call. Recursion needs a **base case** to stop and a **general case** that moves towards it.
- **Applied example:** IF n <= 1 THEN

## 3. Exam tip and common mistake

- **Exam tip:** In a 4.1.1.13 answer, write a short code fragment that uses the construct correctly, then explain each line.
- **Common mistake:** Confusing a local variable with a global variable, or forgetting to initialise a variable before use.

## 4. Specification link

AQA A-Level Computer Science 7517, 4.1.1.13 Local variables in subroutines.