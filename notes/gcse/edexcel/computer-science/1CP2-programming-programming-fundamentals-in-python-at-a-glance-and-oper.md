**Specification:** Pearson Edexcel GCSE (9–1) Computer Science 1CP2 · **Topic:** Programming Fundamentals in Python

## Key facts

Paper 2 is a practical Python 3 exam, so programming must be practised at a keyboard. This note covers the constructs, data structures, file handling and subprograms listed in Topic 6, with short Python examples you can run and adapt.

## At a glance

| Item | Detail | | --- | --- | | Paper | Paper 2: Application of Computational Thinking (1CP2/02) | | Specification | Topic 6 Problem solving with programming: 6.1 Develop…

## Operators

| Type | Python operators | Watch out for | | --- | --- | --- | | Arithmetic | `+`, `-`, `*`, `/`, `//`, `%`, `**` | `/` gives a float; `//` gives…

## CSV files

The PLS supports comma separated value text files. Open, read, process and close:

```python def load_scores(filename): records = [] the_file = open(filename, "r") for line in the_file: line = line.strip() if line !=…

## Mark scheme in plain words

Each Paper 2 question has a list of marking points. You earn marks for:

- **reading input or files in the correct way**, including `"r"` and splitting CSV lines; -…

## Common mistakes
