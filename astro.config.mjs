// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://murzilki-theater.ru',
  integrations: [
    sitemap()
  ],
  vite: {
    plugins: [tailwindcss()],
  },
  compressHTML: true,
});
