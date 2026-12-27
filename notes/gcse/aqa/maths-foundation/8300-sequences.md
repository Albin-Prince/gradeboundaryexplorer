**Specification:** AQA GCSE Mathematics 8300 (Foundation tier) · **Topic:** Sequences · **Spec references:** A23–A25 (Foundation content)

A sequence is an ordered list of numbers or terms that follows a rule. You need to generate terms from a rule, recognise special sequences, and find the $n$th term of a linear sequence. Sequences often appear in pattern questions where you count dots, matchsticks or tiles.

## 1. Key terms and formulas

- **Term:** one number or item in a sequence. The first term is $T_1$ or $a_1$, the second is $T_2$, and so on.
- **Term-to-term rule:** a rule that tells you how to get the next term from the previous term, such as "add $4$".
- **Position-to-term rule:** a rule that gives any term from its position $n$, such as $T_n = 4n + 1$.
- **Arithmetic (linear) sequence:** a sequence with a constant **common difference**, such as $5, 9, 13, 17$ (difference $+4$).
- **Geometric sequence:** a sequence where each term is multiplied by the same number, such as $3, 6, 12, 24$ (multiply by $2$).
- **Quadratic sequence:** a sequence where the first differences change, but the **second differences** are constant.
- **nth term formula for a linear sequence:** $T_n = dn + c$, where $d$ is the common difference and $c$ is chosen to fit the first term.

## 2. Generating sequences

Use a term-to-term rule by applying it repeatedly. Starting at $7$ with rule "add $6$": $7, 13, 19, 25, 31, \ldots$

Use a position-to-term rule by substituting $n = 1, 2, 3, \ldots$ into the formula. For $T_n = 5n - 3$:

- $n = 1$: $5(1) - 3 = 2$;
- $n = 2$: $5(2) - 3 = 7$;
- $n = 3$: $5(3) - 3 = 12$.

So the sequence starts $2, 7, 12, 17, \ldots$

Rules can also be described in words: "start at $4$ and double each time", or "add consecutive odd numbers".

## 3. Special sequences to recognise

| Sequence | Name | Rule |
| --- | --- | --- |
| $1, 3, 6, 10, 15, \ldots$ | Triangular numbers | Add $2, 3, 4, 5, \ldots$ |
| $1, 4, 9, 16, 25, \ldots$ | Square numbers | $T_n = n^2$ |
| $1, 8, 27, 64, 125, \ldots$ | Cube numbers | $T_n = n^3$ |
| $2, 5, 8, 11, \ldots$ | Arithmetic sequence | Add $3$ each time |
| $3, 6, 12, 24, \ldots$ | Simple geometric sequence | Multiply by $2$ |
| $1, 1, 2, 3, 5, 8, \ldots$ | Fibonacci-type | Add the two previous terms |
| $2, 5, 10, 17, 26, \ldots$ | Quadratic sequence | Rule $T_n = n^2 + 1$ |

**Quadratic sequences.** Work out the differences between consecutive terms:

$$2, 5, 10, 17, 26$$
$$+3 \quad +5 \quad +7 \quad +9$$
$$+2 \quad +2 \quad +2$$

The first differences change, but the second differences are all $2$. A sequence with constant second difference is quadratic. You can generate such a sequence from its rule, for example $T_n = n^2 + 1$ gives $2, 5, 10, 17$.

**Fibonacci-type sequences** use the previous two terms: $3, 4, 7, 11, 18, 29, \ldots$ because $3 + 4 = 7$, $4 + 7 = 11$, and so on. Each question will define any unfamiliar rule.

![Dot pattern for the linear sequence 4, 7, 10, 13, ...](images/aqa/maths-foundation/aqa-f-sequences.png)

## 4. Finding the nth term of a linear sequence

For a linear sequence, the $n$th term has the form $dn + c$, where $d$ is the common difference.

Find the $n$th term of $7, 11, 15, 19, \ldots$:

1. The common difference is $+4$, so compare with $4n$: $4, 8, 12, 16, \ldots$
2. To get from $4n$ to the sequence, add $3$ each time: $4(1) + 3 = 7$.
3. Therefore $T_n = 4n + 3$.

Check $n = 3$: $4(3) + 3 = 15$, which is the third term.

If the sequence decreases, $d$ is negative. For $20, 17, 14, 11, \ldots$ the common difference is $-3$. Compare with $-3n$: $-3, -6, -9, \ldots$, so add $23$. The formula is $T_n = -3n + 23$, or $23 - 3n$.

## 5. Using the nth term

Use the formula to find a particular term, or to decide whether a number belongs to a sequence.

- For $T_n = 6n - 5$, the 10th term is $6(10) - 5 = 55$.
- Is $49$ a term of $4, 7, 10, 13, \ldots$? The formula is $3n + 1$. Solve $3n + 1 = 49$, so $3n = 48$ and $n = 16$. Yes, $49$ is the 16th term.
- Is $50$ a term? $3n + 1 = 50$ gives $3n = 49$; $n = 16.33\ldots$ is not a whole number, so $50$ is not a term.

## 6. Worked examples

### Worked example 1 (easy)

A sequence begins $4, 7, 10, 13, \ldots$

(a) Write down the next three terms.
(b) Find the $n$th term.

(a) The common difference is $+3$, so the next terms are $16, 19, 22$.

(b) The sequence is close to $3n$: $3, 6, 9, 12, \ldots$ Adding $1$ gives $4, 7, 10, 13$. So:

$$T_n = 3n + 1$$

### Worked example 2 (exam-style)

A pattern is made from matchsticks. Figure 1 uses $5$ matchsticks, Figure 2 uses $8$, and Figure 3 uses $11$.

(a) Find an expression for the number of matchsticks in Figure $n$.
(b) Which figure uses $50$ matchsticks?
(c) Explain whether a figure could use exactly $100$ matchsticks.

(a) The numbers form a linear sequence $5, 8, 11, \ldots$ with common difference $3$. Compare with $3n$: $3, 6, 9, \ldots$; we need to add $2$, because $3(1) + 2 = 5$.

$$T_n = 3n + 2$$

(b) Solve $3n + 2 = 50$: $3n = 48$, so $n = 16$. Figure 16 uses $50$ matchsticks.

(c) Solve $3n + 2 = 100$: $3n = 98$, so $n = 98 \div 3 = 32\frac{2}{3}$. Since $n$ must be a whole number, no figure uses exactly $100$ matchsticks.

## 7. Exam tips

- Write the common difference first; it tells you the coefficient of $n$ in a linear sequence.
- Check your $n$th term formula using $n = 1$ and $n = 2$ before moving on.
- Use a table for pattern questions so you can see the sequence clearly.
- If a number is not in the sequence, your equation for $n$ will not give a whole number. Say this clearly.
- Learn the square, cube and triangular numbers so you recognise them quickly.

## 8. Common mistakes

- Writing $T_n = 3n + 1$ when the sequence is $3, 7, 11, \ldots$; the common difference is $4$, so the coefficient should be $4$.
- Thinking the difference is the constant term. For $5, 8, 11, \ldots$ the difference is $3$ and the constant is $+2$, giving $3n + 2$.
- Assuming a sequence with changing differences is always quadratic; check that the second differences are constant.
- Forgetting that $n$ must be a positive whole number (position $1, 2, 3, \ldots$).
- Mixing up term-to-term and position-to-term rules.

## 9. Tier notes

This note covers A23–A25 Foundation content. Foundation students generate and recognise quadratic sequences and simple geometric progressions, but finding the $n$th term of a quadratic sequence is Higher tier. Higher also includes sequences with other ratios and recursive rules, and more work with geometric and quadratic sequences.

## 10. Spec references

- A23: generate terms of a sequence from a term-to-term or position-to-term rule, including patterns and diagrams.
- A24: triangular, square and cube numbers; arithmetic progressions; Fibonacci-type, quadratic and simple geometric sequences (Foundation).
- A25: deduce expressions for the $n$th term of linear sequences (Foundation).
