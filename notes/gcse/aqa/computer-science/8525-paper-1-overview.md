**Specification:** AQA GCSE Computer Science 8525 · **Topic:** Paper 1 Overview: Computational Thinking and Programming Skills

Paper 1 is the programming and problem-solving paper. You read algorithms, trace what code does, fix mistakes and write short programs on paper. It is worth half of your GCSE, so clear logic and accurate code reading matter as much as memorising facts.

## 1. At a glance

| Item | Detail |
| --- | --- |
| Paper | Paper 1: Computational Thinking and Programming Skills (8525/1) |
| Time | 2 hours |
| Marks | 90 marks |
| Weighting | 50% of the GCSE |
| Content | 3.1 Fundamentals of algorithms and 3.2 Programming |
| Question types | Multiple choice, short answer, code tracing, code completion, code writing and longer answer |
| Answer format | Written paper, not on a computer; questions state whether to answer in pseudocode, program code or a flowchart |
| Language | One of C#, Python 3 or VB.NET, chosen by your school; all samples here use Python 3 |
| Calculator | Not allowed |
| Coursework or NEA | None; the qualification is assessed by two written papers only |

## 2. What you need to know

### 3.1 Fundamentals of algorithms

You need to explain and use algorithms. An algorithm is a sequence of steps that solves a task. A program is one implementation of an algorithm.

- **Decomposition:** break a big problem into smaller sub-problems that can each be solved separately.
- **Abstraction:** remove unnecessary detail so you focus on the important features of a problem.
- **Representation:** show algorithms as pseudocode, program code or flowcharts. Exam questions tell you which form to use.
- **Inputs, processing and outputs:** identify what goes into an algorithm, what it does and what comes out.
- **Efficiency:** compare algorithms by how much work they do, especially how the time taken grows as the data gets bigger.
- **Searching:** linear search checks items one by one; binary search repeatedly halves a sorted list.
- **Sorting:** bubble sort repeatedly compares and swaps adjacent items; merge sort splits a list, sorts the parts and merges them back together.
- **Trace tables:** follow each variable and output step by step to work out what an algorithm does.

### 3.2 Programming

You need both theoretical and practical understanding of the topics below. This includes topics that your programming language may not support directly.

- Data types: integer, real, Boolean, character and string.
- Concepts: variables, constants, assignment, selection, definite and indefinite iteration, nested structures, subroutines, parameters, return values and local variables.
- Arithmetic: addition, subtraction, multiplication, division, integer division and remainder (DIV and MOD).
- Relational and Boolean operations: equal to, not equal to, less than, greater than, less than or equal to, greater than or equal to; NOT, AND and OR.
- Data structures: one-dimensional and two-dimensional arrays, and records.
- Input and output; string handling (length, position, substring, concatenation, character and ASCII conversions, type conversions); random number generation.
- Robust and secure programs: validation, simple username and password authentication, normal, boundary and erroneous test data, syntax errors and logic errors.

### How the paper is set

Questions are staged from shorter code-reading tasks to longer programming tasks. Any pseudocode printed in the paper uses AQA's own pseudocode conventions, so learn to read it even if you write Python in your answers. The examiner marks your logic, not perfect handwriting syntax. Write code with meaningful names, suitable data types and clear indentation so the flow of logic is easy to follow.

## 3. What the examiner wants

The assessment objectives are weighted roughly as follows on Paper 1: AO1 knowledge about 4%, AO2 application about 20% and AO3 analysis, design and programming about 26%. Most marks therefore come from applying ideas to code and solving problems.

Typical command words:

| Command word | What to do |
| --- | --- |
| State or give | Give a short, direct answer; no explanation needed unless asked |
| Describe | Say what happens or what something is, step by step |
| Explain | Give a reason or say how something works, using precise vocabulary |
| Trace | Complete a trace table exactly as the program runs |
| Complete | Fill gaps so the algorithm or program works as intended |
| Write | Produce a full working solution in the requested form |
| Refine or fix | Change the given code so it meets the new requirement |

The examiner rewards correct logic steps, correct use of programming constructs, sensible identifier names, correct data types, and output or return values that match exactly what the question asks for.

## 4. Mark scheme in plain words

- **Multiple choice:** one mark for the single correct option. Check every option before choosing.
- **Short answer:** one mark for each correct point or keyword. Keep answers precise.
- **Code tracing:** marks for the correct value of each variable or output at each stage. Follow the code exactly rather than guessing the purpose.
- **Code writing:** marks are awarded for separate logical steps. These may include declaring and initialising variables, reading input, a loop, a correct condition, updating a total or count, and outputting or returning the result.
- **Design marks:** some marks may be available for a sensible design even if the code has a major error later. Always attempt the structure.
- **Minor syntax slips:** small errors that do not break the logic flow are usually not penalised. Logic that would not work, wrong conditions, wrong variable names or missing steps lose marks.
- **Working solutions:** any correct working approach earns credit, even if it differs from the mark scheme's example.

## 5. Worked example

**Question (5 marks):** A list called `temperatures` stores daily temperatures in degrees Celsius. Write a Python 3 function called `count_warm(temperatures, limit)` that returns how many values in the list are strictly greater than `limit`. Include one call that prints the result for the list `[12, 18, 21, 15, 23]` with a limit of `17`. [5 marks]

**Model answer:**

```python
def count_warm(temperatures, limit):
    count = 0
    for temperature in temperatures:
        if temperature > limit:
            count = count + 1
    return count

readings = [12, 18, 21, 15, 23]
warm_days = count_warm(readings, 17)
print(warm_days)
```

**Why this earns the marks:** `count` is initialised to zero; a `for` loop visits every value; the condition uses `>` because "strictly greater" excludes `17`; `count` increases by one when the condition is true; the function returns `count` rather than printing it; the call uses the given list and limit and prints the result. The printed output is `3` because `18`, `21` and `23` are greater than `17`.

## 6. Exam tips

1. Spend about 35 minutes on short questions and code reading, 35 minutes on tracing and completing code, 40 minutes on longer programming tasks, and keep 10 minutes to check your work.
2. Trace table questions are mechanical marks: copy the variable names across the top and update one column at a time. Do not skip iterations.
3. When asked to write a program, reread the question and tick off every requirement: inputs, processing, output, data type and the name of any subroutine.
4. Use meaningful identifier names such as `total_score`, not `x`. The examiner must be able to see what each variable means.
5. If a question asks for a function to return a value, use `return`; if it asks the program to display a value, use `print` or the required output statement.
6. For "refine" questions, make the smallest change that meets the new requirement and do not rewrite working sections unnecessarily.
7. If you are unsure about a longer program, write comments or a short plan showing your structure, then implement one part at a time.

## 7. Common mistakes

- **Using `print` when a return value is asked for.** Read the command word: "returns" means `return`, "outputs" means print.
- **Off-by-one loops and conditions.** Check whether the boundary value itself should be included. For "strictly greater than 17", `17` must not be counted.
- **Using `=` instead of `==` for comparison.** In Python, `=` assigns a value and `==` compares two values. In SQL and pseudocode, check the correct symbol for that language.
- **Forgetting to initialise a count or total.** A variable used inside a loop must start at the correct value, usually `0` for a count or total and `1` for a product.
- **Ignoring the required answer form.** If the question asks for a flowchart or pseudocode, do not answer only in Python.
- **Tracing what you think the program should do rather than what it actually does.** Follow each line in order, including repeated loops and changed variable values.
- **Writing no code at all on a hard programming question.** Separate design and structure marks can still be earned by showing the inputs, loop, condition and output.

## 8. Key terms

| Term | Simple definition |
| --- | --- |
| Algorithm | A sequence of steps that can be followed to complete a task |
| Program | An implementation of an algorithm written in a programming language |
| Decomposition | Breaking a problem into smaller, manageable sub-problems |
| Abstraction | Removing unnecessary detail from a problem so the key features stand out |
| Pseudocode | A structured, language-independent way of writing an algorithm |
| Trace table | A table used to record how variables and outputs change as an algorithm runs |
| Data type | The kind of data a value holds, such as integer, real, Boolean, character or string |
| Definite iteration | A loop that runs a known number of times, often controlled by a counter |
| Subroutine | A named block of code that performs a task and can be called when needed |
| Validation | Checking that input data is sensible or allowed before using it |
| Syntax error | An error in the rules of the programming language, such as a missing bracket |
| Logic error | A program runs but produces the wrong result because the reasoning is wrong |

## 9. Specification links

- 3.1 Fundamentals of algorithms: 3.1.1 Representing algorithms, 3.1.2 Efficiency of algorithms, 3.1.3 Searching algorithms, 3.1.4 Sorting algorithms.
- 3.2 Programming: 3.2.1 Data types, 3.2.2 Programming concepts, 3.2.3 Arithmetic operations, 3.2.4 Relational operations, 3.2.5 Boolean operations, 3.2.6 Data structures, 3.2.7 Input/output, 3.2.8 String handling, 3.2.9 Random number generation, 3.2.10 Structured programming and subroutines, 3.2.11 Robust and secure programming.
- This note matches AQA GCSE Computer Science 8525 specification version 1.5 (November 2026) for exams from summer 2027. Confirm your programming language entry and any specification updates with your teacher.
