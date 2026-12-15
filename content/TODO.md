# Open TODOs and approvals

Everything on the live site maps to `portfolio-source-of-truth.md` (v4) or the résumé.
Items below are either missing facts or wording that needs Shivesh's OK.

## Needs your OK (wording on the site today)
- [x] Positioning: seasoned backend engineer, distributed systems, AI-first, open to any domain (Shivesh, 2026-12-15). Applied across Home, About, meta, Stack.
- [x] "Open to roles" line softened to a general invitation to talk (Shivesh, 2026-12-15).
- [ ] Case study 3, "What I'd do differently": "Put a retention policy in place on day one" is my reading of the ES story, not one of your listed lessons. Keep or replace?
- [x] Name British Telecom (Infosys) and Zaidyn, JAMS (ZS). Approved 2026-12-15, now named.
- [ ] Case study 1 diagram shows the flow as API → ML gateway → Niffler, and labels the downstream tools by intent (search & reco, sports, Live TV, watch history). Is that right?

## Missing facts (case studies are live without them; adding them makes them stronger)
### AI Search (CS1)
- [ ] ADR-03 Quarkus + virtual threads: options considered (WebFlux? platform threads?) and why. Hidden until answered.
- [ ] ADR-11 AI Search over revamp: business reason. Hidden until answered.
- [ ] Ownership split with the ML team (intent model / ML gateway).
- [ ] Production numbers: traffic share, p99 in production.
### Real-time search (CS2)
- [ ] Events/sec, end-to-end latency, any ranking uplift.
- [ ] ADR-04 savepoint cutover: other options considered (state TTL? restart from scratch?).
- [ ] Why classic and AI search events were separated.
### Making search fast (CS3)
- [ ] Query Analyser: what changed in the re-architecture (caching, fewer calls, parallelism?). This is the biggest gap.
### Other ADRs (hidden)
- [ ] ADR-10 Media CDN: which auth scheme won and why.
- [ ] ADR-12 Unified grid: why.

### GCP migration (CS4, sheet B-01)
- [ ] Number of services migrated, traffic, any downtime during cutover.
- [ ] Media CDN: which auth scheme won (dual-token, signed URLs, signed cookies) and why. ADR-10 stays hidden until then.
- [ ] Options considered for Redis Cluster / Secret Manager (ADR-13 has decision + why only).
### Personalisation (CS5, sheet B-02)
- [ ] What the three banner variants were, and why click-based popularity (needed for proper ADRs; section 5 is a plain list for now).
- [ ] Subscription-aware reranking: any metric, or keep it unquantified.
### Before Airtel (CS6, sheet C-01)
- [ ] Constraints, a design decision and an outcome number from ZS or PRGX, so it can become a full sheet. Today it uses 3 of the 8 sections.
- [ ] OK to name the PRGX products (DBMac, DataVault, Panoptic)? Zaidyn, JAMS and British Telecom are now named.

## Next
- [ ] Case study 4: Wynk core to GCP + Media CDN (needs: number of services, traffic, cutover downtime).
- [ ] Case study 5: Personalisation through experiments (subscription-aware reranking metric).
- [ ] Writing/Notes section: add a `writing` collection back to `src/content.config.ts` with the first post.
- [ ] Analytics (GoatCounter / Cloudflare): only if you want it.
- [ ] Custom domain: only if you want one.
- [ ] Istio: in the brief but not in any source; left off Skills.

## Side work (v1.4)
- [ ] Text-to-SQL project: what it does, stack, public repo link, any result. The section stays hidden until this is filled (src/content/projects.ts, draft: true).
- [x] Analytics: GoatCounter site "accio-shivesh" is on (2026-12-15).
