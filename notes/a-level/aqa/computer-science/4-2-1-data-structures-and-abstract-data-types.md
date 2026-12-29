**Specification:** AQA A-Level Computer Science 7517 — 4.2.1 Data structures and abstract data types.

## 1. Key facts

A **data structure** is a particular way of organising related data in memory so that operations on it are efficient. A **data type** says what values are allowed; a data structure adds a layout and operations.

- A **1D array** stores elements of the same type under one identifier, accessed by index.
- A **2D array** stores elements in rows and columns, accessed by two indices.
- A **record** groups fields of different types; each field has a name and type.
- A **file** stores persistent records or data on secondary storage.

## 2. Abstract data types

An **abstract data type (ADT)** is defined by the operations it supports and their behaviour, not by its implementation. A queue is an ADT with enqueue and dequeue; it can be implemented using an array or a linked list. Abstracting the implementation lets a programmer change it without changing code that uses the ADT.

Other structures such as stacks, queues, graphs, trees, hash tables, dictionaries and vectors are introduced in the following sections. Each has operations and costs that suit particular problems.

## 3. Worked example

A school stores 30 students. A 2D array students[30][5] could hold marks for five subjects. A record could instead use fields: StudentID (string), Name (string), Year (integer), Mark1 (integer) and so on. An array of records groups all data about one student and makes the program easier to read. If another subject must be added, an array of records with a marks array field is easier to extend than changing five columns.

## 4. Exam tips

- Say why a structure is suitable: type safety, fixed-size access, ease of searching or grouping related fields.
- Distinguish static (fixed size at compile time) from dynamic (size can change while running) structures.
- Describe ADTs by their operations and behaviour.

## 5. Common mistakes

- Thinking an array can store values of different types.
- Confusing a record (one set of fields) with an array of records (many sets).
- Saying an ADT must be implemented in one fixed way.

## 6. Specification link

AQA 7517, 4.2.1 Data structures and abstract data types (4.2.1.1–4.2.1.4): arrays, multi-dimensional arrays, fields, records and files, and the meaning of an abstract data type.
