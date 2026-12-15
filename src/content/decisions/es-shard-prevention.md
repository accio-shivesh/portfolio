---
number: 5
title: Fix shard explosion in two phases, cleanup and then prevention at source
caseStudy: search-latency
area: Search · Elasticsearch operations
context: The persona Elasticsearch cluster held ~52.6K shards. Consumers created a daily index with 12 primaries and 1 replica for ~5 MB of data, kept them for three years, and also created backdated indexes.
decision: Phase 1 removed the stale daily indexes and added a deletion policy. Phase 2 changed consumers so they stop creating backdated indexes.
options:
  - Cleanup only
  - Cleanup plus a retention policy and a fix at the source
why: Cleanup alone would let shards pile up again.
consequences: ~52.6K → ~1.4K shards (~97% fewer), with lower heap and cluster-state overhead.
---
