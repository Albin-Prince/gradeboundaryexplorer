**Specification:** AQA A-Level Computer Science 7517 — 4.5.3 Units of information.

## 1. Key facts

A **bit** is a single binary digit, 0 or 1, and is the fundamental unit of information. With n bits there are **2ⁿ** different values: 3 bits give 2³ = 8 patterns, from 000 to 111. A **byte** is a group of 8 bits and can represent 2⁸ = 256 different values. A **nibble** is 4 bits. A **word** is the group of bits a processor handles as one unit, such as 32 or 64 bits.

## 2. Binary and decimal prefixes

| Binary prefix | Symbol | Power of 2 | Decimal prefix | Symbol | Power of 10 |
| --- | --- | --- | --- | --- | --- |
| kibi | Ki | 2¹⁰ = 1,024 | kilo | k | 10³ = 1,000 |
| mebi | Mi | 2²⁰ = 1,048,576 | mega | M | 10⁶ = 1,000,000 |
| gibi | Gi | 2³⁰ | giga | G | 10⁹ |
| tebi | Ti | 2⁴⁰ | tera | T | 10¹² |

Historically, kilobyte and megabyte were often used for the binary values, but the specification now distinguishes **1 KiB = 2¹⁰ bytes = 1,024 bytes** from **1 kB = 10³ bytes = 1,000 bytes**. Storage manufacturers often quote decimal capacities, while operating systems may display binary values.

## 3. Worked example

How many different values can 12 bits represent? 2¹² = 4,096. How many bytes are needed to store 2,000 characters using one byte per character? 2,000 bytes = 2,000 / 1,024 ≈ 1.95 KiB. A file of 4 MiB equals 4 × 2²⁰ bytes = 4,194,304 bytes. The difference between 4 MiB and 4 MB is 4,194,304 − 4,000,000 = 194,304 bytes.

## 4. Exam tips and common mistakes

- Read the prefix carefully: KiB and kB are different.
- Use powers of two when a question says kibibytes, mebibytes or gibibytes.
- Remember 2ⁿ values from n bits, not 2n.
- Check whether the question asks for bytes, bits or a prefix; multiply or divide by 8 when converting between bits and bytes.

## 5. Specification link

AQA 7517, 4.5.3 Units of information (4.5.3.1–4.5.3.2): bits, bytes, 2ⁿ values, binary prefixes and decimal prefixes.
