**Specification:** AQA GCSE Mathematics 8300 (Higher tier) · **Topic:** Sequences · **Spec references:** A23–A25

A sequence is an ordered list of numbers or terms that follows a rule. You need to generate terms, recognise special sequences, and find the $n$th term of linear and quadratic sequences. Higher tier also includes geometric sequences and sequences with surd common ratios.

## 1. Key terms and formulas

- **Term:** one number or expression in a sequence, often written $u_n$ or $T_n$.
- **Term-to-term rule:** a rule that tells you how to get from one term to the next.
- **Position-to-term rule:** a rule that gives the term directly from its position $n$, called the **$n$th term**.
- **Arithmetic sequence:** a sequence with a constant difference between terms.
- **Geometric sequence:** a sequence with a constant multiplying ratio between terms.
- **Quadratic sequence:** a sequence whose second differences are constant.

For an arithmetic sequence with common difference $d$ and first term $a$:

$$n\text{th term} = a + (n-1)d$$

For a geometric sequence with first term $a$ and common ratio $r$:

$$n\text{th term} = ar^{n-1}$$

## 2. Term-to-term and position-to-term rules

A term-to-term rule describes the pattern in words or symbols, such as "add 5" or "$u_{n+1}=2u_n+1$".

A position-to-term rule gives a formula using $n$. For example, if the rule is "multiply the position by 3 and add 1", then the $n$th term is $3n+1$. The first four terms are $4, 7, 10, 13$.

**Recursive sequences:** if a rule such as $u_{n+1}=3u_n-2$ is given with $u_1=4$, generate each term from the one before:

$$u_2=3(4)-2=10, \qquad u_3=3(10)-2=28, \qquad u_4=3(28)-2=82$$

## 3. Special sequences

Learn these sequences and their $n$th terms:

- **Triangular numbers:** $1, 3, 6, 10, 15, \ldots$ with $n$th term $\frac{n(n+1)}{2}$.
- **Square numbers:** $1, 4, 9, 16, 25, \ldots$ with $n$th term $n^2$.
- **Cube numbers:** $1, 8, 27, 64, 125, \ldots$ with $n$th term $n^3$.
- **Fibonacci-type sequence:** each term is the sum of the two previous terms, such as $1, 1, 2, 3, 5, 8, \ldots$ or $3, 7, 10, 17, 27, \ldots$.

For a Fibonacci-type sequence, the rule is usually given as $u_{n+2}=u_{n+1}+u_n$.

## 4. The $n$th term of a linear sequence

For a sequence with a constant difference $d$, the $n$th term starts with $dn$. Then adjust with a constant to match the first term.

Example: for $7, 11, 15, 19, \ldots$ the common difference is 4, so compare with $4n$: $4, 8, 12, 16$. Each term is 3 more, so the $n$th term is $4n+3$.

Another method: $n$th term $= dn + (\text{first term} - d)$.

## 5. Quadratic sequences (Higher only)

In a quadratic sequence, the first differences change by a constant amount. The constant **second difference** is $2a$, where $a$ is the coefficient of $n^2$ in the $n$th term.

For example, the sequence $2, 7, 16, 29, 46, \ldots$:

| Term number $n$ | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- |
| Term | 2 | 7 | 16 | 29 | 46 |
| First difference | 5 | 9 | 13 | 17 | |
| Second difference | 4 | 4 | 4 | | |

The second difference is 4, so $2a=4$ and $a=2$. Subtract $2n^2$ (which gives $2, 8, 18, 32, 50$) from each term:

$$0, -1, -2, -3, -4$$

This is the linear sequence $-n+1$. Therefore the $n$th term is

$$2n^2-n+1$$

Always check by substituting $n=2$: $2(4)-2+1=7$.

![Difference table for the quadratic sequence 2, 7, 16, 29, 46 showing first differences and constant second difference 4](images/aqa/maths-higher/aqa-h-quadratic-sequences.png)

## 6. Geometric sequences

In a geometric sequence, divide one term by the previous term to find the common ratio $r$.

- $2, 6, 18, 54, \ldots$ has $r=3$, so the $n$th term is $2 \times 3^{n-1}$.
- $80, 40, 20, 10, \ldots$ has $r=\frac{1}{2}$, so the $n$th term is $80 \times \left(\frac{1}{2}\right)^{n-1}$.
- **Higher only:** a sequence may have a surd ratio, such as $1, \sqrt{2}, 2, 2\sqrt{2}, \ldots$ with $r=\sqrt{2}$ and $n$th term $(\sqrt{2})^{n-1}$.

## Worked examples

### Worked example 1 (easy)

Find the $n$th term of the sequence $5, 9, 13, 17, \ldots$ and find the 20th term.

The common difference is 4, so start with $4n$. For $n=1$, $4n=4$, but the first term is 5, so add 1:

$$n\text{th term} = 4n+1$$

For $n=20$: $4(20)+1=81$.

### Worked example 2 (exam-style)

The $n$th term of a sequence is $3n^2-4n+2$. Show that the sequence is quadratic and find the first four terms. Is 254 a term of the sequence?

The expression has an $n^2$ term with non-zero coefficient, so the sequence is quadratic (its second difference is 6).

Substitute $n=1,2,3,4$:

$$n=1:\ 3-4+2=1 \qquad n=2:\ 12-8+2=6$$

$$n=3:\ 27-12+2=17 \qquad n=4:\ 48-16+2=34$$

So the sequence begins $1, 6, 17, 34, \ldots$.

For 254, solve $3n^2-4n+2=254$:

$$3n^2-4n-252=0$$

Using the quadratic formula:

$$n=\frac{4 \pm \sqrt{16+4(3)(252)}}{6}=\frac{4 \pm \sqrt{3040}}{6}$$

$\sqrt{3040} \approx 55.14$, so $n \approx 9.86$ or $-8.52$. Neither is a positive integer, so 254 is not a term of the sequence.

## Exam tips

- For a linear sequence, always check the common difference first.
- For a quadratic sequence, find the second difference, halve it to get $a$, then subtract $an^2$ to find the remaining linear part.
- Test your $n$th term with $n=1$ and $n=2$ before moving on.
- "Is $x$ a term of the sequence?" means solving for $n$; the answer is only yes if $n$ is a positive integer.
- For geometric sequences, divide consecutive terms to find $r$ and check that the ratio is constant.

## Common mistakes

- Using the term value instead of the position $n$ in the formula. Remember that $n$ counts the position: 1st, 2nd, 3rd, and so on.
- Using the second difference as $a$ instead of halving it. The coefficient is half the second difference.
- Forgetting to subtract $an^2$ before finding the linear part of a quadratic sequence.
- Assuming a sequence is arithmetic when the differences are not constant.
- Giving a fractional or negative $n$ as a valid term number.
- Mixing up $n^2$ (position squared) with term squared; use the position number in the formula.

## Higher tier notes

The Higher tier adds the **$n$th term of quadratic sequences** (A25), **geometric sequences with ratios that are surds**, and **other recursive sequences defined in the question**. Geometric sequences with rational ratios, recognising quadratic sequences, Fibonacci-type sequences, triangular, square and cube numbers, and the $n$th term of linear sequences are assessed at both tiers. Higher papers can assess all Foundation content too.

## Spec references

- **A23:** generate terms of a sequence from a term-to-term or position-to-term rule, including from patterns and diagrams.
- **A24:** triangular, square and cube numbers; arithmetic progressions; Fibonacci-type and quadratic sequences; geometric progressions including surd ratios (Higher only).
- **A25:** find the $n$th term of linear sequences; find the $n$th term of quadratic sequences (Higher only).
