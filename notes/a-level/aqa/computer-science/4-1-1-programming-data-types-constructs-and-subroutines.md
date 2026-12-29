**Specification:** AQA A-Level Computer Science 7517 — 4.1.1 Programming.

## 1. Key facts

A **data type** defines the kind of value a variable can hold and the operations allowed on it. You must understand and use integer, real/float, Boolean, character, string, date/time, pointer/reference, records (or equivalent) and arrays (or equivalent), and define user-defined types from built-in types.

Programs combine three constructs: **sequence**, **selection** and **iteration**. You need definite iteration, indefinite iteration with the condition at the start or end, nested selection and nested iteration.

## 2. Detail

- **Identifiers** should be meaningful; constants are declared once and cannot change while the program runs.
- **Arithmetic operators** include +, -, *, /, DIV, MOD and exponentiation. **Relational operators** compare values (=, <>, <, >, <=, >=). **Boolean operators** are AND, OR and NOT.
- **String handling** includes length, substring, concatenation, character-to-code conversion, and searching or converting case.
- **Random number generation** produces values in a range; the same seed gives the same sequence.
- **Exception handling** uses try/except blocks to catch runtime errors and keep the program running safely.
- **Subroutines** are named blocks that perform a task. Parameters pass data in; functions return a value. Local variables exist only during a call; global variables are visible across the program and make debugging harder.
- A **stack frame** stores the return address, parameters and local variables for each call. Recursion needs a **base case** to stop and a **general case** that moves towards it.

## 3. Worked example

A recursive factorial function:

    FUNCTION factorial(n)
        IF n <= 1 THEN
            RETURN 1
        ELSE
            RETURN n * factorial(n - 1)
        ENDIF
    ENDFUNCTION

factorial(4) calls factorial(3), then 2, then 1. The base case returns 1, and each frame multiplies on the way back: 2 × 1 = 2, 3 × 2 = 6, 4 × 6 = 24. Each call has its own n in a stack frame.

## 4. Exam tips

- Trace recursive calls by listing each call, its arguments and its return value.
- State both the base case and the general case when explaining recursion.
- Show how selection and iteration are nested when a question gives a scenario.

## 5. Common mistakes

- Confusing a local variable with a global variable, or forgetting to initialise a variable before use.
- Writing a recursive subroutine with no base case, causing stack overflow.
- Treating a pointer as the object itself rather than an address or reference.

## 6. Specification link

AQA 7517, 4.1.1 Programming (4.1.1.1–4.1.1.16), including data types, programming concepts, arithmetic, relational and Boolean operations, strings, exception handling, subroutines, parameters, stack frames and recursion.
