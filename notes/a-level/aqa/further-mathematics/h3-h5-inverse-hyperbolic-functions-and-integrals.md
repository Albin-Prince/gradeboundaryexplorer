**Specification:** AQA A-Level Further Mathematics 7367 — 3.2.8 H: Hyperbolic functions (H3–H5).

## 1. Inverse hyperbolic functions

$\operatorname{arsinh}x$ is the inverse of $\sinh x$: domain $\mathbb{R}$, range $\mathbb{R}$. $\operatorname{arcosh}x$ is the inverse of $\cosh x$ restricted to $x\ge0$: domain $[1,\infty)$, range $[0,\infty)$. $\operatorname{artanh}x$ is the inverse of $\tanh x$: domain $(-1,1)$, range $\mathbb{R}$. Their graphs are obtained by reflecting the restricted hyperbolic graphs in $y=x$.

## 2. Logarithmic forms

Derive and use
$$\operatorname{arsinh}x=\ln\left(x+\sqrt{x^2+1}\right),\qquad \operatorname{arcosh}x=\ln\left(x+\sqrt{x^2-1}\right)\ (x\ge1),$$
$$\operatorname{artanh}x=\frac12\ln\frac{1+x}{1-x}\quad(|x|<1).$$
For example, solving $y=\sinh x$ gives $e^x=y+\sqrt{y^2+1}$, hence the $\operatorname{arsinh}$ form. These forms are useful for evaluating integrals and solving equations.

## 3. Related derivatives and integrals

Know the standard results
$$\int\frac{dx}{\sqrt{x^2+a^2}}=\operatorname{arsinh}\frac xa+C,\qquad \int\frac{dx}{\sqrt{x^2-a^2}}=\operatorname{arcosh}\frac xa+C\ (x>a),$$
$$\int\frac{dx}{a^2-x^2}=\frac1a\operatorname{artanh}\frac xa+C\ (|x|<a),$$
with corresponding derivative formulae. Choose a hyperbolic substitution such as $x=a\sinh u$ or $x=a\cosh u$ when a quadratic surd appears; remember to transform $dx$ and the limits.

## 4. Worked example

Evaluate $\int_0^1\frac{dx}{\sqrt{x^2+1}}$. This is $[\operatorname{arsinh}x]_0^1=\ln(1+\sqrt2)$. For $\int\frac{dx}{\sqrt{x^2-4}}$ with $x>2$, the result is $\operatorname{arcosh}(x/2)+C=\ln(x+\sqrt{x^2-4})+C'$.

## 5. Exam tips and common mistakes

- State domains: $\operatorname{arcosh}$ needs $x\ge1$ and $\operatorname{artanh}$ needs $|x|<1$.
- Match the coefficient $a$ and the form of the denominator: $\int\frac{dx}{x^2+9}=\frac13\arctan\frac x3+C$, while $\int\frac{dx}{\sqrt{x^2+9}}=\operatorname{arsinh}\frac x3+C$.
- Check whether a substitution or logarithmic form is simpler.
- Common mistakes: missing the factor $1/a$, and using $\ln(x+\sqrt{x^2+1})$ without the absolute value when $x$ is negative (the argument is still positive, so the form holds).
