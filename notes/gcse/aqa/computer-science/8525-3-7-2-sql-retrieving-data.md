**Specification:** AQA GCSE Computer Science 8525 — 3.7.2 SQL: retrieving data

## Key facts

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

## Exam focus

For database concepts, use the exact words table, record, field, primary key, foreign key, redundancy and inconsistency.

## Specification link

This note covers AQA GCSE Computer Science 8525 area 3.7.2: SQL: retrieving data. Use it with the official specification and your class notes.
