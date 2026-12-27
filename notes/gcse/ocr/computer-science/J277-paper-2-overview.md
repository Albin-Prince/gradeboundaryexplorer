**Specification:** OCR GCSE (9–1) Computer Science J277 · **Topic:** Paper 2 Overview: Computational Thinking, Algorithms and Programming

Paper 2 (J277/02) tests computational thinking and practical programming. It has two sections: Section A on algorithms, programming concepts, robust programs, Boolean logic and languages; and Section B on designing, writing, testing and refining programs. All questions are compulsory.

## 1. At a glance

| Item | Detail |
| --- | --- |
| Component | J277/02: Computational thinking, algorithms and programming |
| Time | 1 hour 30 minutes |
| Marks | 80 marks (50% of the GCSE) |
| Calculator | Not allowed |
| Sections | Section A: 50 marks. Section B: 30 marks. Both are compulsory |
| Question styles | Section A: short and medium answer questions plus one 6-mark points-based question. Section B: Design, Write, Test and Refine questions |
| Assessment objectives | AO1, AO2 and AO3 across the component. Section B assesses AO3 only. Across the GCSE: AO1 30%, AO2 40%, AO3 30% |
| Content | 2.1 Algorithms, 2.2 Programming fundamentals, 2.3 Producing robust programs, 2.4 Boolean logic, 2.5 Programming languages and Integrated Development Environments |

A suggested split for the 90 minutes is about **50 minutes for Section A** and **40 minutes for Section B**. The exam paper presents code using OCR Exam Reference Language, but in Section B Write and Refine questions you may answer using OCR Exam Reference Language or a high-level programming language you know, such as Python.

## 2. What you need to know

### 2.1 Algorithms
Learn computational thinking: abstraction, decomposition and algorithmic thinking. Be able to identify inputs, processes and outputs, draw structure diagrams, complete or correct flowcharts and pseudocode, and use trace tables. For searching, learn linear search and binary search, including that binary search needs a sorted list. For sorting, learn bubble sort, insertion sort and merge sort: the main steps, when each is useful and how to apply each one to a data set. You do not need to memorise the code for these standard algorithms, but you must recognise and follow them.

### 2.2 Programming fundamentals
Know how to use variables, constants, assignment, input, output, sequence, selection and iteration. Learn the comparison and arithmetic operators, including MOD, DIV and exponentiation. Learn data types (integer, real, Boolean, character and string) and casting. Practise string manipulation, file handling (open, read, write and close), records, SQL queries using SELECT, FROM and WHERE, 1D and 2D arrays, functions and procedures, local and global variables, and random number generation.

### 2.3 Producing robust programs
For defensive design, revise anticipating misuse, authentication, input validation, and maintainability through subprograms, naming conventions, indentation and comments. For testing, learn the difference between iterative testing (during development) and final or terminal testing (at the end). Distinguish syntax errors from logic errors. Be able to choose normal, boundary, invalid and erroneous test data and complete a test plan.

### 2.4 Boolean logic
Know the truth tables and symbols for AND, OR and NOT. Be able to complete a truth table for a combined expression, such as `(A AND B) OR NOT C`, and to work with more than one gate.

### 2.5 Languages and IDEs
Compare high-level and low-level languages, explain why translators are needed, and compare compilers and interpreters. Know the tools in an Integrated Development Environment (IDE), such as an editor, error diagnostics, debugger, run-time environment and translator.

## 3. What the examiner wants

- **Section A rewards logical structure.** Unless a question says otherwise, you may answer with pseudocode, flowcharts, bullet points, OCR Exam Reference Language or a high-level language. Clear steps and correct logic matter more than perfect punctuation.
- **Section B rewards precision.** Write and Refine questions must be answered in OCR Exam Reference Language or a high-level programming language. Answers written only in natural English, pseudocode or a flowchart earn no marks for those questions.
- **Design questions allow planning formats.** Natural English, pseudocode, flowcharts or tick-box responses are acceptable for Design questions.
- **Test questions need evidence.** Use trace tables, test plans and suitable test data. Show how a program behaves with normal, boundary, invalid and erroneous data.
- **Apply algorithms to the data in the question.** Don't just describe an algorithm in general terms; show the steps for the given values.

About **8–12 marks** of the 80 on Component 02 test precision in writing algorithms. The exam board states that candidates who do well on Section B usually have real classroom programming experience.

## 4. Mark scheme in plain words

Most of **Section A** uses a **points-based mark scheme**. Each correct step, value or valid point earns a mark. The single 6-mark question in Section A is also points-based, so aim for six clear, accurate points rather than a long introduction.

**Section B** is marked for the four skills in its name:

- **Design:** a clear plan with sensible steps, inputs, outputs and data structures.
- **Write:** correct logic using precise code in a high-level language or OCR Exam Reference Language. Minor syntax slips are not usually penalised when the meaning is clear, but a serious error such as reversing an assignment is penalised.
- **Test:** trace tables with the correct values for each iteration, plus suitable test data and expected results.
- **Refine:** identify and correct the error in the algorithm or code, then write the corrected version clearly.

In a trace table, each column is a variable or output and each row follows one pass or iteration. Marks are given for accurate values, so follow the code exactly instead of guessing the expected output.

## 5. Worked example

**Question:** A program stores a list of exam scores in a 1D array. Write a function called `find_largest` that takes the list as a parameter and returns the largest value in the list. The list always contains at least one number. (4 marks)

**Model answer (Python 3):**

```python
def find_largest(numbers):
    largest = numbers[0]
    for number in numbers[1:]:
        if number > largest:
            largest = number
    return largest

scores = [14, 3, 27, 9, 27]
print(find_largest(scores))  # 27
```

The function records the first value as the current largest, then checks each remaining value once. If a value is greater than the current largest, `largest` is updated. At the end the function returns the result. This earns marks for a correct function definition with a parameter, a loop over the values, a correct comparison that updates the largest value, and returning the result.

A good test plan would include a normal case such as `[14, 3, 27, 9]` giving `27`, a single-item boundary case `[5]` giving `5`, and a case with negative numbers such as `[-8, -3, -12]` giving `-3`.

## 6. Exam tips

- Use the 50-minute and 40-minute split as a guide, and move on if one question takes too long.
- Answer Write and Refine questions in one consistent language: Python or OCR Exam Reference Language. Do not mix them.
- In Python, remember that `//` is integer division (like DIV), `%` is modulo (like MOD) and `**` is a power. The `^` symbol is not used for powers in Python.
- Hand-write short programs regularly so you are fast and accurate without an IDE.
- Always indent loops and conditions, use meaningful names and include a `return` statement when a function must send a value back.
- For trace tables, rewrite the variable columns for every iteration and show the output when it happens.
- Check whether a question asks for a design, code, a trace table or test data; give the format the mark scheme expects.

## 7. Common mistakes

- **Answering a Write or Refine question in plain English or pseudocode.** These earn no marks when the question requires code or OCR Exam Reference Language.
- **Using `=` instead of `==` in a condition.** A single equals sign assigns a value; a comparison needs `==`.
- **Forgetting the `return` statement.** A function that calculates a value but does not return it gives `None`.
- **Off-by-one errors.** Check whether a loop should include the final index or stop before it.
- **Mixing up MOD and DIV.** DIV gives the whole-number quotient; MOD gives the remainder.
- **Giving only normal test data.** Include boundary, invalid and erroneous data as well.
- **Skipping rows in a trace table or not updating a variable.** Follow every assignment in order.
- **Using `^` for powers in Python.** Use `**`; `^` is a bitwise operator and gives the wrong answer.

## 8. Key terms

| Term | Simple definition |
| --- | --- |
| Algorithm | A precise sequence of steps that solves a problem. |
| Pseudocode | A human-readable way of writing an algorithm that is not tied to one programming language. |
| OCR Exam Reference Language | OCR's formal pseudocode used to write questions and accepted as an exam answer in Section B. |
| Trace table | A table that records the value of each variable after each step or iteration of an algorithm. |
| Defensive design | Writing a program to anticipate misuse and handle invalid input safely. |
| Validation | Checking that input is sensible and allowed before the program uses it. |
| Syntax error | An error that breaks the rules of the programming language, so the program cannot run. |
| Logic error | An error that lets the program run but produces unexpected or incorrect output. |
| Test data | Inputs chosen to check a program; types include normal, boundary, invalid and erroneous data. |
| Refinement | Improving an algorithm or program after testing by correcting errors or making it clearer. |

## 9. Specification links

This note covers **J277/02 Computational thinking, algorithms and programming**: 2.1 Algorithms, 2.2 Programming fundamentals, 2.3 Producing robust programs, 2.4 Boolean logic, and 2.5 Programming languages and Integrated Development Environments. It also covers the two-section exam format: Section A (50 marks) and Section B (30 marks). Practical programming is assessed in Component 02, especially Section B; there is no assessed NEA. OCR J277 has no optional units: both papers are compulsory. Confirm your entry and any specification updates with your teacher.
