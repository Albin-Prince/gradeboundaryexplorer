**Specification:** AQA A-Level Computer Science 7517 — 4.3.5 Sorting algorithms.

## 1. Key facts

Sorting arranges items in order so that searching and processing are easier. AQA requires **bubble sort** and **merge sort**, including tracing and time-complexity analysis.

- **Bubble sort** compares adjacent items and swaps them if they are in the wrong order. Each pass moves the largest remaining item to the end of the unsorted part. The list is sorted when a complete pass makes no swaps. Time complexity is **O(n²)** in the average and worst case, with O(n) best case if the no-swap flag is used on sorted data. It is in-place and simple but inefficient for large lists.
- **Merge sort** uses **divide and conquer**. Split the list repeatedly into halves until each sublist has one item, then merge pairs of sorted sublists by repeatedly taking the smaller front item. Time complexity is **O(n log n)** in all cases, with O(n) extra space.

## 2. Worked example

Bubble sort [5, 1, 4, 2]. Pass 1: compare 5 and 1, swap → [1, 5, 4, 2]; compare 5 and 4, swap → [1, 4, 5, 2]; compare 5 and 2, swap → [1, 4, 2, 5]. Pass 2: compare 1 and 4, no swap; compare 4 and 2, swap → [1, 2, 4, 5]; compare 4 and 5, no swap. Pass 3 makes no swaps, so sorted.

Merge sort [5, 1, 4, 2]: split into [5, 1] and [4, 2]; split into [5], [1], [4], [2]. Merge [5] and [1] → [1, 5]; merge [4] and [2] → [2, 4]; merge [1, 5] and [2, 4] → [1, 2, 4, 5].

## 3. Exam tips and common mistakes

Show every pass or merge stage clearly. For bubble sort, stop after a pass with no swaps. Compare merge sort's guaranteed O(n log n) with bubble sort's O(n²), and mention merge sort's extra memory. Common mistakes are swapping in the wrong direction, forgetting the final merge, or claiming merge sort is in-place.

## 4. Specification link

AQA 7517, 4.3.5 Sorting algorithms (4.3.5.1–4.3.5.2): bubble sort, merge sort, divide and conquer, traces and time complexity.
