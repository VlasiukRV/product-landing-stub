# Documentation

Project documentation for the `product-landing-stub` Astro monorepo.

| Document | What is inside |
|----------|----------------|
| [ARCHITECTURE.md](ARCHITECTURE.md) | Repository layout, site list and ports, shared config, API proxying, build/deploy flow, known issues. |
| [Tasks/](Tasks/README.md) | Task files: one Markdown file per task, with the format and workflow. |
| `../projects/<site>/README.md` | Per-site docs: pages, data/content formats, interactive parts, known issues. |
| [../README.md](../README.md) | Quick start: running sites in Docker for development. |
| [../CLAUDE.md](../CLAUDE.md) | Working rules for Claude Code in this repo. |

## Quick facts

- 11 static Astro sites in `projects/`, one shared `package.json`.
- Vue 3 islands, Tailwind CSS 4, nanostores.
- Development: `docker compose up <site> [<site> ...]`, one port per site (8091–8101).
- Production is deployed by a separate mechanism outside this repository.
- Dynamic forms call `/api/*`, which is proxied to an external backend (in development `BACKEND_URL`, by default `http://host.docker.internal:8000`).

## Keeping docs up to date

- Adding or removing a site → update the site tables in `ARCHITECTURE.md` and the root `README.md`.
- Changing a site's pages, data format or behaviour → update `projects/<site>/README.md`.
- Changing build, Docker or Nginx setup → update the "Build & run" section of `ARCHITECTURE.md`.
- Fixing an item from "Known issues" → remove it from the list.
