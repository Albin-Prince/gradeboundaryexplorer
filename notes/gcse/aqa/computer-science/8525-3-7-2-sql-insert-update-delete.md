**Specification:** AQA GCSE Computer Science 8525 — 3.7.2 SQL: inserting, updating and deleting data

## Key facts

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

## Exam focus

For database concepts, use the exact words table, record, field, primary key, foreign key, redundancy and inconsistency.

## Specification link

This note covers AQA GCSE Computer Science 8525 area 3.7.2: SQL: inserting, updating and deleting data. Use it with the official specification and your class notes.
