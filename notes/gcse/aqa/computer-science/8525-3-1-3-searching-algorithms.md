**Specification:** AQA GCSE Computer Science 8525 — 3.1.3 Searching algorithms

## Key facts

**Linear search** checks each item in order until it finds the target or reaches the end. ```python def linear_search(items, target): for index in range(len(items)): if items[index] == target: return index return -1 ``` - Works on any list, whether sorted or unsorted. - In the best case the target is first, so it makes 1 comparison. - In the worst case the target is last or absent, so it makes n comparisons for n items. **Binary search** works only on a sorted list. It checks the middle item, then discards the half that cannot contain the target.

## Exam focus

The examiner wants you to explain the mechanics of each algorithm, not just name it.

## Specification link

This note covers AQA GCSE Computer Science 8525 area 3.1.3: Searching algorithms. Use it with the official specification and your class notes.
