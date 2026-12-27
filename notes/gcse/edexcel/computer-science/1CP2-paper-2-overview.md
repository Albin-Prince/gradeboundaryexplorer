**Specification:** Pearson Edexcel GCSE (9–1) Computer Science 1CP2 · **Topic:** Paper 2 Overview: Application of Computational Thinking

Paper 2 is a practical onscreen exam. You sit at a computer, use an integrated development environment (IDE) you know, and answer six programming questions in Python 3. You do not revise it by reading only: you must practise writing, running, testing and debugging real programs.

## 1. At a glance

| Item | Detail |
| --- | --- |
| Paper | Paper 2: Application of Computational Thinking (1CP2/02) |
| Time | 2 hours |
| Total marks | 75 marks |
| Weighting | 50% of the GCSE |
| Format | Practical onscreen exam, six compulsory programming questions |
| Topic assessed | Topic 6 Problem solving with programming (drawing on Topic 1 computational thinking) |
| Language | Python 3, using the Programming Language Subset (PLS) |
| Provided | Printed question paper, coding files, printed and electronic PLS |
| Restrictions | No internet access; use the IDE set up by your centre |
| Whole GCSE | 150 marks across Paper 1 (75) and Paper 2 (75) |

## 2. What you need to know

### 6.1 Develop code

- Use **decomposition** and **abstraction** to understand a problem and plan a solution.
- Read, write, analyse and refine programs in Python 3.
- Turn flowcharts and pseudocode into working programs.
- Use good layout: indentation, comments, meaningful identifiers and white space.
- Identify, locate and correct **syntax**, **logic** and **runtime** errors.
- Use logical reasoning and test data to judge whether a program is fit for purpose and efficient (number of comparisons, loop passes and memory use).

### 6.2 Constructs

Programs use constants, variables, initialisation, assignment, sequence, selection, repetition (count-controlled and condition-controlled), iteration over every item in a data structure, subprograms, parameters and input/output. Code blocks and subprograms should have a single entry point and a single exit point.

### 6.3 Data types and structures

- Primitive types: integer, real, Boolean and character (in Python, a character is a string of length 1).
- Structured types: strings, one- and two-dimensional arrays, and records. In the PLS, both arrays and records are stored as Python lists; a record is a list of mixed types.
- Use variables and constants appropriately, and manipulate strings using length, position, substrings and case conversion.

### 6.4 Input and output

- Accept user input and respond appropriately.
- Read from and write to comma separated value (CSV) text files.
- Implement validation: length check, presence check, range check and pattern check.
- Implement authentication using an ID and password, or a lookup.

### 6.5 Operators

Use arithmetic operators (addition, subtraction, multiplication, division, modulus, integer division and exponentiation), relational operators and logical operators (and, or, not).

### 6.6 Subprograms

Write and use built-in, library and user-devised subprograms. A **function** returns a value; a **procedure** does not return a value. Use parameters, and understand the difference between local and global variables.

### How the exam works

You receive a printed question paper, the PLS booklet and an electronic copy of the PLS. For each question you also receive a coding file. You amend or complete the supplied files, or write new code, and save your work using a different file name. Questions are practical: you may need to correct errors, complete code from comments, write a function or produce a program that reads a CSV file and prints or saves results. The paper is synoptic, so a task can combine file handling, validation, loops, lists and functions.

## 3. What the examiner wants

- **Working code that solves the stated problem.** Read the question and any comments in the supplied file carefully. Comments often set out the steps, inputs and expected output.
- **Correct use of supplied files.** Open the provided file, keep useful existing code and save your edited version under the new name given in the instructions.
- **Evidence of testing.** Run your program with the sample data and with your own normal, boundary and erroneous test data. Fix what fails.
- **Readable structure.** Use functions for tasks, meaningful variable names, indentation and brief comments. Examiners mark your saved files, not your memory of what you meant.
- **Appropriate data types and structures.** Convert `input()` strings with `int()` or `float()`; use lists for arrays and records; use loops to process every item.
- **Robustness.** Validate user input, handle empty or invalid CSV fields sensibly, and make sure functions return the expected value.

## 4. Mark scheme in plain words

Paper 2 mark schemes are point-based. Each question has a list of mark points: for example, reading a file correctly, converting fields to the right type, using the correct loop condition, returning the correct value, printing the expected output, or adding validation.

| Mark point type | What earns the mark |
| --- | --- |
| Structural marks | The right construct in the right place, such as a loop, an `if` statement, a function definition or a file open mode. |
| Functionality marks | The program gives the correct output for the test data, or a function returns the correct result. |
| Error correction marks | Each syntax, runtime or logic error is correctly fixed. |
| Efficiency marks | The solution uses an appropriate algorithm or avoids unnecessary repetition. |
| Robustness marks | Validation or authentication works for invalid as well as valid input. |

Marks can be awarded for parts that are correct even when the whole program does not run, so write your best attempt for every question. Always run the code: a small syntax error can hide marks from every later line. Save work under the required file name as you go.

## 5. Worked example

**Question:** A CSV file called `scores.csv` holds one pupil per line in the form `name,mark`. Write a program that reads the file, prints the name and mark of each pupil who scored 50 or more, and prints how many pupils passed. (10 marks)

**Model answer:**

```python
def read_results(filename):
    results = []
    the_file = open(filename, "r")
    for line in the_file:
        line = line.strip()
        if line != "":
            fields = line.split(",")
            name = fields[0]
            mark = int(fields[1])
            results.append([name, mark])
    the_file.close()
    return results

def count_passes(results):
    passes = 0
    for pupil in results:
        if pupil[1] >= 50:
            print(pupil[0], "passed with", pupil[1])
            passes = passes + 1
    return passes

all_results = read_results("scores.csv")
total = count_passes(all_results)
print("Number of passes:", total)
```

**Why this earns marks:** the file is opened in read mode and closed; each line is split on the comma and the mark is converted to an integer; a list holds each record; a function loops over every pupil and counts marks of 50 or above; the count is returned and printed. A stronger answer would also check for a missing comma or a non-numeric mark so one bad line does not crash the program. Error-checking with `try`/`except` is outside the PLS, so use simple checks with the constructs in the PLS booklet.

## 6. Exam tips

- **Budget your time.** Two hours for 75 marks is about 1.6 minutes per mark. Ask yourself how many marks each question is worth and spend about 15 minutes on a 9-mark question, 25 minutes on a 15-mark question, and leave 10 minutes at the end to run and save everything.
- **Save as you go.** Immediately save each supplied file under the new name stated in the instructions.
- **Run early and often.** After every few lines, run the program. The IDE's error message points to the line where things went wrong.
- **Use print for debugging.** Print the value of a variable if a loop or calculation gives the wrong result, then remove the debug print.
- **Read the comments in supplied code.** They often give the logic and indentation you need to complete the task.
- **Check the PLS.** If you are unsure whether a method is available, use the simpler construct shown in the booklet.
- **Attempt every question.** Even a partial program with a correct file read or loop can earn marks.

## 7. Common mistakes

- **Saving over the original file.** Follow the instruction to save a new file with a different name.
- **Forgetting to convert input.** `input()` always returns a string, so compare numbers with `int(input(...))` or `float(input(...))`.
- **Indentation errors.** Python uses indentation to show blocks. Keep indentation consistent inside `if`, `for`, `while` and `def`.
- **Forgetting `return`.** A function that calculates a result must return it; a procedure prints instead.
- **Opening a file in the wrong mode.** Use `"r"` to read, `"w"` to overwrite and `"a"` to append.
- **Not closing a file.** Call `close()` after reading or writing so data is saved properly.
- **Infinite or overlong loops.** Check that a `while` loop changes the condition variable and that a `for` loop iterates the right number of times.
- **No validation.** Presence, range, length and pattern checks are usually worth marks in input tasks.

## 8. Key terms

| Term | Simple definition |
| --- | --- |
| IDE | Integrated development environment: the software used to write, run and debug code. |
| PLS | Programming Language Subset: the Python 3 features Pearson uses when setting Paper 2 tasks. |
| Syntax error | A mistake in the grammar of the language, such as a missing colon or bracket. |
| Logic error | The program runs but produces the wrong result because the reasoning is wrong. |
| Runtime error | The program crashes while running, for example by dividing by zero. |
| Test data | Inputs chosen to check a program works: normal, boundary and erroneous data. |
| Validation | Checking that input is sensible before the program uses it. |
| Authentication | Checking that a user is who they claim to be, such as matching an ID and password. |
| CSV | Comma separated values: a text file where fields on each line are separated by commas. |
| Subprogram | A named block of code, such as a function or procedure, that can be called when needed. |

## 9. Specification links

- Paper 2: Application of Computational Thinking (1CP2/02), 2 hours, 75 marks, 50% of the GCSE, onscreen exam in Python 3.
- Topic 6 Problem solving with programming: 6.1 Develop code, 6.2 Constructs, 6.3 Data types and structures, 6.4 Input/output, 6.5 Operators, 6.6 Subprograms.
- Paper 2 is assessed through six compulsory practical questions and includes synoptic assessment of Topic 1 computational thinking.
- There is no assessed non-exam assessment (NEA) and no coursework marks. Centres must complete a Practical Programming Statement confirming students had the opportunity to design, write, test and refine Python programs during the course.
- Confirm the current Paper 2 instructions and PLS version with your teacher, because administrative arrangements and the PLS are updated each year.
