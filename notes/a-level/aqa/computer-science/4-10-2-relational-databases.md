**Specification:** AQA A-Level Computer Science 7517 — 4.10.2 Relational databases.

## 1. Key facts

A **relational database** stores data in **relations** (tables). Each relation has a fixed set of **attributes** (columns) and contains **tuples** (rows/records). A relation has no duplicate rows and each cell holds one atomic value. Tables are linked by shared keys rather than by physical pointers.

- **Attribute:** a named column representing one property of an entity.
- **Primary key:** an attribute or minimal set of attributes that uniquely identifies each tuple in a relation. It cannot be null and should be unique and stable. Examples: StudentID, ISBN, or a composite key (StudentID, CourseID).
- **Composite primary key:** a primary key made from two or more attributes, used when no single attribute is unique (for example, the Enrolment table's StudentID + CourseID).
- **Foreign key:** an attribute in one relation that refers to the primary key of another relation (or the same relation). It creates a link and enforces referential integrity: a foreign key value must match an existing primary key value or be null if permitted.

## 2. Example

Student (StudentID PK, FirstName, LastName, TutorID FK)
Tutor (TutorID PK, TutorName, Room)
Course (CourseID PK, Title)
Enrolment (StudentID PK, CourseID PK, EnrolDate, Grade)

In Enrolment, StudentID and CourseID together form a **composite primary key** and each is also a **foreign key** referencing Student and Course. Student.TutorID is a foreign key referencing Tutor.TutorID. A query can join Student and Tutor on TutorID.

## 3. Referential integrity and joins

Referential integrity prevents orphan records: you cannot delete a Tutor who still has students unless the foreign key is set to null or the related students are updated/deleted according to the constraint. A **join** combines rows from two relations where a key matches, for example SELECT Student.FirstName, Tutor.TutorName FROM Student JOIN Tutor ON Student.TutorID = Tutor.TutorID.

## 4. Exam tips and common mistakes

- Do not confuse primary key (uniquely identifies rows in its own table) with foreign key (links to another table).
- A composite key needs every attribute in the key to be necessary for uniqueness.
- Foreign keys may repeat across rows; primary keys cannot.
- Draw tables with PK and FK labels clearly.

## 5. Specification link

AQA 7517, 4.10.2 Relational databases: relations and tuples, attribute, primary key, composite primary key, foreign key and referential integrity.
