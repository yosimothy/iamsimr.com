---
title: "iamsimr.com"
subtitle: "This site: a small logbook built with Astro and plain Markdown files, hosted on AWS for about a dollar a month, and built end to end so I understand every step."
date: 2026-11-16
logNumber: 2
tag: work
figure: From text file to browser
---

```spec Build sheet // 002
ROLE: Design & development
STACK: Astro, Markdown, TypeScript, AWS S3, CloudFront, Route 53, CloudFormation, GitHub Actions
CODE: [github.com/yosimothy/iamsimr.com](https://github.com/yosimothy/iamsimr.com)
```

## The goal

A home on the internet that I fully own and understand, end to end, without paying for a server that sits there waiting. I wanted to know every step between writing something and you reading it.

```spec Fact sheet
HOSTING: ~$1 a month
SERVERS: 0 running
TO GO LIVE: ~2 minutes from publish
INFRASTRUCTURE: 2 files describe all of it
```

```flow the whole trip, start to finish
I write it: one Markdown file per entry
It gets built: Astro turns it into HTML on my Mac
It gets stored: a private, locked Amazon S3 bucket
It gets delivered: CloudFront, over HTTPS, from a city near you
You read it: Route 53 is the address book that points iamsimr.com at CloudFront
```

## Writing: one text file

Every entry is a single Markdown file. A few lines at the top say what it is (a date, a log number, a tag), and the rest is just writing. Leave out the title and it becomes a short note.

```spec Under the hood
Posts live in `src/content/posts/`, next to the code, so every edit has a history.
The file name is the address: `hello-world.md` becomes `/log/hello-world/`.
Call-outs like this one are a fenced block in the same file. A small remark plugin turns them into HTML.
The first version used a hosted editor (Sanity). Moving to plain files took away a service, an API and a few dependencies.
```

## Building: words into pages

Astro reads those files and writes out finished pages ahead of time. When you visit, nothing gets assembled on the fly. You're handed a file that already exists.

```spec Under the hood
Astro 5 content collections with a Zod schema that checks every entry, so a missing date fails the build instead of shipping a broken page.
No JavaScript by default. The only script on the site is the copy-email button on the Info page.
Assets are fingerprinted (`about.3f9a1c.css`), so browsers can keep them for a year.
`npm run build` writes a `dist/` folder of plain HTML, CSS, fonts and images. Photos are resized for each screen along the way.
```

## Storing and delivering

The finished files sit in a locked storage box (Amazon S3) that the public can't open. A delivery network (CloudFront) keeps copies in cities around the world, adds the padlock (HTTPS), and is the only thing with a key to the box.

```spec Under the hood
Private S3 bucket. CloudFront reads it through Origin Access Control: every request is signed, and the bucket policy only accepts that one distribution.
A free ACM certificate in us-east-1 (the only region CloudFront takes certificates from), HTTP to HTTPS redirects, HSTS and security headers.
A tiny CloudFront Function maps `/log/an-entry/` to `/log/an-entry/index.html` and sends www to the bare domain.
Fingerprinted assets: `max-age=31536000, immutable`. HTML: `max-age=0, must-revalidate`. Each deploy invalidates `/*`.
```

## The address book

DNS turns a name like iamsimr.com into the address of a computer. Mine lives in Route 53, next to the records that make my email work. Those had to be copied over first, so hey@iamsimr.com never went quiet.

```spec Under the hood
A Route 53 hosted zone. The registrar (GoDaddy) points its nameservers at it.
Alias records for the bare domain and www point at the CloudFront distribution.
iCloud Mail MX, SPF and DKIM records were recreated before the nameserver switch.
Moving the domain away from an old AWS account took `associate-alias` and a `_` TXT ownership record, because a domain can only sit on one distribution at a time.
```

## Everything is written down as code

I didn't click any of this together. The whole setup is described in two text files, so I can rebuild it exactly, and a change gets reviewed like any other code.

```spec Under the hood
Two CloudFormation templates in `infra/`: one for DNS, one for the bucket, CDN, function and permissions.
Parameters let the same template run with or without its own certificate, domain aliases and a GitHub deploy role.
My AWS account locks CloudFormation to one region, so the stacks run in us-east-2 while the certificate lives in us-east-1.
```

## Shipping a change

Right now I publish with one command from my laptop: build, upload, clear the old copies. A couple of minutes later it's live. A hands-off version, where GitHub does this for me, is built and waiting.

```spec Under the hood
`scripts/deploy.sh` runs the build, then two `aws s3 sync` passes (long-cache assets first, then no-cache HTML with `--delete`), then a CloudFront invalidation.
A GitHub Actions workflow using OIDC (short-lived credentials, no stored keys) is ready, but my account’s guardrails block creating the OIDC provider for now.
Pull requests still build in CI, so a broken change fails before it ships.
```

## The ledger look

![The log on a wide screen: the Sim. wordmark, a black and white photo of a steel bridge, and the first entries in a single column.](./images/this-website-log.png "one column, finite pages")

The design borrows from an architect's drafting ledger: warm paper, one narrow column, hairline rules, and a single red. There are four entries to a sheet and a last page you can actually reach.

```spec Under the hood
Type: Newsreader for reading, IBM Plex Mono for dates and labels, both self-hosted.
Every colour is a CSS variable, and the whole stylesheet is one short file.
The photo is stored in colour. A CSS filter makes it black and white.
Sheets are real pages (`/page/2/`), so they work without JavaScript and can be linked to.
```

## What it costs

```spec Running costs
ROUTE 53: $0.50 a month
S3: Cents, for storage and requests
CLOUDFRONT: $0 (free tier)
CERTIFICATE: $0
DOMAIN: ~$12 a year
```

## What I learned

The hard parts weren't the code. They were the edges: regions, accounts, and the corners of the internet that remember old settings.

```spec Lessons
Account guardrails (an organization SCP) can quietly decide your architecture. Read them first.
Copy email DNS records before you switch nameservers. Every time.
A custom domain can only live on one CloudFront distribution, so moving it is a deliberate handoff.
Cache headers are a design decision. Get them right and deploys are instant and repeat visits cost almost nothing.
```

## What's next

- Hands-off deploys whenever I push a new entry.
- Privacy-friendly analytics, to see which entries people actually read.
- A newsletter, for people who prefer email to RSS.
