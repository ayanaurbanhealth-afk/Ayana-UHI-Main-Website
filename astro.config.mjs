// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // Used for the canonical URL, social-sharing tags and structured data.
  site: 'https://ayanaurbanhealth.com',
  build: { inlineStylesheets: 'always' },
  vite: { plugins: [tailwindcss()] },
});
