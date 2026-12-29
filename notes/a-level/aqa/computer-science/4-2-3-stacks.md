**Specification:** AQA A-Level Computer Science 7517 — 4.2.3 Stacks.

## 1. Key facts

A **stack** is a LIFO (last in, first out) data structure. The main operations are **push** (add an item to the top), **pop** (remove and return the top item), **peek** (return the top item without removing it) and checks for empty or full.

A stack can be stored in an array with a **top-of-stack pointer**, or as a linked list where insertion and deletion happen at the head. All basic operations are **O(1)**.

## 2. Detail

- **Underflow** happens when pop is called on an empty stack.
- **Overflow** happens when push is called on a full array-based stack.
- Stacks are used for the **call stack** of subroutine calls and return addresses, undo facilities, back/forward history, expression evaluation, reversing data, depth-first search and interrupt handling.
- A stack reverses the order of items pushed onto it: if 3, 7 and 5 are pushed, the first pop returns 5.

## 3. Worked example

Trace these operations on an initially empty stack:

1. push(2) → stack [2]
2. push(9) → stack [2, 9], top is 9
3. peek() returns 9, stack stays [2, 9]
4. pop() removes 9, stack is [2]
5. push(4) → stack [2, 4]

An array implementation stores items in order from index 0, with top = -1 when empty. Each push increments top, then writes data[top]. Each pop reads data[top], then decrements top. Check top = -1 before pop and top = size - 1 before push.

## 4. Exam tips

- State the top pointer value for an empty stack and after each operation.
- Explain why LIFO is needed in a call stack or undo feature.
- Mention both underflow and overflow checks in code questions.

## 5. Common mistakes

- Removing the bottom item, which is queue behaviour.
- Confusing peek with pop: peek does not change the stack.
- Forgetting to check for underflow before reading or popping.

## 6. Specification link

AQA 7517, 4.2.3 Stacks (4.2.3.1): LIFO operations, array and linked-list implementations, overflow, underflow and applications.
