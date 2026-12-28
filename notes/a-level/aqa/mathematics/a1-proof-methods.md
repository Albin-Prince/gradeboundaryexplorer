**Specification:** AQA A-Level Mathematics 7357 — 3.2 A: Proof (A1). Tested on Paper 1, and may appear within Paper 2 and Paper 3 via synoptic questions.

## 1. Key ideas

A mathematical proof starts from given assumptions or known facts and reaches a conclusion through logical steps. Each step must follow from what has already been established. State the method and set out the argument in full sentences or clear symbols.

The main methods in A1 are:

- **Proof by deduction:** start from known facts and use algebra or logic to reach the required result.
- **Proof by exhaustion:** split the possibilities into a complete set of cases and prove each case.
- **Disproof by counterexample:** one example where the statement is false is enough to disprove a general statement.
- **Proof by contradiction:** assume the statement is false, deduce a contradiction, and conclude that the original statement must be true.

## 2. Worked examples

**Deduction (difference of squares).** Prove that $(2n+1)^2-(2n-1)^2$ is a multiple of 8 for every integer $n$.

$$
(2n+1)^2-(2n-1)^2 = (4n^2+4n+1)-(4n^2-4n+1)=8n.
$$
Since $n$ is an integer, $8n$ is a multiple of 8.

**Exhaustion.** Prove that every prime greater than 3 is of the form $6k\pm1$. Every integer is congruent to $0,1,2,3,4$ or $5$ modulo 6. Numbers congruent to $0,2,4$ are even and greater than 2 cannot be prime; numbers congruent to $3$ are divisible by 3 and greater than 3 cannot be prime. Only $1$ and $5$ remain, giving $6k\pm1$.

**Counterexample.** "If $n^2$ is even then $n$ is even" is true, but "if $n^2$ is divisible by 4 then $n$ is divisible by 4" is false: take $n=2$.

**Contradiction (irrationality of $\sqrt2$).** Suppose $\sqrt2=p/q$ in lowest terms, with integers $p,q$. Then $p^2=2q^2$, so $p^2$ is even and hence $p$ is even. Write $p=2k$; then $4k^2=2q^2$, so $q^2=2k^2$ and $q$ is even. This contradicts that $p/q$ is in lowest terms.

## 3. Infinity of the primes

Assume there are finitely many primes $p_1,p_2,\dots,p_n$. Consider $N=p_1p_2\cdots p_n+1$. Dividing $N$ by any $p_i$ leaves remainder 1, so none of the listed primes divides $N$. But $N>1$ has a prime factor, so there is a prime not in the list — a contradiction.

## 4. Exam tips

- For "prove" questions, do not just give examples; use general variables.
- For disproof, state the counterexample clearly and show the calculation.
- In proof by contradiction, state the assumption explicitly and finish by pointing out the contradiction.
- Do not write "obviously" or skip key steps; method marks depend on them.

## 5. Common mistakes

- Using one example to "prove" a general statement.
- Assuming $p/q$ is already in lowest terms without saying so.
- Forgetting to handle both signs in statements involving $\pm$.
- Treating a converse as logically equivalent to the original statement.
