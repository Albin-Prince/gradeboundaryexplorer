**Specification:** AQA A-Level Computer Science 7517 — 4.12.2 Writing functional programs.

## 1. Functional languages

You should have experience of writing simple programs in a functional language or a language supporting the functional paradigm. Examples include Haskell, Standard ML, Scheme and Lisp, as well as functional features in Python, F#, C#, Scala and Java. Functional programs express computation as function calls and recursion rather than loops and mutable variables.

## 2. Higher-order functions

A **higher-order function** takes a function as an argument, returns a function as a result, or both. The three key functions in the specification are:

- **map:** applies a given function to every element of a list and returns a list of the results. For example, map square [1, 2, 3] gives [1, 4, 9].
- **filter:** returns a list containing only the elements that satisfy a predicate. For example, filter even [1, 2, 3, 4] gives [2, 4].
- **reduce / fold:** repeatedly applies a combining function to a list to produce a single value. For example, foldl (+) 0 [1, 2, 3, 4] gives 10.

These functions are reusable because the operation to apply is passed in as a function argument. They also avoid explicit index counters and mutable accumulators.

## 3. Worked example

Given scores = [45, 72, 58, 90, 33], you want the sum of the passing scores (≥ 50). First filter: passed = filter (>= 50) scores gives [72, 58, 90]. Then map a function to add a bonus of 5: adjusted = map (+5) passed gives [77, 63, 95]. Then reduce with addition: total = foldl (+) 0 adjusted gives 235. An equivalent Python version might use filter, map and reduce or a generator expression, but the pure functional version has no side effects or mutable loop variables.

## 4. Recursion and lists

Functional programs replace loops with recursion. A function to sum a list can be written recursively: if the list is empty, return 0; otherwise return head(list) + sum(tail(list)). The empty list is the base case, and tail reduces the list size. This matches the recursive definition of a list in 4.12.3.

## 5. Exam tips and common mistakes

- Match the function to the task: map transforms each item, filter selects items, reduce collapses the list.
- Do not change the original list; functional functions return new lists or values.
- Show the intermediate lists when tracing map/filter/reduce.
- A higher-order function must accept or return a function, not just numbers.

## 6. Specification link

AQA 7517, 4.12.2 Writing functional programs (4.12.2.1): functional language programs and higher-order functions including map, filter and reduce/fold.
