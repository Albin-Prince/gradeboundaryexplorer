**Specification:** OCR A-Level Computer Science H446 — 3.2.3 Describe the approach to testing (Component 03 or 04, Programming project).

## 1. Purpose of the test plan

Testing shows that the solution meets the success criteria and handles errors. The design section requires you to identify the test data to be used during iterative development and post-development, and to justify the choice of that data. A test plan should be prepared before coding and updated throughout the project.

## 2. Types of test data

- **Normal data:** valid, typical values that should be accepted, for example member ID 1042, date 2027-03-15, attendance 28 of 30 sessions.
- **Boundary data:** values at the edges of valid ranges, for example 0 sessions, 1 session, 30 of 30 sessions, a 1-character name, an email of maximum length, a booking exactly on today's date or exactly 14 days overdue.
- **Erroneous/invalid data:** values that should be rejected, for example a non-numeric member ID, an unknown ID, an empty name, a date in the past for a future event, a duplicate attendance record, a password that is too short.
- **Extreme data:** very large lists, long names, many records or rapid repeated submissions, to test performance and robustness.

Justify each choice: boundary data finds off-by-one errors; invalid data checks validation; extreme data checks capacity and error handling. Include expected result and actual result for each test.

## 3. Iterative and post-development testing

During development, test each module as it is built (unit testing) and test modules together (integration testing). For example, after building `recordAttendance`, test valid entries, duplicates and invalid IDs before adding the reporting module. Keep evidence: screenshot, console output, test table row or annotated code.

After development, run **robustness testing** with invalid, boundary and extreme inputs, and **usability testing** with real users following representative tasks. Ask users to record completion time, errors and feedback. Test on the target devices and browsers, and test data persistence after refresh/restart and backup/restore.

## 4. Worked test table

| Test | Data | Expected | Reason |
| --- | --- | --- | --- |
| T1 | Member 1042, event E12, present | Saved, success message | Normal |
| T2 | Member 1042, event E12 again | Rejected, duplicate message | Invalid duplicate |
| T3 | Member 9999 | Rejected, "member not found" | Invalid lookup |
| T4 | Event with 0 attendees | 0% report, no error | Boundary |
| T5 | Event date in past when creating future event | Rejected | Invalid date |

## 5. Exam tips and common mistakes

- Do not use only normal data; include boundary and invalid cases.
- State expected results before running tests, and record actual results honestly.
- Test each success criterion at least once.
- Usability testing needs a task and a measure, not just "the user liked it".

## 6. Specification link

OCR A-Level Computer Science H446, 3.2.3 Describe the approach to testing (Programming project).
