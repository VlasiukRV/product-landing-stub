# Architecture

## Overview

`product-landing-stub` is a monorepo that hosts many small, independent static websites
(landings, portfolios, demo apps). Every site is an [Astro](https://astro.build) project under
`projects/<site>/`. All sites share **one** root `package.json` / `node_modules` and are shipped
together in **one** Nginx Docker image, where each site is served on its own port.

```
                    ┌─────────────────────────── Docker image (nginx:alpine) ───────────────┐
 reverse proxy /    │  :8091 owl-solution        :8097 auto-body-shop                        │
 load balancer ───► │  :8092 dynamic-ui-bridge   :8098 uptarget-co        ──┐                │
 (domain → port)    │  :8093 speech-translator   :8099 roast-order          │ /api/*         │
                    │  :8094 vlasiuk-me          :8100 quick-test           │                │
                    │  :8095 tsb-enterprise ─────:8101 college-website      │                │
                    └───────────────────────────────────────────────────────┼────────────────┘
                                                                            ▼
                                               host.docker.internal:8000 (external backend API)
```

## Repository layout

| Path | Purpose |
|------|---------|
| `package.json` | Single dependency set for all sites (Astro 6, Vue 3, Tailwind 4, nanostores, swiper) and the `build:all` / `dev` / `build` scripts. |
| `.npmrc` | `hoist=true`, `auto-install-peers=true` – sites resolve packages from the root `node_modules`. |
| `projects/base-astro.config.mjs` | `getBaseConfig(projectDir, siteUrl)` – shared Astro config (static output, Vue, sitemap, Tailwind via Vite, sharp images, shared caches). |
| `projects/<site>/` | One Astro site: `astro.config.mjs`, `src/`, `public/`. No per-site `package.json`. |
| `nginx/nginx.conf` | One `server {}` block per site (port → document root). |
| `nginx/common_settings.inc` | gzip settings. |
| `nginx/site_template.inc` | Caching rules and SPA-style fallback (`try_files … /index.html`). |
| `nginx/site_api_template.inc` | `/api/` proxy to `host.docker.internal:8000`, adds the `X-Client-ID` header. |
| `Dockerfile` | Multi-stage: `base` → `dev` (Astro dev server) / `builder` (`build:all`) → `prod` (Nginx). |
| `docker-compose.yml` | `dev-server` (one site with HMR) and `nginx-prod` (all sites). |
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
- **SEO:** `@astrojs/sitemap` + `robots.txt.ts` that points to `sitemap-index.xml`.

## Configuration

`projects/base-astro.config.mjs` is the shared default. Sites that need more spread it and
override fields (e.g. `tsb-enterprise` and `uptarget-co` add a Vite dev proxy for `/api`).
`owl-solution`, `dynamic-ui-bridge`, `quick-test` and `roast-order` still have a full
copy-pasted config instead of `getBaseConfig` – functionally the same.

Build output: `outDir = ../../storage/<site>` → `storage/<site>/` at the repo root (git-ignored).

## Backend API integration

Sites with dynamic forms call relative `/api/...` URLs (e.g. `/api/v1/synapse/schema`, `/api/v1/synapse/signal`).

- **Production:** Nginx `site_api_template.inc` proxies `/api/` to `host.docker.internal:8000`
  and sets `X-Client-ID` from the server block (`$client_id`) so one backend serves many tenants.
- **Development:** the same is done by the Vite `server.proxy` in the site's `astro.config.mjs`.

The backend itself is **not** in this repository.

## Build & run

| Mode | Command | Result |
|------|---------|--------|
| Dev (one site) | `SITE_NAME=<site> docker-compose up -d dev-server` (image `astro-dev:local`) or `SITE_NAME=<site> npm run dev` | Astro dev server with HMR on `:4321`. |
| Build (one site) | `SITE_NAME=<site> npm run build` | `storage/<site>/` |
| Build (all) | `npm run build:all` | Loops over `projects/*/` and runs `astro build` in each. |
| Prod | `docker build --target prod -t astro-prod:local . && docker-compose up -d nginx-prod` | Nginx on ports 8091–8101. |

## Adding a new site

1. Create `projects/<site>/` with `astro.config.mjs` using `getBaseConfig('/<site>', '<url>')`.
2. Add `src/pages/index.astro`, `src/pages/robots.txt.ts`, `src/styles/global.css`.
3. Add a `server {}` block with the next free port in `nginx/nginx.conf`
   (and `set $client_id …` + `site_api_template.inc` if it needs the API).
4. Make sure the port is in the `docker-compose.yml` range (`8091-8101` today) and in the `Dockerfile` `EXPOSE`.
5. Update the site tables in this file and in the root `README.md`.

## Known issues / tech debt

- **Build output path mismatch:** sites build to `storage/<site>`, but the Dockerfile `builder`
  stage creates an empty `public_html/` and the `prod` stage copies `/app/public_html` into Nginx.
  Check that the prod image actually contains the built sites.
- auto-body-shop booking forms only simulate sending (task 004).
- college-website: both schedule JSON files have `"id": "group-b"`.
- uptarget-co `/welcome` is protected only on the client side (see `projects/uptarget-co/README.md`).
- Leftovers not used by the build: `projects/owl-solution/owl-solution-engine/`, `projects/vlasiuk-me/css/`.
- Four sites duplicate the base config instead of calling `getBaseConfig`.
- No linting, formatting, type-checking or tests are configured.
- `npm install` fails with `ERESOLVE`: `@astrojs/node@9` wants `astro@^5`, the root has `astro@^6`.
  `@astrojs/node` is not used by any site (all are static). Works with `--legacy-peer-deps`.
