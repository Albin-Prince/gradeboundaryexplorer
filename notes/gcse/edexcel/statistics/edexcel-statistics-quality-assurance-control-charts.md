**Specification:** Edexcel GCSE Statistics 1ST0 · **Topic:** Quality Assurance and Control Charts

## 1. At a glance

| Concept | Meaning |
| --- | --- |
| Specification reference | 2g.01–2g.02 |
| Tier coverage | **Higher tier only** — Foundation students are not assessed on section 2g |
| Sample means | Means of repeated samples are more closely clustered than individual values from the same population |
| Control chart | A graph of a sample statistic (mean, median or range) plotted in sample order against an expected value |
| Warning lines | Set at the expected value $\pm 2$ standard deviations of the sample statistic |
| Action lines | Set at the expected value $\pm 3$ standard deviations of the sample statistic |
| Typical frequencies | Almost all sample statistics lie inside the action lines; only about **1 in 20** lie outside the warning lines |
| Action | Outside warning line (but inside action line): investigate / take another sample; outside action line: stop the process and take corrective action |

This note covers **2g Quality assurance**: why sample means vary less than individual values, and how control charts with warning and action lines are used to monitor a process.

## 2. What you need to know

### Why sample means are more closely clustered

Individual values from a population vary: in a school, student heights range widely. If you take a sample of, say, 30 students and calculate the **mean height**, the sample mean is much less variable than an individual height. If you repeat this for many samples of the same size, the set of **sample means** is **more closely distributed** (has less spread) than the set of individual values from the same population. Edexcel uses the example of mean heights from each class in a school showing less variation than the heights of all students.

This is the basis of quality assurance: a sample statistic (such as the mean, median or range of a sample) is plotted over time, and its usual variation is described by warning and action limits. When the statistic moves outside those limits, it signals that the process may have changed and needs attention.

### Control charts and limits

A **control chart** plots a sample statistic against the sample number or time. It has:

- A **centre line** at the expected value (the target or historical process average).
- **Warning lines** at the expected value $\pm 2$ standard deviations of the sample statistic.
- **Action lines** (also called action limits) at the expected value $\pm 3$ standard deviations of the sample statistic.

The guidance states that warning lines are set at **$\pm 2$ standard deviations** of the sample mean from the expected value, and action lines at **$\pm 3$ standard deviations**. If the statistic plotted is a sample median or sample range, the same idea applies using its expected value and standard deviation. You must know the actions to take if a sample value falls outside each type of limit.

Almost all sample means, medians or ranges fall inside the action lines, and only about **1 in 20 (5%)** fall outside the **warning lines**. So a single point between the warning and action lines is relatively unusual (about a 5% chance for any one sample) and prompts investigation; a point beyond an action line is very unusual and indicates that the process may be out of control.

### Interpreting a control chart

- **In control:** points fluctuate randomly within the warning lines, around the expected value, with no obvious trend or pattern.
- **Warning signal:** a point falls **outside a warning line but inside the action lines**. Take action such as checking the measurement, investigating a possible cause, or taking another sample to see whether the value is a one-off.
- **Action signal:** a point falls **outside an action line**. Stop the process, investigate the cause and take corrective action before continuing.
- Also look for runs or trends (several points moving steadily in one direction) even if none is beyond a limit; these can indicate a gradual change in the process. The specification focuses on warning and action lines, but mentioning a trend or pattern strengthens an evaluation.

Example: for a drink-filling machine the expected mean fill is 500 ml and the standard deviation of the sample mean is 2 ml. Warning lines are at $500\pm 2(2)=496$ ml and 504 ml; action lines are at $500\pm 3(2)=494$ ml and 506 ml. A sample mean of 505 ml lies between the upper warning line (504) and upper action line (506): investigate and take another sample. A sample mean of 493 ml lies below the lower action line (494): stop the machine and correct it.

### Why quality assurance matters

Control charts allow a manufacturer or service to detect problems early, before too many defective items are produced. They distinguish **normal variation** (common causes, within limits) from **unusual variation** (special causes, outside limits). Reacting to every small fluctuation would waste time; ignoring genuine shifts would produce poor quality. Limits are based on the usual variability of the statistic, so the chart provides an objective rule for when to act.

## 3. What the examiner wants

- Clear explanation that sample means (and medians/ranges of samples) vary less than individual values from the same population.
- Correct identification of warning lines as $\pm 2$ standard deviations and action lines as $\pm 3$ standard deviations from the expected value.
- Correct calculation of warning and action limits from given values.
- Correct interpretation of a plotted point: inside limits, outside warning line, or outside action line, with the corresponding action.
- Awareness that about 1 in 20 values fall outside warning lines and almost all are within action lines.
- A conclusion in context: whether the process appears to be in control and what should be done next.

## 4. Mark scheme in plain words

- **Explanation marks:** state that sample means are less spread out/clustered more closely than individual values, and relate this to taking repeated samples of the same size.
- **Calculation marks:** calculate $\pm 2\sigma$ for warning lines and $\pm 3\sigma$ for action lines around the expected value. Give units and label upper/lower limits.
- **Interpretation marks:** name the zone (outside warning but inside action, or outside action) and give the matching action. Link the decision to the product or process in the question.
- **Evaluation marks:** mention that a single point outside a warning line may be normal variation, which is why further sampling/investigation is sensible; a point outside an action line is strong evidence something has changed.

## 5. Worked example

**Practice question:** A factory produces packets of biscuits with a target mean mass of 250 g. For samples of 10 packets, the standard deviation of the sample mean is 1.5 g.

(a) Calculate the warning lines and action lines for a control chart of sample means. (2 marks)

(b) The sample means for eight consecutive samples are: 250.4, 249.2, 252.1, 251.0, 248.7, 250.8, 253.6, 249.5 (grams). Identify any points that give a warning signal or an action signal, and state what should be done. (3 marks)

(c) Explain why the sample means are more closely clustered than the masses of individual packets. (1 mark)

**Model answer:**

(a) Warning lines: $250\pm 2(1.5)=250\pm 3$, so **247 g and 253 g**. Action lines: $250\pm 3(1.5)=250\pm 4.5$, so **245.5 g and 254.5 g**.

(b) Compare each sample mean with the limits:
- 252.1 g is inside the upper warning line (253 g).
- 248.7 g and 253.6 g are both outside the warning lines. 248.7 is above the lower action line (245.5) and 253.6 is below the upper action line (254.5), so both give a **warning signal** (outside warning, inside action).
- No sample mean lies outside the action lines (all are between 245.5 and 254.5).

For the warning signals, the factory should investigate possible causes (for example, check the weighing equipment and recent batches) and take further samples; a single point outside a warning line can occur by chance about 1 in 20 times, so another sample helps decide whether the process has really shifted. If a future mean falls below 245.5 g or above 254.5 g, that is an **action signal**: stop the process and take corrective action.

(c) Individual packets vary in mass due to many small random factors, but a sample mean averages ten packets, so high and low masses tend to cancel. The set of sample means is therefore more closely clustered around the expected mean than the set of individual packet masses.

**Why it earns marks:** It calculates both sets of limits with units, correctly classifies points relative to warning/action lines, gives the appropriate action with a reason, and explains the reduced variation of sample means.

## 6. Exam tips

1. Label warning lines $\pm 2$ standard deviations and action lines $\pm 3$ standard deviations — do not swap them.
2. Calculate limits from the **expected value** given in the question, using the standard deviation of the **sample statistic** (commonly the sample mean).
3. Classify a point precisely: inside warning lines, outside warning but inside action, or outside action.
4. Remember "about 1 in 20 outside warning lines" and "almost all inside action lines"; use these to justify investigation rather than immediate alarm at a warning point.
5. Use the context: say what the process makes and what stopping or investigating means in practice.
6. Section 2g is **Higher tier only**; Foundation candidates do not need this note.

## 7. Common mistakes

| Mistake | Fix |
| --- | --- |
| Using $\pm 2\sigma$ for action lines and $\pm 3\sigma$ for warning lines | Warning lines = $\pm 2\sigma$; action lines = $\pm 3\sigma$ |
| Comparing individual packet masses with limits for sample means | Limits apply to the plotted sample statistic (mean, median or range) |
| Stopping the process for any point outside a warning line | Investigate/take further samples for a warning signal; stop and correct for an action signal |
| Forgetting ± on both sides | Draw and calculate both upper and lower limits |
| Saying sample means vary more than individual values | Sample means vary less because averaging reduces random variation |
| Giving no conclusion in context | State whether the process is in control and what the factory should do next |

## 8. Key terms

| Term | Simple definition |
| --- | --- |
| Quality assurance | Monitoring a process to ensure it meets required standards |
| Sample mean | The mean of a sample, used to estimate the process mean |
| Control chart | A graph of a sample statistic over time with expected value and limit lines |
| Centre line | The expected value around which a control chart is centred |
| Warning line | Limit set at the expected value $\pm 2$ standard deviations of the sample statistic |
| Action line (action limit) | Limit set at the expected value $\pm 3$ standard deviations of the sample statistic |
| In control | The process shows only usual random variation within the warning limits |
| Out of control | A point is outside an action line (or there is a systematic pattern), requiring corrective action |
| Sample statistic | A value calculated from a sample, such as the sample mean, median or range |

## 9. Specification links

This note covers Edexcel GCSE Statistics 1ST0 **2g Quality assurance (2g.01–2g.02)**, which is **Higher tier only**: knowing that a set of sample means are more closely distributed than individual values from the same population; and using action and warning lines in quality assurance sampling applications. It includes control charts for sample mean, median or range, with warning lines at $\pm 2$ standard deviations of the sample mean from the expected value, action lines at $\pm 3$ standard deviations, the idea that almost all values fall inside action lines and only about 1 in 20 fall outside warning lines, and the action to take when a value falls outside each type of limit. Foundation tier does not assess section 2g.
