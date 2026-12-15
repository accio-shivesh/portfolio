---
number: 8
title: Replace open thread pools with bounded pools and per-process timeouts
area: Wynk Music · resilience
context: Core services used open thread pools with default settings. Threads congested and instances went unhealthy.
decision: Bounded thread pools with a timeout per process.
options:
  - Keep open pools with defaults
  - Bounded pools with per-process timeouts
why: Stop thread congestion from taking instances down.
consequences: Fewer congestion incidents and less need to scale out.
---
