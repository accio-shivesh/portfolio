# Changelog

## 2026-12-15 — v1.5.0
- One long Home page: Timeline (revision table plus each role, opening on demand), Stack and About now live on Home as sections. Nav links jump to them.
- /experience/, /skills/ and /about/ now redirect to those sections (noindex, out of the sitemap), so old links still work.

## 2026-12-15 — v1.4.3
- résumé.pdf contact line: its.shiveshgupta@gmail.com and accio-shivesh.github.io/portfolio, all three links clickable.
- Confidentiality note at the end of every case study; content rules added to README.

## 2026-12-15 — v1.4.2
- GoatCounter analytics switched on (site code accio-shivesh). No cookies.

## 2026-12-15 — v1.4.1
- Moved to repo accio-shivesh/portfolio, served at https://accio-shivesh.github.io/portfolio/ (canonical, OG, JSON-LD, sitemap, robots, share image).
- GitHub link is now github.com/accio-shivesh; contact email is now its.shiveshgupta@gmail.com, on the site and in resume.pdf.

## 2026-12-15 — v1.4.0
- Motion, Blueprint-style and run once: diagrams are "plotted" as they scroll into view (an amber plotter head sweeps across and inks each line and box as it passes), then the numbered steps light up in order with their walkthrough lines. Key numbers settle like an instrument readout. Off with reduced motion or without JavaScript.
- Line icons on contact and résumé links (components/Icon.astro).
- Print stylesheet: clean whiteprint on white paper, no chrome, wide diagrams, external link URLs written out.
- GoatCounter analytics, wired but off until `goatcounter` is set in src/content/site.ts.
- "Side work" section on Home, driven by src/content/projects.ts; hidden until the first project has `draft: false`.

## 2026-12-15 — v1.3.1
- Served as a project site at https://10gan.github.io/portfolio/ (repo 10gan/portfolio): `base: '/portfolio'`, every internal link and asset goes through `u()` in src/lib/url.ts, and canonical, OG image, JSON-LD, sitemap and robots point at /portfolio/.

## 2026-12-15 — v1.3.0
- Repositioned from search specialist to seasoned backend engineer: distributed systems, built AI-first, any domain. New headline metrics (67M+ MAU, 20M peak, 40% P95, 30% cycle time), case studies reordered and retitled, Stack regrouped, About and contact copy rewritten, open-to-roles line softened. Named British Telecom (Infosys) and the Zaidyn and JAMS platforms (ZS).

## 2026-12-15 — v1.2.0
- Blueprint design: navy drawing grid with amber for designed parts and key numbers and coral for failure paths. Space Grotesk + JetBrains Mono. A whiteprint light mode sits behind the toggle.
- Home rewritten: title block, FIG. 01, dimension-style metrics, "Systems drawings" sheet grid, revision-history table, new contact copy.
- New case studies: B-01 Wynk core to GCP + Media CDN, B-02 Personalisation through experiments, C-01 Before Airtel. New ADR-13.
- All copy reworded; nothing echoes the reference site.

## 2026-12-15 — v1.1.0
- Redesign: editorial "field notes" look (paper, ink, ink-blue accent, ember for failure paths; Newsreader, Instrument Sans, IBM Plex Mono self-hosted). Single-page Home snapshot with hero diagram, numbered work list, career arc and contact band.
- Case studies: claim headlines, results strip, sticky numbered contents, build-time SVG architecture diagrams (wide + phone layouts) with numbered steps linked to a walkthrough, failure cards, result statements, next-case band. Mermaid removed.

## 2026-12-15 — v1.0.0
- Initial site: Home, 3 case studies (AI Search + Niffler, real-time search on Flink, making search fast), Architecture decisions index (8 published ADRs), Experience, Skills, About + Contact, 404.
- Astro 7 static build, Tailwind 4, MDX content collections, lazy-loaded Mermaid, dark/light mode, sitemap, robots.txt, OG + JSON-LD Person, résumé PDF with phone number removed.
- GitHub Pages deploy workflow (withastro/action@v6, actions/deploy-pages@v5).
