---
number: 13
title: On GCP, move to Redis Cluster, managed secrets and fewer services
caseStudy: gcp-migration
area: Wynk Music · platform migration
context: Wynk core was moving from AWS to GCP.
decision: Replace Redis shards with a Redis Cluster, keep secrets in GCP Secret Manager and Kubernetes Secrets, and consolidate services while decoupling tightly coupled ones.
why: Stability and security.
---
