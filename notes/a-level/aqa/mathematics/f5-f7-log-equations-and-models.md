**Specification:** AQA A-Level Mathematics 7357 — 3.7 F: Exponentials and logarithms, F5–F7.

## 1. Solving equations with exponentials

To solve $a^x=b$ where $b>0$, take logarithms of both sides:

$$
x=\log_a b=\frac{\ln b}{\ln a}.
$$

For example, $5^x=12$ gives $x=\frac{\ln12}{\ln5}\approx1.544$. If the equation has terms with the same base, combine exponents first. For equations that are quadratic in $a^x$, use a substitution such as $u=a^x$, solve for $u>0$, then take logs. Always check that any solution is valid.

## 2. Logarithmic graphs

Logarithmic graphs turn power and exponential relationships into straight lines.

For $y=ax^n$ with $a>0$ and $x>0$:

$$
\ln y=\ln a+n\ln x.
$$

Plot $\ln y$ against $\ln x$: the graph is a straight line with gradient $n$ and intercept $\ln a$.

For $y=kb^x$ with $k>0$:

$$
\ln y=\ln k+x\ln b.
$$

Plot $\ln y$ against $x$: the graph is a straight line with gradient $\ln b$ and intercept $\ln k$. Given two points, find the gradient and intercept, then convert back to the original parameters.

**Worked example.** Data modelled by $y=kb^x$ give a straight line with gradient $0.8$ and intercept $1.2$ when $\ln y$ is plotted against $x$. Then $\ln b=0.8$, so $b=e^{0.8}\approx2.23$, and $\ln k=1.2$, so $k=e^{1.2}\approx3.32$.

## 3. Exponential growth and decay

Exponential models have the form $N=N_0e^{kt}$ (or $N=N_0a^t$). If $k>0$ the quantity grows; if $k<0$ it decays. Common examples include continuous compound interest, radioactive decay, drug concentration and population growth. The doubling time satisfies $e^{kT}=2$, so $T=\frac{\ln2}{k}$; the half-life satisfies $T_{1/2}=\frac{\ln2}{-k}$.

Models are valid only over a sensible range. Populations cannot grow without limit; radioactive decay may be modelled accurately but measurement error matters; drug concentration may follow a more complex multi-compartment model. State limitations and possible refinements. When interpreting a rate $k$, give units such as per year or per hour.

## 4. Exam tips and common mistakes

- For a log-linear graph, label the axes as $\ln y$ and $\ln x$ or $x$.
- Do not plot $y$ against $x$ and expect a straight line for these models.
- Check that the intercept is $\ln a$ or $\ln k$, not $a$ or $k$.
- Remember $e^{kt}$ and $a^t$ are equivalent when $a=e^k$.
- Interpret the parameter in context and comment on limitations.
