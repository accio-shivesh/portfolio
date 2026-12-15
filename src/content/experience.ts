// §2 roles and §4 impact bullets. Resume titles are used for job titles.
export type Phase = { period: string; scope: string; bullets: string[] };
export type Role = {
  title: string;
  company: string;
  location: string;
  period: string;
  note?: string;
  summary?: string;
  phases?: Phase[];
  bullets?: string[];
};

export const roles: Role[] = [
  {
    title: 'Principal Software Engineer',
    company: 'Airtel Digital',
    location: 'Gurugram, India',
    period: '05/2022 – present',
    summary:
      'Own architecture and technical strategy for the Search and Discovery charter across Wynk Music and Xstream OTT: 67M+ MAU, 10M DAU and 100M+ daily streams on event-driven microservices.',
    phases: [
      {
        period: '2026',
        scope: 'Search and AI Search',
        bullets: [
          'Own the AI (conversational) Search backend end to end, live since August 2026: intent handling for search/reco, sports, Live TV and watch history, ML gateway integration, message IDs to a Kafka sink. +25% engagement on complex queries.',
          'Designed and own Niffler, the LLM tool executor: Quarkus on Java 21 virtual threads, 3–4 parallel downstream calls per request, built for 20M requests at peak within 300 ms.',
          'Re-architected the Query Analyser API that every search request passes through: ~250 ms → ~50 ms (~5x).',
          'Cut the Elasticsearch persona cluster from ~52.6K to ~1.4K shards (~97%) by removing ~2,190 stale daily indexes and stopping backdated index creation at source.',
          'Stabilised the real-time search pipeline on Flink: fixed checkpoint OOMs and cut orphaned RocksDB state from ~1.7 GB to ~20 MB with a savepoint cutover.',
          'Technical owner for search across ML, Client, Data and Content/Catalog teams: defined the API contracts for AI Search and the tool executor, and ran solution reviews.',
        ],
      },
      {
        period: 'Mar–Oct 2025',
        scope: 'Music & Catalog, Discovery (Mar–Aug), Search (from Aug)',
        bullets: [
          'Led three pods at once: full ownership of Music & Catalog, Discovery for five months, and Search from August.',
          'Hybrid banner personalisation: 3-variant A/B test combining association rules with an ML model. The variant we scaled platform-wide lifted Click→Active by 4.9% and paid users’ engaged→power-user conversion by 5.1 pp.',
          'Moved popularity from stream time to clicks with genre and tag correlation. "Popular in Same Genre" raised subscriber viewing time per session from 14.9 to 17.7 (~19%); "More like this" improved power-user conversion by ~27%.',
          'Search for Asia Cup 2025: configured autoscaling and real-time monitoring; 100% availability through the tournament.',
          'Led incident response for Kafka processing, Flink failures, load-balancer misconfiguration, Redis cluster slot allocation and geo-blocking from header injection.',
          'Migrated a revenue-critical partner SFTP content-ingestion integration (Onmobile) with zero downtime.',
        ],
      },
      {
        period: 'Oct 2024 – Mar 2025',
        scope: 'Xstream Catalog & Supply',
        bullets: [
          'Led the catalog side of the NeuralFlix ML catalog-enrichment charter: daily batch and near-real-time pipelines syncing embeddings and attributes into the catalog for VOD and Sports, extended to Day-0 release campaigns.',
          'Cut cloud cost for the Xstream and WCF pods by ~$10K/month after the first two phases: per-service utilisation review, autoscaling, minimum replicas, pod sizing and custom node pools.',
          'Built a TTL-based metadata cache on ScyllaDB with write-ahead caching to absorb failures in dynamic-package calls.',
        ],
      },
      {
        period: 'Oct 2023 – Oct 2024',
        scope: 'Wynk Music core: platform and migration',
        bullets: [
          'Led the GCP migration of Wynk core backend: service discovery and categorisation, data and cache migration, per-service production cutover, Redis shards to Redis Cluster. 30% performance gain, 40% better P95, 25% lower infra cost.',
          'Moved playback to GCP Media CDN after POCs of dual-token auth, signed URLs and signed cookies; released as an experiment with a rollback path and no client release.',
          'Migrated the recommendation service in two phases: p99 ~14 s → ~0.5 s → ~0.25 s, saving ~$2K/month.',
          'Owned design of Ringtones for Android, from a 5% pilot to 4.15 lakh ringtones sold, peaking at 8,000 a day.',
          'Upgraded the shared parent library from Spring 1.x to 3.x across adapter and user-facing core services.',
        ],
      },
      {
        period: 'May 2022 – Oct 2023',
        scope: 'Wynk Music core: backend owner',
        bullets: [
          'Owned the Content, User Content, Reco, Layout and Streaming services.',
          'Cut cloud cost by ~$22.8K/month cumulative by Oct 2023 (~$5K/month by March 2023): unused volumes, orphan instances, nightly shutdown of non-prod, AMD instances, EKS.',
          'Replaced open thread pools with bounded pools and per-process timeouts, reducing congestion incidents and the need to scale out.',
          'Designed an extensible multi-country content-metadata cache (Crescendo) for international expansion.',
          'Defined a cross-team definition of done for analytics event changes across Backend, Data, Analytics and QA.',
        ],
      },
    ],
  },
  {
    title: 'Senior Technology Analyst',
    company: 'PRGX Global Inc',
    location: 'Pune, India',
    period: '06/2021 – 05/2022',
    bullets: [
      'Designed solutions for source-to-pay recovery audit, prevention and analytics workflows.',
      'Built an automated ticketing micro-app for database tasks and moved its UI to an Angular 8 micro-frontend.',
      'Built a data-blob archival and retrieval app on Azure, and a reporting product merging large multi-source datasets.',
    ],
  },
  {
    title: 'Senior Software Engineer',
    company: 'ZS Associates',
    location: 'Pune, India',
    period: '11/2017 – 05/2021',
    note: 'Promoted from Software Engineer, Jan 2021',
    bullets: [
      'Led design and delivery of serverless microservices on AWS (Lambda, Batch, Kinesis) over billions of data points, for the Zaidyn and JAMS platforms.',
      'Built bulk import/export, metric aggregation and database versioning for Aurora using AWS Batch, DMS and S3.',
      'Built Angular micro-frontends; mentored engineers on shared platform components.',
    ],
  },
  {
    title: 'System Engineer',
    company: 'Infosys',
    location: 'Pune, India',
    period: '09/2015 – 10/2017',
    bullets: [
      'Migrated British Telecom’s order-management system from legacy code to MVC.',
      'Automated data-heavy tasks with scripts; won the Foundation Program 4.0 programming contest.',
    ],
  },
];

export const education = {
  degree: 'B.Tech, Computer Science and Engineering',
  school: 'Galgotias College of Engineering and Technology, Greater Noida',
  period: '2011 – 2015',
};

export const certifications = [
  'MS 70-461: Querying Microsoft SQL Server 2012/2014',
  'MS 70-468: Developing ASP.NET MVC Web Applications',
  'LinkedIn: Artificial Intelligence Foundations: Machine Learning',
];
