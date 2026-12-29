**Specification:** AQA GCSE Computer Science 8525 — 3.7.2 SQL: querying two tables

## Key facts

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

## Exam focus

For database concepts, use the exact words table, record, field, primary key, foreign key, redundancy and inconsistency.

## Specification link

This note covers AQA GCSE Computer Science 8525 area 3.7.2: SQL: querying two tables. Use it with the official specification and your class notes.
