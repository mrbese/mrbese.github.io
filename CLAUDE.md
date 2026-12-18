# mrbese.com

Personal website. Astro static site in `mrbese/mrbese.github.io`, served through Cloudflare Pages at `https://mrbese.com`. The pre-2026-07 hand-written static HTML version is archived at tag `archive/static-v1.5`.

## Design System

Always read `DESIGN.md` before making any visual or UI decisions. All font choices, colors, spacing, and aesthetic direction are defined there. Do not deviate without explicit user approval.

**State as of 2026-07-30:** the Private Press system in its Evidence Room register is implemented and live (2026-07-30 reframe: analyst voice sitewide, roman display type, proof-first homepage, standfirst = h1; spec in `~/.gstack/projects/mrbese-mrbese.github.io/mrbese-main-design-20260730-205831.md`); DESIGN.md and the code agree. Judge all work against DESIGN.md. **The site copy is frozen at the reframe: any new or changed sentence needs Omer's explicit approval, and `npm run deploy` enforces the register gates (scripts/gates.sh).**

## Iron rules

- **No em dashes anywhere on the site or in commits, PRs, or this CLAUDE.md.** Use periods, commas, or parentheses instead. This rule applies to all written output for this repo.
- The OMER BESE wordmark with portrait composited inside the O is the memorable thing. Do not redesign the hero composite without explicit approval.
- **Approved font trio (2026-07-04): Instrument Serif (display), Newsreader (serif prose), IBM Plex Mono (mono).** Space Grotesk was removed with the 2026-07-05 migration; never reintroduce it or any fourth font without explicit approval.
- The accent color `--filament: #FF0155` is rare, with a closed usage list (see DESIGN.md): the red-period signature on display headlines, the round status dot, and hover states. Nothing else.
- Positioning (updated 2026-09-25 with Omer's approval): the identity line is "energy systems engineer, founder, builder, operator", and "energy systems engineer" may lead (titles, taglines, JSON-LD jobTitle included).
- No personal email addresses anywhere on the site. Contact is GitHub/X/LinkedIn links only.

## Conventions

- Canonical URLs use the trailing-slash form (Cloudflare Pages 308s the bare form; the sitemap declares slashes). `BaseLayout` normalizes the `path` prop; pass either form.
- Meta descriptions stay under about 160 characters.
- Keep every public claim literally true (example: never say "all open source" while any linked repo is private).
- A blog post's frontmatter `date` is the single source of truth for both on-page dates and RSS pubDate. All date formatting must pass `timeZone: 'UTC'` or the two drift.
- `ProjectItem` takes an optional `repoUrl`. Omit it for private repos, so the site never links to a repo a visitor cannot open.

## Checks

Before calling a change done, run what CI runs: `npm run check`, `npm run build`, `npm run gates`.

## Deployment

The Cloudflare Pages project `mrbese-site` is not git-connected. Pushing to `main` records the source but does not deploy. To ship:

```
npm ci
npm run deploy
```

`npm run deploy` chains the register gates (scripts/gates.sh --src), the build, the built-output gates (--dist: motif/em-dash greps, one-h1-inside-main per page, meta-description length), and the wrangler deploy with --commit-hash. A failing gate blocks the ship. Manual fallback: `npx astro build && npx wrangler pages deploy dist --project-name=mrbese-site --branch=main --commit-hash=$(git rev-parse HEAD)`.

wrangler is already authenticated on this machine (account Mr.Bese). DNS: `mrbese.com` and `www` are proxied CNAMEs to `mrbese-site.pages.dev`. GitHub Pages is a relic of the old static site: it shows status "errored" and serves nothing. Verify at `https://mrbese.com` after deploy.
