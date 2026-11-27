import { resolve } from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { profile } from './src/data/profile';

/** Drops [placeholder] text so it never leaks into search-engine metadata. */
const real = (v?: string) => (v ? v.replace(/\s*\[[^\]]*\]/g, '').trim() : '');
const esc = (v: string) => v.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

/** Injects SEO metadata from profile.ts into the static HTML so crawlers see it without JS. */
function seo(): Plugin {
  const name = real(profile.name) || 'Developer Portfolio';
  const title = real(profile.title);
  const desc = real(profile.summary) || real(profile.heroStatement) || 'Personal portfolio of a software developer: projects, skills, experience and resume.';
  const url = real(profile.website);
  const tokens: Record<string, string> = {
    '{{TITLE}}': esc(title ? `${name} | ${title}` : name),
    '{{NAME}}': esc(name),
    '{{DESC}}': esc(desc),
    '{{URL_TAGS}}': url
      ? `<link rel="canonical" href="${esc(url)}" />\n    <meta property="og:url" content="${esc(url)}" />`
      : '',
  };
  return {
    name: 'portfolio-seo',
    transformIndexHtml: (html) => Object.entries(tokens).reduce((h, [k, v]) => h.split(k).join(v), html),
  };
}

export default defineConfig({
  // For GitHub Pages project sites set BASE_PATH=/repo-name/ when building.
  base: process.env.BASE_PATH ?? '/',
  plugins: [react(), seo()],
  build: {
    // The PDF renderer is large, but it is lazy-loaded only when "Download PDF" is clicked.
    chunkSizeWarningLimit: 1400,
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        resume: resolve(import.meta.dirname, 'resume/index.html'),
      },
      output: {
        codeSplitting: {
          groups: [{ name: 'react-vendor', test: /node_modules[\\/](react|react-dom|scheduler)[\\/]/ }],
        },
      },
    },
  },
});
