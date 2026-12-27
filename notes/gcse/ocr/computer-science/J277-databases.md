**Specification:** OCR GCSE (9–1) Computer Science J277 · **Topic:** Relational Databases and SQL

Many programs need to store and search structured data. OCR J277 does not have a separate database paper, but it does require records, 2D arrays and SQL using SELECT, FROM and WHERE in Paper 2 Section A. This note explains the key ideas and gives worked SQL and Python examples.

## 1. At a glance

| Item | Detail |
| --- | --- |
| Where assessed | J277/02 Computational thinking, algorithms and programming: Section A, within 2.2.3 Additional programming techniques |
| Paper | J277/02: 1 hour 30 minutes, 80 marks, 50% of the GCSE |
| Section marks | Section A: 50 marks; Section B: 30 marks |
| Required SQL | `SELECT`, `FROM` and `WHERE`, used to search for data |
| Related content | Records to store data; 1D and 2D arrays; 2D arrays can emulate database tables of records and fields |
| Response rules | Section A usually accepts pseudocode, OCR Exam Reference Language or a high-level language; use precise SQL when a question asks for a query |

This note uses extra background about tables and keys because it helps you understand databases. OCR's required SQL commands are `SELECT`, `FROM` and `WHERE`.

## 2. What you need to know

### Tables, records and fields
A **database** stores organised data so that it can be searched, updated and kept consistent.
- A **table** is a collection of related data arranged in rows and columns.
- A **record** is one row in a table. It holds all the fields for one item, such as one student.
- A **field** is one column in a table. It holds one piece of data about each record, such as a name.
- A **data type** says what kind of value a field can hold: integer, real, Boolean, character or string. For example, `year` is an integer and `name` is a string.

| Field | Data type | Example |
| --- | --- | --- |
| `id` | Integer | `1` |
| `name` | String | `Amara` |
| `year` | Integer | `11` |
| `club_id` | Integer | `1` |

### Primary keys, foreign keys and relationships
A **primary key** is a field that uniquely identifies each record in a table. In the `students` table, `id` is a good primary key because no two students share the same id. A primary key cannot be empty and cannot repeat.

A **foreign key** is a field in one table that refers to the primary key in another table. It creates a **relationship** between the tables. For example, the `club_id` field in the `students` table can refer to the `id` field in the `clubs` table. This tells us which club each student belongs to.

Splitting data into related tables is called a **relational database**. It reduces duplication and inconsistency. For example, instead of writing the full club name and meeting day for every student, the club details are stored once in the `clubs` table and linked by `club_id`.

### Records and 2D arrays
A **record** groups the fields for one item. In Python, a dictionary is a convenient way to store one record with named fields:

```python
student = {"id": 1, "name": "Amara", "year": 11, "club_id": 1}
print(student["name"])  # Amara
```

An **array** stores a list of values of the same data type. OCR Exam Reference Language arrays are fixed length and 0-indexed. A **2D array** stores rows and columns, so it can emulate a database table: each row is a record and each column is a field. Access a value with `table[row][column]`.

```python
students = [
    ["id", "name", "year", "club_id"],
    [1, "Amara", 11, 1],
    [2, "Ben", 10, 2],
    [3, "Chloe", 11, 1],
    [4, "Dev", 9, 2],
]

# Column 0 = id, column 1 = name, column 2 = year, column 3 = club_id
for row in students[1:]:
    if row[2] == 11:
        print(row[1])
```

This prints `Amara` and `Chloe`, the students in year 11. Notice that `students[0]` is the header row, so the loop starts at index 1.

### SQL: searching for data
**SQL** stands for Structured Query Language. It is used to query relational databases. OCR J277 requires the commands `SELECT`, `FROM` and `WHERE`:
- `SELECT` chooses the fields (columns) you want to display. `*` means all fields.
- `FROM` names the table to search.
- `WHERE` gives a condition that a record must meet.

Sample tables:

**students**

| id | name | year | club_id |
| --- | --- | --- | --- |
| 1 | Amara | 11 | 1 |
| 2 | Ben | 10 | 2 |
| 3 | Chloe | 11 | 1 |
| 4 | Dev | 9 | 2 |

**clubs**

| id | club_name | meeting_day |
| --- | --- | --- |
| 1 | Chess | Tuesday |
| 2 | Coding | Thursday |
| 3 | Drama | Wednesday |

Write SQL keywords in capitals for clarity, put text values in single quotes, and leave number values without quotes. SQL uses `=` for equality, not `==`. A semicolon at the end is good practice.

```sql
-- All fields for students in year 11
SELECT * FROM students WHERE year = 11;

-- Just the names and years of students in year 10
SELECT name, year FROM students WHERE year = 10;

-- The name of the club that meets on Thursday
SELECT club_name FROM clubs WHERE meeting_day = 'Thursday';

-- Students in year 11 or in club 2
SELECT name FROM students WHERE year = 11 OR club_id = 2;

-- Students not in year 11
SELECT name FROM students WHERE year != 11;
```

Results:
- `SELECT * FROM students WHERE year = 11;` returns the full records for Amara and Chloe.
- `SELECT name, year FROM students WHERE year = 10;` returns `Ben | 10`.
- `SELECT club_name FROM clubs WHERE meeting_day = 'Thursday';` returns `Coding`.
- `SELECT name FROM students WHERE year = 11 OR club_id = 2;` returns Amara, Ben, Chloe and Dev.
- `SELECT name FROM students WHERE year != 11;` returns Ben and Dev.

Other comparison operators work in `WHERE`: `!=` or `<>` for not equal, and the usual greater-than and less-than comparisons. `AND` requires both conditions to be true; `OR` requires at least one to be true. OCR's required list is `SELECT`, `FROM` and `WHERE`, so do not spend time on advanced commands such as `JOIN` unless your teacher asks you to.

### Using SQL safely
Never build a query by joining raw user input directly into the SQL string. An attacker could use SQL injection to change the query. Validate input and use parameterised queries or prepared statements. This is covered in the Cyber Security note.

## 3. What the examiner wants

- **Exact SQL syntax.** Start with `SELECT`, name the fields, use `FROM` and the correct table, then add `WHERE` with the correct field, operator and value.
- **The right fields.** If asked for names only, do not use `*`; if asked for all fields, `*` is shorter and correct.
- **Correct table and field names.** Copy names exactly as they appear in the question, including spelling and underscores.
- **Correct value formatting.** Put text in single quotes, leave numbers unquoted, and use `=` rather than `==`.
- **Correct operators.** Use `=` for equal, `!=` for not equal, and the comparison operator that matches the question (for example, "more than 2 copies" needs `> 2`).
- **Correct row and column order for 2D arrays.** `table[row][column]`; OCR ERL arrays are 0-indexed.
- **A query that answers the question.** Check the result against the sample rows before you finish.

## 4. Mark scheme in plain words

SQL questions use a **points-based mark scheme**. Marks are typically awarded for:
- the correct `SELECT` fields (or `*`);
- the correct `FROM` table;
- the correct `WHERE` field, comparison and value;
- correct use of quotes and operators;
- for `AND` or `OR`, both conditions present and joined by the correct Boolean operator.

If a question asks you to write a query, an answer in plain English earns no marks. The answer must be SQL. The field order in `SELECT` should match the question, and spelling of field and table names matters.

For 2D array questions, each correct index earns a mark. For example, with the header row at index 0, `students[3][1]` gives `"Chloe"`: row 3 is the fourth row and column 1 is the name column. A common wrong answer reverses the indices or forgets that the first row is the header.

A high-scoring answer is valid SQL that returns exactly the requested data. A middle-scoring answer has the right idea but forgets quotes, uses the wrong field, or includes the wrong condition.

## 5. Worked example

**Question:** A library stores books in a table called `library`. Write SQL queries to: (a) list the titles of all books that have more than 2 copies; (b) list the id and title of all books written by `R. Patel`; (c) list all fields for books with 1 copy. (6 marks)

**The `library` table:**

| id | title | author | copies |
| --- | --- | --- | --- |
| 1 | Deep Ocean | R. Patel | 3 |
| 2 | Star Maps | L. Chen | 1 |
| 3 | Code Craft | R. Patel | 4 |
| 4 | Hidden Rivers | M. Okafor | 2 |

**Model answer:**

```sql
-- (a) Titles of books with more than 2 copies
SELECT title FROM library WHERE copies > 2;

-- (b) Id and title of books by R. Patel
SELECT id, title FROM library WHERE author = 'R. Patel';

-- (c) All fields for books with 1 copy
SELECT * FROM library WHERE copies = 1;
```

Query (a) returns `Deep Ocean` and `Code Craft`, because those rows have 3 and 4 copies. Query (b) returns `1 | Deep Ocean` and `3 | Code Craft`, because `R. Patel` is a string and must be in single quotes. Query (c) returns the full row `2 | Star Maps | L. Chen | 1`.

If the same table were stored in a 2D array with the header in row 0, then `library[2][1]` would be `"Star Maps"`: row 2 is the second book and column 1 is the title column.

## 6. Exam tips

- Write SQL in the order `SELECT ... FROM ... WHERE ...`; this order is fixed.
- Put `*` after `SELECT` when you need every field.
- Use single quotes for text and dates, and no quotes for numbers.
- Remember SQL equality is `=`, not `==`.
- Check each condition against the sample rows: "more than" means `>`, "at least" means `>=`, "not" means `!=`.
- In a 2D array, say the index order out loud: row first, column second.
- If your teacher uses extra SQL commands, keep the OCR-required three (`SELECT`, `FROM`, `WHERE`) secure first.

## 7. Common mistakes

- **Writing `FROM` before `SELECT`.** The clause order is `SELECT`, then `FROM`, then `WHERE`.
- **Using `==` in SQL.** SQL uses a single `=` for equality.
- **Forgetting quotes around text.** `WHERE author = 'R. Patel'` is correct; without quotes it may be treated as a field or cause an error.
- **Putting quotes around numbers.** `WHERE copies = '3'` compares text with a number; use `WHERE copies = 3`.
- **Forgetting the `WHERE` clause.** The query returns every row instead of the matching rows.
- **Using the wrong operator.** "More than 2 copies" is `copies > 2`, not `copies >= 2`.
- **Confusing records, fields and tables.** A record is a row, a field is a column, and a table is the whole collection of rows and columns.
- **Reversing 2D array indices.** Use `table[row][column]`, not `table[column][row]`.
- **Thinking a primary key can repeat.** A primary key must be unique for every record.
- **Using `AND` when the question says "or".** Match the Boolean operator to the meaning of the question.

## 8. Key terms

| Term | Simple definition |
| --- | --- |
| Database | An organised collection of related data that can be searched and updated. |
| Table | A collection of related records arranged in rows and columns. |
| Record | One row in a table, containing all the fields for one item. |
| Field | One column in a table, holding one piece of data about each record. |
| Primary key | A field that uniquely identifies each record in a table. |
| Foreign key | A field in one table that refers to the primary key of another table. |
| Relational database | A database split into related tables linked by keys. |
| SQL | Structured Query Language, used to search and manage relational databases. |
| Query | A request for data from a database, usually written in SQL. |
| `SELECT` | The SQL command that chooses which fields to return. |
| `FROM` | The SQL command that names the table to search. |
| `WHERE` | The SQL command that filters records using a condition. |
| 2D array | A table-like structure with rows and columns, accessed as `array[row][column]`. |

## 9. Specification links

This note covers **J277/02 Section A**: 2.2.3 Additional programming techniques, including the use of records to store data, the use of SQL to search for data using `SELECT`, `FROM` and `WHERE`, and 1D and 2D arrays. OCR J277 does not have a separate database component; databases are examined through these programming topics. OCR J277 has no optional units: both J277/01 and J277/02 are compulsory. Confirm your entry and any specification updates with your teacher.
