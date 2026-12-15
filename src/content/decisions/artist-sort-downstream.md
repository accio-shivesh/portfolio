---
number: 7
title: Sort artist content in a downstream API, not in the content adapter
area: Wynk Music · API design
context: Artist 2.0 needed a new sort order for an artist's content.
decision: Sort in a downstream API that returns ordered IDs, then enrich each page.
options:
  - Sort in the content adapter
  - Sort in a downstream API
why: The adapter paginates, so sorting there would only order one page at a time and give wrong results.
consequences: Ordered IDs first, then per-page enrichment. Led to a generic comparator-based adapter layer.
---
