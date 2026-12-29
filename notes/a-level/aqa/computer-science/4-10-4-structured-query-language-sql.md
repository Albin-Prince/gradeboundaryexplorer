**Specification:** AQA A-Level Computer Science 7517 — 4.10.4 Structured Query Language (SQL).

## 1. Retrieving data

The basic query structure is:

    SELECT columns
    FROM table
    WHERE condition
    GROUP BY columns
    HAVING condition
    ORDER BY columns [ASC|DESC];

Use **SELECT * FROM Student** to return all columns. The **WHERE** clause filters rows with comparisons (=, <>, <, >, <=, >=), AND/OR/NOT, BETWEEN, IN, IS NULL and LIKE wildcards (% for any sequence, _ for one character). **ORDER BY** sorts results. Aggregate functions include COUNT, SUM, AVG, MIN and MAX; **GROUP BY** groups rows and **HAVING** filters groups after aggregation.

**Joins** combine related rows. An inner join returns rows where the join condition matches:

    SELECT Student.FirstName, Course.Title
    FROM Student
    JOIN Enrolment ON Student.StudentID = Enrolment.StudentID
    JOIN Course ON Enrolment.CourseID = Course.CourseID
    WHERE Course.Credits >= 20;

## 2. Changing data

- **INSERT INTO** table (columns) VALUES (values); adds a row.
- **UPDATE** table SET column = value WHERE condition; changes existing rows. Omitting WHERE updates every row.
- **DELETE FROM** table WHERE condition; removes rows. Omitting WHERE deletes all rows.

## 3. Defining tables

**CREATE TABLE** defines columns with data types and constraints:

    CREATE TABLE Enrolment (
        StudentID INTEGER NOT NULL,
        CourseID INTEGER NOT NULL,
        EnrolDate DATE,
        Grade CHAR(1),
        PRIMARY KEY (StudentID, CourseID),
        FOREIGN KEY (StudentID) REFERENCES Student(StudentID),
        FOREIGN KEY (CourseID) REFERENCES Course(CourseID)
    );

Common data types include INTEGER, REAL/DECIMAL, CHAR/VARCHAR, DATE and BOOLEAN. Constraints include PRIMARY KEY, FOREIGN KEY, NOT NULL, UNIQUE and CHECK. Primary keys guarantee entity integrity; foreign keys enforce referential integrity.

## 4. Exam tips

- Write keywords consistently and end statements with a semicolon.
- Qualify ambiguous column names with table names in joins.
- Use WHERE before GROUP BY; HAVING filters groups, not individual rows.
- Always include WHERE in UPDATE/DELETE unless every row should change.

## 5. Specification link

AQA 7517, 4.10.4 Structured Query Language (SQL): retrieving, updating, inserting and deleting data across multiple tables, and defining database tables.
