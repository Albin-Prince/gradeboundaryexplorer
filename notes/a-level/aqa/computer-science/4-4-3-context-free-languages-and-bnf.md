**Specification:** AQA A-Level Computer Science 7517 — 4.4.3 Context-free languages.

## 1. Key facts

A **context-free language** is a language that can be described by a context-free grammar. **Backus-Naur Form (BNF)** is a notation for writing such grammars. It defines a language using **production rules** of the form:

    <digit> ::= 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9
    <integer> ::= <digit> | <digit><integer>

Here <digit> and <integer> are non-terminal symbols, while 0–9 are terminal symbols. The symbol ::= means "is defined as", and | means "or". The rule for <integer> is **recursive**: an integer is a digit, or a digit followed by an integer. This compactly generates any length of digit sequence.

## 2. Syntax diagrams

A **syntax diagram** is a graphical equivalent of a BNF production. Follow the line from left to right; branches show alternatives, and loops show repetition. For example, an integer diagram passes through a digit and can loop back to read more digits. Both BNF and syntax diagrams can be used to check whether a string is syntactically valid and to write parsers.

## 3. Why BNF is more powerful than regular expressions

Regular expressions and finite state machines have finite memory: they cannot count an arbitrary number of matched symbols. BNF can express recursively nested structures such as balanced brackets, nested IF statements, arithmetic expressions with arbitrary parentheses, and strings of the form aⁿbⁿ. A finite state machine cannot remember an unbounded count of a's to check that the same number of b's follows, so these languages are not regular; they are context-free.

## 4. Worked example

A grammar for simple expressions:

    <expr> ::= <term> | <expr> + <term>
    <term> ::= <number> | ( <expr> )
    <number> ::= <digit> | <number><digit>

Check "12 + (3 + 4)": 12 and 3 and 4 are numbers; (3 + 4) is a term and therefore an expr; so the whole string is a valid expr. The recursion allows brackets to nest to any depth.

## 5. Exam tips and common mistakes

- Distinguish terminals from non-terminals: terminals appear in the final string and non-terminals are defined by rules.
- Write recursion carefully so that it terminates.
- Do not claim BNF is only used for programming languages; it describes context-free syntax generally.
- Remember that BNF can describe some languages that regular expressions cannot.

## 6. Specification link

AQA 7517, 4.4.3 Context-free languages (4.4.3.1): checking syntax with BNF and syntax diagrams, writing production rules, and why BNF can represent languages beyond regular expressions.
