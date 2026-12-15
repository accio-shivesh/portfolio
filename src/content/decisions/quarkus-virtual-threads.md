---
number: 3
title: Build the tool executor on Quarkus with Java 21 virtual threads
caseStudy: ai-search
area: AI Search · runtime
context: The tool executor makes 3–4 parallel downstream calls per request, plus enrichment, pagination and filtering, inside a 300 ms budget.
decision: Quarkus on Java 21 virtual threads.
consequences: Meets the < 300 ms target.
# Draft until Shivesh confirms the options considered and the reason (TODO.md).
draft: true
---
