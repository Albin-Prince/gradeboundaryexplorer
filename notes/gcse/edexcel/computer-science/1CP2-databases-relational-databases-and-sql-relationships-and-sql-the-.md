**Specification:** Pearson Edexcel GCSE (9–1) Computer Science 1CP2 · **Topic:** Relational Databases and SQL

## Key facts

> **Important scope note:** Databases and SQL are **not assessed** in Edexcel GCSE Computer Science 1CP2. The assessed content is Topics 1–6, and the official specification does not include relational databases or SQL. This note is enrichment: it gives you a clear…

## Relationships

- **One-to-many:** one record in table A relates to many records in table B, such as one club having many memberships. The foreign key goes on the "many" side (`ClubID` in `ClubMembers`). - **Many-to-many:** many students can join many clubs. This is resolved with a linking table such as…

## SQL: the language of relational databases

**SQL** (Structured Query Language) is used to create, search and change data in a relational database. Keywords are usually written in capitals, and text values go in single quotes.

| Command | Purpose | Example | | --- | --- | --- | |…

## Common mistakes

- **Confusing primary and foreign keys.** A primary key identifies a row in its own table; a foreign key points to a primary key in another table. - **Storing the same data in several rows.** This creates redundancy and risks records disagreeing; split repeated data into a separate…
