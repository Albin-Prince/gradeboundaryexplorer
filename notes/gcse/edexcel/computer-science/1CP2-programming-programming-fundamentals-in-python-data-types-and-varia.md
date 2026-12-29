**Specification:** Pearson Edexcel GCSE (9–1) Computer Science 1CP2 · **Topic:** Programming Fundamentals in Python

## Key facts

Paper 2 is a practical Python 3 exam, so programming must be practised at a keyboard. This note covers the constructs, data structures, file handling and subprograms listed in Topic 6, with short Python examples you can run and adapt.

## Data types and variables

| Type | Python type | Example | Notes | | --- | --- | --- | --- | | Integer | `int` | `score = 72` | Whole numbers. | | Real |…

## Strings, arrays and records

```python
word = "Computer"
print(len(word))          # 8
print(word[0])            # C
print(word[0:4])          # Comp
print(word.upper())       # COMPUTER
print(word.lower())       # computer
print(word.find("put"))   # 3

scores = [72, 48, 65] # one-dimensional array scores.append(80) # add an…

## Validation and authentication

- **Presence check:** the field is not empty, for example `name != ""`. - **Length check:** the value has an acceptable number of characters, for example `len(code) == 4`. - **Range check:** the number is…

## Worked example

**Question:** Write a function called `count_over` that takes a list of marks and a threshold, and returns how many marks are strictly greater than the threshold. Then write a program that asks the user for five…
