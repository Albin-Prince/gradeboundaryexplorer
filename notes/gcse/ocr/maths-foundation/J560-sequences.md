**Specification:** OCR GCSE Mathematics J560 (Foundation tier) · **Topic:** Sequences · **Spec references:** 6.06a–b

A sequence is an ordered list of numbers that follows a rule. In this topic you learn to continue sequences, describe them with a term-to-term rule, find the $n$th term of an arithmetic sequence and recognise special number patterns.

![Dot patterns for the arithmetic sequence 3, 5, 7, 9 with the rule 2n + 1](images/ocr/maths-foundation/ocr-f-sequences-dots.png)

## 1. Key terms and formulas

- **Term:** one number in a sequence. When we write $T(n)$, $n$ is the position and $T(n)$ is the value at that position.
- **Term-to-term rule:** a rule that tells you how to get from one term to the next, such as “add $4$” or “multiply by $2$”.
- **Arithmetic sequence:** a sequence with a constant difference between successive terms.
- **Common difference ($d$):** the amount added each time. Subtract any term from the next term.
- **Position-to-term rule (nth term):** a formula that gives any term directly from its position $n$.
- **Triangular, square and cube numbers:** special sequences formed from patterns of dots or from multiplying a number by itself.

For an arithmetic sequence with first term $a$ and common difference $d$:

$$\text{nth term} = a + (n-1)d = dn + c$$

where $c = a-d$. The coefficient of $n$ is always the common difference.

Special sequences to recognise:

- Triangular numbers: $1, 3, 6, 10, 15, \ldots$, with $n$th term $\frac{n(n+1)}{2}$.
- Square numbers: $1, 4, 9, 16, 25, \ldots$, with $n$th term $n^2$.
- Cube numbers: $1, 8, 27, 64, 125, \ldots$, with $n$th term $n^3$.

## 2. Generating a sequence and term-to-term rules

To continue a sequence, find the difference between consecutive terms.

- $11, 15, 19, 23, \ldots$ increases by $4$ each time, so the next two terms are $27$ and $31$.
- $40, 37, 34, 31, \ldots$ decreases by $3$ each time, so the next two terms are $28$ and $25$.
- A rule can be given in words: “start at $5$, double and add $1$” gives $5, 11, 23, 47, \ldots$.
- A rule can be given algebraically: if $T_{n+1}=2T_n-3$ and $T_1=4$, then $T_2=2(4)-3=5$, $T_3=2(5)-3=7$, and so on.

Check whether the differences are constant. If they are, the sequence is arithmetic and you can find a direct formula.

## 3. Finding the nth term of an arithmetic sequence

1. Find the common difference $d$ by subtracting consecutive terms.
2. Multiply $n$ by $d$: this gives the “$dn$” part.
3. Compare $dn$ with the actual sequence to find the constant to add or subtract.
4. Check the formula using the first term and another term.

**Example 1:** $6, 10, 14, 18, \ldots$

The common difference is $4$, so try $4n$. For $n=1$, $4n=4$ but the first term is $6$, so add $2$:

$$\text{nth term}=4n+2$$

Check $n=2$: $4(2)+2=10$. Check $n=4$: $4(4)+2=18$.

**Example 2:** $35, 31, 27, 23, \ldots$

The common difference is $-4$, so try $-4n$. For $n=1$, $-4n=-4$; to get $35$ add $39$:

$$\text{nth term}=39-4n \quad \text{or} \quad -4n+39$$

Check $n=3$: $39-4(3)=27$.

Once you have the formula, substitute a value of $n$ to find any term. To decide which position a value belongs to, form an equation and solve it for $n$; $n$ must be a positive whole number.

## 4. Special sequences

- **Triangular numbers:** $1, 3, 6, 10, 15, \ldots$ Each term adds one more than the previous increase: $+2, +3, +4, +5$. They count dots in triangular arrangements.
- **Square numbers:** $1, 4, 9, 16, 25, \ldots$ Their differences are $3, 5, 7, 9, \ldots$ (odd numbers).
- **Cube numbers:** $1, 8, 27, 64, \ldots$ Each term is $n \times n \times n$.
- Other patterns can alternate, repeat or combine operations. List the terms carefully and look for a pattern in the differences or ratios.

### Worked example 1 (easy)

**A sequence starts $5, 9, 13, 17, \ldots$. (a) Write the next two terms. (b) Find the nth term.**

(a) The common difference is $9-5=4$. Add $4$ each time: $17+4=21$, then $21+4=25$.

(b) Try $4n$. When $n=1$, $4n=4$. To reach the first term $5$, add $1$:

$$\text{nth term}=4n+1$$

Check $n=3$: $4(3)+1=13$.

**Answer:** next terms $21, 25$; nth term $4n+1$.

### Worked example 2 (exam-style)

**A pattern is made from matchsticks. Pattern 1 uses $4$ sticks, Pattern 2 uses $7$ sticks and Pattern 3 uses $10$ sticks. (a) Find the nth term. (b) How many sticks are in Pattern 20? (c) Which pattern uses exactly $100$ sticks?**

(a) The numbers are $4, 7, 10, \ldots$, increasing by $3$ each time. Try $3n$: for $n=1$, $3$ is one less than $4$, so add $1$:

$$\text{nth term}=3n+1$$

Check: Pattern 2 gives $3(2)+1=7$; Pattern 3 gives $3(3)+1=10$.

(b) Substitute $n=20$: $3(20)+1=61$. Pattern 20 uses $61$ sticks.

(c) Set $3n+1=100$:

$$3n=99 \implies n=33$$

Since $33$ is a whole number, Pattern 33 uses exactly $100$ sticks.

**Answer:** $3n+1$; $61$ sticks; Pattern 33.

## Exam tips

- Always find the common difference first. For an arithmetic sequence, that number goes in front of $n$.
- Check the first term: if $dn$ gives the wrong first term, adjust by adding or subtracting a constant.
- Show the check that your nth term produces one of the given terms; it takes a second and catches errors.
- In pattern questions, write the numbers in a line and look for a constant difference. A term-to-term rule can be described in words if asked.
- If solving for a position gives a non-integer or a negative number, the value is not in the sequence.
- Recognise square, cube and triangular numbers quickly, but do not assume a sequence continues a pattern unless it fits all given terms.

## Common mistakes

- Using $n$ instead of the common difference as the coefficient: for $5, 9, 13, \ldots$ writing $n+4$ instead of $4n+1$.
- Finding the difference by subtracting the wrong way round. For $35, 31, 27, \ldots$ the common difference is $-4$.
- Writing $4n-1$ for $5, 9, 13, \ldots$ instead of $4n+1$; check the first term.
- Mixing up square and cube numbers: $3^2=9$ while $3^3=27$.
- Forgetting that the position $n$ must be a positive whole number.
- Treating triangular numbers as square numbers. Triangular numbers are $1, 3, 6, 10, \ldots$, not $1, 4, 9, 16, \ldots$.

## Tier notes

**Foundation tier:** you need to generate terms from term-to-term rules, find the nth term of an arithmetic sequence, generate terms from a given formula, and recognise triangular, square and cube numbers and simple arithmetic progressions.

**Higher tier adds:** generating sequences from a quadratic nth term (such as $n^2+2n$), subscript notation for term-to-term and position-to-term rules, Fibonacci and quadratic sequences, simple geometric progressions, and finding nth terms of other sequences such as quadratic and fractional patterns.

## Spec references

- 6.06a Generating sequences from term-to-term rules in words or algebra; finding the nth term of an arithmetic sequence; generating terms from an nth-term rule
- 6.06b Recognising triangular, square and cube numbers and simple arithmetic progressions
