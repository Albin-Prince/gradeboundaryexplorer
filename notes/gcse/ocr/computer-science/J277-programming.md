**Specification:** OCR GCSE (9–1) Computer Science J277 · **Topic:** Programming Fundamentals and Robust Programs

This note covers the programming techniques in J277/02 Section 2.2 and the defensive design and testing in Section 2.3. These skills are examined in Paper 2 Section A and are the foundation of the Design, Write, Test and Refine questions in Section B.

## 1. At a glance

| Item | Detail |
| --- | --- |
| Where assessed | J277/02 Section A (2.2 Programming fundamentals and 2.3 Producing robust programs); also used in Section B programming questions |
| Paper | J277/02 Computational thinking, algorithms and programming: 1 hour 30 minutes, 80 marks, 50% of the GCSE |
| Section marks | Section A: 50 marks; Section B: 30 marks |
| Key sub-topics | 2.2.1 Programming fundamentals, 2.2.2 Data types, 2.2.3 Additional programming techniques, 2.3.1 Defensive design, 2.3.2 Testing |
| Response rules | Section A usually accepts pseudocode, flowcharts, OCR Exam Reference Language or a high-level language. Write and Refine questions in Section B require OCR Exam Reference Language or a high-level language |

Python 3 is used for the code examples in this note. OCR Exam Reference Language (ERL) uses some different keywords and operators, which are shown where they matter.

## 2. What you need to know

### Variables, constants, inputs and outputs (2.2.1)
A **variable** is a named storage location whose value can change while the program runs. A **constant** is a named value that should not change, such as `VAT = 0.2`. Using meaningful names makes a program easier to read and debug.

Assignment stores a value in a variable (`score = 10`). Input gets data from the user, and output displays or sends data to the screen or a file. The three basic programming constructs are **sequence** (steps in order), **selection** (choosing a path with `if`) and **iteration** (repeating steps with loops).

| Purpose | OCR Exam Reference Language | Python 3 |
| --- | --- | --- |
| Addition, subtraction, multiplication, division | `+`, `-`, `*`, `/` | `+`, `-`, `*`, `/` |
| Quotient (whole-number division) | `DIV` | `//` |
| Modulo (remainder) | `MOD` | `%` |
| Exponentiation (power) | `^` | `**` |
| Equal to, not equal to | `==`, `!=` | `==`, `!=` |
| Boolean operators | `AND`, `OR`, `NOT` | `and`, `or`, `not` |

Do not use `^` for powers in Python: it is a different operator. In Python, `17 // 5` gives `3` and `17 % 5` gives `2`.

### Data types (2.2.2)
Choose a suitable data type for each item:

| Data type | Used for | Example |
| --- | --- | --- |
| Integer | Whole numbers | `42`, `-7` |
| Real (float) | Numbers with a fractional part | `3.75` |
| Boolean | True or false values | `True`, `False` |
| Character | A single character | `"A"` |
| String | A sequence of characters | `"Amara"` |

**Casting** converts a value from one type to another, such as `int("25")`, `str(25)` or `float("2.5")`. Casting is useful when input arrives as a string but needs to be used as a number.

### Additional programming techniques (2.2.3)
- **String manipulation:** find length, join strings together (concatenation), and take part of a string (slicing). In Python, `subject[0:4]` takes the first four characters; OCR ERL uses `.substring(start, length)`.
- **File handling:** open a file, read from it, write to it and close it. In Python, `with open(...)` closes the file automatically when the block ends.
- **Records:** store related data about one item. In Python, a dictionary is a simple way to store named fields.
- **Arrays:** a 1D array stores a list of items of the same type; a 2D array stores a table of rows and columns. OCR ERL arrays are fixed length and 0-indexed.
- **Subprograms:** a **procedure** performs a task; a **function** performs a task and returns a value. Use local variables where possible, pass values as parameters, and avoid unnecessary global variables.
- **Random numbers:** OCR ERL uses `random(low, high)`; Python uses the `random` module.

```python
import random

def count_above(numbers, threshold):
    count = 0
    for value in numbers:
        if value > threshold:
            count += 1
    return count

scores = [55, 38, 72, 90, 41]
print(count_above(scores, 50))  # 3

names = ["Amara", "Ben", "Chloe"]
print(random.choice(names))
```

### Defensive design (2.3.1)
**Defensive design** means planning for mistakes and misuse before they happen.
- **Anticipating misuse:** consider what happens if a user enters unexpected data or presses the wrong key.
- **Authentication:** confirm who the user is, for example with a username and password or multi-factor authentication.
- **Input validation:** check that input is present, the correct type, in range, or matches a required pattern before using it.
- **Maintainability:** use subprograms, clear naming conventions, consistent indentation and helpful comments so that another programmer can understand and change the code.

Validation is not the same as authentication. Validation checks the data; authentication checks the identity of the user.

### Testing (2.3.2)
**Iterative testing** happens during development, module by module. **Final or terminal testing** happens at the end, when the whole program is tested together.

| Error type | Meaning | Example | Fix |
| --- | --- | --- | --- |
| Syntax error | Breaks the grammar of the language; the program cannot run | Missing colon, misspelled keyword, missing bracket | Correct the code using the error message and a careful read-through |
| Logic error | The program runs but gives the wrong result | Using the wrong comparison or starting a loop at the wrong value | Use a trace table, print statements or test data to find the faulty step |

Choose test data deliberately:

| Test data type | OCR definition | Example for a score from 0 to 100 |
| --- | --- | --- |
| Normal | Data that should be accepted without causing errors | `57` |
| Boundary | Data of the correct type on the very edge of being valid | `0`, `100` |
| Invalid | Data of the correct type that should be rejected | `-1`, `101` |
| Erroneous | Data of the incorrect type that should be rejected | `"ten"`, `3.5` if only whole numbers are allowed |

A **test plan** lists the test, the data used, the expected result and the actual result. A good plan includes normal, boundary, invalid and erroneous tests with a reason for each choice.

## 3. What the examiner wants

- **Correct constructs in the right place.** Use selection when there is a choice and iteration when steps repeat. Use a function when a value must be returned.
- **Precise code on Write and Refine questions.** Section B rewards correct syntax and logic; you must use OCR Exam Reference Language or a high-level language when instructed.
- **Robust programs.** Programs should validate input, handle likely errors and avoid crashing on bad data.
- **Accurate error identification.** Name the error type, point to the exact line, and explain why it causes a problem.
- **Well-chosen test data.** Classify each test as normal, boundary, invalid or erroneous and give a reason.
- **Clear, maintainable style.** Use meaningful variable names, indentation and comments where they help understanding.

## 4. Mark scheme in plain words

Programming questions use a **points-based mark scheme**. Marks are given for each required element: declaring a function with the right parameters, using a correct loop, testing the right condition, returning a value, validating input and outputting the result. An answer does not need to be perfect to earn marks, but it must use the right logic.

For Write and Refine questions, OCR states that minor syntax errors are not normally penalised when the meaning is clear. However, serious errors such as reversing an assignment are penalised. Answers in natural English or pseudocode earn no marks when the question requires code or OCR Exam Reference Language.

For test-data questions, you usually earn a mark for a suitable value and sometimes a second mark for explaining why it is that type of test data. For example, `0` is boundary data because it is the smallest allowed score.

**Typical high-scoring answer:** correct structure, meaningful names, validated input, correct use of a loop or function, and a clear return value. **Middle-scoring answer:** correct main idea but a missing return, an off-by-one error or weak validation.

## 5. Worked example

**Question:** A program must ask the user to enter a test score, which must be a whole number from 0 to 100. Write a Python function called `read_score()` that repeatedly asks until valid input is entered and returns the score. Then give one normal, one boundary, one invalid and one erroneous test value. (6 marks)

**Model answer:**

```python
def read_score():
    while True:
        try:
            score = int(input("Enter a score from 0 to 100: "))
        except ValueError:
            print("That is not a whole number.")
            continue
        if 0 <= score <= 100:
            return score
        print("The score must be between 0 and 100.")

score = read_score()
print("Recorded:", score)
```

The function uses an indefinite loop so the user can try again. `int()` rejects data that is not a whole number, which triggers the `except` branch; a value of the wrong type is **erroneous** data. The range check rejects whole numbers outside 0 to 100, which are **invalid** data. A valid value is returned and the loop ends.

| Test type | Test value | Expected result |
| --- | --- | --- |
| Normal | `57` | Accepted and returned as `57` |
| Boundary | `0` and `100` | Accepted, because both are at the edge of the valid range |
| Invalid | `-1` and `101` | Rejected with the range message, then the user is asked again |
| Erroneous | `"ten"` | Rejected with the whole-number message, then the user is asked again |

## 6. Exam tips

- Write short programs by hand regularly and check the indentation, colons and brackets.
- Learn the OCR ERL operators, especially `DIV`, `MOD` and `^`, and compare them with Python.
- Use meaningful names such as `total_score` rather than `x`; it makes debugging easier.
- Always check the boundaries of a range, such as 0 and 100, not just a typical value in the middle.
- When tracing code, write the value of every variable after each iteration.
- Keep your answer in one language in Section B: do not jump between Python and OCR ERL in the same answer.
- If a function must send a result back to the caller, include a `return` statement.

## 7. Common mistakes

- **Using `=` in a condition instead of `==`.** One equals sign assigns; two compare.
- **Using `^` for powers in Python.** Use `**`; `^` is not exponentiation in Python.
- **Mixing up DIV and MOD.** DIV gives the quotient and MOD gives the remainder.
- **Forgetting to return a value from a function.** The caller receives `None` instead of the result.
- **Mixing up invalid and erroneous test data.** Invalid data is the correct type but out of range; erroneous data is the wrong type.
- **Confusing validation with authentication.** Validation checks input; authentication checks identity.
- **Testing only normal data.** Boundary, invalid and erroneous tests are where most errors appear.
- **Writing an infinite loop.** Make sure the loop condition or the variable inside the loop changes so the loop can end.

## 8. Key terms

| Term | Simple definition |
| --- | --- |
| Variable | A named storage location whose value can change while the program runs. |
| Constant | A named value that should not change while the program runs. |
| Data type | The kind of data a value holds, such as integer, real, Boolean or string. |
| Casting | Changing a value from one data type to another. |
| Selection | Choosing between paths in a program using a condition. |
| Iteration | Repeating a block of code, using a count-controlled or condition-controlled loop. |
| Function | A named subprogram that performs a task and returns a value. |
| Procedure | A named subprogram that performs a task but does not return a value. |
| Validation | Checking that input is sensible and allowed before using it. |
| Authentication | Confirming the identity of a user. |
| Normal test data | Data that should be accepted without causing errors. |
| Boundary test data | Correct-type data on the very edge of being valid. |
| Invalid test data | Correct-type data that should be rejected. |
| Erroneous test data | Incorrect-type data that should be rejected. |

## 9. Specification links

This note covers **J277/02 Section A**: 2.2.1 Programming fundamentals, 2.2.2 Data types, 2.2.3 Additional programming techniques, 2.3.1 Defensive design and 2.3.2 Testing. It also supports the Design, Write, Test and Refine questions in Section B. OCR J277 has no optional units: both J277/01 and J277/02 are compulsory. Confirm your entry and any specification updates with your teacher.
