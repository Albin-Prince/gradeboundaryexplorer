**Specification:** AQA A-Level Computer Science 7517 — 4.10.1 Conceptual data models and entity relationship modelling.

## 1. Key facts

A **conceptual data model** is an abstract representation of the data a system needs, independent of any specific database product. It identifies **entities** (things about which data is stored, such as Student or Course), their **attributes** (properties such as StudentID, Name, DateOfBirth) and the **relationships** between entities.

An **entity description** lists the entity name followed by its attributes in brackets, with the entity identifier underlined. For example:

    Student (StudentID, FirstName, LastName, DateOfBirth)
    Course (CourseID, Title, Credits)
    Enrolment (StudentID, CourseID, EnrolDate, Grade)

## 2. Relationships and ER diagrams

Entities are connected by relationships. The main types are:

- **One-to-many (1:M):** one Course has many Students, but each Student is on one Course (or one department has many employees).
- **Many-to-many (M:N):** many Students take many Courses. This is usually resolved with a link entity (Enrolment) that has foreign keys to both and may also hold attributes of the relationship.
- **One-to-one (1:1):** one Person has one Passport.

An **entity relationship diagram (ERD)** draws entities as labelled boxes, attributes as ovals (or lists), and relationships as lines or diamonds with cardinality labels (1, M or N). Underlining identifies the entity identifier (key). Crow's foot notation is an alternative; whatever notation you use, label cardinality and participation clearly.

## 3. Worked example

A library lends copies of books to members. Entities: Member (MemberID, Name, Address) and Loan (LoanID, MemberID, CopyID, LoanDate, ReturnDate). One member can have many loans, so Member 1:M Loan. Each loan refers to exactly one member, so the MemberID foreign key belongs in Loan. If a book can have multiple authors and an author writes multiple books, the many-to-many relation between Book and Author becomes BookAuthor (BookID, AuthorID, Role).

## 4. Exam tips and common mistakes

- Read the scenario carefully to decide cardinality; "a student takes many courses, a course has many students" is many-to-many.
- A many-to-many relationship needs a link table; do not put both foreign keys as a repeating field in one table.
- Identify the primary key (attribute that uniquely identifies each instance) before drawing.
- Put the foreign key on the "many" side of a one-to-many relationship.

## 5. Specification link

AQA 7517, 4.10.1 Conceptual data models and entity relationship modelling: producing a data model for a multi-entity scenario, entity descriptions and entity relationship diagrams.
