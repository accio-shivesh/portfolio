---
number: 2
title: Isolate each downstream with its own concurrency limit, circuit breaker, retries and cache
caseStudy: ai-search
area: AI Search · resilience
context: The tool executor calls 3–4 downstreams in parallel per request at up to 20M requests at peak. One slow downstream can tie up capacity meant for the others.
decision: Give every downstream its own concurrency limit and circuit breaker, retry transient failures, and cache responses where possible.
why: A slow downstream should only slow down its own calls, not the whole executor.
---
