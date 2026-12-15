# portfolio (accio-shivesh.github.io/portfolio)

Personal portfolio of Shivesh Gupta. Astro (static) + Tailwind + MDX, deployed to GitHub Pages.

## Edit content
- Home metrics, positioning, links: `src/content/site.ts`
- Case studies: `src/content/case-studies/*.mdx`
- Architecture decisions: `src/content/decisions/*.md` (`draft: true` keeps one off the site)
- Experience: `src/content/experience.ts` · Skills: `src/content/skills.ts`
- Architecture diagrams: `src/content/diagrams/*.ts` (nodes on a grid, drawn as SVG by `src/components/Diagram.astro`; give each node a `wide` and a `tall` position)
- Résumé: `public/resume.pdf`

## Run locally
```sh
npm ci
npm run dev      # http://localhost:4321
npm run build && npm run preview
```
Node 22.23+ (CI uses Node 24).

## Links and the base path
The site is served at https://accio-shivesh.github.io/portfolio/ (`base: '/portfolio'` in astro.config.mjs).
Never hard-code a root path like `href="/about/"`. Use `u('/about/')` from `src/lib/url.ts`, which adds the base.

## Motion, print, analytics, side work
- Motion lives in components/Motion.astro. Diagrams plot themselves via `data-plot`; numbers use `data-readout`. Both are skipped with reduced motion or no JavaScript.
- Print styles are at the end of src/styles/global.css. Add `data-print="hide"` to anything that shouldn't print.
- Analytics: set `goatcounter` in src/content/site.ts to `https://<code>.goatcounter.com/count`. Empty means off.
- Side projects: edit src/content/projects.ts and set `draft: false` to show an entry.

## Content rules
- Every claim comes from portfolio-source-of-truth.md or the résumé. Missing facts become `[TODO: …]` in content/TODO.md, never a guess.
- Numbers must match the résumé and LinkedIn exactly. When one changes, update all three together: the site, public/resume.pdf and LinkedIn.
- Diagrams are simplified and generalised, not the production topology. Never publish hostnames, internal IDs, index, table or collection names, dashboards, or code.
- Check Airtel's confidentiality policy before adding more internal architecture detail.
- public/resume.pdf is the résumé without the phone number. Keep the email and portfolio URL in its contact line current.
