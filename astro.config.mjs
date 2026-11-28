import { defineConfig } from 'astro/config';

// Static build, one .html file per page (ep/01.html, axis-1.html, ...).
// All links and asset paths in the templates are relative, so the built
// site works from any sub-path (GitHub Pages project site) and straight
// from disk (double-click index.html, file://).
export default defineConfig({
  output: 'static',
  build: {
    format: 'file',
  },
});
