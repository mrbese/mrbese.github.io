# mrbese.com

The source of [mrbese.com](https://mrbese.com), Omer Bese's personal website: about, resume, projects and writing.

A static [Astro](https://astro.build) site, served by Cloudflare Pages.

## Run it

Needs Node 22.23.4 or later.

```bash
npm ci
npm run dev
```

## Check and deploy

```bash
npm run check     # Astro type check
npm run build     # build to dist/
npm run gates     # copy and design rules, run after a build
npm run deploy    # gates, build, gates, then deploy to Cloudflare Pages
```

Pushing to `main` does not deploy. Only `npm run deploy` does.

## Where things are

- `src/pages/`: the pages
- `src/content/`: the articles
- `DESIGN.md`: the design system. Read it before any visual change
- `CLAUDE.md`: rules for copy, conventions and deployment
- `scripts/gates.sh`: the checks that block a deploy

The older hand-written HTML version is at the tag `archive/static-v1.5`.
