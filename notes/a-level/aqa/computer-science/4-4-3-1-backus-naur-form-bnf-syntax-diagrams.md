**Specification:** AQA A-Level Computer Science 7517 — 4.4.3.1 Backus-Naur Form (BNF)/syntax diagrams.

## 1. Specification content

Be able to check language syntax by referring to BNF or syntax diagrams and formulate simple production rules. Be able to explain why BNF can represent some languages that cannot be represented using regular expressions.

## 2. Detail and application

- A **context-free language** is a language that can be described by a context-free grammar. **Backus-Naur Form (BNF)** is a notation for writing such grammars. It defines a language using **production rules** of the form:
- <digit> ::= 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9
- Here <digit> and <integer> are non-terminal symbols, while 0–9 are terminal symbols. The symbol ::= means "is defined as", and | means "or". The rule for <integer> is **recursive**: an integer is a digit,…

## 3. Exam tip and common mistake

- **Exam tip:** Do not claim BNF is only used for programming languages; it describes context-free syntax generally.
- **Common mistake:** Do not mix up related terms such as abstraction, decomposition and information hiding.

## 4. Specification link

AQA A-Level Computer Science 7517, 4.4.3.1 Backus-Naur Form (BNF)/syntax diagrams.