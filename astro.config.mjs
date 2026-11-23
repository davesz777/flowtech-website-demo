// @ts-check
import { defineConfig } from 'astro/config';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  // TODO: set to the final address once the domain is decided (needed for hreflang + sitemap).
  // The deploy workflow sets SITE_URL / BASE_PATH for the GitHub Pages demo.
  site: process.env.SITE_URL || 'https://flowtech.com',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  i18n: {
    defaultLocale: 'hu',
    locales: ['hu', 'en'],
    routing: {
      // Hungarian lives at "/", English at "/en/".
      prefixDefaultLocale: false,
    },
  },
});
