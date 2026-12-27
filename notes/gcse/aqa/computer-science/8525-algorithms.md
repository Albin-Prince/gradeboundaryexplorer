**Specification:** AQA GCSE Computer Science 8525 · **Topic:** Algorithms and Computational Thinking

Algorithms are the plans that programs follow. In Paper 1 you must explain how standard algorithms work, trace them accurately, compare their efficiency and write algorithms of your own. You do not need formal big-O notation, but you must be able to say why one algorithm does less work than another.

## 1. At a glance

| Item | Detail |
| --- | --- |
| Section | 3.1 Fundamentals of algorithms: 3.1.1 Representing algorithms, 3.1.2 Efficiency of algorithms, 3.1.3 Searching algorithms, 3.1.4 Sorting algorithms |
| Exam | Paper 1: Computational Thinking and Programming Skills (2 hours, 90 marks, 50%) |
| Typical questions | Define or explain terms, complete a trace table, write or complete pseudocode, draw a flowchart, compare two algorithms, describe each step of a search or sort |
| Assessment objective | Mostly AO2 application and AO3 analysis and problem solving, with some AO1 recall |
| Code in notes | Written in Python 3; in the exam answer in the form the question asks for (pseudocode, program code or flowchart) |

## 2. What you need to know

### Computational thinking

- **Algorithm:** a sequence of steps that can be followed to complete a task. An algorithm is not the same as a program: a program is an implementation of an algorithm in a programming language.
- **Decomposition:** break a large problem into smaller sub-problems, each of which can be solved (and possibly decomposed further).
- **Abstraction:** remove unnecessary detail so you focus only on the features needed to solve the problem.
- **Inputs, processing and outputs:** state what data enters the algorithm, what is done with it, and what result is produced.
- **Trace table:** a table with one column for each variable and output. Each row records the values after one step or one pass through a loop.

### Representing algorithms

Pseudocode is a language-independent, structured way to show an algorithm. Flowcharts use standard symbols: an oval for start and end, a parallelogram for input or output, a rectangle for a process, a diamond for a decision, and arrows to show the order of steps. An exam question that says "use the pseudocode given" expects the AQA style; if it asks for a pseudocode answer of your own, any clear, structured notation is acceptable.

![Flowchart for binary search on a sorted list](images/aqa/computer-science/8525-binary-search-flowchart.png)

### Efficiency of algorithms

Efficiency here means how much time an algorithm takes as the amount of data grows. The same problem can often be solved by several algorithms. A linear search on a list of one million items may check all one million items, while a binary search on the same sorted list checks about 20 items. Fewer comparisons and steps mean the algorithm is more time-efficient.

### Searching algorithms

**Linear search** checks each item in order until it finds the target or reaches the end.

```python
def linear_search(items, target):
    for index in range(len(items)):
        if items[index] == target:
            return index
    return -1
```

- Works on any list, whether sorted or unsorted.
- In the best case the target is first, so it makes 1 comparison.
- In the worst case the target is last or absent, so it makes n comparisons for n items.

**Binary search** works only on a sorted list. It checks the middle item, then discards the half that cannot contain the target.

```python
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
```

Each comparison halves the remaining items. This makes binary search much faster on large sorted lists, but the list must be sorted first (which costs time) and the algorithm is more complex to write.

### Sorting algorithms

**Bubble sort** compares adjacent pairs and swaps them if they are in the wrong order. Each pass moves the largest remaining item to the end. It repeats until a pass makes no swaps. For the list `[5, 2, 9, 1]`:

| Pass | Comparisons and swaps | List after pass |
| --- | --- | --- |
| 1 | 5 and 2 swap; 5 and 9 no swap; 9 and 1 swap | 2, 5, 1, 9 |
| 2 | 2 and 5 no swap; 5 and 1 swap; 9 already fixed | 2, 1, 5, 9 |
| 3 | 2 and 1 swap; 5 already fixed | 1, 2, 5, 9 |
| 4 | No swaps, so stop | 1, 2, 5, 9 |

```python
def bubble_sort(items):
    n = len(items)
    for end in range(n - 1, 0, -1):
        swapped = False
        for i in range(end):
            if items[i] > items[i + 1]:
                items[i], items[i + 1] = items[i + 1], items[i]
                swapped = True
        if not swapped:
            break
    return items
```

**Merge sort** is a divide-and-conquer algorithm. Split the list in half repeatedly until each part has one item. Then merge pairs of sorted lists by repeatedly taking the smaller front item. For `[5, 2, 9, 1]`, split into `[5, 2]` and `[9, 1]`; split again into single items; merge to get `[2, 5]` and `[1, 9]`; merge those to get `[1, 2, 5, 9]`.

### Comparing algorithms

| Pair | Advantage | Disadvantage |
| --- | --- | --- |
| Linear vs binary search | Linear search is simple and works on unsorted data; binary search is much faster on large sorted data | Binary search needs sorted data and more complex code; linear search slows badly on large lists |
| Bubble vs merge sort | Bubble sort is simple, uses little extra memory and can stop early on nearly sorted data; merge sort is much faster on large or badly ordered lists | Bubble sort is slow on large lists; merge sort uses extra memory for the split lists and code is longer |

## 3. What the examiner wants

The examiner wants you to explain the mechanics of each algorithm, not just name it. "Binary search halves the list" is not enough: state that you check the middle item, compare it with the target, then keep the half that could contain the target and repeat. For trace tables, show the exact value of each variable after every change. For comparisons, give a reason linked to the number of comparisons, sorted data requirement, memory use or complexity.

## 4. Mark scheme in plain words

- **Define or explain a term:** one mark for a clear, complete definition; two marks where the answer needs a point plus a reason or example.
- **Describe an algorithm:** marks are given for each correct step in order, including the stopping condition. Missing the stopping condition or the sorted-data requirement loses a mark.
- **Trace table:** one mark per correct row or final value. Carry out every iteration; do not skip a loop just because the result seems obvious.
- **Write an algorithm:** marks for structure, loops, comparisons, correct updates and correct output or return. A clear solution in the required form can earn full marks even if it differs from the example.
- **Compare algorithms:** name the criterion (number of comparisons, need for sorted data, memory) and explain the difference. Vague answers such as "binary search is better" earn no credit.

## 5. Worked example

**Question (4 marks):** The sorted list `[3, 7, 11, 15, 18, 22, 27, 30]` is searched for the value `22` using binary search. Describe each step of the search and state how many comparisons are made. [4 marks]

**Model answer:** In the first step, find the middle item. The list has 8 items, so the middle is the item at index 3 or 4, giving `15`. Compare `15` with `22`: `22` is greater, so discard `[3, 7, 11, 15]`. The remaining list is `[18, 22, 27, 30]`. Its middle item is `22` (or `27` if choosing the upper middle). Comparing `22` with the target finds the value. This takes 2 comparisons if `22` is chosen as the middle, or 3 comparisons if `27` is chosen first and the left half is kept. Either valid midpoint choice is accepted.

## 6. Exam tips

1. Write the midpoint calculation as `(first + last) // 2` using indices; do not guess the middle by eye on longer lists.
2. In a binary search question, show the remaining list after each comparison. That makes the halving clear to the examiner.
3. For bubble sort, show the list after each pass and state that a pass with no swaps means the list is sorted.
4. Use the exact command word. "Describe" means step-by-step mechanics; "compare" means advantages and disadvantages; "complete" means fill the gaps rather than rewriting everything.
5. In trace tables, update only the variables that change at that step and carry all other values forward.
6. When explaining efficiency, talk about the number of comparisons or steps as the list grows, not "fast" or "slow" on its own.
7. Remember that binary search requires sorted data. Many marks are lost by forgetting this condition.

## 7. Common mistakes

- **Forgetting binary search needs sorted data.** State the requirement whenever you describe or evaluate it.
- **Not updating the low or high boundary correctly.** When the middle item is too small, set `low = mid + 1`; when it is too large, set `high = mid - 1`.
- **Infinite loops in while loops.** Make sure the condition eventually becomes false and that the variable used in the condition is updated inside the loop.
- **Skipping swaps in a bubble-sort trace.** Compare every adjacent pair shown for that pass and show the list after each pass.
- **Describing merge sort as "splitting and sorting".** You must also explain that single items are merged pairwise in sorted order.
- **Off-by-one indexing.** In Python list indexes start at 0, so the last index is `len(items) - 1`.
- **Writing Python syntax when asked for pseudocode or a flowchart.** The form of answer is part of the question.

## 8. Key terms

| Term | Simple definition |
| --- | --- |
| Algorithm | A sequence of steps that solves a task |
| Decomposition | Breaking a problem into smaller sub-problems |
| Abstraction | Removing unnecessary detail from a problem |
| Pseudocode | A structured, language-independent way of representing an algorithm |
| Trace table | A table that records variable values and outputs as an algorithm runs |
| Linear search | Searching a list by checking each item in turn until the target is found |
| Binary search | Repeatedly halving a sorted list to find a target |
| Bubble sort | Repeatedly comparing adjacent items and swapping them until the list is sorted |
| Merge sort | Splitting a list into single items, then merging them back in sorted order |
| Efficiency | How much work or time an algorithm takes as the input size grows |

## 9. Specification links

- 3.1 Fundamentals of algorithms: 3.1.1 Representing algorithms, 3.1.2 Efficiency of algorithms, 3.1.3 Searching algorithms, 3.1.4 Sorting algorithms.
- Assessed on Paper 1 (8525/1), which also draws on 3.2 Programming.
- This note matches AQA GCSE Computer Science 8525 specification version 1.5 (November 2026) for exams from summer 2027. Confirm any specification updates with your teacher.
