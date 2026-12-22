# Sim. — Personal Blog & Field Notes

A minimalist personal site and micro-blog: short updates and longer entries in one ledger-like column. Inspired by an architect's drafting ledger: warm, airy, editorial. No handwritten fonts, no hard box borders. See `README.md` for how to write, change and deploy.

## Design rules
- **Layout:** one centred column, `max-width: 640px`, generous whitespace. The 16:7 hero photo sits inside the column, never full-bleed. No side borders or crosshairs.
- **Colours** (variables in `src/styles/global.css`): paper `#F7F5F0`, vellum `#EDEAE2`, ink `#181817`, graphite `#6E6A63`, hairlines `rgba(24, 24, 23, 0.12)`, crimson `#B3261E`. Crimson is only for the period in `Sim.`, tags and labels, and active or hover states.
- **Type:** Newsreader for headlines and body (18px, line-height 1.7). IBM Plex Mono for metadata, nav, dates and pagination (0.68–0.75rem, light tracking).
- **Imagery:** the hero is a photo Sim picked (not one Sim took, so don't credit it to them), shown with `grayscale(100%) contrast(1.05)`. Don't swap it without asking.
- **Touches:** tagline "Field notes, ramblings & half-baked thoughts" (Sim's words), "currently spinning" line, `LOG. 042` numbering, `SIM.LOG // REV 3.0` footer, paginated sheets of 4.

## Constraints
- Astro, static output, Markdown entries. Keep it light: no UI frameworks.
- No sidebars, dark mode, or endless scroll unless Sim asks.
- Topics: project cars (2008 BMW 135i; 2021 M5 Competition is next), dad life, work and where the industry is headed.
- Never invent facts about Sim in entries or on the Info page.
- If Sim writes about the Learn Punjabi app, the entry doesn't name Sim's child, and its repo is private (no link).
