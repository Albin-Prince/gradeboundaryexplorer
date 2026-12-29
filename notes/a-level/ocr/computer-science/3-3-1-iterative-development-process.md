**Specification:** OCR A-Level Computer Science H446 — 3.3.1 Iterative development process (Component 03 or 04, Programming project).

## 1. Iterative development and agile principles

The 25-mark development section expects annotated evidence of each stage of an iterative process, with justification for every decision. Work in short cycles: plan a small feature, design it, build a working version, test it, review feedback and refine. The specification says the project should apply agile development principles, so show how the solution evolved across versions rather than only presenting the final code.

Keep evidence at each stage: dated screenshots, version numbers or commits, short notes explaining what changed and why. For example: "Iteration 2 added search-as-you-type after usability testing showed coaches took 25 seconds to find names in a dropdown; the member list is filtered on each keystroke and tested with 250 records."

## 2. Prototypes

A **prototype** is an early working version used to test an idea or gather feedback. Prototypes can be throwaway (to explore a design) or evolutionary (refined into the final product). Provide annotated evidence: what the prototype tested, what feedback you received and what decision followed.

Examples:

- A paper or clickable mock-up tested navigation with two users before coding the interface.
- A first working version of attendance entry tested on a tablet; feedback showed buttons were too small, so the next iteration enlarged them and added confirmation.
- A prototype scheduling algorithm tested with 20 tasks; it produced overlapping sessions, so the algorithm was changed to allocate slots sequentially.

Explain why the prototype was appropriate and what changed as a result. Do not hide failed prototypes; they show evidence of evaluation and improvement.

## 3. Justifying decisions

For each significant decision, give the options considered, the reason for the choice and the impact. Decisions may concern algorithms (for example, choosing hash tables for fast member lookup), data structures, database design, libraries, interface layout, validation rules or security. Link decisions back to stakeholder needs and design requirements.

Security and data protection decisions should be visible: password hashing with salt, role-based access checks on the server, validation on both client and server, and minimal collection of personal data. If you revise a design after testing, record the evidence that prompted the change.

## 4. Worked iteration log

1. **Iteration 1:** database schema and member management. Test: add 50 sample members; validation rejects blank names. Decision: change email validation to require a domain dot after a test showed invalid addresses were accepted.
2. **Iteration 2:** attendance entry screen. Prototype tested with a coach; feedback: too many clicks. Change: event selected from a filtered list, member search added. Re-test: 30 members recorded in 75 seconds.
3. **Iteration 3:** reports. Test with zero sessions and full attendance; fix percentage calculation to avoid division by zero.
4. **Iteration 4:** security and deployment. Add server-side role checks; test that a standard coach cannot access admin routes.

## 5. Exam tips and common mistakes

- Do not just show the final code; show how it developed over time with dated evidence.
- Annotate screenshots or code snippets: explain what the evidence shows and why the decision was made.
- Include at least one design change driven by stakeholder or test feedback.
- Keep a clear link between iterations, requirements and tests.

## 6. Specification link

OCR A-Level Computer Science H446, 3.3.1 Iterative development process (Programming project).
