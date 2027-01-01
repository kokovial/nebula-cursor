import { defineConfig } from 'vite';

// Served from https://kokovial.github.io/nebula-cursor/ on GitHub Pages, so the
// built asset URLs need that base. Local dev/preview stay at '/'.
export default defineConfig({
  base: process.env.GITHUB_PAGES ? '/nebula-cursor/' : '/',
});
