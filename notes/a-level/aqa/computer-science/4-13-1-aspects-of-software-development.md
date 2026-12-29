**Specification:** AQA A-Level Computer Science 7517 — 4.13.1 Aspects of software development.

## 1. Analysis

Before solving a problem, define it clearly. **Analysis** establishes the requirements of the system and creates a data model. Requirements are gathered by interaction with the intended users, through interviews, questionnaires, observation and existing documents. A prototyping or agile approach may clarify requirements iteratively. The analysis states what the system must do, inputs, outputs, constraints and success criteria, and models the data and entities at an abstract level.

## 2. Design

**Design** specifies how the solution will be built before coding: planning data structures for the data model, designing algorithms (for example using pseudocode or flowcharts), designing a modular structure with clear interfaces, and designing the user interface. Good design separates concerns, makes modules easy to test and supports reuse. Design can be iterative: a prototype may be refined after user feedback.

## 3. Implementation

**Implementation** converts the design into data structures and code. Programmers write, debug and test code, and should be able to explain why it is correct and efficient using logical reasoning, test data and user feedback. Development may be iterative using prototyping or agile methods, focusing on the **critical path** first — the parts that block the rest of the project.

## 4. Testing

Testing checks for errors using selected test data:

- **Normal (typical) data:** ordinary valid values the system should accept.
- **Boundary data:** values at the edges of valid ranges, such as the minimum, maximum, just inside and just outside limits.
- **Erroneous data:** invalid values the system should reject or handle gracefully, such as letters in a numeric field, negative ages or blank required fields.

**Acceptance testing** asks the intended users to check that the system meets its specification in realistic use. It may also involve alpha testing within the development team and beta testing with real users.

## 5. Evaluation

**Evaluation** judges how well the completed system meets its requirements and success criteria. Criteria include correctness, robustness, usability, maintainability, efficiency, portability and security. The evaluation should compare actual results with the original specification, identify limitations and suggest improvements, using evidence from testing and user feedback.

## 6. Worked example

For a quiz application: analysis gathers teacher requirements (question types, score tracking, accessibility). Design plans a Question class, a Quiz class, a score file and modular screens. Implementation builds the critical path: load questions, run quiz, save score. Testing uses normal (four answers, one correct), boundary (no questions, 100% score, zero score) and erroneous data (blank answer, file missing). Evaluation compares the product with requirements and lists improvements such as timer and leaderboard.

## 7. Exam tips and common mistakes

- Name the stage and what happens in it; do not mix design with implementation.
- Give a specific normal, boundary and erroneous test for the scenario.
- Acceptance testing uses the intended users, not just the developer.
- Evaluation is based on evidence, not "it works".

## 8. Specification link

AQA 7517, 4.13.1 Aspects of software development (4.13.1.1–4.13.1.5): analysis, design, implementation, testing and evaluation.
