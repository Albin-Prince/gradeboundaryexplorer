**Specification:** AQA A-Level Computer Science 7517 — 4.4.1.6 Functional abstraction.

## 1. Specification content

Know that for functional abstraction the particular computation method is hidden. The result of a procedural abstraction is a procedure, not a function. To get a function requires yet another abstraction, which disregards the particular computation method. This is functional abstraction.

## 2. Detail and application

- **Abstraction** removes unnecessary detail so that a problem can be represented and solved using a simpler model. A good abstraction keeps the information relevant to the task and hides everything else. **Information hiding** deliberately…
- **Applied example:** A hospital appointment system can be decomposed into patient registration, appointment booking, reminders and reporting. Each part exposes an interface, such as bookAppointment(patientID, time), while hiding its database tables. An abstraction of a patient…

## 3. Exam tip and common mistake

- **Exam tip:** Link each abstraction to a benefit: less complexity, easier reuse, less coupling or safer changes.
- **Common mistake:** Saying abstraction means hiding all data; it hides irrelevant detail, not relevant detail.

## 4. Specification link

AQA A-Level Computer Science 7517, 4.4.1.6 Functional abstraction.