**Specification:** Pearson Edexcel GCSE (9–1) Computer Science 1CP2 · **Topic:** Algorithms and Computational Thinking

Algorithms are the heart of computer science. Examiners test whether you can break a problem down, follow an algorithm precisely, correct mistakes and judge which algorithm is better. You need to be able to read algorithms in flowcharts, pseudocode and Python, not only write them.

## 1. At a glance

| Item | Detail |
| --- | --- |
| Paper | Paper 1: Principles of Computer Science (1CP2/01) |
| Specification | Topic 1 Computational thinking: 1.1 Decomposition and abstraction, 1.2 Algorithms, 1.3 Truth tables |
| Question styles | Trace tables, complete an algorithm or flowchart, correct logic errors, compare standard algorithms, construct truth tables |
| Also useful for | Paper 2 Topic 6, where you turn algorithms into Python programs |
| Key skills | Dry-running code, counting comparisons and passes, explaining efficiency, applying AND, OR and NOT |

## 2. What you need to know

### Decomposition, abstraction and subprograms

- **Decomposition** means splitting a large problem into smaller sub-problems that are easier to solve, test and share between programmers.
- **Abstraction** means removing detail that is not needed for the problem. A map app ignores the colour of buildings because only roads, junctions and distances matter for route finding.
- **Subprograms** are named blocks of code that can be called repeatedly. They reduce repeated code, make programs easier to read and debug, and let you test one part at a time.

### How algorithms are written

An algorithm is a finite sequence of steps that solves a problem. It can be shown as a **flowchart** (start/end ovals, process rectangles, input/output parallelograms, decision diamonds), **pseudocode** (informal English-like steps) or **program code**.

All algorithms use three control structures:

- **Sequence:** steps happen in order.
- **Selection:** a condition chooses between paths (`if`, `elif`, `else`).
- **Repetition:** a block repeats. A **count-controlled** loop repeats a known number of times (`for i in range(5)`). A **condition-controlled** loop repeats until a condition changes (`while score < 10`). **Iteration** also means visiting each item in a data structure.

Algorithms use **variables** (values that can change) and **constants** (values that stay fixed, usually written in capitals).

### Operators and data structures

| Operator type | Examples | Meaning |
| --- | --- | --- |
| Arithmetic | `+`, `-`, `*`, `/`, `//`, `%`, `**` | Add, subtract, multiply, divide, integer division, modulus (remainder), power |
| Relational | `==`, `!=`, `<`, `>`, `<=`, `>=` | Compare two values and produce True or False |
| Logical | `and`, `or`, `not` | Combine or reverse Boolean conditions |

Data structures include strings (a sequence of characters), one-dimensional arrays (a single list of items), two-dimensional arrays (a list of rows, each row a list) and records (a list of fields of different types).

### Trace tables and errors

A **trace table** has one column for each variable and one column for any output. You work through the algorithm one line at a time, recording each value after it changes. Trace tables are the standard way to show dry-running, and they expose logic errors.

- **Syntax error:** the code breaks the rules of the language, such as a missing bracket or colon. The program will not run.
- **Logic error:** the program runs but gives the wrong answer, such as using `<` instead of `<=` or starting a sum at 1 instead of 0.
- **Runtime error:** the program starts but crashes during execution, such as dividing by zero or accessing an index outside a list.

### Standard algorithms

![Flowchart for binary search](images/edexcel/computer-science/1CP2-flowchart-binary-search.png)

| Algorithm | How it works | Requirements and efficiency |
| --- | --- | --- |
| Linear search | Check each item from the start until the target is found or the list ends. | Works on any list. Needs up to n comparisons for n items. Simple but slow for large lists. |
| Binary search | Check the middle item. If it is too high, discard the right half; if too low, discard the left half; repeat. | The list must be sorted. Each comparison roughly halves the remaining items, so it needs about log2(n) comparisons. |
| Bubble sort | Compare adjacent pairs and swap them if they are in the wrong order. Repeat passes until no swaps occur. | Easy to write. Needs up to n−1 passes and roughly n² comparisons for n items. Slow on large lists. |
| Merge sort | Split the list into halves, sort each half, then merge the sorted halves back together. | Faster on large lists: about n log2(n) comparisons. Uses extra memory for the temporary lists. |

Here is a Python version of binary search that returns the index of the target, or −1 if it is missing:

```python
def binary_search(numbers, target):
    low = 0
    high = len(numbers) - 1
    while low <= high:
        mid = (low + high) // 2
        if numbers[mid] == target:
            return mid
        elif numbers[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return -1

sorted_numbers = [4, 9, 15, 22, 30, 41, 57]
print(binary_search(sorted_numbers, 30))   # prints 4
```

### Truth tables

Truth tables list every possible combination of inputs and the output of a Boolean expression. For three inputs there are 2³ = 8 rows. Work out each part of the expression in its own column.

For `Q = (A AND B) OR NOT C`:

| A | B | C | A AND B | NOT C | Q |
| --- | --- | --- | --- | --- | --- |
| 0 | 0 | 0 | 0 | 1 | 1 |
| 0 | 0 | 1 | 0 | 0 | 0 |
| 0 | 1 | 0 | 0 | 1 | 1 |
| 0 | 1 | 1 | 0 | 0 | 0 |
| 1 | 0 | 0 | 0 | 1 | 1 |
| 1 | 0 | 1 | 0 | 0 | 0 |
| 1 | 1 | 0 | 1 | 1 | 1 |
| 1 | 1 | 1 | 1 | 0 | 1 |

## 3. What the examiner wants

- **Correct table entries**, not just the final answer. In a trace table, one mark is usually available for each correct row or variable value.
- **Dry-running in order.** Follow each line exactly as written, even if you think the algorithm is wrong.
- **Comparisons that use the right measure.** When comparing linear and binary search, mention that binary search needs a sorted list but fewer comparisons; when comparing bubble and merge sort, mention speed on large lists versus memory use and simplicity.
- **Accurate truth tables.** Include all input combinations and intermediate columns; use 0 for False and 1 for True consistently.
- **Error corrections that identify the fix.** State the line and the corrected code or logic. "Change the loop" is too vague; show the corrected condition.

## 4. Mark scheme in plain words

| Task | How marks are earned |
| --- | --- |
| Complete a trace table | Marks for correct values in the cells and for the final output. Follow the algorithm exactly to avoid carrying an early mistake through every row. |
| Complete an algorithm or flowchart | Marks for each correct statement, condition or symbol. Use the same notation as the question. |
| Correct a logic error | Identify the wrong line or condition and give the corrected version. Marks are for a valid correction that produces the required output. |
| Compare two algorithms | Marks for a correct comparison with a reason, such as "merge sort is faster for large lists because it uses fewer comparisons" or "linear search works on unsorted data". |
| Construct a truth table | Marks for all correct input rows and correct output/intermediate columns. |

## 5. Worked example

**Question:** The Python code below is meant to add the even numbers from 1 to 10 and print the total, but it has a logic error. Identify the error and give the corrected line. (2 marks)

```python
total = 0
for number in range(1, 11):
    if number % 2 == 1:
        total = total + number
print(total)
```

**Model answer:** The condition checks for odd numbers because `number % 2 == 1` is True when the remainder on division by 2 is 1. Change the condition to `if number % 2 == 0:`. With that correction, the loop adds 2 + 4 + 6 + 8 + 10 and prints 30.

## 6. Exam tips

- Trace tables: write the initial value of every variable before the first line and cross-check the final row against the printed output.
- For loops, remember `range(1, 11)` includes 1 and stops at 10, not 11.
- When counting comparisons in binary search on a list of 15 items, the maximum is 4 comparisons (15 → 7 → 3 → 1); show the halving if the question asks for working.
- Learn the conditions for binary search: sorted data and fast random access (in a list, indexing is direct).
- In truth tables, fill each input combination in binary counting order (000, 001, 010, 011, 100, 101, 110, 111) so you do not miss a row.
- If asked to explain why an algorithm is not fit for purpose, refer to a specific requirement such as wrong output, invalid input or too many comparisons.

## 7. Common mistakes

- **Starting a trace table without initial values.** Record `total = 0` before the loop begins.
- **Treating `%` as division.** `7 % 2` is the remainder 1; `7 // 2` is the integer quotient 3; `7 / 2` is 3.5.
- **Forgetting that binary search needs sorted data.** An unsorted list breaks the "discard half" logic.
- **Saying "binary search is always faster".** For a very small list, linear search can be as fast or faster, and sorting first costs time.
- **Confusing syntax and logic errors.** A missing colon is a syntax error; a wrong comparison that runs without crashing is a logic error.
- **Missing rows in a three-input truth table.** There must be eight rows.
- **Using AND when OR is needed.** "A number is out of range if it is less than 1 OR greater than 10", not AND.

## 8. Key terms

| Term | Simple definition |
| --- | --- |
| Decomposition | Breaking a problem into smaller parts that are easier to solve. |
| Abstraction | Ignoring irrelevant detail to focus on the important features. |
| Algorithm | A step-by-step method for solving a problem. |
| Pseudocode | An informal, English-like way to write an algorithm without strict syntax. |
| Trace table | A table used to record how variables change as an algorithm runs. |
| Linear search | Checking items one by one until the target is found. |
| Binary search | Repeatedly halving a sorted list to find a target. |
| Bubble sort | Repeatedly swapping adjacent items that are in the wrong order. |
| Merge sort | Splitting a list into halves, sorting each half and merging them. |
| Logic error | A mistake in reasoning that lets a program run but produce the wrong output. |
| Truth table | A table showing the output of a Boolean expression for every input combination. |
| Fitness for purpose | Whether an algorithm or program meets its requirements correctly. |

## 9. Specification links

- Topic 1 Computational thinking: 1.1.1 decomposition and abstraction, 1.1.2 benefits of subprograms.
- 1.2.1 algorithms in flowcharts, pseudocode and code; 1.2.2 variables, constants and data structures; 1.2.3 arithmetic, relational and logical operators; 1.2.4 output and trace tables; 1.2.5 syntax, logic and runtime errors; 1.2.6 bubble sort, merge sort, linear search and binary search; 1.2.7 fitness for purpose and efficiency.
- 1.3.1 truth tables with AND, OR and NOT for up to three inputs.
- Confirm with your teacher which flowchart symbols and pseudocode style your class uses; Pearson publishes the flowchart symbols in its specification appendix.
