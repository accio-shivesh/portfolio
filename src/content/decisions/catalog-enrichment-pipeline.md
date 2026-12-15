---
number: 6
title: Ship catalog enrichment on the existing pipeline first, build a dedicated one in parallel
area: Catalog · ML enrichment
context: The NeuralFlix charter needed ML-generated metadata (embeddings, attributes) synced into the Xstream catalog for VOD and Sports.
decision: Piggyback on the existing properties pipeline for the first use case, while building a dedicated enrichment pipeline alongside it.
options:
  - Reuse the existing pipeline
  - Build a new dedicated pipeline
why: Ship the first use case fast, and keep future enrichment workflows maintainable.
consequences: Temporary coupling to the old pipeline until the dedicated one took over.
---
