**Specification:** AQA GCSE Computer Science 8525 · **Topic:** Programming Fundamentals

Programming is the practical half of Paper 1. You must know the building blocks of programs, be able to trace them, and write short programs on paper that use sensible names, suitable data types and clear logic. This note uses Python 3, which is one of the three languages accepted by AQA.

## 1. At a glance

| Item | Detail |
| --- | --- |
| Section | 3.2 Programming: 3.2.1–3.2.11 |
| Exam | Paper 1: Computational Thinking and Programming Skills (2 hours, 90 marks, 50%) |
| Typical questions | Identify data types, trace code, complete code, write a subroutine, fix logic errors, add validation or authentication, select test data |
| Language | AQA accepts C#, Python 3 or VB.NET. The notes use Python 3; in the exam use the language your school entered you for |
| Programming constructs | Sequence, selection, iteration, subroutines, arrays and records, input and output, string handling, random numbers |

## 2. What you need to know

### Data types and variables

A **data type** describes the kind of value a variable can hold. In exams AQA uses the general names integer, real, Boolean, character and string (languages may call real "float").

| Data type | Meaning | Python example |
| --- | --- | --- |
| Integer | Whole number | `score = 12` |
| Real | Number with a fractional part | `price = 4.50` |
| Boolean | True or false | `passed = True` |
| Character | A single character | `initial = "A"` |
| String | A sequence of characters | `name = "Amira"` |

A **variable** is a named store whose value can change. A **constant** is a named value that does not change while the program runs; use capitals such as `MAX_SCORE = 100`. Use meaningful identifier names so the purpose of each value is obvious.

### Programming concepts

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

### Arithmetic, relational and Boolean operations

- Arithmetic: `+`, `-`, `*`, `/` (real division), `//` (integer division) and `%` (remainder). In AQA pseudocode these are DIV and MOD. For example, `17 // 5` is `3` and `17 % 5` is `2`.
- Relational operations: `==`, `!=`, `<`, `>`, `<=`, `>=`.
- Boolean operations: `not`, `and`, `or`. Conditions can be combined with `and` and `or` and reversed with `not`.

### Data structures, input and output

A one-dimensional array (a list in Python) stores several values under one name and is accessed by index. A two-dimensional array stores rows and columns. A **record** stores related fields about one item, which can be represented in Python as a dictionary or a small class.

```python
pupils = ["Amira", "Ben", "Chloe"]
scores = [[12, 15], [9, 11]]  # two rows, two columns
top_score = int(input("Enter the highest score: "))
print("Top score is", top_score)
```

### String handling and random numbers

You need length, position, substring, concatenation, character-to-code and code-to-character conversions, and conversions between strings and numbers. In Python: `len(word)`, `word[0]`, `word[1:4]`, `first + " " + last`, `ord("A")` gives 65, `chr(65)` gives "A", `int("12")`, `float("3.5")`, `str(12)`. Random numbers use the `random` module, for example `random.randint(1, 6)`.

### Subroutines and structured programming

A **subroutine** is a named block of code that can be called by writing its name. A function returns a value; a procedure performs an action. Parameters pass data into a subroutine; return values pass data out. Local variables exist only while the subroutine runs and cannot be seen outside it. Advantages of subroutines include avoiding repeated code, making programs easier to read and test, and allowing one part to be fixed without changing the rest.

```python
def area_of_rectangle(length, width):
    return length * width

result = area_of_rectangle(5, 3)
print(result)
```

### Robust and secure programming

Validation checks that input is sensible before use. Examples include checking that a string is not empty, has a minimum length, or is within a numeric range. Authentication checks a username and password against stored values. You must know three types of test data: normal (typical valid data), boundary (data at the edge of the allowed range, plus values just outside), and erroneous (invalid data such as text where a number is needed or a value outside the range). A syntax error breaks the rules of the language and stops the program running; a logic error lets it run but gives the wrong result.

```python
pin = input("Enter a 4-digit PIN: ")
if len(pin) == 4 and pin.isdigit():
    print("Valid format")
else:
    print("Invalid PIN")
```

## 3. What the examiner wants

The examiner wants code that another person could follow. Use meaningful identifiers, choose the right data type for each value, indent loops and conditions clearly, and make input, processing and output visible. For "write a subroutine" questions, include the heading, parameters and return where required. For validation, use a loop that repeats until valid data is entered. For testing questions, justify each test value by linking it to the allowed range.

## 4. Mark scheme in plain words

- **Tracing code:** marks for the exact values a variable holds and the exact output. Follow the code literally.
- **Writing code:** marks are awarded for separate logical elements, such as declaring and assigning variables, reading input, using the correct loop, writing a correct condition, updating a total or count, and producing the required output or return value.
- **Data types:** one mark for choosing integer, real, Boolean, character or string correctly. A whole number is an integer even if it is stored in a numeric variable.
- **Validation and authentication:** name the check and write it correctly. Range checks need both a lower and an upper limit; length checks use the required length; authentication compares the entered value with the stored value.
- **Test data:** name the type (normal, boundary or erroneous) and give a valid example for the range in the question, with a reason.
- **Errors:** say whether an error is syntax or logic and point to the exact line and correction.

## 5. Worked example

**Question (5 marks):** A program must ask a user to enter a test score between 0 and 100 inclusive. If the score is outside that range, the program must keep asking. Once a valid score is entered, the program must display whether the score is a pass (50 or more) or a fail. Write the Python 3 code. [5 marks]

**Model answer:**

```python
score = int(input("Enter a score from 0 to 100: "))
while score < 0 or score > 100:
    score = int(input("Invalid score. Enter a score from 0 to 100: "))

if score >= 50:
    print("Pass")
else:
    print("Fail")
```

**Why this earns the marks:** the input is converted to an integer; the `while` loop repeats while the score is outside the allowed range using `or`; the loop reads a new value so it can end; the `if` selection checks the pass boundary at 50; both outcomes are printed. Boundary tests for this program are 0 and 100 (valid), and -1 and 101 (invalid). A normal valid test is 73, and an erroneous test is "abc". The simple code above would raise a ValueError on "abc", so a more robust version should add a try/except or another input check to reject non-numeric input.

## 6. Exam tips

1. Plan the three parts of any program: what data goes in, what processing happens, and what comes out. Then write the code.
2. Use `for` when the number of repetitions is known and `while` when it depends on a condition.
3. When using a loop to validate input, read the input again inside the loop, otherwise the loop never ends.
4. Remember `//` gives the integer quotient and `%` gives the remainder; these are common calculation questions.
5. Write test data in a table with columns for test value, type (normal, boundary, erroneous) and expected result.
6. In Python, an indented block must be indented consistently. Show clear indentation in handwritten answers too.
7. For "explain the advantage of a subroutine" questions, give two distinct advantages, such as reuse and easier testing.

## 7. Common mistakes

- **Using the wrong data type.** `input()` returns a string in Python; convert it with `int()` or `float()` before doing arithmetic.
- **Using `=` in a condition when `==` is needed.** In Python, `=` assigns and `==` compares.
- **Forgetting to update the loop variable.** A `while` loop whose condition never changes becomes an infinite loop.
- **Boundary mistakes.** For the range 0 to 100 inclusive, the valid boundaries are 0 and 100; `-1` and `101` are invalid boundary tests. Do not write "between 0 and 100" as `score > 0 and score < 100`.
- **Using `and` when `or` is needed to reject out-of-range values.** A score cannot be both below 0 and above 100, so use `or`.
- **Printing when the question asks for a return value.** Use `return` for functions that must send a value back.
- **Not initialising a total or count.** Set `total = 0` before the loop that adds to it.

## 8. Key terms

| Term | Simple definition |
| --- | --- |
| Variable | A named store whose value can change while a program runs |
| Constant | A named value that does not change while a program runs |
| Data type | The kind of data a value holds, such as integer, real, Boolean, character or string |
| Selection | Choosing between different paths in a program using a condition |
| Definite iteration | A loop that repeats a known number of times |
| Indefinite iteration | A loop that repeats until a condition changes |
| Array | A data structure that stores several values under one name, accessed by index |
| Record | A data structure that stores related fields about one item |
| Subroutine | A named block of code that performs a task and can be called |
| Parameter | A value passed into a subroutine |
| Local variable | A variable that only exists while its subroutine runs |
| Validation | Checking that input data is sensible or allowed |
| Authentication | Checking a user's identity, often with a username and password |
| Test data | Values chosen to test whether a program works with normal, boundary and erroneous input |

## 9. Specification links

- 3.2 Programming: 3.2.1 Data types, 3.2.2 Programming concepts, 3.2.3 Arithmetic operations, 3.2.4 Relational operations, 3.2.5 Boolean operations, 3.2.6 Data structures, 3.2.7 Input/output, 3.2.8 String handling operations, 3.2.9 Random number generation, 3.2.10 Structured programming and subroutines, 3.2.11 Robust and secure programming.
- Assessed on Paper 1 (8525/1), which also draws on 3.1 Fundamentals of algorithms.
- This note matches AQA GCSE Computer Science 8525 specification version 1.5 (November 2026) for exams from summer 2027. Confirm your programming language entry with your teacher.
