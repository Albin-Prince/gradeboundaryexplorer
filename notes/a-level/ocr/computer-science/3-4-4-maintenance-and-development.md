**Specification:** OCR A-Level Computer Science H446 — 3.4.4 Maintenance and development (Component 03 or 04, Programming project).

## 1. Maintainability

The evaluation must discuss the **maintainability** of the solution: how easy it is for someone else (or you in six months) to understand, fix and extend. Evidence should be concrete, not just "the code is commented".

Discuss:

- **Structure and readability:** meaningful names for variables, functions, classes and tables; small functions with one responsibility; consistent indentation and formatting; low coupling and high cohesion.
- **Comments and documentation:** comments explaining why a decision was made, not restating the code; a README with setup, database schema, environment variables and how to run tests; API or module documentation where relevant.
- **Version control:** regular commits with clear messages; branches or tags for iterations; ability to trace changes.
- **Testing:** unit tests for calculations and validation, regression checklist, sample test data; automated tests that can be re-run after changes.
- **Configuration and security:** secrets kept out of source code; dependencies pinned and documented; database migrations recorded; backups described.
- **Limitations honestly stated:** for example, a monolithic function, duplicated validation or missing automated tests, with an explanation of what would be improved.

## 2. Examples of maintainability evidence

Annotated code snippets can show modular functions and comments. For example, a `calculateAttendance` function with a docstring stating parameters, return value and the zero-session rule; a database schema diagram; a commit history screenshot; test output. Explain the impact: "Splitting attendance calculation into a pure function allowed it to be unit-tested with five boundary cases and reused by both the member report and event report."

If code has weaknesses, say so: "The export module still contains raw SQL in the route handler; this should be moved to the data layer to make the database easier to change." This demonstrates critical awareness.

## 3. Potential further development

Discuss realistic future improvements, prioritised by value and effort:

- adding features excluded from version 1, such as parent notifications, offline sync, multi-club support or role customisation;
- performance improvements for larger data sets, such as indexes, pagination or caching;
- accessibility improvements, such as full screen-reader testing and keyboard shortcuts;
- security enhancements, such as two-factor authentication, audit logging and rate limiting;
- platform expansion, such as a mobile app or integration with an existing management information system;
- analytics, such as trend charts for attendance over time.

For each, explain the benefit, the likely effort and any risks. For example: "Adding automated email reminders would reduce missed sessions; it requires an email service, consent checks and a scheduled job, and introduces personal-data handling risks."

## 4. Worked conclusion

"Overall, the solution is maintainable for a single developer: modules are separated, the schema is documented and 18 unit tests cover validation and attendance calculations. The main weaknesses are raw SQL in two route handlers and no automated end-to-end tests. The highest-value next step is PDF export for reports, followed by a data layer refactor; both can be added without changing the database schema."

## 5. Exam tips and common mistakes

- Discuss maintainability with evidence from your own project; generic textbook lists earn little.
- Suggest further development that follows logically from the limitations and evaluation.
- Prioritise improvements and mention effort or risk, rather than listing wishes.
- Do not claim tests or documentation exist unless they are included in the project evidence.

## 6. Specification link

OCR A-Level Computer Science H446, 3.4.4 Maintenance and development (Programming project).
