**Specification:** AQA A-Level Computer Science 7517 — 4.12.3 Lists in functional programming.

## 1. Key facts

In functional programming, a **list** is represented as a **head** followed by a **tail**. The head is the first element (a single item); the tail is a list containing all remaining elements. The empty list is written []. In Haskell-like notation, the list [4, 3, 5] can be written 4:[3, 5], where 4 is the head and [3, 5] is the tail. A one-element list 7:[] has head 7 and tail [].

Lists are immutable: operations return new lists rather than modifying the original. This makes sharing and recursion safe. Many functional languages also provide syntactic sugar such as [1, 2, 3] for 1:2:3:[].

## 2. List operations

You need to describe and apply:

- **return head of list:** head([4, 3, 5]) = 4. The list must be non-empty.
- **return tail of list:** tail([4, 3, 5]) = [3, 5]. The tail is a list, not the second element.
- **test for empty list:** isEmpty([]) = true; isEmpty([4]) = false.
- **return length of list:** length([]) = 0; length([4, 3, 5]) = 3.
- **construct an empty list:** [].
- **prepend an item:** cons or (:) adds an item to the front: 1:[2, 3] = [1, 2, 3]. Prepending takes O(1) time.
- **append an item:** add an item to the end, for example [2, 3] ++ [1] = [2, 3, 1]. Appending to a singly linked list takes O(n) because the list must be traversed to the end.

## 3. Worked example

Trace a recursive function count:

    count([]) = 0
    count(x:xs) = 1 + count(xs)

For [4, 3, 5]: x = 4, xs = [3, 5], so count = 1 + count([3, 5]) = 1 + (1 + count([5])) = 1 + 1 + (1 + count([])) = 3. Each call matches the empty list or splits the head x from the tail xs. This pattern is used for length, sum, map and filter.

## 4. Exam tips and common mistakes

- Remember that tail is always a list; head is an element.
- Calling head or tail on [] is an error; check for empty first.
- Prepending is cheap; appending is linear.
- Do not confuse the empty list [] with the empty set {}.

## 5. Specification link

AQA 7517, 4.12.3 Lists in functional programming (4.12.3.1): head and tail representation, empty list, length, prepend and append operations.
