---
number: 9
title: Move the third-party video integration out of the recommenders into its own service
status: proposed
area: Discovery · service boundaries
context: The YouTube integration lived inside the recommender services, and both Discovery and Search needed it.
decision: Split it into its own microservice shared by Discovery and Search.
options:
  - Keep it inside the recommender services
  - Separate microservice
why: Easier maintenance and performance isolation from the recommenders.
consequences: In design, not built yet.
---
