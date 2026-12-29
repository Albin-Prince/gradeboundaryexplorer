**Specification:** OCR A-Level Computer Science H446 — 1.3.2 Databases (Component 01, Computer systems).

## 1. Relational databases and keys

A **flat-file database** stores all data in one file or table, which often causes repetition and inconsistency. A **relational database** splits data into related tables linked by keys.

- **Primary key:** uniquely identifies each record in a table, such as `StudentID`.
- **Foreign key:** an attribute in one table that references the primary key of another table, creating a relationship.
- **Secondary key:** a non-unique field used for searching or sorting, such as surname.
- **Entity relationship modelling:** identifies entities (for example `Student`, `Course`) and the relationships between them (one-to-many, many-to-many). A many-to-many relationship needs a junction table.

## 2. Normalisation and indexing

Normalisation removes redundancy and update anomalies:

- **First normal form (1NF):** remove repeating groups and ensure atomic values.
- **Second normal form (2NF):** remove partial dependencies on part of a composite primary key.
- **Third normal form (3NF):** remove transitive dependencies, so non-key attributes depend only on the primary key.

**Indexing** builds a separate lookup structure on a field (for example a surname index) so the database can find rows without scanning the whole table. Indexes speed up searches but use extra storage and slow down inserts and updates because the index must be maintained.

## 3. SQL and integrity

SQL queries retrieve and modify data:

```sql
SELECT Student.Name, Course.Title
FROM Student
INNER JOIN Enrolment ON Student.StudentID = Enrolment.StudentID
INNER JOIN Course ON Enrolment.CourseID = Course.CourseID
WHERE Student.Year = 13;
```

`INSERT`, `UPDATE` and `DELETE` modify rows. **Referential integrity** ensures a foreign key value matches an existing primary key (or is null), preventing orphan records. **Redundancy** (repeated data) wastes space and risks inconsistency; **record locking** prevents two transactions changing the same record at the same time.

## 4. Transactions and data exchange

A transaction is a group of operations that must succeed together. The **ACID** properties are:

- **Atomicity:** all or nothing.
- **Consistency:** valid states before and after.
- **Isolation:** concurrent transactions do not interfere.
- **Durability:** committed changes survive failure.

Data is captured by forms, sensors or imports; selected with queries and filters; managed with validation, permissions and backups; and exchanged using CSV, JSON, XML or APIs. Validation checks data on entry (type, range, length, presence, format, lookup), while verification checks that data was copied or transmitted accurately.

## 5. Exam tips and common mistakes

- Do not place a foreign key in the table it references; it belongs in the related table.
- In 3NF, state which transitive dependency is removed.
- SQL string literals use single quotes in standard SQL; use `IS NULL`, not `= NULL`.
- Indexes improve reads but can slow writes. Referential integrity is not the same as entity integrity (primary keys not null and unique).

## 6. Specification link

OCR A-Level Computer Science H446, 1.3.2 Databases and Appendix 5f.
