**Specification:** CCEA GCSE Statistics 2260 · **Topic:** Problems with Data, Bias and Data Cleaning

## 1. At a glance

| Problem | Example in a survey | Consequence | Way to deal with it |
| --- | --- | --- | --- |
| Bias in sampling | Only asking students in the library about reading habits | Over-represents keen readers | Use a random or stratified sample from a complete frame |
| Sensitivity | Asking pupils how often they are bullied | Non-response or dishonest answers | Confidential self-completion, anonymous random response |
| Missing data | A respondent leaves a question blank | Reduced sample size; may bias results if non-random | Record as missing; check reason; report response rate |
| Incorrect formats | Dates entered as 03/04/25 and 3 April 2025 in one spreadsheet | Sorting and calculations fail | Standardise formats; validate data entry |
| Non-response | Many people ignore an online survey | Only motivated people respond | Follow up; compare respondents and non-respondents |
| Incomplete response | Ticking two boxes for one question | Ambiguous value | Return to respondent; use a clear single-response question |
| Unrealistic value | Reported age of 230 or height of 2.9 m | Distorts mean and range | Check the original record; correct or treat as missing/anomaly |
| Outlier | A household's energy use is far above the rest | Affects mean and spread | Use an outlier rule or inspection; report and justify treatment |

Datasets in statistical investigations are rarely perfect. CCEA expects you to recognise **bias**, clean the data carefully, identify **anomalies and outliers**, and explain the effects of these problems on analysis and conclusions.

## 2. What you need to know

### Bias in sampling and data collection

**Bias** is a systematic tendency in the way data are selected, collected or recorded that makes the results unrepresentative or misleading. It is different from random variation: random variation produces different results from sample to sample, whereas bias pushes results consistently in one direction.

| Cause of bias | How it arises | Example |
| --- | --- | --- |
| Selection bias | Some parts of the population are more likely to be chosen than others | Questionnaires handed out only in the school canteen |
| Non-response bias | People who fail to respond differ from those who respond | A survey about hobbies gets responses mostly from sports clubs |
| Leading questions | Wording suggests a desired answer | "Do you agree that homework is too long?" |
| Order or wording bias | One option is listed first, or questions reveal the purpose | Listing "great" before "poor" |
| Interviewer bias | Interviewer signals approval or chooses who to ask | Smiling when a participant answers one way |
| Social desirability bias | Respondents give the answer they think is acceptable | Under-reporting screen time or alcohol consumption |
| Measurement bias | A scale is zeroed incorrectly or measured inconsistently | Bathroom scales that read 1 kg high |
| Sensitive questions | Respondents refuse or give untrue answers | Asking about income, illness, bullying or illegal behaviour |

**Sensitivity:** a question or hypothesis may be sensitive because it asks about private or distressing experiences, illegal activity, money or personal health. Sensitive questions lead to **non-response** or **inaccurate answers**. Ways to reduce this include explaining confidentiality and anonymity, allowing respondents to complete the questionnaire privately, avoiding identifying details, using a **random response** technique, or rephrasing the hypothesis so that questions are less intrusive. Even with these measures, sensitive topics need careful ethical treatment (consent, safety and confidentiality).

### Problems found in collected data

- **Missing data:** an item is absent (unit non-response for a whole questionnaire, item non-response for one question). Missing data reduce the sample size and may bias results if non-responders differ from responders. Do not silently ignore missing values: report how many there are and how you dealt with them.
- **Incorrect formats:** inconsistent units, dates, text in a number column, categories spelled differently or overlapping ranges. In a spreadsheet, errors in format can break sorting, formulas and graphs. Clean by standardising units and labels and using data validation.
- **Non-response:** the intended respondent does not answer at all. A low response rate limits how far you can generalise. Follow up or compare early and late responses.
- **Incomplete responses:** some questions or parts are left blank; for example a "tick one" question has two ticks. Check with the respondent or record as missing.
- **Unrealistic values:** values outside the physically possible or plausible range, such as a height of 17 m, an age of 200 or a test score above the maximum. Return to the original record to decide whether a transcription error occurred, the value should be corrected or removed, or it is a genuine extreme value.
- **Anomaly:** a value that does not fit the pattern of the rest of the data. An **outlier** is an extreme value that lies unusually far from the rest, often identified by a rule. An anomaly may be an outlier, but an anomalous value might also be within an outlier rule (for example a pattern change rather than an extreme point). An anomaly may result from a recording error or from a real event; investigate before deciding.
- **Response rate:** the percentage of people asked who actually return a usable response: $\text{response rate}=\frac{\text{usable responses}}{\text{people asked}}\times 100\%$. For example, 78 responses from 150 people gives $78/150\times 100\%=52\%$. The response rate matters when judging the reliability of a survey.

### Data cleaning

**Data cleaning** is the process of checking and correcting or removing inaccurate, incomplete, duplicated or badly formatted data before analysis. A sensible order is:

1. **Back up** the raw data and keep a cleaning log.
2. **Check completeness:** find blank cells, missing responses and duplicates.
3. **Check format and units:** dates, numbers, decimals, categories, units and labels. Standardise them.
4. **Check range and consistency:** identify impossible values, scores above the maximum, dates outside the study period and contradictions (for example "never smokes" but reports 20 cigarettes a day).
5. **Investigate extreme values:** compare with the original data source; decide whether to correct, keep or remove.
6. **Record decisions:** note how many values were changed or removed and why. Removing a value is not neutral: it changes the mean, spread and sample size.

**Advice on deciding what to do:** if a value is clearly impossible and can be corrected from the original record, correct it. If it is impossible and cannot be checked, treat it as missing. If a value is unusual but plausible, keep it in the main analysis and comment on it (and, where appropriate, show the effect of removing it). Never remove a value simply because it gives an inconvenient result.

### Identifying outliers

CCEA specifies two rules, in addition to identifying outliers **by inspection** on a graph or in a list:

- **Interquartile-range rule:**
  - a value is a **lower outlier** if it is less than $LQ-1.5\times IQR$;
  - a value is an **upper outlier** if it is greater than $UQ+1.5\times IQR$;
  - where $IQR=UQ-LQ$ and $LQ$, $UQ$ are the lower and upper quartiles.
- **Mean and standard deviation rule:** a value is an outlier if it lies outside
  $$\text{mean}\pm 3\times \text{standard deviation}.$$

Teacher guidance states that these outlier formulae will **not** be given on question papers, so learn them. Outliers should be shown clearly on a box plot using a symbol (often a cross or star). In a small data set, an outlier identified by inspection might not exceed the rule boundary; justify your judgement using the context.

**Worked example:** a data set has $LQ=12$, $UQ=28$, so $IQR=16$. Lower fence: $12-1.5\times16=12-24=-12$. Upper fence: $28+1.5\times16=28+24=52$. Any value below $-12$ or above $52$ is an outlier by this rule. If a mean is 30 and standard deviation is 4, the mean ± 3 SD range is $30\pm12$, i.e. 18 to 42; values outside 18–42 are outliers by the second rule. Note that the two rules need not agree, because they measure different features of the distribution.

### Effects of data problems on statistics

- **Outliers and skew** pull the **mean** towards the extreme value and increase the **range** and **standard deviation**, while the **median** and **interquartile range** are more resistant. Use the median and IQR when data are skewed or contain outliers.
- **Missing values** reduce the sample size and can bias the sample if the missing values are not random. A mean calculated after dropping missing cases applies only to the observed cases.
- **Large samples** generally give more reliable results, but only if the data are **unbiased** and accurately measured. A large biased sample is still biased.
- **Random errors** (for example slight measurement variation) are not bias: they scatter around the true value and may average out with repeats. **Systematic errors** push all readings in the same direction and do not average out.

## 3. What the examiner wants

- Recognise and name the specific problem: non-response, incomplete response, incorrect format, missing data, unrealistic value, anomaly or outlier.
- Explain **why** it causes bias or inaccuracy, using the context.
- Use the outlier rules accurately and state the conclusion (for example "32 is an upper outlier because $32\gt UQ+1.5IQR$").
- Suggest a **practical** way to prevent or deal with the problem at the design, collection or cleaning stage.
- Evaluate the effect on conclusions and on which average/spread is appropriate.

## 4. Mark scheme in plain words

- **Identify the problem:** a correct named problem or a specific unrealistic value earns a mark; vague answers such as "the data is bad" do not.
- **Explain the effect:** marks need a consequence — for example "the non-responses may be from people who do not use the service, so the estimated proportion who use it will be too high."
- **Data cleaning:** marks for a sensible action (check original, standardise format, treat as missing) with a reason. "Remove the outlier" without justification earns little.
- **Outlier calculations:** method marks for substituting into the correct rule; accuracy marks for correct fences or identification. A conclusion in context is needed for the final mark.
- **Evaluation:** top answers appreciate that cleaning decisions are judgements that can change results, and that removing data reduces sample size.

## 5. Worked example

**Practice question:** A student surveys 80 pupils about daily screen time (in minutes). The results are summarised as $LQ=85$, median $=120$, $UQ=165$, mean $=138$, standard deviation $=29$. One pupil reports 480 minutes. (a) Test whether 480 is an outlier using the interquartile-range rule. (b) Test whether it is an outlier using the mean ± 3 standard deviations rule. (c) Explain how the outlier affects the mean and standard deviation, and state which average and spread you would recommend. (7 marks)

**Model answer:**

(a) $IQR=165-85=80$. Upper fence: $UQ+1.5\times IQR=165+1.5\times80=165+120=285$. Since $480\gt 285$, 480 is an upper outlier by the IQR rule.

(b) Mean ± $3\times$ SD $=138\pm3\times29=138\pm87$, giving a range from $51$ to $225$. Since $480\gt 225$, 480 is also an outlier by the mean ± 3 SD rule.

(c) The outlier of 480 pulls the mean upwards, so the mean of 138 is higher than the value typical of most pupils, and it increases the standard deviation to 29 because it is far from the mean. The median (120) and IQR (80) are much less affected by the single extreme value. I would first check whether 480 is correct; if it is a genuine value, I would report the median and interquartile range as the more representative average and spread, and mention the outlier and its context (for example a pupil who games for eight hours a day).

**Why it earns marks:** Correct substitution and conclusion for both rules (4), correct explanation of the effect on mean and SD (2), and a justified choice of median/IQR with a practical check (1).

## 6. Exam tips

1. Learn both outlier rules exactly and write down the calculation, not just the answer.
2. In data-cleaning questions, always say **check the original record** before deciding to remove or correct a value.
3. Distinguish **missing** (no value), **incorrect format** (value in the wrong form), **incomplete response** (part of an answer missing), **unrealistic value** (impossible) and **outlier** (extreme but possible).
4. When evaluating bias, name the type and explain its direction: who is over-represented or under-represented?
5. Remember that reducing non-response improves representativeness; increasing sample size only helps reliability if the sample is unbiased.
6. Link outliers to choice of average: median/IQR are resistant; mean/SD are not.

## 7. Common mistakes

| Mistake | Fix |
| --- | --- |
| Treating every unusual value as an error to delete | Investigate; keep plausible extremes and report their effect |
| Confusing anomaly with outlier | Anomaly = doesn't fit the pattern; outlier = extreme value identified by inspection or a rule |
| Using the wrong quartiles in the outlier rule | Use $LQ-1.5IQR$ and $UQ+1.5IQR$; do not use the median |
| Forgetting that the outlier rules are not given in the exam | Learn them and show the substitution |
| Ignoring non-response in a survey | Report the response rate; low response can bias the conclusion |
| Saying a larger sample always fixes bias | A larger biased sample is still biased; improve sampling first |
| Mixing units or formats in a spreadsheet | Check units, dates and number formats before analysis |

## 8. Key terms

| Term | Simple definition |
| --- | --- |
| Bias | A systematic tendency that makes data unrepresentative or inaccurate |
| Selection bias | Bias caused by the way participants are chosen |
| Non-response bias | Bias caused because people who do not respond differ from those who do |
| Social desirability bias | Respondents giving answers they think will be approved of |
| Sensitivity | The personal, private or distressing nature of a question or topic |
| Missing data | A value or response that is absent |
| Incorrect format | A value recorded in the wrong form or unit for analysis |
| Incomplete response | A partially answered question or questionnaire |
| Unrealistic value | A value that is impossible or highly implausible |
| Anomaly | A value or pattern that does not fit the rest of the data |
| Data cleaning | Checking, correcting, standardising or removing problematic data before analysis |
| Response rate | Usable responses ÷ people asked × 100% |
| Outlier | An extreme value identified by inspection or by a stated rule |
| Interquartile range (IQR) | $UQ-LQ$ |
| Lower outlier | A value below $LQ-1.5IQR$ (or below mean − 3 SD) |
| Upper outlier | A value above $UQ+1.5IQR$ (or above mean + 3 SD) |
| Random error | Unpredictable variation around the true value that may average out |
| Systematic error | A consistent error in one direction that does not average out |

## 9. Specification links

This note covers CCEA GCSE Statistics 2260 Section 3 strand **Problems with data**: factors leading to bias in sampling or data collection including sensitivity; techniques for dealing with missing data, incorrect formats, non-responses, incomplete responses and unrealistic values; and identifying outliers by inspection and using the rules $\lt LQ-1.5IQR$, $\gt UQ+1.5IQR$, and outside mean ± 3 standard deviations. It also covers teacher guidance elaboration on anomalies, data cleaning, spreadsheet formats, response rate, random response for sensitive questions and the fact that outlier formulae are not given on question papers. It supports AO1 data-handling, AO2 interpretation and AO3 evaluation across Unit 1 and Unit 2.
