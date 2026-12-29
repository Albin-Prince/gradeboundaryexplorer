**Specification:** OCR A-Level Computer Science H446 — 2.1.1 Thinking abstractly (Component 02, Algorithms and programming).

## 1. What abstraction is

**Abstraction** is the process of removing unnecessary detail and keeping only the features needed to solve a problem. It produces a simplified model of reality. The **nature** of abstraction is to represent a complex system at a chosen level of detail; the **need** for abstraction is to make problems manageable, reduce complexity and allow reasoning or computation.

There are different forms: data abstraction (keeping relevant attributes, such as a customer's name and balance but not their eye colour), procedural abstraction (using a function without knowing its internal steps), and control abstraction (using loops or conditionals without low-level jumps). Maps, class diagrams, database schemas and network models are all abstractions.

## 2. Abstraction versus reality

Every abstraction omits details, so it must be fit for purpose. A London Underground map shows stations and connections clearly, but it is not to scale and does not show streets, so it is unsuitable for calculating walking distance. A simulation of traffic might ignore vehicle colour and aerodynamic drag, but it must include road layout, speed and junctions to give useful predictions. The difference between an abstraction and reality is the set of omitted details and the assumptions made.

## 3. Devising an abstract model

Follow these steps:

1. Identify the purpose of the model and the questions it must answer.
2. Decide which entities, attributes and relationships are relevant.
3. Choose representations (tables, variables, nodes, rules).
4. State assumptions and constraints.
5. Validate the model by checking that it produces sensible results and note its limitations.

**Worked example:** A library wants to model borrowing. Relevant entities: `Book` (ISBN, title, copy ID) and `Loan` (copy ID, borrower ID, due date, returned). Irrelevant for this purpose: book cover colour or borrower's address. The model can answer "which books are overdue?" without storing every detail of the books.

## 4. Why abstraction matters in programming

Abstraction supports **decomposition** and **reuse**: a `sort()` function hides its algorithm, so callers can use it without understanding each comparison. Abstract data types define operations (push, pop) independently of implementation (array or linked list). Object-oriented classes abstract attributes and behaviour. Good abstractions reduce bugs, make programs easier to test and let teams work on parts separately.

## 5. Exam tips and common mistakes

- Do not describe abstraction as simply "ignoring details". Say which details are removed and why they are irrelevant to the purpose.
- Distinguish abstraction from decomposition: abstraction simplifies a concept; decomposition breaks a problem into parts.
- Always mention the purpose and possible limitations of a model.
- An abstraction can be useful for one task and unsuitable for another.

## 6. Specification link

OCR A-Level Computer Science H446, 2.1.1 Thinking abstractly.
