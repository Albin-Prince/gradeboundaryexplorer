**Specification:** AQA A-Level Computer Science 7517 — 4.2.3.1 Stacks.

## 1. Specification content

Be able to describe and apply the following operations: push pop peek or top test for empty stack test for stack full. Peek or top returns the value of the top element without removing it.

## 2. Detail and application

- Stacks are used for the **call stack** of subroutine calls and return addresses, undo facilities, back/forward history, expression evaluation, reversing data, depth-first search and interrupt handling.
- A stack can be stored in an array with a **top-of-stack pointer**, or as a linked list where insertion and deletion happen at the head. All basic operations are **O(1)**.
- A stack reverses the order of items pushed onto it: if 3, 7 and 5 are pushed, the first pop returns 5.

## 3. Exam tip and common mistake

- **Exam tip:** In a 4.2.3.1 answer, state the abstract data type, its operations and its complexity or use case.
- **Common mistake:** Do not confuse the abstract behaviour of a data structure with one particular array or pointer implementation.

## 4. Specification link

AQA A-Level Computer Science 7517, 4.2.3.1 Stacks.