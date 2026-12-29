**Specification:** AQA A-Level Computer Science 7517 — 4.4.1 Abstraction and automation.

## 1. Key facts

**Abstraction** removes unnecessary detail so that a problem can be represented and solved using a simpler model. A good abstraction keeps the information relevant to the task and hides everything else. **Information hiding** deliberately prevents other parts of a system from depending on internal details that may change.

## 2. Types of abstraction

- **Procedural abstraction:** a subroutine is used by its name, parameters and return value; the algorithm inside is hidden. For example, sort(list) hides whether merge sort or bubble sort is used.
- **Functional abstraction:** a function is treated as a mapping from inputs to outputs; the implementation is hidden.
- **Data abstraction:** a data structure is used through its operations, such as a queue's enqueue and dequeue, without exposing its array or linked-list implementation.
- **Problem abstraction / reduction:** strip away detail to reveal the underlying problem, or transform a problem into a known problem. Finding the shortest route on a map can be reduced to a shortest-path problem on a weighted graph.
- **Decomposition:** break a large problem into smaller sub-problems that can be solved separately.
- **Composition:** combine smaller solutions or components into a complete system.
- **Automation:** use a computer system to carry out a repeated process without human intervention, for example an automated backup or a algorithm running over sensor data.

## 3. Worked example

A hospital appointment system can be decomposed into patient registration, appointment booking, reminders and reporting. Each part exposes an interface, such as bookAppointment(patientID, time), while hiding its database tables. An abstraction of a patient as a record with ID, name and contact details hides dozens of other attributes. Automation runs the reminder job every morning without a person sending each message.

## 4. Exam tips

- Link each abstraction to a benefit: less complexity, easier reuse, less coupling or safer changes.
- Give a concrete example from the scenario in the question.
- Do not confuse decomposition (splitting work) with abstraction (removing detail).

## 5. Common mistakes

- Saying abstraction means hiding all data; it hides irrelevant detail, not relevant detail.
- Confusing composition (combining parts) with decomposition (breaking down).
- Treating automation as simply using a computer; explain what process runs automatically.

## 6. Specification link

AQA 7517, 4.4.1 Abstraction and automation (4.4.1.1–4.4.1.11): problem-solving, abstraction, information hiding, procedural, functional and data abstraction, problem reduction, decomposition, composition and automation.
