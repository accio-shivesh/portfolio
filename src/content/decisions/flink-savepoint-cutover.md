---
number: 4
title: Remove orphaned Flink state with a savepoint cutover
caseStudy: realtime-search
area: Streaming · state management
context: The real-time search pipeline on Flink was hitting out-of-memory errors during checkpoints. Orphaned RocksDB state had grown to ~1.7 GB.
decision: Remove the orphaned state with a savepoint cutover rather than keep checkpointing it.
why: Checkpoints were failing with OOMs, so the job could not recover reliably.
consequences: State dropped from ~1.7 GB to ~20 MB and the checkpoint OOMs stopped.
---
