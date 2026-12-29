**Specification:** AQA A-Level Computer Science 7517 — 4.4.2.1 Finite state machines (FSMs) with and without output.

## 1. Specification content

Be able to draw and interpret simple state transition diagrams and state transition tables for FSMs with no output and with output (Mealy machines only).

## 2. Detail and application

- **Applied example:** Build an FSM over {0, 1} that accepts binary strings ending in 1. States: S0 (start, not yet ended in 1), S1 (last symbol was 1, accepting). Transitions: S0 --0--> S0, S0 --1--> S1,…

## 3. Exam tip and common mistake

- **Exam tip:** Always mark the start state and accepting state(s). Remember that a Mealy machine's output is written on the arrow. Test candidate strings, including the empty string and edge cases. A common mistake is treating * as one or more instead of zero or more, or confusing union and intersection.
- **Common mistake:** Do not mix up related terms such as abstraction, decomposition and information hiding.

## 4. Specification link

AQA A-Level Computer Science 7517, 4.4.2.1 Finite state machines (FSMs) with and without output.