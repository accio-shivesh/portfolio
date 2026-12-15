---
number: 12
title: Replace per-category search rails with one reranked grid
area: Search · ranking
context: Search results were shown as separate rails per source (top results, Solr, semantic, missing-content recommendations).
decision: Merge all retrieval sources into one grid with reranking on query-success metrics.
options:
  - Keep per-category rails
  - Unified grid with reranking
consequences: Query success rate up 22%.
# Draft: reason missing (TODO.md).
draft: true
---
