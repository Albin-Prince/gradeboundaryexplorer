**Specification:** OCR GCSE (9–1) Computer Science J277 · **Topic:** Algorithms and Computational Thinking

An algorithm is a precise set of steps that turns inputs into outputs. In Paper 2 you must design, complete, correct and refine algorithms, trace them with a trace table, and recognise standard searching and sorting algorithms. This note gives you the methods for all of those skills.

## 1. At a glance

| Item | Detail |
| --- | --- |
| Where assessed | J277/02 Section A (2.1); also supports Section B programming and refining questions |
| Paper | J277/02 Computational thinking, algorithms and programming: 1 hour 30 minutes, 80 marks, 50% of the GCSE |
| Section marks | Section A: 50 marks; Section B: 30 marks |
| Key sub-topics | 2.1.1 Computational thinking, 2.1.2 Designing, creating and refining algorithms, 2.1.3 Searching and sorting algorithms |
| Question styles | Complete or correct an algorithm, write pseudocode or code, complete a trace table, identify an algorithm from code, apply an algorithm to a data set |

Algorithms can be written as pseudocode, flowcharts, OCR Exam Reference Language or a high-level language such as Python. Section A values logical structure; Section B Write and Refine questions need precise code or OCR Exam Reference Language.

## 2. What you need to know

### Computational thinking (2.1.1)
- **Abstraction:** remove details that are not needed for the problem, so you focus on the important information. For example, a map app ignores the colour of buildings and keeps roads, junctions and distances.
- **Decomposition:** break a large problem into smaller sub-problems that are easier to solve and test. Each sub-problem can become a function or procedure.
- **Algorithmic thinking:** plan the ordered steps and rules that solve each sub-problem, including inputs, processes and outputs.

### Designing algorithms (2.1.2)
Start by identifying the **inputs**, the **processes** and the **outputs**. A **structure diagram** shows the main task at the top and splits it into sub-tasks below, with lines linking each sub-task to the part it belongs to.

A flowchart uses standard shapes: an oval terminal for Start or End, a parallelogram for input or output, a rectangle for a process, a diamond for a decision, and a rectangle with double side lines for a subprogram. Arrows show the direction of flow.

Common errors to look for in algorithms and code:
- **Syntax errors:** the code breaks the rules of the language, such as a missing bracket, a misspelled keyword or a missing colon.
- **Logic errors:** the code runs but gives the wrong result, such as using the wrong comparison, forgetting to update a variable, or starting a loop at the wrong value.

To refine an algorithm, read it line by line, test it with simple data, identify the error and rewrite only the faulty part while keeping the rest working.

### Trace tables
A trace table follows an algorithm step by step. Make one column for each variable and one for any output. Use a new row whenever a variable changes or a loop repeats. Write the value of every variable, even when it has not changed, so you can see the effect of each iteration. Continue until the algorithm ends, then write the output.

Here is a short Python loop and its trace table:

```python
total = 0
for number in [4, 7, 2]:
    total = total + number
print(total)
```

| Stage | `number` | `total` | Output |
| --- | --- | --- | --- |
| Before loop | — | 0 | |
| Iteration 1 | 4 | 4 | |
| Iteration 2 | 7 | 11 | |
| Iteration 3 | 2 | 13 | |
| After loop | — | 13 | 13 |

### Searching algorithms (2.1.3)
| Algorithm | How it works | Prerequisites | Key points |
| --- | --- | --- | --- |
| Linear search | Check each item from the start until the target is found or the list ends | None; the list can be unsorted | Simple; can be slow for a long list because it may check every item |
| Binary search | Find the middle item. If it is the target, stop. If the target is larger, discard the lower half; if smaller, discard the upper half. Repeat on the remaining half | The list must be sorted | Much faster than linear search on a large sorted list; must calculate the middle index carefully |

Here are working Python versions:

```python
def linear_search(items, target):
    for index in range(len(items)):
        if items[index] == target:
            return index
    return -1

def binary_search(items, target):
    low = 0
    high = len(items) - 1
    while low <= high:
        mid = (low + high) // 2
        if items[mid] == target:
            return mid
        if items[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return -1

numbers = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91]
print(linear_search(numbers, 23))   # 5
print(binary_search(numbers, 23))   # 5
```

In Python, `//` gives integer division, so `(low + high) // 2` always gives a whole-number index. Lists are 0-indexed: the first item is at index 0.

![Flowchart of binary search on a sorted list](images/ocr/computer-science/J277-binary-search-flowchart.png)

### Sorting algorithms (2.1.3)
- **Bubble sort:** compare each pair of adjacent items. If they are in the wrong order, swap them. Repeat passes over the list. After each pass, the next largest item has "bubbled" to the end of the unsorted part. If a pass makes no swaps, the list is sorted and the algorithm can stop.
- **Insertion sort:** start with the first item as a sorted section. Take the next item and move it left past larger items until it is in the correct position. Repeat until all items are in the sorted section. It works well for small or nearly sorted lists.
- **Merge sort:** split the list into two halves, split again until each part has one item, then merge pairs of sorted parts back together in order. It uses a divide-and-conquer approach and is efficient for large lists, but needs extra space for the merging.

```python
def bubble_sort(items):
    n = len(items)
    for pass_number in range(n - 1):
        swapped = False
        for i in range(n - 1 - pass_number):
            if items[i] > items[i + 1]:
                items[i], items[i + 1] = items[i + 1], items[i]
                swapped = True
        if not swapped:
            break
    return items

print(bubble_sort([5, 2, 9, 1]))  # [1, 2, 5, 9]
```

For the exam, you do not need to memorise the code for these standard algorithms. You do need to know their main steps, any prerequisites, how to apply them to a data set and how to recognise them from given code or pseudocode.

## 3. What the examiner wants

- **Correct steps, not vague descriptions.** When asked to complete an algorithm, use the exact variable names and structures already started for you.
- **Every trace table row completed.** Show values for each variable and each iteration. Do not skip rows or leave a column blank unless it is unchanged and the mark scheme expects it repeated.
- **Systematic searching and sorting.** Apply each comparison or swap in the right order and show the list after each pass when asked.
- **Correct prerequisites.** State that binary search requires a sorted list; linear search does not.
- **Identification from code.** Be able to read pseudocode, OCR Exam Reference Language or Python and name the algorithm being used.
- **Precise answers where required.** Section A usually accepts pseudocode or flowcharts, but if a question says to answer in OCR Exam Reference Language or a high-level language, use precise code.

## 4. Mark scheme in plain words

Most algorithm questions use a **points-based mark scheme**. Marks are awarded for each correct step, for example:
- identifying the input, process or output;
- writing a correct loop or decision with the right condition;
- updating a variable correctly;
- showing the correct list after a pass;
- completing trace table rows accurately;
- stating the final output.

For trace tables, working logically helps. If an early arithmetic slip is carried through consistently, some mark schemes may still reward later method marks, but you cannot rely on this. Check every row against the code.

For algorithm-writing questions, an answer with the right structure earns more than one with extra detail in the wrong place. For example, a binary search answer must repeatedly narrow the range using `low`, `high` and `mid`; a linear search answer must check items one by one. For sorting, bubble sort swaps adjacent items, insertion sort builds a sorted section from left to right, and merge sort repeatedly splits and merges.

A high-scoring answer is accurate, complete and follows the question's data exactly. A middle-scoring answer has the right general idea but misses a step, condition or set of rows in the trace table.

## 5. Worked example

**Question:** The sorted list `[3, 9, 14, 21, 30, 37, 45]` is searched for the value `30` using binary search. Complete a trace table showing `low`, `high`, `mid` and the value at `mid` for each step. State the final result. (5 marks)

**Model answer:**

| Step | `low` | `high` | `mid = (low + high) // 2` | Value at `mid` | Action |
| --- | --- | --- | --- | --- | --- |
| 1 | 0 | 6 | 3 | 21 | 21 is less than 30, so discard the left half: `low = 4` |
| 2 | 4 | 6 | 5 | 37 | 37 is greater than 30, so discard the right half: `high = 4` |
| 3 | 4 | 4 | 4 | 30 | Match found; return index 4 |

Binary search finds `30` at index **4** after three comparisons. Index 4 is the fifth position in the list.

If a question also asks for the list after a bubble sort pass, show the whole list after each pass, not just the swapped pair. For example, a first pass on `[7, 3, 5, 2]` gives `[3, 5, 2, 7]` because 7 swaps past 3, 5 and 2 in turn.

## 6. Exam tips

- Memorise the standard flowchart symbols: oval for start/end, parallelogram for input/output, rectangle for process, diamond for decision.
- Use `//` or the word DIV for the midpoint; the midpoint must be a whole-number index.
- Always check that a list is sorted before using binary search.
- When tracing a loop, write down the value of the loop variable and any totals after every iteration.
- Practise applying bubble sort, insertion sort and merge sort to a short unsorted list such as `[5, 1, 4, 2]`.
- Count how many passes or comparisons an algorithm makes only if the question asks; do not add extra unnecessary work.
- For Section B Write and Refine questions, use precise code in Python or OCR Exam Reference Language, not plain English.

## 7. Common mistakes

- **Using binary search on an unsorted list.** The search can discard the half containing the target. Sort the list first or state that binary search cannot be used.
- **Rounding the midpoint wrongly.** Use integer division: `(low + high) // 2`. With indices 0 and 6, the midpoint is 3.
- **Forgetting to update `low` or `high`.** The loop may never end, or it may search the wrong half.
- **Leaving gaps in a trace table.** Complete every variable column for every iteration.
- **Confusing insertion sort with bubble sort.** Bubble sort swaps adjacent items; insertion sort takes the next item and inserts it into a sorted section.
- **Thinking merge sort swaps adjacent items.** Merge sort splits the list down to single items and then merges sorted parts.
- **Using `=` in a condition.** Use `==` for equality.
- **Writing only the final list after a sort when asked for each pass.** Show the list after every pass.

## 8. Key terms

| Term | Simple definition |
| --- | --- |
| Algorithm | A finite sequence of precise steps that solves a problem. |
| Abstraction | Ignoring unnecessary detail to focus on the important features of a problem. |
| Decomposition | Breaking a problem into smaller problems that are easier to solve. |
| Algorithmic thinking | Planning the ordered steps needed to solve a problem. |
| Pseudocode | A readable, language-independent way of writing an algorithm. |
| Trace table | A table that records each variable's value after each step or iteration. |
| Linear search | Checking items one by one from the start until the target is found. |
| Binary search | Repeatedly checking the middle item of a sorted list and discarding half of the remaining list. |
| Bubble sort | A sort that compares and swaps adjacent items over repeated passes. |
| Insertion sort | A sort that builds a sorted section by inserting each new item in the right place. |
| Merge sort | A divide-and-conquer sort that splits a list into single items and merges sorted halves. |
| Syntax error | A mistake in the grammar of the code that stops it running. |
| Logic error | A mistake that lets the code run but produce the wrong output. |

## 9. Specification links

This note covers **J277/02 Section A**: 2.1.1 Computational thinking, 2.1.2 Designing, creating and refining algorithms, and 2.1.3 Searching and sorting algorithms. It also supports the Design, Write, Test and Refine questions in Section B. OCR J277 has no optional units: both J277/01 and J277/02 are compulsory. Confirm your entry and any specification updates with your teacher.
