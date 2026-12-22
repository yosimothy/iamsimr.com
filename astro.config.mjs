// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { remarkLedger, rehypeFigures } from './src/lib/markdown.mjs';

// `site` is the public URL. Astro uses it for the sitemap, RSS feed and canonical links.
export default defineConfig({
  site: 'https://iamsimr.com',
  integrations: [sitemap()],
  // "directory" means /log/my-post/ is built as /log/my-post/index.html.
  // A small CloudFront Function (see infra/site.yaml) maps pretty URLs onto those files.
  build: { format: 'directory' },
  // Addresses from the previous version of the site. Each becomes a tiny page that forwards on.
  redirects: {
    '/blog': '/',
    '/blog/hello-world': '/log/hello-world/',
    '/blog/holiday-decorations-gta-vi': '/log/holiday-decorations-gta-vi/',
    '/blog/the-week-of-last-week': '/log/holiday-decorations-gta-vi/',
    '/blog/how-this-site-is-built': '/log/this-website/',
    '/projects': '/work/',
    '/projects/this-website': '/log/this-website/',
    '/projects/learn-punjabi': '/log/learn-punjabi/',
    '/projects/home-assistant': '/log/home-assistant/',
    '/about': '/info/',
    '/work-with-me': '/info/',
  },
  // Photos in posts are resized and compressed at build time, with a size for each screen.
  image: { layout: 'constrained', responsiveStyles: true },
  markdown: {
    syntaxHighlight: { type: 'shiki', excludeLangs: ['spec', 'flow'] },
    shikiConfig: { theme: 'github-light' },
    remarkPlugins: [remarkLedger],
    rehypePlugins: [rehypeFigures],
  },
});
