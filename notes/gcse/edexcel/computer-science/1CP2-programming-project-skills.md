**Specification:** Pearson Edexcel GCSE (9–1) Computer Science 1CP2 · **Topic:** Programming Project Skills: Design, Test and Refine

Edexcel 1CP2 has **no assessed coursework or NEA**. Your grade comes entirely from two exams, but Paper 2 is a practical onscreen programming exam worth half the GCSE. Project-style skills such as planning, decomposing, testing and evaluating are therefore not paperwork for a coursework folder: they are exactly the habits that help you score marks on Paper 2.

## 1. At a glance

| Item | Detail |
| --- | --- |
| Assessed NEA or coursework | None. No project marks count towards the 1CP2 GCSE. |
| Practical programming requirement | Centres must complete a Practical Programming Statement (PPS) confirming each student had the opportunity to design, write, test and refine Python programs during the course. |
| Programming exam | Paper 2 (1CP2/02), 2 hours, 75 marks, 50%, onscreen, six compulsory questions, Python 3 using the PLS |
| Project skills that help | Requirements analysis, decomposition, design, readable code, testing, debugging and evaluation |
| Main risk | Spending time on documentation that is not marked instead of practising working code and Paper 2 tasks |

## 2. What you need to know

### The project lifecycle

Whether you are building a practice project or answering a 15-mark Paper 2 question, use the same five stages:

1. **Understand the requirements.** What are the inputs, processes and outputs? What validation, file handling, calculations and error handling are needed? What are the constraints?
2. **Design.** Decompose the problem into subprograms. Choose data structures. Sketch a flowchart or write pseudocode. Plan test data.
3. **Implement.** Write readable Python 3 code using the PLS: indentation, meaningful identifiers, constants, comments and functions with one entry and one exit.
4. **Test and debug.** Run normal, boundary and erroneous data. Compare actual output with expected output. Fix syntax, runtime and logic errors.
5. **Evaluate.** Does the program meet every requirement? Is it efficient and robust? What would you improve?

A **functional requirement** says what the program must do, such as "reject marks below 0 or above 100". A **non-functional requirement** describes quality, such as "the program should be easy to use and must not crash on bad input". A simple requirements table works well:

| Input | Process | Output |
| --- | --- | --- |
| Pupil name and mark from the user | Check the mark is between 0 and 100; add it to a list of records | Confirmation message or error message |
| A CSV file of saved records | Read each line, split fields and convert types | A list of records in memory |
| A list of marks | Calculate the total and average using a loop | Formatted results |

### Decomposition and design

Decomposition means splitting a program into small tasks, each handled by a function or procedure. For a reading-log program, the tasks might be:

- `load_records(filename)` → returns a list of records
- `add_record(records)` → asks for input, validates it and appends a record
- `average_rating(records)` → returns the mean rating
- `save_records(filename, records)` → writes the records to a CSV file

Benefits of subprograms include reuse, easier testing, easier debugging and easier team work. Give each function a clear purpose and a meaningful name. Prefer passing values in through parameters and getting answers back through `return`. Avoid changing global variables inside functions because it makes programs hard to trace.

In pseudocode, a validation loop can be planned before coding:

```text
REPEAT
    INPUT mark
    IF mark < 0 OR mark > 100 THEN
        OUTPUT "Invalid mark"
    END IF
UNTIL mark >= 0 AND mark <= 100
```

### Writing readable, robust code

- Use **meaningful identifiers**: `total_score`, `pupil_name` and `MAX_MARK` are clear; `x`, `y` and `a1` are not.
- Use **constants** for fixed values, such as `MAX_MARK = 100`, `PASS_MARK = 50` and field indexes such as `NAME = 0`, `MARK = 1`.
- **Indent consistently** inside `if`, `for`, `while` and `def` blocks. Python relies on indentation.
- Write **comments** that explain why something is done or what a function does, not every obvious line.
- Use **white space** and blank lines to separate sections.
- **Validate** input: presence, length, range and pattern checks.
- **Close files** after reading or writing, and strip newline characters before comparing strings.
- Make functions **return** results rather than only printing them, so the result can be tested and reused.
- Handle empty lists and missing CSV fields so the program does not crash easily.

### Testing and debugging

A **test plan** records the test data, the type of test, the expected result and the actual result.

| Test type | Purpose | Example for a mark checker |
| --- | --- | --- |
| Normal | A typical valid value that should work. | Mark 65 → "Pass". |
| Boundary | A value at the edge of a valid range. | Marks 0, 50, 100 and 101 → check exactly where "Pass" begins and where validity ends. |
| Erroneous | Invalid input that should be rejected safely. | "abc", an empty string, −5 or 150 → error message, no crash. |

You should also test **empty data** (no records in the file), **one record** and **many records**, because loops and averages often fail on these edge cases. For example, averaging an empty list causes a division by zero runtime error unless you check for it first.

Debugging by error type:

- **Syntax error:** the program will not run. Read the IDE message and check the line for missing brackets, colons, quotes or misspelled names.
- **Runtime error:** the program crashes while running. Read the last line of the traceback for the error type and line number; common causes are dividing by zero, converting `"abc"` with `int()` and using an index that does not exist.
- **Logic error:** the program runs but gives the wrong answer. Use a trace table, add temporary `print()` statements, or step through the code line by line with breakpoints in the IDE.

### Worked project example: reading log

**Requirements:** Load book records (`title,rating`) from `reading.csv`; let the user add a new book with a rating from 0 to 5; reject invalid ratings; print the average rating; save the updated records back to the file.

```python
TITLE = 0
RATING = 1
ALLOWED_RATINGS = ["0", "1", "2", "3", "4", "5"]

def load_records(filename):
    records = []
    the_file = open(filename, "r")
    for line in the_file:
        line = line.strip()
        if line != "":
            fields = line.split(",")
            if len(fields) == 2 and fields[1] in ALLOWED_RATINGS:
                records.append([fields[0], int(fields[1])])
            else:
                print("Skipping invalid line:", line)
    the_file.close()
    return records

def add_record(records):
    title = input("Book title: ").strip()
    while title == "":
        print("Title cannot be empty.")
        title = input("Book title: ").strip()
    rating_text = input("Rating from 0 to 5: ").strip()
    while rating_text not in ALLOWED_RATINGS:
        print("Rating must be a whole number from 0 to 5.")
        rating_text = input("Rating from 0 to 5: ").strip()
    records.append([title, int(rating_text)])

def average_rating(records):
    if len(records) == 0:
        return 0.0
    total = 0.0
    for record in records:
        total = total + record[RATING]
    return total / len(records)

def save_records(filename, records):
    the_file = open(filename, "w")
    for record in records:
        the_file.write(record[TITLE] + "," + str(record[RATING]) + "\n")
    the_file.close()

books = load_records("reading.csv")
add_record(books)
average = average_rating(books)
print("Average rating:", int(average * 100) / 100)
save_records("reading.csv", books)
```

**Evaluation:** The program meets the requirements: it loads records, validates a new title and rating, avoids crashing on empty input or a missing average, computes the average with a loop and saves the updated file. Limitations: it assumes the CSV file exists, allows duplicate titles and has no search or delete option. Improvements would include checking whether the file exists, preventing duplicates, adding a menu, and keeping more than one decimal place if needed.

## 3. What the examiner wants

- **No project documentation marks exist in 1CP2.** Do not expect marks for a written design, test log or evaluation. All marks come from the exams.
- **In Paper 2, examiners want working code and evidence of each mark point.** Read the supplied coding file and its comments, keep what works, add the required constructs, run the program with sample data and save your edited file under the new name.
- **They reward robustness and efficiency.** Validation, sensible return values, loops that visit every item once and correct file handling are worth marks.
- **They reward readable structure indirectly.** Meaningful names and functions make it easier for you to debug under time pressure and for the examiner to follow your solution.
- **A PPS confirms opportunity, not a project portfolio.** Your centre must confirm you had the chance to design, write, test and refine Python programs. Keep evidence of your classroom programming, but it is not sent off for marking as coursework.

## 4. Mark scheme in plain words

There is no mark scheme for a project portfolio in 1CP2. Paper 2 uses a **point-based mark scheme**: each question lists specific marks for constructs, functionality, error correction, validation and efficiency.

| Project habit | How it turns into Paper 2 marks |
| --- | --- |
| Decomposing into functions | Marks for defining functions that take parameters and return results. |
| Reading requirements carefully | Marks for producing the requested output and handling the stated edge cases. |
| Planning test data | You find and fix errors before the end; the mark scheme rewards working code against test data. |
| Validation and authentication | Marks for presence, length, range and pattern checks, and for matching IDs and passwords correctly. |
| Efficient looping | Marks for processing every record once and choosing a suitable algorithm when efficiency is assessed. |
| Good layout | Fewer indentation and bracket mistakes, fewer syntax errors, faster completion. |

## 5. Worked example

**Question:** A sports club stores member records in `members.csv` as `name,points`. Write a function `total_points(filename)` that reads the file and returns the total points. Write another function `top_scorer(filename)` that returns the name with the highest points, or "None" if the file is empty. (10 marks)

**Model answer:**

```python
NAME = 0
POINTS = 1

def load_members(filename):
    members = []
    the_file = open(filename, "r")
    for line in the_file:
        line = line.strip()
        if line != "":
            fields = line.split(",")
            if len(fields) == 2:
                members.append([fields[NAME], int(fields[POINTS])])
    the_file.close()
    return members

def total_points(filename):
    members = load_members(filename)
    total = 0
    for member in members:
        total = total + member[POINTS]
    return total

def top_scorer(filename):
    members = load_members(filename)
    if len(members) == 0:
        return "None"
    best_name = members[0][NAME]
    best_points = members[0][POINTS]
    for member in members:
        if member[POINTS] > best_points:
            best_points = member[POINTS]
            best_name = member[NAME]
    return best_name
```

**Why this earns marks:** file handling is placed in one reusable function that strips lines, skips blank lines, splits fields and converts points to integers; `total_points` uses a loop and an accumulator and returns the total; `top_scorer` handles the empty-file case, initialises the best values from the first member and updates them only when a higher score is found. Test with a normal file, a one-member file, an empty file and a file containing a blank line.

## 6. Exam tips

- **Practise programming little and often.** Thirty minutes of coding three times a week beats one long session before the exam.
- **Always save the supplied Paper 2 file under a new name before you start editing.** Losing work costs marks.
- **Read every comment in the supplied code.** Comments often list the steps and indentation; use them as a free plan.
- **Run your code after every few lines** so syntax errors do not pile up.
- **Write a test plan in your head (or margin) before coding:** one normal, one boundary and one erroneous case.
- **Use functions to break up a long task.** If you are asked to write 15 marks of code, plan two or three functions rather than one huge block.
- **Do not write an essay about your project in the exam.** Marks are for code and specific mark points, not paragraphs describing what you would do.

## 7. Common mistakes

- **Spending revision time making a polished project report.** 1CP2 grades no coursework; put that time into Paper 2 practice.
- **Writing all the code before running anything.** A single missing colon can stop the whole program; test smaller pieces.
- **Testing only normal data.** Boundary and erroneous data reveal the errors examiners target.
- **Forgetting `return`.** A function that prints the answer returns `None`.
- **Using global variables instead of parameters.** It makes functions harder to test and reuse.
- **Assuming the file exists or has valid data.** Check for missing files, empty lines and bad fields where the task expects robustness.
- **Not closing files or not stripping newline characters.** Data can be lost or comparisons can fail.
- **Thinking the PPS is a marked project.** It is a centre confirmation that you had the opportunity to program, not a portfolio grade.

## 8. Key terms

| Term | Simple definition |
| --- | --- |
| NEA | Non-exam assessment: coursework marked towards the qualification. 1CP2 has none. |
| Practical Programming Statement (PPS) | A centre form confirming students had the opportunity to design, write, test and refine Python programs. |
| Functional requirement | A statement of what a program must do. |
| Non-functional requirement | A quality the program should have, such as usability or reliability. |
| Decomposition | Breaking a problem into smaller sub-problems, often handled by functions. |
| Design | Planning the structure, data and algorithms before coding. |
| Pseudocode | Informal English-like steps describing an algorithm. |
| Test plan | A table of test data, test type, expected result and actual result. |
| Normal data | Typical valid input that should be accepted. |
| Boundary data | Data at the edge of a valid range, such as 0 or 100. |
| Erroneous data | Invalid input that should be rejected safely. |
| Dry run | Working through code by hand, often with a trace table, to check its logic. |
| Robustness | The ability of a program to handle bad input and errors without crashing. |
| Fitness for purpose | Whether a program meets its requirements correctly. |
| Evaluation | A judgement on how well the program works and what could be improved. |

## 9. Specification links

- Edexcel 1CP2 has two externally examined papers and no assessed NEA or coursework.
- Paper 1: Principles of Computer Science (1CP2/01), 1 hour 30 minutes, 75 marks, 50%.
- Paper 2: Application of Computational Thinking (1CP2/02), 2 hours, 75 marks, 50%, onscreen practical programming in Python 3 using the PLS, six compulsory questions, synoptic assessment of Topic 6 and Topic 1.
- Topic 6 Problem solving with programming: 6.1 Develop code, 6.2 Constructs, 6.3 Data types and structures, 6.4 Input/output, 6.5 Operators, 6.6 Subprograms.
- Centres must submit the Practical Programming Statement confirming programming opportunities; confirm the current arrangements, PLS version and your centre's IDE with your teacher.
