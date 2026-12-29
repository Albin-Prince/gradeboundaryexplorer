**Specification:** AQA A-Level Computer Science 7517 — 4.10.3 Database design and normalisation techniques.

## 1. Specification content

Normalise relations to third normal form. Students should know what properties are possessed by a relation in third normal form. Understand why databases are normalised.

## 2. Detail and application

- **Applied example:** Unnormalised: Enrolment(StudentID, StudentName, CourseID, CourseTitle, Grade, TutorID, TutorName) with a student taking several courses in repeated rows. 1NF: one row per student–course enrolment with single values. 2NF: StudentName depends only on StudentID, and CourseTitle…

## 3. Exam tip and common mistake

- **Exam tip:** In 3NF, check whether any non-key attribute determines another non-key attribute.
- **Common mistake:** Do not confuse entities, attributes and relationships, or forget data types and primary/foreign keys.

## 4. Specification link

AQA A-Level Computer Science 7517, 4.10.3 Database design and normalisation techniques.