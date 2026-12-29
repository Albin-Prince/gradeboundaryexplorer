**Specification:** AQA A-Level Computer Science 7517 — 4.4.5 A model of computation.

## 1. Key facts

A **Turing machine** is a formal model of computation. AQA uses a machine with one tape that is infinite in one direction. Its components are:

- a finite set of **states** in a state transition diagram, including a start state and one or more halting states;
- a finite **alphabet** of symbols that can appear on the tape;
- an infinite **tape** divided into squares;
- a **read/write head** that senses one square, writes a symbol and moves one square left or right.

## 2. Transition rules

A transition rule has the form: in state q with symbol s on the current square, write symbol w, move head direction d (L or R or N), and enter state q'. It can be written as a transition function δ(state, symbol) = (new state, write symbol, move) or drawn as labelled edges in a state transition diagram. A **halting state** has no outgoing transitions.

## 3. Worked example

A simple Turing machine flips every 0 on the tape to 1 and stops at a blank symbol. Alphabet {0, 1, blank}. State S is the start and H is halting. Rule: in S with 0, write 1, move R, stay in S. Rule: in S with 1, write 1, move R, stay in S. Rule: in S with blank, write blank, move N, go to H. For tape 0010 followed by blanks, the machine writes 1 over each 0 and 1, moves right, and halts at the first blank after producing 1111.

## 4. Universal Turing machine and importance

A **Universal Turing machine** can simulate any other Turing machine by reading a description of that machine and its input from its tape. This is the idea of a stored-program computer. Turing machines provide a formal definition of what is computable; if a problem cannot be solved by a Turing machine, it cannot be solved by any ordinary computer. They also underpin the Halting problem and the Church–Turing thesis.

## 5. Exam tips and common mistakes

- AQA questions use a tape infinite in one direction; do not assume movement is possible in both directions without limit.
- Write a trace table with tape contents, head position, state and action at each step.
- Remember that the head can both read and write; a transition specifies all of read symbol, write symbol, move and next state.

## 6. Specification link

AQA 7517, 4.4.5 A model of computation (4.4.5.1): Turing machine structure, transition function and diagrams, hand-tracing and the Universal Turing machine.
