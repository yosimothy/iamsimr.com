# iamsimr.com

Sim's logbook: short notes and longer entries in one narrow column. Built with Astro, hosted on AWS (S3 + CloudFront + Route 53).

```bash
npm install        # once
npm run dev        # live preview at http://localhost:4321 (drafts included)
npm run build      # finished site in dist/
```

## Write an entry

Add one Markdown file to `src/content/posts/`. The file name becomes the address, so
`cooling-system.md` is published at `/log/cooling-system/`.

**A short note** has no title:

```md
---
date: 2026-12-22
logNumber: 6
tag: garage
---

Organized the metric wrench drawer. Still missing the 10mm.
```

**A longer entry** adds a few more lines at the top:

```md
---
title: Chasing a coolant seep
subtitle: One sentence under the title, and in search results.   # optional
date: 2026-12-22
logNumber: 6                    # must be unique; the build tells you if it isn't
tag: garage                     # garage, work, dad life or note to self
excerpt: Shown in the log.      # optional; the first paragraph if left out
figure: Expansion tank          # optional; the "[ FIG. 006 — EXPANSION TANK ]" strip in the log
hero:                           # optional; a picture under the title, in black and white
  src: ./images/photo.jpg
  alt: What the picture shows
  caption: A short caption      # optional
draft: true                     # optional; only visible in `npm run dev`
---
```

### Inside an entry

Ordinary Markdown, plus:

````md
![What the photo shows](./images/photo.jpg "the caption")

```spec Maintenance Ledger // 006
FAULT: Slow weep at the return line
PARTS USED: OEM clamp
Any line without a KEY: is a plain line.
```

```flow optional caption
First step: what happens
Second step: what happens next
```
````

Photos go in `src/content/posts/images/`. They're resized and compressed during the build.

## Change things

| What | Where |
| --- | --- |
| Hero photo | save over `public/hero.jpg` (about 1280px wide or more; shown 16:7 in black and white) |
| "Currently spinning", captions, email, footer | `src/site.config.ts` |
| Entries per sheet, tags, section intros | `src/site.config.ts` |
| Info page | `src/pages/info.astro` |
| Colours, type, spacing | `src/styles/global.css` |

## Put it live

```bash
git pull && ./scripts/deploy.sh    # from Sim's Mac
```

`dist/` is plain static files, so it would also run on Netlify, Vercel or Cloudflare Pages as is
(build command `npm run build`, output folder `dist`).

## Layout

```
src/content/posts/      entries, one Markdown file each
src/pages/              one file per address: /, /garage/, /work/, /info/, /log/<slug>/, /page/<n>/
src/components/         LogSheet (a page of entries), Entry, Meta
src/lib/                posts.ts (sorting, paging, dates), markdown.mjs (spec and flow blocks)
infra/                  CloudFormation: dns.yaml, site.yaml
scripts/deploy.sh       build, upload, clear the CDN cache
docs/LAUNCH.md          one-time AWS setup
```
