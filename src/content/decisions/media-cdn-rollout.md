---
number: 10
title: Roll out GCP Media CDN as an experiment with a rollback path
area: Wynk Music · delivery
context: Moving playback to GCP Media CDN without a client release.
decision: Release as an experiment with a rollback path; no client release.
options:
  - Dual-token auth
  - Signed URLs
  - Signed cookies
why: Security without a latency cost, and a low-risk rollout.
# Draft: which auth scheme won, and why (TODO.md).
draft: true
---
