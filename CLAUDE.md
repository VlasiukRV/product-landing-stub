# CLAUDE.md

Guidance for Claude Code when working in this repository.

## Project

Monorepo of independent static Astro sites (`projects/<site>/`) with one shared root
`package.json`. Docker is used for development only (one service and port per site);
production is deployed by a separate mechanism outside this repository.
Read `docs/ARCHITECTURE.md` before structural changes.

## Language

- Talk to the user in Russian.
- Write everything that goes into files in English: code, comments, docs, task files, commit messages.

## Commands

```bash
docker compose up <site> [<site> ...]             # dev servers, ports in docker-compose.yml
docker compose run --rm <site> npx astro build    # build one site -> storage/<site>/
docker compose build <site>                       # after package.json changes; then `up -V` to refresh node_modules

# without Docker (Node >= 22.23.4)
SITE_NAME=<site> npm run dev        # dev server for one site (http://localhost:4321)
SITE_NAME=<site> npm run build      # build one site -> storage/<site>/
npm run build:all                   # build every site in projects/*/
```

No lint, test or type-check scripts exist. Verify changes by building the affected site.

## Conventions

- Dependencies are added **only** to the root `package.json`; sites have no own `package.json`.
- New site configs use `getBaseConfig('/<site>', '<url>')` from `projects/base-astro.config.mjs`
  and override only what they need.
- Output is always static (`output: 'static'`). Interactive parts are Vue 3 islands;
  shared client state uses `nanostores`.
- Styling: Tailwind CSS 4 (`src/styles/global.css`). Prefer utility classes over custom CSS.
- Every site keeps `src/pages/robots.txt.ts` and the sitemap integration.
- Backend calls use relative `/api/...` URLs; Nginx (prod) and the Vite proxy (dev) forward them
  with an `X-Client-ID` header. The backend is not in this repo.
- Adding a site requires: a new folder, a service with the next port in `docker-compose.yml`,
  an Nginx `server {}` block with the same port, and updated tables in `docs/ARCHITECTURE.md` and `README.md`.
- `projects/uptarget-co/src/content/careers/` is git-ignored and synced from Google Drive – do not commit it.

## Tasks

Tasks live in `docs/Tasks/` as `NNN-short-title.md` (format in `docs/Tasks/README.md`).
When working on a task: update its checklist and status, and add a short summary in "Notes" when done.

## Docs

Every site has `projects/<site>/README.md`: read it before changing the site, and update it
when pages, data formats or behaviour change.
Keep `docs/ARCHITECTURE.md` in sync with structural changes (sites, ports, build, Nginx).
Remove items from its "Known issues" list when they are fixed.
