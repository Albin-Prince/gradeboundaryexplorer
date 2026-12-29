**Specification:** AQA A-Level Computer Science 7517 — 4.5.4.8 Normalisation of floating point form.

## 1. Specification content

Know why floating point numbers are normalised and be able to normalise un- normalised floating point numbers with positive or negative mantissas.

## 2. Detail and application

- A normalised binary floating-point mantissa starts with 01 for a positive number or 10 for a negative number, which keeps the leading significant bit fixed. Moving the mantissa changes the exponent, so the value stays the same while range and precision are preserved.
- **Applied example:** Represent −5 in 8-bit two's complement: +5 = 00000101; invert = 11111010; add 1 = 11111011. Check: −128 + 64 + 32 + 16 + 8 + 2 + 1 = −5. For floating…

## 3. Exam tip and common mistake

- **Exam tip:** In a 4.5.4.8 answer, show the units, bit width and working, not just the final value.
- **Common mistake:** Do not forget leading zeros, sign bits or the stated number of bits when converting or adding.

## 4. Specification link

AQA A-Level Computer Science 7517, 4.5.4.8 Normalisation of floating point form.