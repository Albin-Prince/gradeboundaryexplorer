**Specification:** OCR A-Level Computer Science H446 — 3.4.1 Testing to inform evaluation (Component 03 or 04, Programming project).

## 1. Robustness testing at the end

At the end of development, test the whole solution for **robustness**: does it cope with invalid, boundary and extreme inputs without crashing, corrupting data or showing confusing errors? The 20-mark evaluation section requires annotated evidence of robustness testing and usability testing.

Robustness tests should include:

- invalid input types and formats (letters in numeric fields, malformed dates, unknown IDs);
- empty states (no members, no events, no attendance);
- boundary values (0 sessions, 100% attendance, maximum name length, exactly overdue by 14 days);
- large data (hundreds of members, long lists, rapid repeated clicks);
- interrupted or repeated actions (refresh mid-entry, double submission, network loss where relevant);
- access control (a standard user attempting admin actions or another user's data);
- data persistence (restarting the app and checking saved data).

For each test, give input, expected result, actual result, evidence and pass/fail. If a problem remains, state its severity and impact rather than hiding it.

## 2. Usability testing with users

**Usability testing** asks representative users to complete realistic tasks while you observe. Do not lead the user; give a task such as "Record attendance for these five members at today's event" and note completion time, errors, hesitations and comments. A short questionnaire can rate ease of use, clarity and confidence (for example 1–5), and ask what was confusing.

Evidence can include a task sheet, observation notes, questionnaire summary and annotated screenshots showing changes made in response. For example: "Three users took 95–130 seconds to record 30 members; all missed the small save icon. The button was enlarged and labelled 'Save register'; re-test took 55–70 seconds."

## 3. Connecting evidence to evaluation

The evaluation should use this evidence to judge the solution against the success criteria from the analysis. Summarise results in a table with criterion, test evidence, pass/partial/fail and comment. If a criterion was not met, explain why (time, technical limitation, scope decision) and what would be needed. Robustness and usability findings should inform the discussion of strengths and weaknesses, not be a separate appendix with no analysis.

## 4. Worked example

| Criterion | Evidence | Result |
| --- | --- | --- |
| SC2 Record 30 members in under 2 minutes | Usability task T-U2: 58 s, 64 s, 71 s | Pass |
| SC3 Reject unknown member ID | Tests T-R3, T-R4; error message shown; no record created | Pass |
| SC5 Standard coach cannot edit members | Test T-R9: admin route blocked with 403 | Pass |
| SC4 Percentage correct for 0 sessions | Test T-R2 originally showed NaN; fixed; re-test 0% | Pass after fix |

## 5. Exam tips and common mistakes

- Use real users or realistic tasks; do not invent feedback without evidence.
- Report failures and partial passes; they support a credible evaluation.
- Include both quantitative results (times, pass counts) and qualitative comments.
- Make sure every success criterion has test evidence.

## 6. Specification link

OCR A-Level Computer Science H446, 3.4.1 Testing to inform evaluation (Programming project).
