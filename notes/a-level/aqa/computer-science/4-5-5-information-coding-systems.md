**Specification:** AQA A-Level Computer Science 7517 — 4.5.5 Information coding systems.

## 1. Characters and character codes

A decimal digit can be stored in two different ways. Its **pure binary** value is the number itself, for example 7 = 00000111₂. Its **character code** is the code point used to display the character '7', for example ASCII 55 = 00110111₂. A program that reads a character '7' must convert it to a numeric 7 before doing arithmetic.

**ASCII** uses 7 bits for 128 characters, including control codes, digits, upper- and lower-case letters and punctuation. Extended ASCII uses 8 bits for 256 characters. **Unicode** was introduced to represent the characters of many languages and symbols in one standard. It assigns a unique code point to each character and uses encodings such as UTF-8, UTF-16 and UTF-32 to store those code points in different numbers of bytes.

## 2. Error checking and correction

- **Parity bit:** an extra bit added so the total number of 1s is even (even parity) or odd (odd parity). It detects any single-bit error but cannot correct it or reliably detect an even number of errors.
- **Majority voting:** store or transmit each bit three times and take the majority value. One error can be corrected by majority; two or three errors in the same triple cause failure.
- **Checksum:** calculate a value from the data (for example the sum of byte values modulo 256) and send it with the data. The receiver recalculates and compares; a mismatch signals corruption.
- **Check digit:** a digit calculated from the other digits using a rule (for example ISBN or barcode check digits) to detect mistyped numbers. Weighted schemes detect transpositions better than a simple sum.

## 3. Worked example

Add even parity to the 7-bit code 1001101. It contains four 1s, already even, so the parity bit is 0. If one bit flips during transmission, the received byte has odd parity and the error is detected. For ISBN-10, each digit is multiplied by its position weight and the check digit makes the total divisible by 11.

## 4. Exam tips and common mistakes

State whether parity is even or odd. Remember that parity detects but does not correct; majority voting corrects one error. Do not confuse ASCII (character encoding) with pure binary values. Check digit calculations often use modulo 10 or 11.

## 5. Specification link

AQA 7517, 4.5.5 Information coding systems (4.5.5.1–4.5.5.3): character form of a decimal digit, ASCII and Unicode, parity, majority voting, checksums and check digits.
