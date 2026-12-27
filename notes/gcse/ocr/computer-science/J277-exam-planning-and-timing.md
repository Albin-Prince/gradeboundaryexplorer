**Specification:** OCR GCSE (9–1) Computer Science J277 · **Topic:** Exam Planning, Timing and Model Answers

Good revision and exam technique add marks even when your knowledge is secure. This note explains how to plan your revision, how to use the 90 minutes on each paper, how to answer each command word and how to structure longer answers. It finishes with a worked 8-mark answer.

## 1. At a glance

| Item | J277/01 Computer systems | J277/02 Computational thinking, algorithms and programming |
| --- | --- | --- |
| Time | 1 hour 30 minutes | 1 hour 30 minutes |
| Marks | 80 marks (50% of the GCSE) | 80 marks (50% of the GCSE) |
| Calculator | Not allowed | Not allowed |
| Question structure | Short, medium and one 8-mark extended response | Section A: 50 marks, short/medium plus one 6-mark question. Section B: 30 marks, Design, Write, Test and Refine |
| Suggested timing | About 1 minute per mark, plus reading and checking | About 50 minutes for Section A and 40 minutes for Section B |
| Assessment objectives | AO1 and AO2 | AO1, AO2 and AO3. Section B assesses AO3 only |

Across the whole GCSE the assessment objectives are **AO1 30%**, **AO2 40%** and **AO3 30%**. There is one examination series each year in May and June; all examined components must be taken in the same series. Check your exact exam dates with your teacher.

## 2. What you need to know

### Revision plan
Revise both papers together rather than leaving Paper 2 until the end. A practical weekly cycle is:
1. **Learn** one small section of the specification, such as 1.3 networks or 2.3 testing.
2. **Recall** it without notes: write definitions, draw a truth table or trace an algorithm.
3. **Practise** past-paper questions on that section under timed conditions.
4. **Mark** your answers against the mark scheme and write down the exact wording you missed.
5. **Fix** the gap by rereading the note and redoing the question.
6. **Revisit** it after a few days and mix it with earlier topics.

| Paper 1 focus | Paper 2 focus |
| --- | --- |
| 1.1 CPU, fetch-execute, registers, performance, embedded systems | 2.1 Computational thinking, flowcharts, trace tables, searching and sorting |
| 1.2 Memory and storage, data units, binary/hex, data representation, compression | 2.2 Programming fundamentals, data types, strings, files, arrays, subprograms, records, SQL |
| 1.3 Networks, hardware, Internet, DNS, topologies, protocols, layers, encryption | 2.3 Defensive design, validation, testing, test data, error types |
| 1.4 Cyber security threats and prevention | 2.4 Boolean logic and truth tables |
| 1.5 Operating systems and utility software | 2.5 Languages, translators and IDEs |
| 1.6 Legal, ethical, cultural and environmental impacts | Section B: Design, Write, Test and Refine practice |

### Command words
| Command word | What to do |
| --- | --- |
| State, identify, give | Give a brief, precise answer. One mark usually needs one fact, name or value; no long explanation. |
| Describe | Give a detailed account of what something is or how it works. |
| Explain | Give a reason and a consequence: what happens and why, or how and why. |
| Compare | Give similarities and differences, referring to both things throughout. |
| Calculate | Work out a numerical answer and show your working. |
| Convert | Change a value from one form to another, such as denary to binary. |
| Complete | Fill in missing code, a truth table, a trace table or a diagram. |
| Analyse | Break something down and explain the parts, relationships or effects. |
| Discuss, evaluate, justify | Give a balanced judgement supported by reasons and examples. |

When a question uses a scenario, name the specific device, user, data or organisation from the scenario so your answer is applied.

### Timing on Paper 1
- Spend about 1–2 minutes scanning the paper and noting the 8-mark question.
- Work through the paper in order. Roughly one minute per mark leaves a little time for reading, planning the 8-mark answer and checking.
- Short-answer questions should take seconds to a minute; do not write an essay for a 1-mark "State" question.
- Spend about 10–12 minutes on the 8-mark extended response, including a one-minute plan.
- If a calculation or definition stalls you, mark the question and return to it after answering the rest.
- Reserve the last 5–8 minutes to check units, working, truth tables and whether every question has an answer.

### Timing on Paper 2
OCR's sample paper advises about **50 minutes for Section A** and **40 minutes for Section B**.
- Section A has 50 marks, including one 6-mark question. Give the 6-mark question about 6–7 minutes and aim for six clear points.
- Do not let an algorithm question in Section A eat into Section B time. If you get stuck, write the part you know, flag the question and move on.
- Section B has 30 marks for Design, Write, Test and Refine. Read the whole section first so you know what program is being built.
- Write and Refine answers must use OCR Exam Reference Language or a high-level language. Choose one language and stay consistent.
- Keep the last few minutes to dry-run your code, check trace table rows and make sure no question is blank.

### Answer technique
**Short answers:** match the number of marks. A 2-mark question needs two separate points. Do not repeat the same idea in different words.

**Explain questions:** use a because/so link. For example: "A larger cache improves performance because more frequently used instructions are stored close to the CPU, so the CPU waits less often for slower RAM."

**6-mark Section A questions:** these are points-based. Write six distinct, accurate points, each in a clear sentence or on its own line. Do not spend time on a long introduction or conclusion.

**8-mark Paper 1 extended response:** plan for one minute. Write an opening that defines the issue, two or three developed paragraphs that cover different impacts or sides, and a short conclusion with a clear judgement. Include technical terms and apply every point to the context.

**Calculations:** write the formula, substitute the numbers, work out the answer and add the unit. Showing working can earn marks even if the final number is wrong.

**Trace tables:** make one column for every variable and one for output. Add a row for the initial values and a row for every iteration. Follow each assignment exactly.

Here is a short trace example:

```python
total = 0
for value in [4, 9, 2]:
    total = total + value
print(total)
```

| Stage | `value` | `total` | Output |
| --- | --- | --- | --- |
| Before loop | — | 0 | |
| Iteration 1 | 4 | 4 | |
| Iteration 2 | 9 | 13 | |
| Iteration 3 | 2 | 15 | |
| After loop | — | 15 | 15 |

## 3. What the examiner wants

- **Every question attempted.** An unanswered question cannot earn marks, even a partial answer can.
- **The right depth for the marks.** One clear point per mark on short questions; developed reasoning and a judgement on extended answers.
- **Precise terminology.** Use terms such as volatile, protocol, validation, syntax error, logic error and data minimisation correctly.
- **Working and units.** Show calculations and state units; complete every row of a truth table or trace table.
- **Proper code format.** Write code in a recognisable high-level language or OCR Exam Reference Language; never answer a Write/Refine question in plain English.
- **Applied answers.** Link points to the scenario and avoid generic lists.
- **Legible, organised answers.** Clear paragraphs or numbered points make your reasoning easy to follow and mark.

## 4. Mark scheme in plain words

For **points-based questions**, each valid point earns a mark. The mark scheme lists acceptable answers; a precise synonym is accepted, but a vague statement is not. If a question asks for two examples, giving the same example twice earns only one mark.

For **extended response questions**, examiners use levels of response and choose the level that best fits the whole answer:
- **Top level:** accurate, detailed and sustained. It covers more than one side, uses specific terms and examples, and reaches a well-supported judgement.
- **Middle level:** mostly accurate with some development, but uneven detail or a weak balance.
- **Low level:** brief, simple or largely unsupported points.
- **0 marks:** nothing relevant.

A high-scoring answer is not the longest one. It is focused, accurate and answers the exact command word. In calculations, correct method earns credit; in trace tables, correct rows and values earn credit; in Section B Write questions, correct logic and precise constructs earn credit.

## 5. Worked example

**Question:** A school is considering using facial recognition to take students' attendance at the start of each lesson. Discuss the ethical, legal and practical issues raised by this proposal. (8 marks)

**Model answer:** Facial recognition could make attendance faster and more accurate, because the system would identify each student automatically rather than a teacher calling names. This saves lesson time and produces a digital record that can be checked later. However, it also raises serious ethical issues. Students would be monitored every day and may feel that they are not trusted. Some students may feel embarrassed or anxious about having their face scanned, and the system could be less accurate for some faces or for students wearing glasses, head coverings or religious dress, which would be unfair if it led to wrong records.

From a legal point of view, facial images are biometric personal data, so the school would have to follow the Data Protection Act 2018. It would need a lawful reason for collecting the data, collect only what is necessary, keep the data secure and explain clearly how it is used. A data breach could expose sensitive information about children. The school would also need to check whether the system's licence allows it to store and process faces in the way it plans.

In practice, the system would cost money to buy, install and maintain, and it could fail if lighting is poor or a camera is blocked. The school should consider a less intrusive alternative, such as a card reader or teacher registration, and compare its accuracy and cost with facial recognition. Students and parents should be consulted before any decision is made.

Overall, facial recognition could improve attendance recording, but the benefits only outweigh the ethical and legal risks if the school can show a lawful need, protect the data, test the system for accuracy and fairness, and give students and parents a clear explanation and an alternative. Without those safeguards, the school should not use it.

## 6. Exam tips

- Make a topic checklist from both specifications and tick each sub-topic after you can answer questions on it without notes.
- Practise past papers under timed conditions, especially Paper 2 Section B, so you know how long coding and trace tables take.
- Learn to recognise the 8-mark extended response and plan it for one minute before writing.
- For explain questions, always add "because" or "so" to turn a fact into a reason.
- For calculation questions, write the formula and units every time; calculators are not allowed.
- Keep a "mistakes" page of mark-scheme wording you missed and review it before the exam.
- On the day, read every question twice, check whether it asks for a definition, explanation or evaluation, and never leave a question blank.

## 7. Common mistakes

- **Spending too long on Section A in Paper 2.** Protect the 40 minutes for Section B, where Write and Refine questions carry many marks.
- **Answering Write or Refine questions in natural English.** Use OCR Exam Reference Language or a high-level language as required.
- **Not showing working.** You can lose method marks even if you can do the calculation mentally.
- **Forgetting units.** Always state bits, bytes, KB, MB, GB or TB.
- **Giving only a definition for an explain question.** Add the consequence or reason.
- **Writing a one-sided 8-mark answer.** Discuss benefits and drawbacks, then judge.
- **Leaving trace table cells blank or missing iterations.** Complete every variable column and row.
- **Using `=` instead of `==` in conditions or `==` instead of `=` in SQL.** Match the language you are writing.
- **Ignoring the scenario.** Answer with the named users, devices and data from the question.
- **Running out of time because of neatness or one hard question.** Mark and return; every question deserves an attempt.

## 8. Key terms

| Term | Simple definition |
| --- | --- |
| Command word | The verb in a question that tells you what kind of answer is needed. |
| Tariff | The number of marks available for a question. |
| Points-based mark scheme | A mark scheme where each correct, relevant point earns a mark. |
| Levels of response | A mark scheme that judges the overall quality of an extended answer using levels. |
| Extended response | A longer answer, such as the 8-mark question in Paper 1, that develops a sustained argument. |
| AO1 | Assessment objective for knowledge and understanding of key concepts. |
| AO2 | Assessment objective for applying knowledge and understanding. |
| AO3 | Assessment objective for analysing problems and designing, programming and refining solutions. |
| OCR Exam Reference Language | OCR's formal pseudocode, accepted for algorithm answers in Section B. |
| Trace table | A table recording each variable's value after each step or iteration. |

## 9. Specification links

This note covers the assessment arrangements for **J277/01 Computer systems** and **J277/02 Computational thinking, algorithms and programming**: the timings, marks, question types, assessment objectives and command words in Section 3 of the OCR J277 specification. Both papers are compulsory and there is no assessed NEA. Check your exam timetable and any specification updates with your teacher.
