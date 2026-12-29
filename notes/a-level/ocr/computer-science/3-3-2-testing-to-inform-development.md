**Specification:** OCR A-Level Computer Science H446 — 3.3.2 Testing to inform development (Component 03 or 04, Programming project).

## 1. Testing at each stage

Testing during development is not a single event at the end; it informs every iteration. The specification asks for annotated evidence for testing at each stage, with the reason for the test, and annotated evidence of remedial actions taken, with justification for the decision.

For each iteration, record:

- what was tested (module, feature or integration point);
- the test data used (normal, boundary and invalid);
- the expected result and actual result;
- evidence (screenshot, output, log or test table);
- any defect found and the action taken;
- the re-test result.

## 2. Unit and integration testing

**Unit testing** checks one function or module in isolation. For example, test `calculateAttendance(memberID, eventID)` with 0 sessions, 1 of 1, 29 of 30, and 30 of 30, plus an invalid member. **Integration testing** checks that modules work together: after recording attendance, the report module should show the updated percentage; after archiving a member, their old attendance should remain but new entries should be rejected.

Test data should cover normal, boundary, erroneous and extreme values. Test scripts should state exact inputs and expected outputs. For example: input member ID `ABC` should show "Invalid member ID" and not create a record.

## 3. Remedial actions

When a test fails, diagnose the cause, fix it and re-test. Annotated evidence should explain the decision. For example:

- **Defect:** at 0 sessions the report displays `NaN%`. **Cause:** division by zero. **Remedial action:** return 0% when total sessions is zero. **Justification:** a new member with no sessions should appear with 0%, not an error. **Re-test:** T4 now returns 0%.
- **Defect:** duplicate attendance allowed on double-tap. **Cause:** no uniqueness check. **Remedial action:** add a database unique constraint on `(memberID, eventID)` and show a friendly message. **Justification:** prevents accidental double submissions even if the interface is bypassed. **Re-test:** second submission rejected.

Do not delete failing tests from the evidence. Show the progression from failure to fix to passing test; this demonstrates iterative improvement and justifies decisions.

## 4. Regression testing

After changes, re-run earlier tests to check nothing broke. Keep a short regression checklist: login, add member, record attendance, duplicate rejection, report calculation, export and access control. Automate tests where practical (for example, unit tests for calculation functions) and record the output. Regression testing is especially important after changing data structures or validation rules.

## 5. Exam tips and common mistakes

- Annotate evidence: state what the test shows and why the action was taken.
- Test the fix and related features again, not only the failing input.
- Record actual results honestly; "all tests passed" with no data earns little credit.
- Distinguish testing during development from final robustness and usability testing.

## 6. Specification link

OCR A-Level Computer Science H446, 3.3.2 Testing to inform development (Programming project).
