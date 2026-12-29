**Specification:** OCR A-Level Computer Science H446 — 3.1.4 Specify the proposed solution (Component 03 or 04, Programming project).

## 1. Solution requirements

The specification states what the solution must do and the conditions under which it must work. It should cover:

- **Functional requirements:** what the system must do, for example "A coach can record attendance for a member at an event", "An administrator can add or archive a member", "The system calculates attendance percentage to one decimal place".
- **Non-functional requirements:** usability, performance, reliability, security, maintainability and compatibility, for example "A register for 30 members can be submitted in under two minutes on a tablet", "Only logged-in staff can view personal data", "The system works in current Chrome, Edge and Safari".
- **Hardware and software configuration:** minimum device, screen size, browser or operating system, database, hosting and any libraries. Justify these choices against the stakeholders' environment and budget. If the system is offline-first on a tablet, say so and explain why.
- **Data requirements:** what data is stored, types, validation rules, relationships and retention.
- **Constraints and assumptions:** time available, data protection, licensing, no budget for paid services.

## 2. Measurable success criteria

Success criteria must be testable. Write each as a concrete statement with a condition and a measurable outcome. For example:

1. The system stores at least 250 members and 100 events without data loss.
2. A coach can record attendance for 30 members in under 2 minutes.
3. The system rejects an unknown member ID and displays a clear error message.
4. Attendance percentage is calculated correctly for 0 to 100% of sessions, including a member with no sessions.
5. Only an administrator can edit member records; a standard coach cannot.
6. The overdue report lists all items older than 14 days and can be exported as CSV.
7. All pages meet a minimum display width of 360 px without horizontal scrolling.

Avoid vague criteria such as "the system is easy to use" or "the system is fast". If usability matters, define how it will be measured, such as a task completion time or a user rating from a short questionnaire.

## 3. Traceability and scope control

A good specification connects requirements to stakeholders and to later tests. Give each requirement an ID (for example `FR1`, `NFR2`, `SC3`) so the design, development and evaluation sections can reference it. Prioritise requirements into **must have**, **should have** and **could have**. This protects the project from scope creep: if time is short, the essential requirements are completed and tested first.

## 4. Worked example

For a revision planner: FR1 students create tasks with subject, due date and estimated minutes; FR2 the planner spreads tasks across available study slots; FR3 students tick completed tasks; NFR1 works on a 360 px phone screen; NFR2 saves data between sessions. Hardware/software: responsive web app using a browser and cloud database, because students use mixed devices. Success criteria: SC1 a task with a due date appears in the correct week; SC2 a task worth 120 minutes is split into at most 60-minute sessions; SC3 refreshing the page keeps saved tasks; SC4 invalid dates are rejected. Scope excludes teacher accounts in version 1.

## 5. Exam tips and common mistakes

- Every success criterion must be measurable and traceable to a requirement.
- Include the environment (hardware/software), not only features.
- Do not write "the system will be secure"; say how access control or hashing is tested.
- Keep the scope realistic; acknowledge excluded features explicitly.

## 6. Specification link

OCR A-Level Computer Science H446, 3.1.4 Specify the proposed solution (Programming project).
