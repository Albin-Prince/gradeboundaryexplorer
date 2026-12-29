**Specification:** AQA GCSE Computer Science 8525 — 3.2.2 Programming concepts

## Key facts

Selection chooses between paths using `if`, `elif` and `else`. Definite (count-controlled) iteration runs a set number of times, usually with `for`. Indefinite (condition-controlled) iteration repeats until a condition changes; the condition can be checked at the start (`while`) or at the end (`repeat ... until` in pseudocode). Python has no built-in repeat-until loop, but you must be able to read and write one in pseudocode. Nested selection and nested iteration place one structure inside another.

```python
# Selection
if score >= 50:
    print("Pass")
else:
    print("Fail")

# Definite iteration
for pupil in range(1, 4):
    print("Pupil", pupil)

# Indefinite iteration (condition at the start)
attempts = 0
while attempts < 3:
    attempts = attempts + 1
```

## Exam focus

The examiner wants code that another person could follow. Use meaningful identifiers, choose the right data type for each value, indent loops and conditions clearly, and make input, processing and output visible.

## Specification link

This note covers AQA GCSE Computer Science 8525 area 3.2.2: Programming concepts. Use it with the official specification and your class notes.
