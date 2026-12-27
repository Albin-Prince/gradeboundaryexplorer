**Specification:** Pearson Edexcel GCSE (9–1) Computer Science 1CP2 · **Topic:** Programming Fundamentals in Python

Paper 2 is a practical Python 3 exam, so programming must be practised at a keyboard. This note covers the constructs, data structures, file handling and subprograms listed in Topic 6, with short Python examples you can run and adapt.

## 1. At a glance

| Item | Detail |
| --- | --- |
| Paper | Paper 2: Application of Computational Thinking (1CP2/02) |
| Specification | Topic 6 Problem solving with programming: 6.1 Develop code, 6.2 Constructs, 6.3 Data types and structures, 6.4 Input/output, 6.5 Operators, 6.6 Subprograms |
| Time and marks | 2 hours, 75 marks, 50% of the GCSE |
| Language | Python 3, using the Programming Language Subset (PLS) |
| Exam conditions | Six compulsory onscreen tasks; supplied coding files, printed question paper and PLS; no internet |
| Key habit | Write code, run it, test it with normal, boundary and erroneous data |

## 2. What you need to know

### Data types and variables

| Type | Python type | Example | Notes |
| --- | --- | --- | --- |
| Integer | `int` | `score = 72` | Whole numbers. |
| Real | `float` | `price = 3.50` | Numbers with a decimal part. |
| Boolean | `bool` | `passed = True` | Only `True` or `False`. |
| Character | `str` | `grade = "A"` | A string of length 1. |
| String | `str` | `name = "Amara"` | A sequence of characters. |

A **variable** is a named value that can change. A **constant** is a named value that should not change; in Python it is written in capitals by convention, for example `MAX_SCORE = 100`. Initialise a variable before you use it, for example `total = 0`.

### Input and output

`input()` always returns a string, even if the user types digits. Convert it before doing arithmetic:

```python
name = input("Enter your name: ")
age = int(input("Enter your age: "))
print("Hello", name)
print("Next year you will be", age + 1)
```

### Selection and repetition

```python
mark = int(input("Enter a mark from 0 to 100: "))
if mark >= 50:
    print("Pass")
elif mark >= 40:
    print("Near pass")
else:
    print("Fail")

total = 0
for number in range(1, 6):      # count-controlled: 1, 2, 3, 4, 5
    total = total + number
print(total)

password = ""
while password != "open123":    # condition-controlled
    password = input("Password: ")
print("Access granted")
```

- Use `for` when you know how many times to repeat, or when iterating over every item in a list or string.
- Use `while` when repetition depends on a condition. Make sure something inside the loop can make the condition False.
- `range(1, 6)` includes 1 and stops before 6.

### Operators

| Type | Python operators | Watch out for |
| --- | --- | --- |
| Arithmetic | `+`, `-`, `*`, `/`, `//`, `%`, `**` | `/` gives a float; `//` gives the integer quotient; `%` gives the remainder; `**` is a power. |
| Relational | `==`, `!=`, `<`, `>`, `<=`, `>=` | `=` assigns a value; `==` compares two values. |
| Logical | `and`, `or`, `not` | Use brackets to make the order of conditions clear. |

### Strings, arrays and records

```python
word = "Computer"
print(len(word))          # 8
print(word[0])            # C
print(word[0:4])          # Comp
print(word.upper())       # COMPUTER
print(word.lower())       # computer
print(word.find("put"))   # 3

scores = [72, 48, 65]     # one-dimensional array
scores.append(80)         # add an item
print(scores[1])          # 48

timetable = [             # two-dimensional array (rows of columns)
    ["Mon", 3],
    ["Tue", 5],
    ["Wed", 2]
]
print(timetable[1][1])    # 5

# A record: a list of mixed types for one pupil
pupil = [1042, "Amara", 72.5, True]
print(pupil[0], pupil[1], pupil[2])
```

In the PLS, a **record** is stored as a list of fields of different types. Use named constants such as `NAME = 1` and `MARK = 2` to make indexes readable. Avoid ragged two-dimensional lists; every row of a 2D list should have the same length.

### Subprograms

A **procedure** performs a task and does not return a value. A **function** returns a value with `return`.

```python
def greet(name):
    print("Hello,", name)

def average(numbers):
    total = 0
    for number in numbers:
        total = total + number
    return total / len(numbers)

greet("Sam")
print(average([10, 20, 30]))   # 20.0
```

Variables created inside a subprogram are **local** and exist only while it runs. Variables created outside are **global** and can be read inside, but changing them inside a subprogram requires care. Prefer passing values in as parameters and returning results; this makes code easier to test and reuse. Each subprogram should have one entry point and one exit point.

### CSV files

The PLS supports comma separated value text files. Open, read, process and close:

```python
def load_scores(filename):
    records = []
    the_file = open(filename, "r")
    for line in the_file:
        line = line.strip()
        if line != "":
            fields = line.split(",")
            records.append([fields[0], int(fields[1])])
    the_file.close()
    return records

def save_scores(filename, records):
    the_file = open(filename, "w")
    for record in records:
        the_file.write(record[0] + "," + str(record[1]) + "\n")
    the_file.close()
```

Use `"r"` to read, `"w"` to overwrite and `"a"` to append. Do not open a file for reading and writing at the same time.

### Validation and authentication

- **Presence check:** the field is not empty, for example `name != ""`.
- **Length check:** the value has an acceptable number of characters, for example `len(code) == 4`.
- **Range check:** the number is between limits, for example `0 <= mark <= 100`.
- **Pattern check:** the value matches a required format, for example four digits with `code.isdigit() and len(code) == 4`.
- **Authentication:** compare a supplied ID and password against stored values. A lookup checks whether the ID exists in a list and whether the matching password agrees.

```python
users = [["amara", "tiger42"], ["ben", "river99"]]

def login(user_id, password):
    for user in users:
        if user[0] == user_id and user[1] == password:
            return True
    return False

print(login("ben", "river99"))   # True
```

## 3. What the examiner wants

- **Code that runs and meets the task.** Marks are linked to specific requirements in the question, so read the input, process and output carefully.
- **Correct data types.** Convert inputs and CSV fields before doing arithmetic or comparisons.
- **Good structure.** Use functions with clear purposes, meaningful identifiers, indentation and helpful comments.
- **Single entry and exit.** A function should have one clear flow of control and return its result once at the end where possible.
- **Robust behaviour.** Validate input and handle blank lines or missing pieces without crashing.
- **Testing.** Use normal data (expected values), boundary data (edges of a range, such as 0 and 100) and erroneous data (letters where a number is needed, out-of-range values).

## 4. Mark scheme in plain words

Each Paper 2 question has a list of marking points. You earn marks for:

- **reading input or files in the correct way**, including `"r"` and splitting CSV lines;
- **using the right construct**, such as a `for` loop over every record, an `if`/`elif`/`else` chain, or a `while` loop with the correct condition;
- **performing the right calculation or string operation**, such as `%`, `//`, a slice or `.upper()`;
- **returning or printing the correct result** for the test data;
- **validation and authentication checks** that actually reject bad input;
- **fixing the supplied errors** correctly.

Marks are awarded per mark point, so partial answers score. Always save your code under the required new filename and run it with the sample data before moving on.

## 5. Worked example

**Question:** Write a function called `count_over` that takes a list of marks and a threshold, and returns how many marks are strictly greater than the threshold. Then write a program that asks the user for five marks, validates each mark is between 0 and 100, and prints the count above 50. (8 marks)

**Model answer:**

```python
def count_over(marks, threshold):
    count = 0
    for mark in marks:
        if mark > threshold:
            count = count + 1
    return count

marks = []
for i in range(5):
    mark = int(input("Enter a mark from 0 to 100: "))
    while mark < 0 or mark > 100:
        print("Invalid mark. Try again.")
        mark = int(input("Enter a mark from 0 to 100: "))
    marks.append(mark)

print("Marks over 50:", count_over(marks, 50))
```

**Why this earns marks:** `count_over` has a loop over every mark, a strict comparison, a counter initialised to 0 and a `return`; the main program uses count-controlled repetition, a range check in a `while` loop and calls the function with the list and threshold. Test it with `[50, 51, 0, 100, 49]`, which should return 2, and with boundary values 0, 50 and 100.

## 6. Exam tips

- **Test as you build.** Write a few lines, run them and check the output before adding more.
- **Use meaningful names.** `total_score` is clearer than `x`, and examiners can follow your logic more easily.
- **Check the type of every input.** `input()` returns a string; convert with `int()` or `float()`.
- **Think about boundaries.** If a valid mark is 0 to 100, test 0, 100, −1 and 101.
- **Use functions for repeated tasks.** A function that loads records, finds a record or calculates a total can be written once and called wherever needed.
- **Watch indentation.** Every line inside a block must line up. Mixing tabs and spaces causes errors.
- **Leave time to save and run every file.** An unsaved program cannot earn marks.

## 7. Common mistakes

- **Using `=` instead of `==` in a condition.** `=` assigns; `==` compares.
- **Sorting or calculating with strings.** `"10" + "5"` gives `"105"`, not 15.
- **Off-by-one errors.** Items in a list start at index 0, and `range(1, 5)` stops at 4.
- **Forgetting `return` in a function.** The function prints a value but the caller receives `None`.
- **Using a global variable when a parameter would be clearer.** Pass values in and return results.
- **Not checking empty strings before converting to `int`.** `int("")` causes a runtime error; use a presence check first.
- **Forgetting `.strip()` on lines read from a file.** The newline character at the end can break comparisons and output.
- **Not closing a file after writing.** The file may be incomplete or locked.

## 8. Key terms

| Term | Simple definition |
| --- | --- |
| Variable | A named store for a value that can change. |
| Constant | A named value that should not change while the program runs. |
| Selection | Choosing between paths using `if`, `elif` and `else`. |
| Count-controlled loop | A loop that repeats a known number of times, such as a `for` loop with `range`. |
| Condition-controlled loop | A loop that repeats while or until a condition is met, such as a `while` loop. |
| Iteration | Visiting every item in a data structure. |
| Array | A one- or two-dimensional list of items, usually of the same type. |
| Record | A list of fields of different types that describe one item. |
| Parameter | A value passed into a subprogram. |
| Function | A subprogram that returns a value. |
| Procedure | A subprogram that performs a task without returning a value. |
| Validation | Checking input is sensible before use. |
| Authentication | Checking a user's identity, often with an ID and password. |

## 9. Specification links

- Topic 6 Problem solving with programming: 6.1.1–6.1.6 develop code; 6.2.1–6.2.2 constructs; 6.3.1–6.3.3 data types and structures; 6.4.1–6.4.4 input/output, validation and authentication; 6.5.1–6.5.3 operators; 6.6.1–6.6.3 subprograms.
- Paper 2 (1CP2/02) is a 2-hour onscreen exam worth 75 marks and 50% of the GCSE, answered in Python 3 using the PLS.
- The PLS stores arrays and records as Python lists and supports CSV text file handling. Confirm the current PLS version and your centre's IDE with your teacher.
