// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://iamsushant.dev',
  // The whole stylesheet is ~5 kB gzipped; inlining it saves a render-blocking
  // round trip on a one-page site.
  build: {
    inlineStylesheets: 'always',
  },
  // No webfonts for text: Charter is a system font (see global.css). The one webfont, D-DIN, is loaded
  // with @font-face from src/assets/fonts so Vite fingerprints it into /_astro/.
  markdown: {
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
      defaultColor: false,
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
