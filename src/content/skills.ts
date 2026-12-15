// §9 Skills, grouped by domain. No levels or percentages, by design.
// Order follows the positioning: backend and distributed systems first, then AI-first engineering.
export const skills: { group: string; items: string[] }[] = [
  { group: 'Distributed systems', items: ['Java', 'Spring Boot', 'Quarkus with Java 21 virtual threads', 'Reactive programming', 'Event-driven microservices', 'Circuit breakers, retries, bulkheads', 'Caching: Redis Cluster, ScyllaDB', 'System design, HLD/LLD'] },
  { group: 'Platform and cloud', items: ['GCP: GKE, Media CDN, GCS, Secret Manager', 'AWS: EKS, Lambda, Batch, Kinesis, Aurora, DMS, S3', 'Kubernetes', 'Docker', 'Terraform', 'CI/CD: Jenkins, TeamCity'] },
  { group: 'Streaming', items: ['Apache Kafka', 'Apache Flink (RocksDB state, checkpoints, savepoints)', 'Apache Storm', 'Real-time data pipelines'] },
  { group: 'AI-first engineering', items: ['AI coding agents in the SDLC (Claude Code, GitHub Copilot, Cursor)', 'Spec-first development', 'Context engineering', 'Human review gates for AI-generated code', 'MCP'] },
  { group: 'AI and LLM systems', items: ['LLM tool execution', 'Intent classification and routing', 'ML gateway integration', 'RAG', 'Semantic and vector search (embeddings)'] },
  { group: 'Data stores', items: ['PostgreSQL', 'MS SQL', 'MongoDB', 'ScyllaDB', 'Cassandra', 'Druid'] },
  { group: 'Search and ranking', items: ['Elasticsearch', 'Solr', 'Ranking and relevance', 'Query understanding', 'Recommendation systems'] },
  { group: 'Observability', items: ['Kibana', 'Grafana', 'Alerting', 'VisualVM', 'Performance tuning and capacity planning'] },
];
