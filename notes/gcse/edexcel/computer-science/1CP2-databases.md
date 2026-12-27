**Specification:** Pearson Edexcel GCSE (9–1) Computer Science 1CP2 · **Topic:** Relational Databases and SQL

> **Important scope note:** Databases and SQL are **not assessed** in Edexcel GCSE Computer Science 1CP2. The assessed content is Topics 1–6, and the official specification does not include relational databases or SQL. This note is enrichment: it gives you a clear grounding for A-level Computer Science, other GCSE boards or general programming, and it links to the record and CSV file ideas you do need for Paper 2. In 1CP2 exams, you will not be asked to write SQL.

## 1. At a glance

| Item | Detail |
| --- | --- |
| Assessed in 1CP2? | No. AQA 8525 and OCR J277 examine databases or SQL; Edexcel 1CP2 does not. |
| Useful for | A-level Computer Science, understanding records and tables, general programming projects |
| Linked 1CP2 content | Topic 6.3.1 records (a record is a list of fields describing one item); Topic 6.4.2 CSV text files (a flat table stored as lines of comma separated values) |
| Main ideas | Tables, records, fields, primary keys, foreign keys, relationships, queries and SQL |
| Practice | Write SQL against small sample tables and check each result by hand |

## 2. What you need to know

### What a database is

A **database** is an organised collection of related data. A **relational database** stores data in separate tables and links them through shared keys. Software that manages a database is called a database management system (DBMS).

| Term | Meaning | Example in a school database |
| --- | --- | --- |
| Table | A collection of related records, arranged in rows and columns. | `Students` |
| Record | One row in a table: all the fields about one item or person. | One student's row |
| Field | One column in a table: a single attribute with a data type. | `FirstName`, `YearGroup`, `Email` |
| Primary key | A field (or combination of fields) that uniquely identifies each record. It cannot be empty or duplicated. | `StudentID` |
| Foreign key | A field in one table that references the primary key in another table, creating a relationship. | `StudentID` inside the `ClubMembers` table |
| Relationship | A link between tables created by matching a foreign key to a primary key. | One student can join many clubs; one club has many members. |

A table should store one type of thing. For example, a school might have three tables:

- `Students(StudentID, FirstName, LastName, YearGroup, Email)` with `StudentID` as the primary key.
- `Clubs(ClubID, ClubName, MeetingDay, Room)` with `ClubID` as the primary key.
- `ClubMembers(StudentID, ClubID, JoinDate)` where `StudentID` and `ClubID` are foreign keys, and together they form a **composite primary key** so the same student cannot join the same club twice.

This design is better than putting club names in the `Students` table. If one student joins three clubs, repeating their details would waste space and risk inconsistent data. In a relational database, each fact is stored once. This reduces **data redundancy** (duplication) and improves **data integrity** (accuracy and consistency). The process of splitting data into well-structured tables is called **normalisation**.

### Relationships

- **One-to-many:** one record in table A relates to many records in table B, such as one club having many memberships. The foreign key goes on the "many" side (`ClubID` in `ClubMembers`).
- **Many-to-many:** many students can join many clubs. This is resolved with a linking table such as `ClubMembers`, which holds one foreign key for each side.
- **One-to-one:** one record in table A relates to one record in table B, such as a student and their unique locker. Less common.

### SQL: the language of relational databases

**SQL** (Structured Query Language) is used to create, search and change data in a relational database. Keywords are usually written in capitals, and text values go in single quotes.

| Command | Purpose | Example |
| --- | --- | --- |
| `SELECT` | Choose fields and rows to return. | `SELECT FirstName, LastName FROM Students;` |
| `WHERE` | Filter rows using a condition. | `SELECT * FROM Students WHERE YearGroup = 11;` |
| `ORDER BY` | Sort results, ascending (`ASC`) or descending (`DESC`). | `SELECT LastName FROM Students ORDER BY LastName ASC;` |
| `INSERT INTO` | Add a new record. | `INSERT INTO Clubs (ClubID, ClubName, MeetingDay, Room) VALUES (7, 'Chess', 'Tuesday', 'B12');` |
| `UPDATE` | Change existing records. Always use `WHERE` to choose the right rows. | `UPDATE Students SET Email = 'a.jones@example.org' WHERE StudentID = 1042;` |
| `DELETE FROM` | Remove records. Always use `WHERE`, or every row is deleted. | `DELETE FROM ClubMembers WHERE StudentID = 1042 AND ClubID = 7;` |
| `JOIN` | Combine rows from two tables by matching a foreign key to a primary key. | See below. |

**Worked SQL query 1:** List the full names and tutor groups of all Year 11 students, sorted by last name.

```sql
SELECT FirstName, LastName, YearGroup
FROM Students
WHERE YearGroup = 11
ORDER BY LastName ASC;
```

This reads the `Students` table, keeps only rows where `YearGroup` is 11, returns the chosen columns and sorts the output by `LastName` from A to Z. `SELECT *` would return every column, which is usually unnecessary.

**Worked SQL query 2:** List the names of students who belong to clubs that meet on Tuesday.

```sql
SELECT Students.FirstName, Students.LastName, Clubs.ClubName
FROM Students
INNER JOIN ClubMembers
    ON Students.StudentID = ClubMembers.StudentID
INNER JOIN Clubs
    ON ClubMembers.ClubID = Clubs.ClubID
WHERE Clubs.MeetingDay = 'Tuesday';
```

The joins follow the relationships: `Students.StudentID` matches `ClubMembers.StudentID`, and `ClubMembers.ClubID` matches `Clubs.ClubID`. The `WHERE` clause then filters by the club's meeting day. Without the join condition, every student would be paired with every club, giving meaningless results.

**Worked SQL query 3:** Count how many members each club has.

```sql
SELECT Clubs.ClubName, COUNT(ClubMembers.StudentID) AS Members
FROM Clubs
LEFT JOIN ClubMembers
    ON Clubs.ClubID = ClubMembers.ClubID
GROUP BY Clubs.ClubName;
```

`COUNT` is an aggregate function. `GROUP BY` groups rows with the same club name so the count is calculated for each club, and `AS` gives the result column a readable name. `LEFT JOIN` keeps clubs that have no members yet, showing a count of 0 for them.

### Databases compared with CSV files

A CSV file is a **flat file**: one table stored as plain text. It is simple and works well for small programs, and Paper 2 uses CSV files for that reason. A relational database goes further: it stores several linked tables, enforces data types and keys, supports queries and can allow many users to access data at the same time. If you build a larger project later, moving from CSV files to a database can reduce duplication and make searching and reporting easier.

## 3. What the examiner wants

In Edexcel 1CP2, the examiner does **not** assess databases or SQL. For Paper 2 you only need to understand records and CSV files: a record is a list of fields for one item, and a CSV file stores records as comma separated lines.

If you use this note for A-level or another GCSE board, examiners typically want:

- **Precise key definitions:** a primary key uniquely identifies a record in its own table; a foreign key is a field in one table that refers to the primary key in another table.
- **Correct SQL syntax:** `SELECT`, `FROM`, `WHERE`, `ORDER BY` in the right order, with correct table and field names.
- **A reason for the design:** explain how separate tables reduce redundancy and improve consistency.
- **Safe `UPDATE` and `DELETE`:** always include a `WHERE` clause that targets the intended row or rows.
- **Correct joins:** match the foreign key to the primary key, and use table names or aliases when the same field name appears in both tables.

## 4. Mark scheme in plain words

This section shows how SQL and database questions are marked on specifications that assess them; remember that 1CP2 does not.

| Task | How marks are earned |
| --- | --- |
| Define key terms (1–2 marks) | A complete definition that says what the key is and what it does, for example "a primary key uniquely identifies each record in a table". |
| Explain why tables are linked (2–4 marks) | A reason plus its effect: separate tables avoid repeating data, so redundancy is reduced and updates stay consistent. |
| Write a simple SQL query (2–4 marks) | Marks for the correct `SELECT` fields, `FROM` table, `WHERE` condition and `ORDER BY` clause. A small syntax error can still allow partial credit if the intent is clear. |
| Write a query using a join (3–6 marks) | Marks for selecting fields, naming the joined tables, giving the correct join condition and filtering the right rows. |
| Explain the effect of an `UPDATE` or `DELETE` (1–2 marks) | State which rows change and why the `WHERE` clause matters. Omitting `WHERE` affects every row. |

## 5. Worked example

**Question:** Using the school tables above, write an SQL query to show the first name, last name and club name for every member of the Robotics club, sorted by last name. (4 marks)

**Model answer:**

```sql
SELECT Students.FirstName, Students.LastName, Clubs.ClubName
FROM Students
INNER JOIN ClubMembers ON Students.StudentID = ClubMembers.StudentID
INNER JOIN Clubs ON ClubMembers.ClubID = Clubs.ClubID
WHERE Clubs.ClubName = 'Robotics'
ORDER BY Students.LastName ASC;
```

**Explanation:** `Students` is linked to `ClubMembers` by matching `StudentID`, and `ClubMembers` is linked to `Clubs` by matching `ClubID`. The `WHERE` clause keeps only rows where `ClubName` is `'Robotics'`, and `ORDER BY Students.LastName ASC` sorts the output alphabetically by last name. The query returns three columns: first name, last name and club name.

## 6. Exam tips

- For 1CP2, do not spend revision time on SQL while Topics 1–6 are unfinished: SQL will not appear on your papers.
- For Paper 2, remember that a record is simply a list of fields for one item, and CSV files store one record per line with commas between fields.
- If you later study SQL, learn the clause order `SELECT ... FROM ... WHERE ... ORDER BY ...` as a single pattern.
- Write queries on paper against sample data and check the expected rows by hand before trusting them.
- Always use `WHERE` with `UPDATE` and `DELETE`. Without it, you change or remove every record in the table.
- In joins, match the foreign key to the primary key and prefix field names with the table name if both tables have a field such as `StudentID`.
- Use single quotes for text values and no quotes for numbers.

## 7. Common mistakes

- **Confusing primary and foreign keys.** A primary key identifies a row in its own table; a foreign key points to a primary key in another table.
- **Storing the same data in several rows.** This creates redundancy and risks records disagreeing; split repeated data into a separate table.
- **Writing clauses in the wrong order.** `WHERE` comes before `ORDER BY`, not after it.
- **Forgetting the join condition.** Without `ON tableA.key = tableB.key`, a join pairs every row with every row.
- **Leaving out `WHERE` in an `UPDATE` or `DELETE`.** This changes or deletes all rows in the table.
- **Putting numbers in quotes or text without quotes.** String values need single quotes; numeric values do not.
- **Using `SELECT *` when specific columns are asked for.** It returns extra, unwanted data.
- **Using a CSV file as if it were a relational database.** CSV is a flat file and does not enforce keys or relationships by itself.

## 8. Key terms

| Term | Simple definition |
| --- | --- |
| Database | An organised collection of related data. |
| Relational database | A database made of tables linked by keys. |
| Table | A set of related records arranged in rows and columns. |
| Record | One row of a table: all the data about one item. |
| Field | One column of a table: a single attribute of a record. |
| Primary key | A field that uniquely identifies each record in a table. |
| Foreign key | A field in one table that refers to the primary key in another table. |
| Relationship | A link between tables created by matching keys. |
| Redundancy | Unnecessary duplication of data. |
| Data integrity | The accuracy and consistency of stored data. |
| Normalisation | Organising data into separate related tables to reduce redundancy. |
| SQL | Structured Query Language, used to query and change relational databases. |
| Query | A request for data from a database, usually written in SQL. |
| Join | An SQL operation that combines rows from two tables using a matching key. |

## 9. Specification links

- **Not assessed in Edexcel 1CP2:** the specification's Topics 1–6 do not include databases or SQL, and Paper 1 and Paper 2 do not examine them.
- **Related assessed content:** Topic 6.3.1 records as one- and two-dimensional structured data types (in the PLS, a record is a list of fields of different types); Topic 6.4.2 reading from and writing to CSV text files; Topic 1.2.2 one- and two-dimensional arrays.
- **Where databases appear elsewhere:** AQA 8525 Section 3.7 and OCR J277 Section 2.2 assess databases and SQL; A-level Computer Science builds on these ideas.
- This note is enrichment only. Confirm your own board's requirements with your teacher before spending exam revision time on it.
