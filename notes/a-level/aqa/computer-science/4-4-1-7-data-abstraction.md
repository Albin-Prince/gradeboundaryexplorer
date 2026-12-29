**Specification:** AQA A-Level Computer Science 7517 — 4.4.1.7 Data abstraction.

## 1. Specification content

Know that details of how data are actually represented are hidden, allowing new kinds of data objects to be constructed from previously defined types of data objects. Data abstraction is a methodology that enables us to isolate how a compound data object is used from the details of how it is constructed. For example, a stack could be implemented as an array and a pointer for top of stack.

## 2. Detail and application

- **Abstraction** removes unnecessary detail so that a problem can be represented and solved using a simpler model. A good abstraction keeps the information relevant to the task and hides everything else. **Information hiding** deliberately…
- **Applied example:** A hospital appointment system can be decomposed into patient registration, appointment booking, reminders and reporting. Each part exposes an interface, such as bookAppointment(patientID, time), while hiding its database tables. An abstraction of a patient…

## 3. Exam tip and common mistake

- **Exam tip:** Link each abstraction to a benefit: less complexity, easier reuse, less coupling or safer changes.
- **Common mistake:** Saying abstraction means hiding all data; it hides irrelevant detail, not relevant detail.

## 4. Specification link

AQA A-Level Computer Science 7517, 4.4.1.7 Data abstraction.