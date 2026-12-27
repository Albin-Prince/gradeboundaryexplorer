**Specification:** OCR GCSE (9–1) Computer Science J277 · **Topic:** Programming Project Skills: Design, Test and Refine

OCR J277 has no assessed NEA or coursework. Instead, you must be given the opportunity to design, write, test and refine programs during the course, and those practical programming skills are assessed in the written exams, especially Paper 2 Section B. This note explains what that means and gives you a project-style method you can practise.

## 1. At a glance

| Item | Detail |
| --- | --- |
| NEA status | No assessed NEA or coursework. The GCSE is awarded from two written exams only |
| Practical programming requirement | All students must be given the opportunity to design, write, test and refine program(s) in a high-level text-based language. The centre submits a Practical Programming Statement to OCR |
| Where programming is assessed | J277/02 Section B (30 marks, AO3) and the wider J277/02 paper; Section B tests Design, Write, Test and Refine |
| Paper | J277/02: 1 hour 30 minutes, 80 marks, 50% of the GCSE. Section A: 50 marks; Section B: 30 marks |
| Response rules | Section B Write and Refine questions must be answered in OCR Exam Reference Language or a high-level language. Design allows natural English, pseudocode, flowcharts or tick-box responses |
| Precision marks | About 8–12 marks of Component 02 test precision when writing algorithms |

## 2. What you need to know

### What OCR requires
OCR J277 is assessed entirely by two written papers: J277/01 Computer systems and J277/02 Computational thinking, algorithms and programming. There is **no coursework mark** and no set programming project you must submit. Your school must still give you opportunities to design, write, test and refine program(s) using a high-level text-based language, and must submit an annual Practical Programming Statement. The exam board tests those skills in the written papers, especially Section B of Paper 2.

Section B has four question focuses:
- **Design:** plan a solution using natural English, pseudocode, a flowchart or tick-box responses.
- **Write:** write a program or function using OCR Exam Reference Language or a high-level programming language; other formats earn no marks for these questions.
- **Test:** complete trace tables, choose test data and create test plans.
- **Refine:** identify and correct an error, then write the improved code in OCR Exam Reference Language or a high-level language.

Doing real programming projects is the best preparation. You will recognise patterns, remember syntax accurately and debug faster in the exam.

### Stage 1: Requirements
Before coding, write down:
- **Inputs:** what data the program needs and from where, such as keyboard input or a file.
- **Processes:** what calculations, decisions or searches it must perform.
- **Outputs:** what it should display, save or return.
- **Constraints:** allowed ranges, data types, file names or rules from the scenario.
- **Success criteria:** short, testable statements such as "The program rejects scores outside 0 to 100 and asks again."

### Stage 2: Decomposition and design
Break the task into smaller sub-problems that can become functions or procedures. A **structure diagram** shows the main task and its sub-tasks. A **flowchart** or **pseudocode** shows the order of steps, decisions and loops. Decide on data structures:
- simple variables for single values;
- constants for values that do not change;
- 1D arrays or lists for a sequence of items;
- 2D arrays for table-like data;
- records or dictionaries for related fields.

Plan validation at the design stage: check presence, type, range and format before using input. Decide how the program will handle invalid input so it does not crash.

### Stage 3: Writing maintainable code
Write code that another person can understand:
- use meaningful names such as `total_score` or `MAX_GUESSES`;
- break repeated code into functions or procedures;
- use parameters to pass data in and `return` to send a result back;
- keep variables local unless they genuinely need to be global;
- indent consistently, usually four spaces in Python;
- add short comments that explain why, not every line;
- keep prompts and output messages clear.

### Stage 4: Testing
Testing is planned, not just trying the program once with a random value. A **test plan** lists the test number, purpose, test data, expected result and actual result. Choose all four types of test data:

| Type | Meaning | Example for a password length from 8 to 20 characters |
| --- | --- | --- |
| Normal | Should be accepted without error | A 12-character password |
| Boundary | Correct type, on the very edge of valid | An 8-character password and a 20-character password |
| Invalid | Correct type, should be rejected | A 7-character or 21-character password |
| Erroneous | Incorrect type, should be rejected | A number or blank input where text is expected, or wrong type data |

**Iterative testing** checks modules during development. **Final or terminal testing** checks the complete program at the end. Keep testing after every change, because a fix can break something else.

### Stage 5: Refining and debugging
Use a systematic method to find errors:
1. Read the error message and find the line it names (syntax error).
2. If the program runs but gives a wrong result, add a trace table or temporary print statements to see variable values (logic error).
3. Check loops for correct start, end and update; check conditions for `==`, `and`, `or` and boundaries.
4. Change one thing at a time, then retest the normal, boundary, invalid and erroneous cases.

Refinement also means improving quality: remove repeated code, replace magic numbers with constants, handle edge cases and make output clearer.

### Stage 6: Evaluation
Evaluate your project against the success criteria. State what works, what does not, what testing showed and what you would improve next. Be specific: "The validation rejects out-of-range scores, but the program does not check for a blank name, so I would add presence validation" is stronger than "It works well."

### Practice project: number guessing game
This small program shows validation, a loop, selection, a function and random numbers:

```python
import random

def read_guess(low, high):
    while True:
        try:
            guess = int(input(f"Guess a number from {low} to {high}: "))
        except ValueError:
            print("Whole number only.")
            continue
        if low <= guess <= high:
            return guess
        print("Out of range. Try again.")

secret = random.randint(1, 20)
attempts = 0
while True:
    guess = read_guess(1, 20)
    attempts += 1
    if guess < secret:
        print("Too low.")
    elif guess > secret:
        print("Too high.")
    else:
        print(f"Correct in {attempts} attempts.")
        break
```

| Test for `read_guess` | Data | Expected result |
| --- | --- | --- |
| Normal | `10` | Accepted and returned as `10` |
| Boundary | `1`, `20` | Accepted, because both are valid |
| Invalid | `0`, `21` | Rejected with "Out of range" and asked again |
| Erroneous | `"ten"`, `3.5` | Rejected with "Whole number only" and asked again |

Notice how the test plan covers every branch and edge. In the exam, this is exactly the thinking Section B rewards.

## 3. What the examiner wants

- **A truthful understanding of assessment.** Know that there is no assessed NEA; practical programming skills are examined in J277/02, especially Section B.
- **Precise code on Write and Refine questions.** Use OCR Exam Reference Language or a high-level programming language when the question instructs it.
- **Clear design.** Inputs, processes, outputs, decisions and loops should be easy to follow.
- **Robust programs.** Anticipate misuse, validate input and handle errors without crashing.
- **Evidence-based testing.** Choose normal, boundary, invalid and erroneous data and say what should happen.
- **Accurate trace tables.** Show every variable for every iteration.
- **Targeted refinement.** Fix the actual error and keep the rest of the program working.

## 4. Mark scheme in plain words

In **Section B**, marks are awarded for the specific skill in the question:
- **Design:** a logical plan with the right inputs, outputs, steps and data structures. You may use natural English, pseudocode, a flowchart or tick boxes, depending on the question.
- **Write:** correct code in OCR Exam Reference Language or a high-level language, with the required logic. Marks are earned for elements such as a correct function header, loop, condition, update and return.
- **Test:** correct trace table values, suitable test data and clear expected results.
- **Refine:** correctly identifying the error and writing the corrected code.

OCR states that minor syntax slips are not normally penalised when the meaning is clear, but serious errors such as reversing an assignment are penalised. On Write and Refine questions, answers in natural English, pseudocode or flowcharts earn no marks when the question requires code or OCR Exam Reference Language.

For your own project practice, use the same standard: does it meet every success criterion, does it handle bad input, and do the tests cover every branch and boundary?

## 5. Worked example

**Question:** A teacher records scores for a class in a list. Write a function called `count_in_range(scores, low, high)` that returns the number of scores from `low` to `high` inclusive. Then give two tests for the function. (6 marks)

**Model answer:** First, design the function. Its inputs are a list of scores and two limits, `low` and `high`. The process is to set a counter to 0, check each score, add 1 when the score is greater than or equal to `low` and less than or equal to `high`, and then return the counter. "Inclusive" means boundary values are counted.

```python
def count_in_range(scores, low, high):
    count = 0
    for score in scores:
        if low <= score <= high:
            count += 1
    return count

# Test 1 (normal): scores in the middle of the range
print(count_in_range([12, 45, 60, 90], 40, 60))  # 2

# Test 2 (boundary): values exactly on the limits are included
print(count_in_range([40, 60, 39, 61], 40, 60))  # 2
```

The function earns marks for accepting the three parameters, initialising a counter, looping through every score, using an inclusive condition, incrementing the counter only for matching scores, and returning the final count. The boundary test proves that 40 and 60 are counted while 39 and 61 are not.

## 6. Exam tips

- Practise writing whole programs by hand, not just reading them; you need to recall syntax without an IDE.
- Use the same language in every practice project and in Section B, unless the question clearly requires OCR Exam Reference Language.
- Always plan a function before writing it: inputs, output, loop, decision, return.
- Put boundary values in your test plans; they catch off-by-one errors.
- When refining, change one thing at a time and retest.
- Keep variable names meaningful; examiners can follow your logic more easily.
- Read Section B questions carefully: Write and Refine must use code or OCR ERL, while Design is flexible.

## 7. Common mistakes

- **Thinking OCR has an assessed NEA or coursework.** The J277 grade comes from the two written exams only.
- **Writing a Write or Refine answer in plain English.** It earns no marks when code or OCR Exam Reference Language is required.
- **Forgetting the `return` statement.** A function that returns nothing gives `None` to the caller.
- **Using an exclusive condition for an inclusive range.** Use `>=` and `<=` when the limits are included.
- **Testing only normal values.** Boundary, invalid and erroneous tests are where most defects are found.
- **Mislabelling test data.** Invalid data is the correct type but out of range; erroneous data is the wrong type.
- **Changing many lines at once when debugging.** Change one thing and retest so you know what fixed the error.
- **Ignoring iterative testing.** Test each function as you write it, not only the finished program.
- **Giving a vague evaluation such as "it works well".** Refer to each success criterion and give specific improvements.

## 8. Key terms

| Term | Simple definition |
| --- | --- |
| NEA | Non-exam assessment, such as coursework. OCR J277 has no assessed NEA. |
| Practical Programming Statement | The annual statement a centre submits to OCR to confirm students had programming opportunities. |
| Requirements | The inputs, processes, outputs, constraints and success criteria for a program. |
| Decomposition | Breaking a problem into smaller sub-problems. |
| Structure diagram | A diagram showing a main task and the sub-tasks that make it up. |
| Test plan | A table listing tests, test data, expected results and actual results. |
| Normal test data | Data that should be accepted without causing errors. |
| Boundary test data | Correct-type data on the very edge of being valid. |
| Invalid test data | Correct-type data that should be rejected. |
| Erroneous test data | Incorrect-type data that should be rejected. |
| Iterative testing | Testing parts of a program during development. |
| Final testing | Testing the complete program at the end of development. |
| Syntax error | A code error that breaks the rules of the language and stops it running. |
| Logic error | A code error that produces unexpected output. |
| Refinement | Improving or correcting a program after testing. |
| Maintainability | How easy a program is to read, understand and change. |

## 9. Specification links

This note covers the **Practical Programming skills** requirement in Section 2d and the Section B assessment of **J277/02 Computational thinking, algorithms and programming**: 2.1 Algorithms, 2.2 Programming fundamentals, 2.3 Producing robust programs and 2.5 Programming languages and Integrated Development Environments. It also refers to Section 3b Assessment of Practical Programming skills and Section 4d Practical Programming Statement. There is no assessed NEA. OCR J277 has no optional units: both J277/01 and J277/02 are compulsory. Confirm your entry and any specification updates with your teacher.
