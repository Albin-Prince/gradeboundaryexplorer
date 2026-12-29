**Specification:** AQA A-Level Computer Science 7517 — 4.4.2 Regular languages.

## 1. Finite state machines

A **finite state machine (FSM)** has a finite set of states, transitions between states triggered by inputs, a start state and one or more accepting states. With no output, an FSM accepts or rejects an input string. A **Mealy machine** produces an output on each transition, so outputs depend on the current state and the input. FSMs can be drawn as state transition diagrams or written as state transition tables. Every state must define a transition for each possible input where the machine is required to be complete.

## 2. Sets and regular expressions

A set is an unordered collection of distinct values. Set notation includes membership (∈), subset (⊆), proper subset (⊂), union (∪), intersection (∩), set difference (\), empty set {} or ∅, and cardinality |A|. A set comprehension describes a set by a rule, for example {x | x ∈ ℕ and x > 5}. A Cartesian product A × B is the set of ordered pairs (a, b).

A **regular expression (regex)** is a shorthand for a set of strings. Metacharacters include * (0 or more repetitions), + (1 or more repetitions), ? (0 or 1), | (alternation) and parentheses for grouping. For example, a(a|b)* describes a followed by any number of a's or b's: a, aa, ab, aaa, aab, aba, and so on.

## 3. Regular languages

A **regular language** is a language that can be represented by a regular expression or accepted by a finite state machine. Regular expressions and FSMs are equivalent ways of defining the same class of language. To convert an FSM to a regex, combine paths, loops and alternative branches; to build an FSM from a regex, create states for each part and loop for repetition.

## 4. Worked example

Build an FSM over {0, 1} that accepts binary strings ending in 1. States: S0 (start, not yet ended in 1), S1 (last symbol was 1, accepting). Transitions: S0 --0--> S0, S0 --1--> S1, S1 --0--> S0, S1 --1--> S1. The regex (0|1)*1 matches the same language.

## 5. Exam tips and common mistakes

Always mark the start state and accepting state(s). Remember that a Mealy machine's output is written on the arrow. Test candidate strings, including the empty string and edge cases. A common mistake is treating * as one or more instead of zero or more, or confusing union and intersection.

## 6. Specification link

AQA 7517, 4.4.2 Regular languages (4.4.2.1–4.4.2.4): FSMs with and without output, sets, regular expressions, regular languages and the equivalence between regular expressions and FSMs.
