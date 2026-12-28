**Specification:** Pearson Edexcel A-Level Mathematics (9MA0), Issue 4 — Paper 1 and Paper 2, Topic 1 Proof (1.1)

## 1. Key facts

A mathematical proof is a logical argument that starts from given assumptions and reaches a conclusion through a chain of justified steps. You must be able to use these methods:

- **Proof by deduction:** start from known facts or definitions and use algebra or logic to reach the required result.
- **Proof by exhaustion:** split the possibilities into a finite number of cases and check every case.
- **Disproof by counterexample:** prove a statement is false by finding one example where it fails.
- **Proof by contradiction:** assume the statement is false, deduce a contradiction, and conclude that the original statement must be true. This includes proving that $\sqrt{2}$ is irrational and that there are infinitely many primes.

## 2. Deduction and exhaustion

For a deduction proof, write the algebra clearly and give a reason for each step. To prove that $n^2-6n+10>0$ for all real $n$, complete the square:

$$n^2-6n+10=(n-3)^2+1\ge 1>0.$$

For an exhaustion proof, make sure the cases cover every possibility. To prove that $(p-1)(p+1)$ is a multiple of 12 for every prime $3<p<25$, test the primes in the range and show that each result is divisible by 12. State the finite set of cases explicitly.

A counterexample must satisfy the hypothesis but break the conclusion. To disprove “$n^2-n+1$ is prime for all positive integers $n$”, try $n=6$: $36-6+1=31$ is prime, so keep going; $n=11$ gives $121-11+1=111=3\times37$.

## 3. Contradiction and irrationality

To prove $\sqrt{2}$ is irrational, assume $\sqrt{2}=\frac{a}{b}$ where $a,b$ are integers with no common factor and $b\ne0$. Then $a^2=2b^2$, so $a^2$ is even and therefore $a$ is even. Write $a=2k$; then $4k^2=2b^2$, so $b^2=2k^2$ and $b$ is also even. This contradicts the assumption that $a$ and $b$ have no common factor. Hence $\sqrt{2}$ is irrational.

To prove there are infinitely many primes, assume there is a largest prime $p$. Form $N=p!+1$. Dividing $N$ by any prime up to $p$ leaves remainder 1, so $N$ has a prime factor greater than $p$. This contradicts the assumption that $p$ is the largest prime.

## 4. Exam tips

- Write “assume for contradiction that…” and state the negation of the conclusion carefully.
- Show every algebraic step; do not jump from $a^2$ even to $a$ even without saying why.
- In exhaustion, say why the list of cases is complete.
- For a counterexample, check the example really satisfies all the conditions.
- Use exact notation: $\in$, $\notin$, $\Rightarrow$, $\Leftrightarrow$, and define any new variable.

## 5. Common mistakes

- Proving a statement by checking several examples — that is not a proof by deduction or exhaustion.
- Assuming what you are trying to prove.
- Using a counterexample that fails the hypothesis.
- Forgetting to state the final contradiction and conclusion.
- Confusing “$n$ is even implies $n^2$ is even” with its converse.
