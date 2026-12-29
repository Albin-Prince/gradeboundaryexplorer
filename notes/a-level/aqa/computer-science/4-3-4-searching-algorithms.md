**Specification:** AQA A-Level Computer Science 7517 — 4.3.4 Searching algorithms.

## 1. Key facts

Searching means finding whether an item is present in a collection and, usually, where it is. The three algorithms in the specification are **linear search**, **binary search** and **binary tree search**.

- **Linear search** checks items one by one from the start until the target is found or the end is reached. It works on any order, has best case O(1), average and worst case **O(n)**.
- **Binary search** works only on a **sorted** array. Compare the target with the middle item; if it differs, discard the half that cannot contain the target and repeat until found or the range is empty. Each comparison halves the remaining items, giving **O(log n)** time.
- **Binary tree search** compares the target with the root of a binary search tree, moves left if smaller or right if larger, and stops when found or a null child is reached. Average balanced time is **O(log n)**; worst case **O(n)** for a degenerate tree.

## 2. Worked example

Search for 23 in sorted array [2, 5, 8, 12, 16, 23, 38, 56, 72, 91]. Indices 0–9. Compare with index 4 (16): 23 is larger, so search indices 5–9. Compare with index 7 (56): 23 is smaller, so search indices 5–6. Compare with index 5 (23): found in three comparisons. Linear search would compare 6 items.

For a binary search tree containing root 20, left 10, right 30, left-of-10 5 and right-of-10 15, searching for 15 visits 20, then 10, then 15.

## 3. Exam tips

- State the mid index calculation: mid = (low + high) DIV 2, using integer division.
- For binary search, show low, high and mid after each comparison.
- Explain why binary search requires sorted data and why a linked list is unsuitable: there is no O(1) access to the middle item.

## 4. Common mistakes

- Applying binary search to unsorted data.
- Updating low or high to mid rather than mid + 1 or mid - 1, causing an infinite loop.
- Claiming binary tree search is always O(log n).

## 5. Specification link

AQA 7517, 4.3.4 Searching algorithms (4.3.4.1–4.3.4.3): linear search, binary search and binary tree search with time-complexity analysis.
