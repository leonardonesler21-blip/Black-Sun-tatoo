// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// IMPORTANTE: sostituire con il dominio definitivo una volta acquistato.
// Necessario per sitemap.xml, canonical URL e Open Graph corretti.
const SITE_URL = "https://www.blacksuntattoostudio.it";

// Base path used when deploying to GitHub Pages preview.
// Set env var GITHUB_PAGES_BASE="/Black-Sun-tatoo" in the CI workflow.
// Leave empty for production (Netlify/Vercel/custom domain).
const BASE = process.env.GITHUB_PAGES_BASE ?? "";

// https://astro.build/config
export default defineConfig({
  site: SITE_URL,
  base: BASE,
  integrations: [sitemap()],
  i18n: {
    defaultLocale: "it",
    locales: ["it", "de"],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  image: {
    responsiveStyles: true,
  },
  prefetch: {
    prefetchAll: false,
  },
});
