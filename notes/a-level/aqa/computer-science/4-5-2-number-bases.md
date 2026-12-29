**Specification:** AQA A-Level Computer Science 7517 — 4.5.2 Number bases.

## 1. Key facts

A **number base** says how many different digits are used in a positional number system. The base is written as a subscript, such as 67₁₀, 10011011₂ or AE₁₆.

- **Decimal (base 10)** uses digits 0–9, with place values powers of 10: ..., 100, 10, 1, 0.1.
- **Binary (base 2)** uses digits 0 and 1, with place values powers of 2: ..., 8, 4, 2, 1, 1/2, 1/4.
- **Hexadecimal (base 16)** uses digits 0–9 and A=10, B=11, C=12, D=13, E=14, F=15, with place values powers of 16: ..., 256, 16, 1.

## 2. Conversions

- **Binary to decimal:** multiply each bit by its place value and add. For example 1011₂ = 8 + 0 + 2 + 1 = 11₁₀.
- **Decimal to binary:** repeatedly divide by 2 and read remainders bottom-up, or subtract the largest powers of 2. For 45: 45 = 32 + 8 + 4 + 1, so 00101101₂ in 8 bits.
- **Binary to hexadecimal:** split bits into groups of four from the right (pad with leading zeros), then convert each group. 1011 1110₂ = BE₁₆.
- **Hexadecimal to binary:** replace each hex digit with four bits. 2F₁₆ = 0010 1111₂.
- **Hexadecimal to decimal:** sum digit × place value, for example BE₁₆ = 11 × 16 + 14 × 1 = 190₁₀.

## 3. Why hexadecimal is used

One hexadecimal digit represents exactly four binary bits (one nibble), so long binary values such as memory addresses and colour codes become shorter and easier for humans to read and check. Converting between hex and binary is direct, unlike decimal to binary. Error-prone strings of 32 bits are easier to copy accurately as 8 hex digits.

## 4. Exam tips and common mistakes

- Show the place values in a table for conversions.
- Pad the leftmost group with zeros when converting binary to hex.
- Do not group bits from the left unless the total number of bits is a multiple of four.
- Remember that subscript 16 is hexadecimal, not decimal.

## 5. Specification link

AQA 7517, 4.5.2 Number bases (4.5.2.1): decimal, binary and hexadecimal bases, conversions and hexadecimal as shorthand for binary.
