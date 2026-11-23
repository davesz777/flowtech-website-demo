// @ts-check
import { defineConfig } from 'astro/config';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  // TODO: set to the final address once the domain is decided (needed for hreflang + sitemap).
  site: 'https://flowtech.com',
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
