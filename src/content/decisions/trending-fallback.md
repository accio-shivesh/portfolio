---
number: 1
title: Degrade to trending content when a critical downstream times out
caseStudy: ai-search
area: AI Search · resilience
context: Each AI Search request fans out to 3–4 downstream services. If an important one times out, the request has nothing useful to return.
decision: When a critical downstream times out, the tool executor falls back to trending content instead of failing the request or returning an empty result.
options:
  - Fail the request and let the client show an error
  - Return an empty result
  - Fall back to trending content
why: Users should always see relevant results, even when part of the system is degraded.
consequences: Under failure, results are less personal, but the user still gets results.
---
