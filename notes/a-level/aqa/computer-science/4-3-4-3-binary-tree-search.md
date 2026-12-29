**Specification:** AQA A-Level Computer Science 7517 — 4.3.4.3 Binary tree search.

## 1. Specification content

Be able to trace and analyse the time complexity of the binary tree search algorithm. Time complexity is O(log n).

## 2. Detail and application

- Searching means finding whether an item is present in a collection and, usually, where it is. The three algorithms in the specification are **linear search**, **binary search** and **binary tree search**.
- **Binary tree search** compares the target with the root of a binary search tree, moves left if smaller or right if larger, and stops when found or a null child is reached. Average balanced…
- **Binary search** works only on a **sorted** array. Compare the target with the middle item; if it differs, discard the half that cannot contain the target and repeat until found or the range is…

## 3. Exam tip and common mistake

- **Exam tip:** Explain why binary search requires sorted data and why a linked list is unsuitable: there is no O(1) access to the middle item.
- **Common mistake:** Claiming binary tree search is always O(log n).

## 4. Specification link

AQA A-Level Computer Science 7517, 4.3.4.3 Binary tree search.