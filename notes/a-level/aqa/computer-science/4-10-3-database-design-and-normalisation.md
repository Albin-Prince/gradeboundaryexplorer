**Specification:** AQA A-Level Computer Science 7517 — 4.10.3 Database design and normalisation techniques.

## 1. Why normalise

**Normalisation** is the process of structuring relations to reduce redundant data and avoid update, insertion and deletion anomalies. Redundancy wastes space and creates inconsistency: if the same fact is stored in several rows, updating one row but not the others makes the data contradictory. Normalisation replaces repeating groups and duplicated facts with separate relations linked by keys, while preserving all the information.

## 2. Normal forms

- **First normal form (1NF):** every attribute holds a single atomic value, there are no repeating groups or multi-valued attributes, and each relation has a primary key. For example, a list of phone numbers in one cell violates 1NF; put each phone number in its own row or separate table.
- **Second normal form (2NF):** the relation is in 1NF and every non-key attribute is fully functionally dependent on the **whole** primary key. If the primary key is composite and a non-key attribute depends on only part of it (a partial dependency), split that attribute into a separate relation. A relation with a single-attribute key is automatically in 2NF if it is in 1NF.
- **Third normal form (3NF):** the relation is in 2NF and there is no **transitive dependency**: no non-key attribute depends on another non-key attribute. For example, in Student(StudentID, Name, TutorID, TutorName, TutorRoom), TutorName and TutorRoom depend on TutorID, not directly on StudentID. Move TutorID, TutorName and TutorRoom into a Tutor table, leaving TutorID as a foreign key in Student.

## 3. Worked example

Unnormalised: Enrolment(StudentID, StudentName, CourseID, CourseTitle, Grade, TutorID, TutorName) with a student taking several courses in repeated rows. 1NF: one row per student–course enrolment with single values. 2NF: StudentName depends only on StudentID, and CourseTitle only on CourseID, so split into Student(StudentID, StudentName, TutorID), Course(CourseID, CourseTitle) and Enrolment(StudentID, CourseID, Grade). 3NF: TutorID → TutorName is a transitive dependency in Student, so create Tutor(TutorID, TutorName) and keep TutorID in Student as a foreign key.

## 4. Benefits and trade-offs

Normalisation reduces redundancy and anomalies, makes constraints clearer and saves storage. It can increase the number of tables and make queries need more joins, which may affect performance; controlled denormalisation is sometimes used in reporting systems.

## 5. Exam tips and common mistakes

- State which normal form a relation violates and why.
- Look for partial dependency only when the primary key is composite.
- In 3NF, check whether any non-key attribute determines another non-key attribute.
- Do not remove a relation's key when splitting; add foreign keys to preserve the relationship.

## 6. Specification link

AQA 7517, 4.10.3 Database design and normalisation techniques: normalising relations to third normal form and understanding why databases are normalised.
