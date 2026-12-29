**Specification:** AQA A-Level Computer Science 7517 — 4.11.1 Big Data.

## 1. Key facts

**Big Data** is a catch-all term for data that will not fit in the usual containers, such as a single relational database server. It is often described by three characteristics:

- **Volume:** too large to store or process on one server.
- **Velocity:** data arrives continuously and quickly, often as streams that need a response in milliseconds to seconds (for example sensor readings, clickstreams or financial transactions).
- **Variety:** data comes in many forms — structured tables, semi-structured JSON/XML, unstructured text, images, audio and video.

## 2. Challenges

The most difficult aspect is often the **lack of structure**. Relational databases expect data to fit rows and columns, which does not suit unstructured data. Analysing huge, messy data is difficult; **machine learning** techniques help find patterns and extract useful information. Big data often arrives as continuous streams from networked sensors, smartphones, video surveillance and mouse clicks, so it must be processed incrementally.

## 3. Distributed processing and functional programming

When data cannot fit on one server, processing is **distributed** across many machines, using frameworks such as MapReduce and Spark. **Functional programming** suits this because it supports **immutable data structures**, **statelessness** and **higher-order functions**. Without mutable shared state, code is easier to make correct and can be split across servers: each function transforms input data to output data, so tasks can run in parallel and recover from failures without tangled shared-state conflicts.

## 4. Data models

- **Fact-based model:** stores each fact as an immutable piece of information, for example (subject, predicate, object, time). Facts can be appended, never rewritten; this allows massive scale, audit trails and multiple views of the same data.
- **Graph schema:** captures the structure of the dataset using **nodes** (entities), **edges** (relationships) and **properties** (attributes of nodes or edges). Graph databases are useful for social networks, recommendation systems and linked data.

## 5. Worked example

A smart-city project collects temperature, traffic and air-quality readings from thousands of sensors every second (volume and velocity), in numeric, GPS and image formats (variety). Readings are stored as immutable facts in a distributed system; a graph schema links sensors to locations and roads. MapReduce tasks aggregate readings by area, and machine learning predicts congestion.

## 6. Exam tips and common mistakes

- Do not define Big Data only as "lots of data"; explain volume, velocity and variety.
- Relational databases are not impossible for Big Data, but they scale poorly across many machines and need structured rows.
- Link functional programming features to distributed correctness and parallelism.
- A graph schema is not the same as a chart or diagram of results.

## 7. Specification link

AQA 7517, 4.11.1 Big Data: volume, velocity, variety, distributed processing, functional programming features, fact-based models and graph schemas with nodes, edges and properties.
