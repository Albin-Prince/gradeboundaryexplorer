**Specification:** Edexcel GCSE Mathematics 1MA1 (Foundation tier) · **Topic:** Sequences · **Spec references:** A23, A24, A25

A sequence is an ordered list of numbers or shapes that follows a rule. You need to generate terms from a rule, recognise common sequences, and find the nth term of a linear sequence. You also need to recognise quadratic sequences by their differences.

## 1. Key terms and formulas

- **Sequence:** an ordered list of numbers or terms, such as $4, 7, 10, 13, \ldots$
- **Term:** one number or item in a sequence; $T_n$ means the term in position $n$.
- **Term-to-term rule:** a rule that tells you how to get from one term to the next.
- **Position-to-term rule (nth term):** a rule that uses the position $n$ directly, such as $T_n = 3n + 2$.
- **Arithmetic sequence:** a sequence with a constant difference between successive terms.
- **Common difference ($d$):** the amount added (or subtracted) each time in an arithmetic sequence.
- **First differences:** the differences between consecutive terms. The **second differences** are the differences between the first differences.
- **Linear sequence:** a sequence whose nth term is of the form $an + b$.
- **Quadratic sequence:** a sequence with constant second differences; its graph forms a quadratic pattern.
- **Geometric sequence:** a sequence where each term is multiplied by the same number $r$, such as $3, 6, 12, 24$.
- **Fibonacci-type sequence:** each term is the sum of the two previous terms, such as $1, 1, 2, 3, 5, 8$.

## 2. Term-to-term and position-to-term rules (A23)

A term-to-term rule describes how to get the next term. For $5, 9, 13, 17, \ldots$ the rule is "add $4$".

A position-to-term rule uses the position number $n$. For $T_n = 4n + 1$:

- $T_1 = 4(1) + 1 = 5$
- $T_2 = 4(2) + 1 = 9$
- $T_3 = 4(3) + 1 = 13$

To find the 20th term, substitute $n = 20$: $T_{20} = 4(20) + 1 = 81$. Notice that you do not need to list all the earlier terms.

## 3. Special sequences to recognise (A24)

![Dot patterns for triangular numbers 1, 3, 6, 10 and square numbers 1, 4, 9, 16](images/edexcel/maths-foundation/edexcel-f-sequence-patterns.png)

- **Triangular numbers:** $1, 3, 6, 10, 15, \ldots$ (add $2, 3, 4, 5, \ldots$).
- **Square numbers:** $1, 4, 9, 16, 25, \ldots$; the nth term is $n^2$.
- **Cube numbers:** $1, 8, 27, 64, 125, \ldots$; the nth term is $n^3$.
- **Simple arithmetic progressions:** add or subtract the same number each time, such as $7, 11, 15, 19$.
- **Fibonacci-type sequences:** add the previous two terms to get the next term, such as $2, 5, 7, 12, 19$. The starting terms can be any numbers.
- **Simple geometric progressions:** multiply by the same positive number each time, such as $2, 6, 18, 54$ (multiply by $3$) or $40, 20, 10, 5$ (multiply by $\frac{1}{2}$).
- **Quadratic sequences:** the second differences are constant, such as $2, 6, 12, 20, 30$ (second difference $2$).

## 4. Finding the nth term of a linear sequence (A25)

For a linear sequence, first find the common difference $d$. The nth term starts with $dn$, then adjust by a constant.

**Example:** find the nth term of $7, 12, 17, 22, \ldots$

1. The common difference is $d = 5$, so compare with $5n$: $5, 10, 15, 20, \ldots$
2. Each term is $2$ more than $5n$, so:

$$T_n = 5n + 2$$

3. Check: when $n = 1$, $5(1) + 2 = 7$. Correct.

**Example:** find the nth term of $20, 17, 14, 11, \ldots$

The common difference is $-3$, so compare with $-3n$: $-3, -6, -9, \ldots$ Adding $23$ gives $20, 17, 14, \ldots$, so:

$$T_n = 23 - 3n$$

To test whether a number belongs to a sequence, set the nth term equal to the number and solve for $n$. The number is in the sequence only if $n$ is a positive integer. For $T_n = 5n + 2$, solve $5n + 2 = 47$: $5n = 45$, $n = 9$, so $47$ is the 9th term.

## 5. Recognising quadratic sequences (A24)

For a quadratic sequence, the first differences change, but the second differences are the same.

![Table of first and second differences for 2, 6, 12, 20, 30](images/edexcel/maths-foundation/edexcel-f-sequence-differences.png)

For $2, 6, 12, 20, 30$:

- first differences: $4, 6, 8, 10$
- second differences: $2, 2, 2$

The next first difference will be $12$, so the next term is $30 + 12 = 42$. The expression for this sequence is $n^2 + n$, but on Foundation tier you only need to **recognise** quadratic sequences and continue them using differences. Finding the quadratic nth term formula is Higher tier work.

## 6. Worked examples

### Worked example 1 (easy)

A sequence starts $4, 9, 14, 19, \ldots$

(a) Write down the term-to-term rule.  
(b) Find the 10th term.

**(a)** Each term is $5$ more than the previous term, so the term-to-term rule is "add $5$".

**(b)** Start at $4$ and add $5$ nine times, or use counting up:

$$T_{10} = 4 + 9 \times 5 = 4 + 45 = 49$$

**Answer:** (a) add $5$  (b) $49$

### Worked example 2 (exam-style)

A pattern is made from sticks. Pattern 1 uses 5 sticks, pattern 2 uses 8 sticks, pattern 3 uses 11 sticks, and so on.

(a) Find a formula for the number of sticks in pattern $n$.  
(b) How many sticks does pattern 12 use?  
(c) A pattern uses 50 sticks. Find the pattern number.

**(a)** The sequence is $5, 8, 11, \ldots$, with common difference $3$. Compare with $3n$: $3, 6, 9, \ldots$ Each term is $2$ more, so the number of sticks is:

$$S_n = 3n + 2$$

**(b)** Substitute $n = 12$: $3(12) + 2 = 36 + 2 = 38$ sticks.

**(c)** Set $3n + 2 = 50$:

$$3n = 48 \quad \Rightarrow \quad n = 16$$

Since $16$ is a positive whole number, 50 sticks is possible: it is pattern 16.

**Answer:** (a) $3n + 2$  (b) $38$  (c) pattern 16

## Exam tips

- For a linear nth term, always write $dn$ first, then add or subtract a number to match the sequence.
- Check your formula with the first term and one other term.
- If a sequence goes down, the common difference is negative.
- For a quadratic sequence, the second difference is constant; on Foundation, use differences to continue the sequence.
- To test whether a number is in a sequence, solve $T_n =$ number and check for a positive whole-number $n$.

## Common mistakes

- Using the term number as the term value, or confusing $T_1$ with $1$.
- Thinking a sequence with a negative common difference is not linear; $-3$ is a valid common difference.
- Writing the nth term as $3n - 2$ when the sequence is $3n + 2$; always check the first term.
- Assuming every sequence is arithmetic; check whether the differences are constant.
- Forgetting that Fibonacci-type sequences add the two previous terms, not multiply them.

## Tier notes

- **Foundation tier:** covers A23, A24 and A25, including linear nth terms, special sequences, geometric progressions with a simple positive ratio, and recognising quadratic sequences using second differences.
- **Higher tier adds:** finding the nth term of quadratic sequences, geometric progressions with surd ratios and other sequences, and more general position-to-term rules.

## Spec references

- **A23** generate terms from a term-to-term or position-to-term rule
- **A24** recognise and use triangular, square and cube numbers, arithmetic progressions, Fibonacci-type sequences, quadratic sequences and simple geometric progressions
- **A25** deduce expressions for the nth term of linear sequences
