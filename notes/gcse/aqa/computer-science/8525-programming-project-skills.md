**Specification:** AQA GCSE Computer Science 8525 · **Topic:** Programming Project Skills: Design, Test and Refine

AQA GCSE Computer Science 8525 has no assessed coursework or non-exam assessment. Your grade comes entirely from two written exams. However, Paper 1 asks you to design, write, test and refine programs, and your school is expected to give you practical programming experience. This note turns project skills into exam skills: requirements, design, coding, testing, debugging and evaluation.

## 1. At a glance

| Item | Detail |
| --- | --- |
| Assessment | No NEA or coursework counts towards the GCSE; Paper 1 and Paper 2 are both written exams |
| Where project skills appear | Paper 1 (8525/1): computational thinking, code tracing, problem solving, designing, writing, testing and refining code |
| Related sections | 3.1 Fundamentals of algorithms and 3.2 Programming, especially 3.2.10 Structured programming and subroutines and 3.2.11 Robust and secure programming |
| Useful skills | Requirements, decomposition, design, coding, test plans, debugging, evaluation |
| Language in samples | Python 3; use the language your school entered you for in the exam |

## 2. What you need to know

### Step 1: Understand the requirements

Read the problem and list three things:

- **Inputs:** what data the program receives and from where.
- **Processing:** what calculations, decisions or repetitions are needed.
- **Outputs:** what the program displays or returns, and in what form.

Separate **functional requirements** (what the program must do, such as validate a score between 0 and 100) from **non-functional requirements** (how well it must do it, such as being easy to use, quick, robust against bad input and secure). A common exam trap is to miss a requirement hidden in the scenario, such as "the program must keep asking until the input is valid" or "the function must return the count".

### Step 2: Decompose and design

Break the problem into smaller sub-problems. For a quiz score program, the parts could be: get a valid score, store the scores in a list, count how many are passes, and display the result. Each part can become a subroutine. **Abstraction** means ignoring details that do not affect the solution, such as the colour of the screen.

Design tools include pseudocode, flowcharts and structure diagrams. A flowchart uses an oval for start or end, a parallelogram for input or output, a rectangle for a process, a diamond for a decision and arrows for flow. A structure diagram shows how the main program calls subroutines. Plan the data structures: use a list for several scores, a two-dimensional list for rows and columns, and a record or dictionary for related fields.

### Step 3: Write clear modular code

Use meaningful identifier names, constants for values that do not change, suitable data types and subroutines with parameters and return values. Keep each subroutine focused on one job. Local variables should be declared inside the subroutine that uses them.

```python
PASS_MARK = 50
NUMBER_OF_SCORES = 3

def get_score():
    valid = False
    while not valid:
        try:
            score = int(input("Enter a score from 0 to 100: "))
            if score >= 0 and score <= 100:
                valid = True
            else:
                print("Score must be between 0 and 100.")
        except ValueError:
            print("Score must be a whole number.")
    return score

def count_passes(scores, pass_mark):
    count = 0
    for score in scores:
        if score >= pass_mark:
            count = count + 1
    return count

def main():
    scores = []
    for index in range(NUMBER_OF_SCORES):
        scores.append(get_score())
    print("Number of passes:", count_passes(scores, PASS_MARK))

main()
```

This program uses input and output, a validation loop, exception handling for non-numeric input, a list, two subroutines, a parameter, a return value, a constant and meaningful names. Each part has a single clear purpose.

### Step 4: Plan tests before you finish

Test data falls into three types:

| Type | Meaning | Example for a score allowed from 0 to 100 |
| --- | --- | --- |
| Normal | Typical valid data inside the range | 73 |
| Boundary | Data at the edge of the allowed range, or just outside it | 0, 100 (valid edges); -1, 101 (invalid edges) |
| Erroneous | Data of the wrong type or clearly invalid | "abc", an empty input, 150 |

A test table should show the test number, input, type of data, expected output and actual output. Justify each choice: "50 is a boundary value because it is the pass mark, so the program should output Pass". Boundary values are where logic errors often hide because programmers use `>` instead of `>=` or forget one end of a range.

### Step 5: Debug and refine

There are two error types:

- **Syntax error:** the code breaks the rules of the language, such as a missing colon or bracket. The program will not run.
- **Logic error:** the program runs but produces the wrong output, such as using `>` instead of `>=` at the pass mark.

Debugging methods include reading the code carefully, completing a trace table, adding temporary print statements to show variable values, testing boundary values and using the error messages from an IDE. When refining code, make the smallest sensible change that fixes the problem or meets the new requirement, then retest the affected cases and the original tests.

### Step 6: Evaluate

An evaluation answers two questions: how well does the program meet the requirements, and what could be improved? Mention strengths (works for normal, boundary and erroneous data; modular; easy to read), weaknesses (for example, the program does not save scores to a file, or does not handle unexpected errors) and specific improvements. Link improvements to efficiency, robustness, usability or security. For example, replacing a linear search with a binary search would reduce comparisons on a large sorted list; adding a login routine would improve security.

## 3. What the examiner wants

The examiner wants to see that you can apply the programming cycle to an unseen problem, not reproduce a memorised project. In Paper 1 questions, show requirements, a clear algorithm or code structure, correct constructs, sensible test data with justification, and accurate identification of errors. When asked to refine code, explain the change and why it fixes the problem.

## 4. Mark scheme in plain words

- **Design or algorithm questions:** marks for correct inputs, outputs, sequence, selection, loops and subroutines. A clear plan can earn marks even before perfect code.
- **Code writing:** marks for each correct logical step, meaningful names, suitable data types and required output or return. Any correct working solution is accepted.
- **Testing questions:** name the test type and give a suitable value; marks for normal, boundary and erroneous examples with expected results and reasons.
- **Error questions:** identify the line, classify the error as syntax or logic, and state the correction. A vague "the code is wrong" earns nothing.
- **Evaluation questions:** give a strength or weakness linked to the requirements, plus a specific improvement. Generic comments such as "it could be better" earn no credit.

## 5. Worked example

**Question (6 marks):** A program asks the user to enter an exam mark from 0 to 100 and outputs "Pass" for a mark of 50 or more, otherwise "Fail". Write four test cases that cover normal, boundary and erroneous data, and explain why each test is useful. [6 marks]

**Model answer:**

| Test | Input | Type | Expected output |
| --- | --- | --- | --- |
| 1 | 75 | Normal | Pass |
| 2 | 50 | Boundary (valid edge) | Pass |
| 3 | 49 | Boundary (just below pass mark) | Fail |
| 4 | 101 or "abc" | Erroneous / outside range | Rejected and input requested again |

Test 1 checks that a typical valid mark produces the correct pass result. Test 2 checks the exact pass boundary: a program using `> 50` instead of `>= 50` would wrongly output Fail, so this test catches that logic error. Test 3 checks the highest failing mark and confirms the pass boundary is not crossed too early. Test 4 checks that invalid data is rejected rather than producing a grade; an additional boundary test of 0 checks the bottom of the range. Testing these cases makes the program more robust and gives evidence that it meets the requirements.

## 6. Exam tips

1. Underline the inputs, processing, output and any validation requirement in a programming question before designing your solution.
2. Break longer programs into small subroutines, each with one clear job and meaningful parameter names.
3. Use constants for fixed values such as `PASS_MARK = 50`; this makes code easier to read and change.
4. Always write test data for both ends of a range and one value just outside each end.
5. When asked to find an error, state the line or code, the type of error and the corrected code. Say how the program behaves wrongly.
6. Practise writing code by hand, then trace it with a small example to check the logic without a computer.
7. For evaluation questions, link every improvement to a requirement, a test result or a quality such as robustness, efficiency or security.

## 7. Common mistakes

- **Writing a program without planning.** Jumping straight into code often misses a requirement or mixes several tasks in one long block.
- **Using vague names.** `x`, `data` and `temp` hide meaning; use names such as `scores`, `pass_count` and `valid`.
- **Not testing boundaries.** Test 0, 100, 50 and 49, not only 75. Off-by-one errors appear at boundaries.
- **Calling all errors syntax errors.** A program that runs but gives the wrong answer has a logic error.
- **Forgetting to retest after a fix.** A change that fixes one case can break another; rerun the test table.
- **Failing to justify test data.** Saying "75 is a test" is not enough; explain that it is a typical valid value inside the range.
- **Confusing evaluation with description.** Do not just list what the program does; judge how well it meets requirements and say what to improve.

## 8. Key terms

| Term | Simple definition |
| --- | --- |
| Requirement | A feature or behaviour the program must have |
| Decomposition | Breaking a problem into smaller sub-problems |
| Abstraction | Removing unnecessary detail from a problem |
| Modular programming | Splitting a program into separate subroutines or modules |
| Structure diagram | A diagram showing how a main program calls subroutines |
| Test data | Values chosen to check whether a program works correctly |
| Normal data | Typical valid input inside the expected range |
| Boundary data | Data at the edge of an allowed range, or just outside it |
| Erroneous data | Invalid data of the wrong type or clearly outside the allowed range |
| Syntax error | An error that breaks the rules of the programming language |
| Logic error | An error where the program runs but gives the wrong result |
| Trace table | A table used to follow a program's variables and outputs step by step |
| Evaluation | A judgement of how well a program meets its requirements and how it could improve |

## 9. Specification links

- 3.1.1 Representing algorithms, 3.1.2 Efficiency of algorithms, 3.2.10 Structured programming and subroutines, 3.2.11 Robust and secure programming.
- AQA GCSE Computer Science 8525 has no non-exam assessment; these skills are assessed through Paper 1 (8525/1) and through practical programming experience during the course.
- This note matches AQA GCSE Computer Science 8525 specification version 1.5 (November 2026) for exams from summer 2027. Confirm any specification updates with your teacher.
