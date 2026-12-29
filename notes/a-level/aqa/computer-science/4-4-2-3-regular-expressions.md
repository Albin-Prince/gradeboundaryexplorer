**Specification:** AQA A-Level Computer Science 7517 — 4.4.2.3 Regular expressions.

## 1. Specification content

Know that a regular expression is simply a way of describing a set and that regular expressions allow particular types of languages to be described in a convenient shorthand notation. For example, the regular expression a(a|b)* generates the set of strings {a, aa, ab, aaa, aab, aba, ...}. Be able to form and use simple regular expressions for string manipulation and matching. Students should be familiar with the metacharacters: * (0 or more repetitions) + (1 or more repetitions) ? (0 or 1 repetitions, ie optional) | (alternation, ie or) ( ) to group regular…

## 2. Detail and application

- **Applied example:** Build an FSM over {0, 1} that accepts binary strings ending in 1. States: S0 (start, not yet ended in 1), S1 (last symbol was 1, accepting). Transitions: S0 --0--> S0, S0 --1--> S1,…

## 3. Exam tip and common mistake

- **Exam tip:** In a 4.4.2.3 answer, define the term precisely, then apply it to the language, machine or problem in the question.
- **Common mistake:** Do not mix up related terms such as abstraction, decomposition and information hiding.

## 4. Specification link

AQA A-Level Computer Science 7517, 4.4.2.3 Regular expressions.