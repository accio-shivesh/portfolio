// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Project site: repo accio-shivesh/portfolio, served at https://accio-shivesh.github.io/portfolio/.
// Every internal link and asset goes through u() in src/lib/url.ts, so changing `base` is enough.
export default defineConfig({
  site: 'https://accio-shivesh.github.io',
  base: '/portfolio',
  output: 'static',
  trailingSlash: 'ignore',
  integrations: [mdx(), sitemap({ filter: (page) => !/\/(experience|skills|about)\/$/.test(page) })],
  vite: {
    plugins: [tailwindcss()],
    build: { chunkSizeWarningLimit: 3000 },
  },
  markdown: {
    shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' } },
  },
});
