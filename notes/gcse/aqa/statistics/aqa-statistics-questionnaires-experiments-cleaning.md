**Specification:** AQA GCSE Statistics 8382 · **Topic:** Questionnaires, Experiments and Data Cleaning

## 1. At a glance

| Issue | What can go wrong | How to prevent or reduce it |
| --- | --- | --- |
| Leading question | Wording pushes the respondent towards one answer | Use neutral wording and avoid loaded adjectives |
| Vague or double-barrelled question | Respondent does not know what is asked, or two ideas are combined | Define terms; ask about one thing at a time |
| Poor response options | Options overlap, miss a likely answer or are unbalanced | Make options mutually exclusive and exhaustive; include "Other" or "Prefer not to say" where needed |
| Open vs closed questions | Open questions give rich detail but are hard to analyse; closed questions are easy to count but limit responses | Choose according to the data needed; pilot both |
| Interview bias | Interviewer's tone, appearance or expectations affect answers | Standardise the interview schedule and train interviewers |
| Missing data | Blank fields, "N/A", non-response or incomplete forms | Design required fields; follow up; record reasons; handle missing values transparently |
| Incorrect formats | Letters in number fields, mixed units, dates stored as text, extra symbols | Use validation rules; clean consistently; keep an audit trail |
| Extraneous variables | Unwanted factors affect the outcome | Control conditions, randomise, use a control group |
| Data-entry errors | Typos, duplicated rows, row/column totals that do not match | Check totals, ranges, duplicates and plausibility before analysis |

## 2. What you need to know

### Planning questionnaires (B4)

A questionnaire is a set of questions completed by respondents, on paper or online. Its quality depends on careful design before any data are collected.

**Leading questions** suggest a desired answer. "Don't you agree that the new library is much better?" is leading because it invites agreement. A neutral version is: "How would you rate the new library compared with the old library: much better, better, about the same, worse or much worse?" Avoid loaded words ("brilliant", "terrible"), emotional language, and presuppositions ("How much did you enjoy the event?" assumes the respondent enjoyed it).

**Open and closed questions:**

- **Closed questions** give fixed response options (yes/no, multiple choice, rating scale, tick a box). They are quick to answer and easy to code and analyse, but they may miss important responses, and the researcher's options can constrain answers. Options must be **mutually exclusive** (no overlap) and **exhaustive** (cover all likely answers).
- **Open questions** allow the respondent to write or say their own answer. They provide detail, explanations and unexpected insights, but they take longer, can be harder to analyse consistently, and may produce vague or off-topic responses.
- **Rating scales** ask respondents to choose a point on an ordered scale (for example, strongly disagree to strongly agree). Keep the number of points clear and make sure the meaning of each point is defined. Avoid a scale that is unbalanced or has no neutral option unless there is a reason.
- **Ranking questions** ask respondents to put items in order; they are easy to analyse but can be difficult if there are many items.

**Other design features to check:**

- Use simple, unambiguous language; define technical terms.
- Ask one idea per question (avoid double-barrelled questions such as "Is the service fast and reliable?").
- Keep it as short as possible to reduce dropout, while collecting all needed data.
- Put sensitive questions later, give a "prefer not to say" option where appropriate, and explain confidentiality.
- Avoid bias from the order of questions; a strong first question can influence later answers.
- Pilot the questionnaire with a small group to test clarity, timing and response options.

**Biased sources** include a sample drawn only from one group, a survey promoted only to people likely to agree, a sponsor with an interest in the result, or a secondary source with a particular purpose. Check who collected the data, why, how they selected respondents and whether the questions were neutral.

**Time factors** affect both collection and response quality. A long questionnaire, a survey at a busy time or a deadline that is too short lowers response rates. Allow time for a pilot, distribution, reminders and follow-up, and be realistic about what can be completed by the deadline.

### Interviews (B4)

Interviews collect data through spoken questions. They can be more flexible than questionnaires because the interviewer can clarify questions and follow up answers, but they are more time-consuming and can introduce interviewer bias.

| Type | Features | Strengths | Limitations |
| --- | --- | --- | --- |
| Structured interview | Same fixed questions, same order, usually closed responses | Standardised; easy to compare; reduces interviewer variation | Little flexibility; cannot explore unexpected answers |
| Semi-structured interview | Fixed core questions plus optional follow-up prompts | Balanced structure and flexibility; allows reasons and examples | Harder to analyse; interviewer skill affects quality |
| Unstructured interview | General topic, questions develop naturally | Rich detail; explores new themes | Hard to compare; time-consuming; high interviewer effect |
| Focus group | Facilitated group discussion with several participants | Interactions generate ideas; efficient for exploring views | Dominant voices may dominate; pressure to conform; hard to record and analyse |
| Telephone, online or face-to-face interview | Different modes of delivery | Telephone/online reaches distant people; face-to-face allows observation of body language | Online excludes people without access or confidence; telephone loses visual cues; face-to-face is costly |

Other interview planning issues include consent, recording permission, confidentiality, the setting, the interviewer's appearance and tone, and the possibility that respondents give socially desirable answers. Standardising the interview schedule and asking neutral open questions reduce bias.

### Experiments and control groups (B5c)

An **experiment** deliberately changes an explanatory variable and measures a response. A **control group** does not receive the treatment or change, so the effect of the variable can be compared with a baseline. For example, to test whether a new revision technique improves scores, one group uses the technique and a comparable control group continues with the usual method.

**Extraneous variables** are unwanted factors that could affect the response (for example, prior ability, time of day, teacher or motivation). If they are not controlled, they may mask or exaggerate the effect of the explanatory variable. Methods of control include:

- **Keeping variables constant:** same room, time, instructions and materials; standardised measurement.
- **Random allocation:** randomly assign participants to treatment and control groups so that extraneous variables are roughly balanced.
- **Matched groups:** pair participants on important variables such as prior ability, then assign one of each pair to each group.
- **Control group:** provides a comparison to estimate what would have happened without the treatment.
- **Repeating the experiment or using a larger sample:** increases reliability and helps separate real effects from chance.

Level of control matters: laboratory experiments control variables closely but may be artificial; field experiments are more realistic but harder to control. At Higher tier, evaluate the trade-off between control and realism.

### Data problems and cleaning (B5a, B5b)

Collected data rarely arrive in a ready-to-analyse form. Common problems include:

- **Missing data:** blank fields, "N/A", unanswered questions, lost records or non-response. Decide whether to follow up, exclude the case (and record why), or use a clearly stated method for estimating the missing value. Never silently ignore missing values, as this can bias results.
- **Incomplete responses:** a partially completed questionnaire may still give useful answers to some questions. Include the valid responses and note the missing ones rather than discarding the whole form without reason.
- **Non-response:** the people who do not respond may differ systematically from responders. Report the response rate; compare responders with known population characteristics where possible; follow up a sample of non-responders.
- **Incorrect formats:** letters in numeric fields (for example "1O" instead of "10"), units written inconsistently ("kg" and "g"), percentages stored as text, dates in different orders, extra spaces or currency symbols. Standardise units and formats before calculating.
- **Impossible or implausible values:** ages over 120, negative counts, exam scores above the maximum, or a time that does not fit the context. Check the raw source before deciding whether an error, an outlier or a genuine extreme value.
- **Duplicates:** the same respondent submitted twice, or a row copied twice. Identify by ID and remove duplicates with a documented reason.
- **Data-entry errors:** a mistyped digit in a spreadsheet. Cross-check row and column totals, sort and inspect ranges, and check suspicious values against the original paper forms.

**Why clean data?** Cleaning removes avoidable errors and inconsistencies so that calculations, graphs and comparisons are based on accurate data. Cleaning also protects against misleading conclusions: one value entered as 700 instead of 70 can change a mean, destroy a scatter plot and create a false outlier.

**Spreadsheet cleaning techniques:**

- Keep a copy of the raw data and work on a cleaned copy, so decisions can be audited.
- Use sort and filter to inspect categories, blanks and extreme values.
- Check row and column totals; a mismatch identifies a likely entry error.
- Use conditional formatting or formulas to flag impossible values and duplicates.
- Standardise text labels (for example "Yes", "yes" and "Y" become one category).
- Use data validation limits (for example, a score must be a whole number from 0 to 100).
- Document every change: what was changed, why, and the evidence used.

**Outliers are not automatically errors.** A genuine unusual value — a very tall person, a factory with an exceptionally high output — should be kept and discussed. Only correct or remove a value when there is evidence that it is a recording or entry error.

## 3. What the examiner wants

The examiner wants **specific, contextual critique**. Instead of saying "the question is bad", quote the wording, explain the bias or ambiguity and rewrite it neutrally. Instead of saying "clean the data", name the check (for example, compare row totals, check duplicates, standardise units) and explain how to handle the problem without introducing new bias.

For questionnaire design, reward clear, neutral questions with suitable response options and a sensible link to the investigation's hypothesis. For experimental design, identify the explanatory and response variables, extraneous variables, control method and control group. For data cleaning, explain the decision and its effect on the conclusion.

## 4. Mark scheme in plain words

- **Question critique/rewrite marks:** identify the flaw (leading, ambiguous, double-barrelled, overlapping options), explain the effect on responses, and provide a better version.
- **Design marks:** suitable question or procedure; clear response categories; sampling/consent/confidentiality where relevant.
- **Experimental design marks:** identify variables, control extraneous variables, use random allocation/control group, repeat or use a suitable sample size.
- **Cleaning marks:** identify the issue, check against the source, choose a defensible treatment, record the decision and explain the consequence if left uncorrected.
- **Evaluation marks:** distinguish errors from genuine outliers; discuss effects on reliability and validity; suggest realistic improvements.

## 5. Worked example

**Practice question:** A student collects the following responses in a spreadsheet about part-time work. Describe how the student should clean these data and explain why cleaning matters. (5 marks)

| ID | Age | Hours worked last week | Works part-time? |
| --- | --- | --- | --- |
| 1 | 16 | 8 | Yes |
| 2 | 17 | 12 | yes |
| 3 | 1B | 10 | No |
| 4 | 18 |  | Yes |
| 5 | 16 | 6 | Y |
| 6 | 17 | 70 | No |

**Model answer:** The data contain several issues. The age "1B" is not a valid number and looks like a data-entry error; the student should check the original form and, if the respondent wrote 18, correct it to 18, recording the change. Hours worked for ID 4 are missing; the student should follow up if possible, or mark the value as missing and exclude that case from the hours analysis with a note, rather than guessing. "Yes", "yes" and "Y" are inconsistent formats for the same answer and should be standardised to one category so frequencies are counted correctly. ID 6 reports 70 hours part-time alongside "No"; 70 hours may be implausible for a part-time student and inconsistent with the response to "Works part-time?" so it should be checked against the raw form. If it is a genuine value, it should be kept and discussed as an outlier; if it is a typing error, it should be corrected. Cleaning matters because uncorrected errors distort frequencies, means and graphs, and a value like 70 could make the mean unrepresentative and suggest a false pattern.

**Mark notes:** Identify issues (invalid age, missing value, inconsistent category labels, implausible/inconsistent hours); state the check against the raw source; state a defensible treatment; explain the effect on calculations/validity. Five marks can be earned by three developed cleaning points and a clear justification.

## 6. Exam tips

1. Rewrite poor questions directly; do not just label them "bad".
2. Use the terms "leading", "double-barrelled", "ambiguous", "overlapping options" and "self-selection" accurately.
3. For interviews, compare structure (standardisation and comparability) with flexibility (depth and follow-up).
4. For experiments, always name the explanatory variable, response variable, extraneous variables and control method.
5. In cleaning questions, state the check, the evidence and the action. Never say "delete outliers" without checking whether they are errors.
6. Remember that missing data and non-response can cause bias, not just reduce sample size.
7. Keep a raw copy and an audit trail in any spreadsheet cleaning.

## 7. Common mistakes

| Mistake | Fix |
| --- | --- |
| Writing a leading question and not spotting it | Check for loaded words, assumptions and "don't you agree..." phrasing |
| Giving overlapping response options (for example "0–5", "5–10") | Use non-overlapping intervals and clear boundaries |
| Treating every outlier as an error | Check the source; genuine extremes should be kept and discussed |
| Deleting missing responses without explanation | Record the treatment and consider follow-up; report missingness |
| Forgetting extraneous variables in an experiment | Name them and state how they are controlled |
| Confusing standardising labels with changing data | Standardising "Y"/"yes" is consistent; never change genuine units/values without evidence |
| Thinking a larger sample fixes bias | A larger biased sample is still biased; improve the design |

## 8. Key terms

| Term | Simple definition |
| --- | --- |
| Questionnaire | A set of written or online questions completed by respondents |
| Leading question | A question worded to push respondents towards a particular answer |
| Double-barrelled question | A question that asks about two ideas at once |
| Open question | A question allowing a free written or spoken answer |
| Closed question | A question with fixed response options |
| Structured interview | An interview using the same fixed questions in the same order |
| Semi-structured interview | An interview with core questions plus optional follow-up questions |
| Unstructured interview | An interview guided by the respondent's answers rather than fixed questions |
| Focus group | A facilitated group discussion collecting views from several participants |
| Control group | A comparison group that does not receive the treatment or change |
| Extraneous variable | An unwanted factor that may affect the response |
| Random allocation | Assigning participants to groups by chance to balance extraneous variables |
| Missing data | Values not recorded or not provided for some cases |
| Non-response | Failure of selected or invited participants to respond |
| Data cleaning | Checking and correcting inconsistencies, errors and formats before analysis |
| Audit trail | A record of the changes made to data and the reasons for them |

## 9. Specification links

This note covers **3.2 Section B: B4** (planning data collection: leading questions, avoiding biased sources, time factors, open/closed questions and different interview techniques), **B5a** (missing data, incorrect formats, non-responses, incomplete responses and similar problems), **B5b** (why data need cleaning, spreadsheet issues and techniques to clean data in context), and **B5c** (extraneous variables and controlling them; Higher tier: use of control groups). It also supports the SEC stages of data collection, processing and evaluation in **3.6** and **Appendix 3**.
