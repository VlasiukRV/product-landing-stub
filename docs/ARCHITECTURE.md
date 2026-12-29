# Architecture

## Overview

`product-landing-stub` is a monorepo that hosts many small, independent static websites
(landings, portfolios, demo apps). Every site is an [Astro](https://astro.build) project under
`projects/<site>/`. All sites share **one** root `package.json` / `node_modules`.

For development, `docker-compose.yml` has one service per site. Each runs the Astro dev server on the
site's own port, so any set of sites can run at the same time. Production is deployed by a separate
mechanism that is not part of this repository.

## Repository layout

| Path | Purpose |
|------|---------|
| `package.json` | Single dependency set for all sites (Astro 7, Vue 3, Tailwind 4, nanostores, swiper) and the `build:all` / `dev` / `build` scripts. |
| `.npmrc` | `hoist=true`, `auto-install-peers=true` – sites resolve packages from the root `node_modules`. |
| `projects/base-astro.config.mjs` | `getBaseConfig(projectDir, siteUrl, options)` – shared Astro config (static output, Vue, sitemap, Tailwind via Vite, sharp images, shared caches). |
| `projects/<site>/` | One Astro site: `astro.config.mjs`, `src/`, `public/`. No per-site `package.json`. |
| `nginx/nginx.conf` | One `server {}` block per site (port → document root). |
| `nginx/common_settings.inc` | gzip settings. |
| `nginx/site_template.inc` | Caching rules and the 404 page (`error_page 404 /404.html`). |
| `nginx/site_api_template.inc` | `/api/` proxy to `host.docker.internal:8000`, adds the `X-Client-ID` header. |
| `Dockerfile` | Development image `astro-dev:local`: Node 22 and the root dependencies, shared by all sites. |
| `docker-compose.yml` | One dev service per site (service name = folder name); mounts the repository, with `node_modules` from the image. |
| `sync_gdrive_content.sh` | rclone sync of uptarget-co career pages from Google Drive on the production host. |

## Sites

| Port | Folder | Public URL (`site`) | Notes |
|------|--------|---------------------|-------|
| 8091 | `owl-solution` | owl-solution.tsb-enterprise.com | Product landing. `owl-solution-engine/` holds legacy static HTML. |
| 8092 | `dynamic-ui-bridge` | dynamic-ui.tsb-enterprise.com | Product landing (design source in `input/dynamic-ui-bridge/`). |
| 8093 | `real-time-speech-translator` | speech-translator.tsb-enterprise.com | Product landing. |
| 8094 | `vlasiuk-me` | vlasiuk.me | Personal page. |
| 8095 | `tsb-enterprise` | tsb-enterprise.com | Company site; `projects` content collection; dynamic form via API (`client_tsb`). |
| 8096 | `olena-vlasiuk-me` | olena.vlasiuk.me | Personal CV site; data in `src/data/*.ts`. |
| 8097 | `auto-body-shop` | auto-body-shop.tsb-enterprise.com | Demo landing with booking (Vue + nanostores). |
| 8098 | `uptarget-co` | uptarget.co | Company/careers site; `careers` collection synced from Google Drive; API forms (`client_uptarget_co`). |
| 8099 | `roast-order` | roast-order.tsb-enterprise.com | Demo coffee shop; `products` collection; multi-step order flows in Vue. |
| 8100 | `quick-test` | quick-test.tsb-enterprise.com | Quiz app; tests are JSON files in `src/data/`. |
| 8101 | `college-website` | college-website.tsb-enterprise.com | Multi-page college site (Ukrainian content), JSON-driven schedule/staff/professions. |

Each site has its own `projects/<site>/README.md` with pages, data formats and site-specific notes.

## Site anatomy

```
projects/<site>/
├── astro.config.mjs     # usually: defineConfig({ ...getBaseConfig('/<site>', '<url>') })
├── public/              # copied as-is (images, favicons, og-image)
└── src/
    ├── pages/           # file-based routes; every site has robots.txt.ts
    ├── layouts/
    ├── components/      # .astro (static) and .vue (interactive islands)
    ├── content/ + content.config.ts   # optional Astro content collections
    ├── data/            # optional JSON / TS data
    └── styles/global.css  # Tailwind 4 entry
```

- **Rendering:** `output: 'static'` everywhere – every site builds to plain HTML/CSS/JS.
- **Interactivity:** Vue 3 components hydrated as Astro islands (`client:*` directives);
  shared client state via `nanostores` (`@nanostores/vue`).
- **Styling:** Tailwind CSS 4 through `@tailwindcss/vite`; stylesheets are inlined (`inlineStylesheets: 'always'`).
- **SEO:** `@astrojs/sitemap` + `robots.txt.ts` that points to `sitemap-index.xml`. Layouts set the title,
  description, canonical URL and Open Graph tags. The `noindex` layout prop hides a page from search engines;
  `sitemapExclude` in `getBaseConfig` also removes it from the sitemap.
- **404:** every site has `src/pages/404.astro`, built to `404.html`. The web server must return it with status 404.

## Configuration

`projects/base-astro.config.mjs` is the shared default. Sites that need more spread it and
override fields. `uptarget-co` passes `sitemapExclude`; `tsb-enterprise` and `uptarget-co` also pass `apiClientId` to get the dev proxy for `/api`.
All sites use it.

Build output: `outDir = ../../storage/<site>` → `storage/<site>/` at the repo root (git-ignored).

## Backend API integration

Sites with dynamic forms call relative `/api/...` URLs (e.g. `/api/v1/synapse/schema`, `/api/v1/synapse/signal`).

- **Production:** Nginx `site_api_template.inc` proxies `/api/` to `host.docker.internal:8000`
  and sets `X-Client-ID` from the server block (`$client_id`) so one backend serves many tenants.
- **Development:** the Vite dev proxy does the same. `getBaseConfig` adds it when a site passes
  `{ apiClientId: '<client id>' }`. The target is `BACKEND_URL`, by default `http://host.docker.internal:8000`.

The backend itself is **not** in this repository.

## Build & run

Requires Node.js >= 22.23.4 (Astro 7). Install with `npm ci`; `package-lock.json` is committed. The Docker
image uses `node:22-alpine`, so no local Node is needed with it.

| Mode | Command | Result |
|------|---------|--------|
| Dev (one or more sites) | `docker compose up <site> [<site> ...]` | Astro dev servers with hot reload, each on its port from the table above. |
| Build (one site) | `docker compose run --rm <site> npx astro build` | `storage/<site>/` |
| Dev without Docker | `SITE_NAME=<site> npm run dev` | Astro dev server on `:4321`. |
| Build without Docker | `SITE_NAME=<site> npm run build`, or `npm run build:all` for every site | `storage/<site>/` |

- Every service has a profile, so `docker compose up` without a site name starts nothing.
- `node_modules` lives in the image. After changing `package.json`, run `docker compose build <site>`
  and start the sites with `docker compose up -V <site>`, which refreshes the `node_modules` volume.
- File watching uses polling, because change events do not reach containers from Windows and macOS hosts.

## Production builds

Production is built by the Synapse site builder, which is not in this repository. For each site it:

1. Takes the latest commit of `master` from GitHub; uncommitted or unpushed changes are not published.
2. Installs packages if `package.json`, `package-lock.json`, `.npmrc` or its Node.js version changed.
3. Copies git-ignored content (uptarget-co `careers`) from Google Drive. It reads `.gitignore` to find
   such content and stops if no Drive source is configured for it.
4. Runs `astro build --root projects/$SITE_NAME` and sends only `storage/<site>/` to the server.

It uses only `package.json`, `package-lock.json`, `.npmrc`, `.gitignore`, `projects/base-astro.config.mjs`
and `projects/<site>/`. It does not use `Dockerfile`, `docker-compose.yml`, `nginx/`, `docs/` or
`sync_gdrive_content.sh`. A new site must also be registered in Synapse and given a port there.

## Adding a new site

1. Create `projects/<site>/` with `astro.config.mjs` using `getBaseConfig('/<site>', '<url>')`.
2. Add `src/pages/index.astro`, `src/pages/404.astro`, `src/pages/robots.txt.ts`, `src/styles/global.css`.
3. Add a service with the next free port to `docker-compose.yml` (copy an existing one).
4. Add a `server {}` block with the same port in `nginx/nginx.conf`
   (and `set $client_id …` + `site_api_template.inc` if it needs the API).
5. Update the site tables in this file and in the root `README.md`.

## Known issues / tech debt

- The production Nginx still answers unknown URLs with the home page and status 200 until its config gets the
  same change as `nginx/site_template.inc`.
- roast-order.tsb-enterprise.com has no DNS record.
- auto-body-shop: the Calendly link in `BookingCalendar.vue` is a placeholder (`YOUR_USERNAME`).
- college-website: `/news`, `/documents`, `/reports`, `/public` and `/admin` are linked but do not exist.
- auto-body-shop booking forms only simulate sending (task 004).
- college-website: both schedule JSON files have `"id": "group-b"`.
- uptarget-co `/welcome` is protected only on the client side (see `projects/uptarget-co/README.md`).
- Leftovers not used by the build: `projects/owl-solution/owl-solution-engine/`, `projects/vlasiuk-me/css/`.
- No linting, formatting, type-checking or tests are configured.
