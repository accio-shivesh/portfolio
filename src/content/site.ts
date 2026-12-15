import { u } from '../lib/url';
// Site-wide content. Every claim here maps to portfolio-source-of-truth.md (§ refs in comments).
// Edit this file + push to update the Home page, footer, meta tags and JSON-LD.

export const site = {
  name: 'Shivesh Gupta',
  role: 'Principal Software Engineer',
  company: 'Airtel Digital',
  location: 'Gurugram, India',
  url: 'https://accio-shivesh.github.io/portfolio/',
  // Positioning set by Shivesh 2026-12-15: seasoned backend engineer, distributed architectures, AI-first engineering, open to any domain.
  positioning:
    'Seasoned backend engineer who designs distributed systems at consumer scale, and builds them AI-first: LLM-powered services in production, and AI coding agents in the team’s everyday workflow.',
  description:
    'Shivesh Gupta, Principal Software Engineer at Airtel Digital. Backend and distributed systems for 67M+ monthly users, built AI-first.',
  email: 'its.shiveshgupta@gmail.com', // job-hunt address, set by Shivesh 2026-12-15
  linkedin: 'https://www.linkedin.com/in/shivesh-gupta',
  github: 'https://github.com/accio-shivesh',
  resume: u('/resume.pdf'),
  // GoatCounter (no cookies, no personal data). Empty = analytics off.
  // After creating a site at goatcounter.com, set e.g. 'https://<code>.goatcounter.com/count'.
  goatcounter: 'https://accio-shivesh.goatcounter.com/count',
};

// §1 headline metrics: #8, #3, #12, #13.
export const headlineMetrics = [
  { value: '67M+', label: 'monthly users on the platforms I own', note: '10M DAU · 100M+ daily streams' },
  { value: '20M', label: 'peak requests, LLM tool executor I designed', note: '< 300 ms · 3–4 parallel calls' },
  { value: '40%', label: 'better P95 after the GCP migration I led', note: '30% faster · 25% lower infra cost' },
  { value: '30%', label: 'shorter feature cycle with AI coding agents', note: 'spec-first · human review gates' },
];

// §2 career arc, shown as a drawing's revision table. One sourced number per row.
export const revisions = [
  { rev: 'D', period: '2026', change: 'AI-first systems architect', detail: 'Own an LLM-powered backend and Niffler, its tool executor; AI coding agents across the team’s SDLC.', k: '20M peak requests' },
  { rev: 'C', period: '2025', change: 'Lead across three pods', detail: 'Music & Catalog, Discovery and Search at the same time.', k: '3 pods' },
  { rev: 'B', period: '2023–24', change: 'Platform and migration owner', detail: 'Wynk core onto EKS, then GCP; playback onto GCP Media CDN.', k: '40% better P95' },
  { rev: 'A', period: '2022–23', change: 'Backend owner, Wynk Music core', detail: 'Content, user content, reco, layout and streaming services.', k: '~$22.8K/month saved' },
  { rev: '0', period: '2015–22', change: 'Data platforms and enterprise apps', detail: 'Infosys, ZS Associates and PRGX.', k: 'billions of data points' },
];

// Core stack chips on the Home page (§9, résumé).
export const coreStack = ['Java 21', 'Spring Boot', 'Quarkus', 'Kafka', 'Apache Flink', 'Redis', 'ScyllaDB', 'MongoDB', 'Elasticsearch', 'Kubernetes', 'GCP', 'AWS', 'LLM integration', 'AI coding agents'];

export const nav = [
  { href: u('/#systems'), label: 'Systems' },
  { href: u('/decisions/'), label: 'Decisions' },
  { href: u('/experience/'), label: 'Timeline' },
  { href: u('/skills/'), label: 'Stack' },
  { href: u('/about/'), label: 'About' },
  { href: u('/#contact'), label: 'Contact' },
];
