**Specification:** AQA GCSE Computer Science 8525 · **Topic:** Paper 2 Overview: Computing Concepts

Paper 2 tests the theory behind how computers store data, run programs, communicate and stay secure. It also tests relational databases and SQL. It is worth half of your GCSE and rewards precise definitions, clear explanations and balanced extended answers.

## 1. At a glance

| Item | Detail |
| --- | --- |
| Paper | Paper 2: Computing Concepts (8525/2) |
| Time | 1 hour 45 minutes |
| Marks | 90 marks |
| Weighting | 50% of the GCSE |
| Content | 3.3 Data representation, 3.4 Computer systems, 3.5 Computer networks, 3.6 Cyber security, 3.7 Relational databases and SQL, 3.8 Ethical, legal and environmental impacts |
| Question types | Multiple choice, short answer, longer answer, SQL programming and extended response |
| Answer format | Written paper; SQL answers are written by hand |
| Calculator | Not allowed |
| Coursework or NEA | None; the qualification is assessed by two written papers only |

## 2. What you need to know

### What Paper 2 covers

| Section | Topic | Main content |
| --- | --- | --- |
| 3.3 | Fundamentals of data representation | Binary, decimal and hexadecimal; conversions; units of information; binary addition and shifts; character sets; bitmaps; sound; compression (Huffman coding and run length encoding) |
| 3.4 | Computer systems | Hardware and software; Boolean logic; system and application software; translators; CPU architecture, memory and storage; cloud storage; embedded systems |
| 3.5 | Fundamentals of computer networks | Network types; wired and wireless networks; protocols; TCP/IP model; network security methods |
| 3.6 | Cyber security | Cyber security threats; social engineering; malware; penetration testing; prevention and detection methods |
| 3.7 | Relational databases and SQL | Tables, records, fields, data types, primary and foreign keys; reducing redundancy and inconsistency; SQL queries |
| 3.8 | Ethical, legal and environmental impacts | Ethical, legal, privacy and environmental issues of digital technology, including cybersecurity, mobile and wearable technology, wireless networks, cloud storage, hacking, implants and autonomous vehicles |

### What changed for 2027 exams

The current specification applies to exams from summer 2027. It removed some older content from previous versions: references to the Von Neumann architecture, optical storage, LAN star and bus topologies, and the Ethernet, Wi-Fi, UDP and FTP protocols. You do not need to revise those for the current exams, although older past-paper questions may mention them. The four-layer TCP/IP model is still required, with TCP, IP, HTTP, HTTPS, SMTP and IMAP.

### How questions are set

Questions begin with multiple-choice and short-answer items, then move to longer explanations and extended-response questions. SQL questions give you tables or ask you to write a query, insert a record, update data or delete a record. Paper 2 also rewards clear extended answers that give both sides of an issue and reach a justified conclusion.

## 3. What the examiner wants

On Paper 2, AO1 knowledge and understanding carries about 26% of the paper, AO2 application about 20% and AO3 analysis about 4%. Definitions and explanations must be precise, and you must apply knowledge to the scenario in the question.

| Command word | What to do |
| --- | --- |
| State or identify | Give the name, value or fact only |
| Describe | Say what something is or does, with correct detail |
| Explain | Give a reason or say how and why something happens |
| Calculate | Show the working and give the unit or number base where needed |
| Write (SQL) | Use exact table and field names and correct SQL clauses |
| Discuss or evaluate | Give arguments for and against, use examples, and reach a clear judgement |

For a calculation, show your working so you can earn method marks even if the final answer slips. For an explanation, link cause and effect using words such as "because", "so" and "therefore". For a discussion, keep the answer balanced and return to the question at the end.

## 4. Mark scheme in plain words

- **Multiple choice:** one mark for the correct option.
- **Short-answer recall:** one mark for each precise point or definition keyword. For example, hardware is the physical parts and software is the programs or instructions.
- **Explain questions:** marks depend on linked points. "It is faster" alone is weak; "the larger cache stores more frequently used instructions close to the CPU, so fewer slowdowns occur while fetching from RAM" earns more.
- **Calculations:** method marks can be awarded even when the final answer is wrong. Formula and units matter: image size uses width × height × colour depth, and sound size uses sampling rate × resolution × seconds.
- **SQL:** one mark per correct clause or element. In a two-table query, marks usually reward the chosen fields, both tables, the link between the primary and foreign keys, the filter condition and any required sorting. Minor case and spacing differences do not matter, but field names must be spelt exactly as given.
- **Extended response:** the top level needs developed points on both sides, accurate computer science terminology, a specific example, and a justified conclusion. A list of vague advantages and disadvantages sits lower.

## 5. Worked example

**Question (4 marks):** A database has two tables. `Student` contains `StudentID`, `FirstName`, `LastName` and `YearGroup`. `Result` contains `ResultID`, `StudentID`, `Subject` and `Score`. Write an SQL query to list the first name, last name and score of every Year 10 student who scored more than 60 in Computer Science. Sort the results by score from highest to lowest. [4 marks]

**Model answer:**

```sql
SELECT Student.FirstName, Student.LastName, Result.Score
FROM Student, Result
WHERE Student.StudentID = Result.StudentID
  AND Student.YearGroup = 10
  AND Result.Subject = 'Computer Science'
  AND Result.Score > 60
ORDER BY Result.Score DESC;
```

**Why this earns the marks:** the `SELECT` list names the three fields required; `FROM` names both tables; the `WHERE` clause links the primary key `Student.StudentID` to the foreign key `Result.StudentID`, then adds both filters with `AND`; `ORDER BY ... DESC` sorts highest first. Text values use single quotation marks and numbers do not. The `INNER JOIN ... ON` form is also accepted, for example `FROM Student INNER JOIN Result ON Student.StudentID = Result.StudentID`.

## 6. Exam tips

1. Learn definitions word for word enough to be precise, then practise explaining them with an example from a real device or service.
2. For data-representation calculations, write the formula, substitute the values, calculate carefully and state the unit with your answer.
3. In SQL, write each clause on its own line: `SELECT`, `FROM`, `WHERE`, `ORDER BY`. Check field names and table names against the question.
4. For two-table SQL, always include the link between primary and foreign keys. Without it, every row in one table pairs with every row in the other.
5. For compare or evaluate questions, use a structure: point, evidence or example, explanation, mini-judgement. Aim for two developed points on each side when the question asks for a balanced view.
6. Use correct technical vocabulary: "uses more bandwidth" is weaker than "transfers more data per second".
7. Attempt SQL even if you are unsure of the whole query; the `SELECT` and `FROM` lines can earn marks on their own.

## 7. Common mistakes

- **Forgetting the table link in a two-table SQL query.** Add `Student.StudentID = Result.StudentID` in `WHERE` or use `INNER JOIN ... ON`.
- **Using `==` instead of `=` in SQL.** SQL checks equality with a single `=`.
- **Mixing up bits and bytes.** A byte is 8 bits. Convert units carefully and keep the prefixes consistent (1 kB is 1,000 bytes in this specification).
- **Confusing sample rate and sample resolution.** Sample rate is how many samples are taken per second (hertz); resolution is the number of bits used for each sample.
- **Writing vague extended answers.** "It is bad for privacy" needs a specific example and an explanation of who is harmed and how.
- **Trying to answer questions about removed content instead of the current specification.** Check whether a topic, such as optical storage or UDP, is still on the current spec before revising it.
- **Ignoring the scenario in the question.** If the question is about a hospital, use hospital examples rather than generic ones.

## 8. Key terms

| Term | Simple definition |
| --- | --- |
| Data representation | The way data such as numbers, text, images and sound is stored in binary form |
| Hexadecimal | A base-16 number system using digits 0–9 and A–F; convenient shorthand for binary |
| Boolean logic | Logic using gates or operators such as NOT, AND, OR and XOR to process true/false signals |
| Protocol | An agreed set of rules for how devices communicate over a network |
| Encryption | Encoding data so that only authorised people with the key can read it |
| Cyber security | The processes, practices and technologies that protect systems and data from attack, damage or unauthorised access |
| Relational database | A database with multiple tables linked using primary and foreign keys |
| Primary key | A field whose value uniquely identifies each record in a table |
| Foreign key | A field in one table that holds the value of a primary key from another table, linking the two |
| SQL | Structured Query Language; a language used to retrieve and change data in a relational database |
| Redundancy | Duplication of the same data in more than one place |
| Extended response | A longer answer that develops points in detail and often asks you to evaluate or justify a view |

## 9. Specification links

- 3.3 Fundamentals of data representation, 3.4 Computer systems, 3.5 Fundamentals of computer networks, 3.6 Cyber security, 3.7 Relational databases and structured query language (SQL), and 3.8 Ethical, legal and environmental impacts of digital technology on wider society, including issues of privacy.
- Paper 2 draws its content from all sections 3.3–3.8.
- This note matches AQA GCSE Computer Science 8525 specification version 1.5 (November 2026) for exams from summer 2027. Confirm any specification updates with your teacher.
