// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // TODO: replace with Ayana's real domain once it is pointed at the WhoGoHost hosting.
  site: 'https://www.example.org',
  build: { inlineStylesheets: 'always' },
  vite: { plugins: [tailwindcss()] },
});
