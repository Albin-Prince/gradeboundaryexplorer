**Specification:** AQA GCSE Computer Science 8525 · **Topic:** Relational Databases and SQL

Databases store data in tables, and SQL is the language used to search and change that data. Paper 2 tests database vocabulary, why relational databases reduce repeated data, and your ability to write SQL by hand. Learn the clauses and practise writing queries on two linked tables.

## 1. At a glance

| Item | Detail |
| --- | --- |
| Section | 3.7 Relational databases and structured query language (SQL): 3.7.1 Relational databases, 3.7.2 Structured query language (SQL) |
| Exam | Paper 2: Computing Concepts (1 hour 45 minutes, 90 marks, 50%) |
| Typical questions | Define database terms, identify a primary key or foreign key, explain redundancy and inconsistency, write or complete SQL queries |
| SQL required | SELECT, FROM, WHERE, ORDER BY (ASC or DESC), INSERT INTO ... VALUES, UPDATE ... SET ... WHERE, DELETE FROM ... WHERE |
| Limit | Any exam query extracts data from no more than two tables |

## 2. What you need to know

### Databases and relational databases

A **database** is an organised collection of data that can be searched, changed and managed. A flat file database stores all data in one table. If a flat file repeats a pupil's name on every test row, it wastes space and causes problems:

- **Data redundancy** is duplication of the same data in more than one place.
- **Data inconsistency** happens when repeated copies of the same data disagree, for example a pupil's name is spelt two different ways in two rows.

A **relational database** splits data into several tables linked by keys. Each piece of data is stored once, so redundancy and inconsistency are reduced. Data from linked tables can be combined in a query.

### Tables, records, fields and keys

| Term | Meaning | Example |
| --- | --- | --- |
| Table | A collection of records about one type of thing | `Student`, `Result` |
| Record | One row in a table; all the data about one item | One pupil's details |
| Field | One column in a table; one piece of data stored for every record | `FirstName`, `Score` |
| Data type | The kind of data a field holds | Integer for `Score`, string for `FirstName` |
| Primary key | A field whose value is unique for every record, so it identifies the record | `Student.StudentID` |
| Foreign key | A field in one table that holds the primary key from another table and links them | `Result.StudentID` |

Example tables:

**Student**

| StudentID (primary key) | FirstName | LastName | YearGroup |
| --- | --- | --- | --- |
| 101 | Amira | Khan | 10 |
| 102 | Ben | Cole | 11 |
| 103 | Chloe | Wright | 10 |

**Result**

| ResultID (primary key) | StudentID (foreign key) | Subject | Score |
| --- | --- | --- | --- |
| 1 | 101 | Computer Science | 82 |
| 2 | 102 | Computer Science | 58 |
| 3 | 101 | Mathematics | 74 |
| 4 | 103 | Computer Science | 67 |

`Student.StudentID` is the primary key of `Student`. The same values appear in `Result.StudentID`, which is a foreign key linking each result to one pupil. One pupil can have many results. A primary key must be unique and is never repeated; a foreign key may be repeated because one pupil can have several results.

### SQL: retrieving data

SQL uses **clauses**. A retrieval query has this order:

```sql
SELECT field1, field2
FROM table_name
WHERE condition
ORDER BY field ASC;
```

- `SELECT` lists the fields you want to see. `SELECT *` returns every field.
- `FROM` names the table or tables.
- `WHERE` filters the records using a condition. Text values go in single quotation marks; numbers do not.
- `ORDER BY` sorts the results. `ASC` means ascending (A to Z, lowest to highest) and `DESC` means descending.

Single-table examples:

```sql
SELECT FirstName, LastName
FROM Student
WHERE YearGroup = 10
ORDER BY LastName ASC;
```

```sql
SELECT Subject, Score
FROM Result
WHERE Score >= 70
ORDER BY Score DESC;
```

### SQL: querying two tables

AQA queries use no more than two tables. You must link the tables by matching the primary key to the foreign key. AQA accepts either the comma-and-`WHERE` method or `INNER JOIN ... ON`.

**Method 1: link in the WHERE clause**

```sql
SELECT Student.FirstName, Student.LastName, Result.Score
FROM Student, Result
WHERE Student.StudentID = Result.StudentID
  AND Result.Subject = 'Computer Science'
ORDER BY Result.Score DESC;
```

**Method 2: INNER JOIN**

```sql
SELECT Student.FirstName, Student.LastName, Result.Score
FROM Student
INNER JOIN Result ON Student.StudentID = Result.StudentID
WHERE Result.Subject = 'Computer Science'
ORDER BY Result.Score DESC;
```

When a field name appears in both tables, write `Table.Field` with the table name first, for example `Student.StudentID`, not `StudentID.Student`. Without the link condition, every record in one table pairs with every record in the other, which returns the wrong data.

### SQL: inserting, updating and deleting data

```sql
INSERT INTO Student (StudentID, FirstName, LastName, YearGroup)
VALUES (104, 'Dev', 'Patel', 10);

UPDATE Result
SET Score = Score + 5
WHERE ResultID = 4;

DELETE FROM Result
WHERE ResultID = 2;
```

- `INSERT INTO` names the table and the fields, then `VALUES` gives one value for each field in the same order. Text values need quotation marks.
- `UPDATE` names the table, uses `SET` to give the new value, and uses `WHERE` to choose which record(s) to change.
- `DELETE FROM` removes records that match the `WHERE` condition.
- Omitting the `WHERE` clause from `UPDATE` changes every record; omitting it from `DELETE` deletes every record. Always check the condition first.

## 3. What the examiner wants

For database concepts, use the exact words table, record, field, primary key, foreign key, redundancy and inconsistency. For SQL, use exact field and table names from the question, put clauses in the correct order, use a single `=` for equality, put single quotation marks around text, and include the table link for two-table queries. Keep each clause clear; minor case and spacing differences are ignored.

## 4. Mark scheme in plain words

- **Definitions:** one mark for a precise definition. A primary key is a field that uniquely identifies each record; a foreign key is a field that links to the primary key in another table.
- **Explain redundancy:** say that the same data is stored more than once, wasting space, and that updating one copy may leave others inconsistent.
- **SQL retrieval:** marks are awarded for the correct fields after `SELECT`, the correct table(s) after `FROM`, the correct link between primary and foreign keys, the correct condition after `WHERE`, and the correct `ORDER BY` where asked.
- **INSERT, UPDATE, DELETE:** marks for the correct command, correct table, correct fields/values or `SET` clause, and correct `WHERE` condition.
- **Errors:** a query with errors may have a mark capped, so check field names, quotation marks and the link condition before finishing.

## 5. Worked example

**Question (6 marks):** Using the `Student` and `Result` tables above, write an SQL query to list the first name, last name and score of every Year 10 student who scored at least 70 in Computer Science. Sort the results from highest score to lowest. [6 marks]

**Model answer:**

```sql
SELECT Student.FirstName, Student.LastName, Result.Score
FROM Student, Result
WHERE Student.StudentID = Result.StudentID
  AND Student.YearGroup = 10
  AND Result.Subject = 'Computer Science'
  AND Result.Score >= 70
ORDER BY Result.Score DESC;
```

**Why this earns the marks:** the selected fields are exactly those requested; both tables are listed; the primary key `Student.StudentID` is matched to the foreign key `Result.StudentID`; both filters use `AND` inside one `WHERE` clause; "at least 70" means `>= 70`, not `> 70`; text is quoted; `ORDER BY ... DESC` sorts highest first. The result is Amira Khan, 82. An `INNER JOIN` version with `FROM Student INNER JOIN Result ON Student.StudentID = Result.StudentID` is also accepted.

## 6. Exam tips

1. Write SQL on separate lines for each clause: `SELECT`, `FROM`, `WHERE`, `ORDER BY`.
2. Read the query requirement and underline the fields, tables, conditions and sort order before writing.
3. For two-table queries, always write the join condition first in the `WHERE` clause, then add other filters with `AND`.
4. Use `Table.Field` when both tables have a field with the same name.
5. Use single quotation marks for text and no quotation marks for numbers.
6. Check whether the question asks for ascending or descending order, and include `ASC` or `DESC` explicitly.
7. For `UPDATE` and `DELETE`, write the `WHERE` clause before the rest so you do not accidentally change every row.

## 7. Common mistakes

- **Leaving out the table link in a two-table query.** Add `Student.StudentID = Result.StudentID` or use `INNER JOIN ... ON`.
- **Writing the table and field the wrong way round.** Write `Student.StudentID`, not `StudentID.Student`.
- **Using `==` for equality.** SQL uses a single `=`.
- **Forgetting quotation marks around text.** Write `Subject = 'Computer Science'`, but `Score >= 70` without quotes.
- **Writing two `WHERE` clauses.** Use one `WHERE` and link extra conditions with `AND` or `OR`.
- **Using `DELETE FROM Result WHERE ResultID = 2` without checking the condition.** Omitting `WHERE` deletes every record.
- **Choosing extra fields because they seem useful.** Select only the fields the question asks for.

## 8. Key terms

| Term | Simple definition |
| --- | --- |
| Database | An organised collection of data that can be searched and managed |
| Flat file database | A database with a single table |
| Relational database | A database with multiple tables linked by primary and foreign keys |
| Table | A collection of records about one type of thing |
| Record | One row of a table; all the data about one item |
| Field | One column of a table; a single piece of data stored for each record |
| Primary key | A field whose value uniquely identifies each record in a table |
| Foreign key | A field in one table that holds the primary key of another table, linking the two |
| Data redundancy | Duplication of the same data in more than one place |
| Data inconsistency | When repeated copies of data disagree with each other |
| SQL | Structured Query Language, used to retrieve and change data in a relational database |
| Query | A request for data from a database, usually written in SQL |

## 9. Specification links

- 3.7 Relational databases and structured query language (SQL): 3.7.1 Relational databases, 3.7.2 Structured query language (SQL).
- Assessed on Paper 2 (8525/2), which includes SQL programming questions.
- This note matches AQA GCSE Computer Science 8525 specification version 1.5 (November 2026) for exams from summer 2027. Confirm any specification updates with your teacher.
