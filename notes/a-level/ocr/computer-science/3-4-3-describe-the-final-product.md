**Specification:** OCR A-Level Computer Science H446 — 3.4.3 Describe the final product (Component 03 or 04, Programming project).

## 1. What this section requires

The specification asks for annotated evidence of the usability features from the design, commenting on their effectiveness. This is not a general advert for the product; it is an evaluation of whether the usability features actually worked for users.

List the usability features designed earlier — for example, search-as-you-type, large touch targets, clear error messages, colour plus text status, responsive layout, keyboard navigation, confirmation dialogs, undo, and sensible defaults — and provide evidence for each: a screenshot, a usability task result, a user comment or a before/after comparison.

## 2. Annotating evidence

For each feature, state what it was intended to achieve, what evidence shows it works (or does not), and what you would change. For example:

- **Feature:** search-as-you-type member lookup. **Intended effect:** reduce time to find a member among 300 records. **Evidence:** three users found members in 3–6 s compared with 20–25 s using a dropdown. **Comment:** effective; one user typed a partial surname with a space and the search missed it, so the search now trims and ignores case.
- **Feature:** colour plus symbol for present/absent. **Evidence:** users with colour vision deficiency identified status correctly in all 12 trials; all participants understood the labels. **Comment:** effective, though the icons could be larger on small screens.
- **Feature:** clear error messages. **Evidence:** in usability testing, 4 of 5 users corrected an invalid date after seeing "Enter a date in the future (for example 15/03/2027)" whereas the earlier message "Invalid input" produced guessing. **Comment:** the message text is effective; move focus to the field automatically.
- **Feature:** responsive layout. **Evidence:** tested at 360 px, 768 px and 1280 px widths; no horizontal scrolling; all controls visible at 360 px. **Comment:** effective; the events table becomes cards on narrow screens.

## 3. Discussing effectiveness

Effectiveness means the feature helped users complete tasks accurately and efficiently without frustration. Use measures where possible: task completion time, error rate, number of clicks, user ratings, or qualitative feedback. Note trade-offs: confirmation dialogs prevent accidental deletion but add a click; search-as-you-type is fast but needs debouncing and accessible labels; large buttons help touch users but reduce the amount of data visible per screen.

If a feature did not work as intended, say so and describe the change made or recommended. For example: "The original modal dialog hid the context; users forgot which member they were editing. It was replaced by an inline panel." This shows critical evaluation.

## 4. Accessibility and inclusion

Comment on accessibility features: semantic headings, form labels, keyboard focus order, contrast, text alternatives and non-colour cues. Evidence can include keyboard-only testing, contrast checks, screen-reader checks or user feedback. Note any remaining barriers, such as complex tables on small screens, and suggest improvements.

## 5. Exam tips and common mistakes

- Do not just list features; comment on whether each was effective and cite evidence.
- Use annotated screenshots that show the feature in use, not unlabelled full-screen captures.
- Include at least one feature you improved after testing and explain why.
- Distinguish usability features from technical features; both can be relevant, but tie them to user experience.

## 6. Specification link

OCR A-Level Computer Science H446, 3.4.3 Describe the final product (Programming project).
