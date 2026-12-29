**Specification:** OCR A Level Mathematics A H240 — 1.09e Failure of iterative methods (Numerical methods).

## Key facts

An iteration $x_{n+1}=g(x_n)$ converges to a root $a$ if $|g'(a)|<1$ and the start is close enough, but may diverge otherwise. Newton-Raphson fails if the starting value coincides with a stationary point or cycles.

## Worked example

For $x_{n+1}=2x_n$ the iteration diverges; Newton-Raphson for $f(x)=x^2$ at $x_0=0$ has $f'(0)=0$ and fails.

## Exam tip

Show the values of the function at the interval endpoints and state the change of sign. Give answers to the accuracy asked for and justify why a root is bracketed.

## Common mistake

A sign change alone does not prove a unique root, and Newton-Raphson fails if the starting value is at a stationary point.

## Specification link

OCR H240, 1.09e (Numerical methods). Check the official specification for the full wording.
