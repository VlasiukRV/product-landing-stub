# tsb-enterprise

Company website of **TSB Enterprise** ("Targeted Solutions for Business – Building Applied Innovation"):
about, team, project portfolio and a contact form.

- **URL:** https://tsb-enterprise.com
- **Prod port:** 8095
- **API client id:** `client_tsb`
- **Config:** `getBaseConfig('/tsb-enterprise', …)` + Vite dev proxy for `/api`.

## Run

```bash
SITE_NAME=tsb-enterprise npm run dev     # from the repo root
SITE_NAME=tsb-enterprise npm run build   # -> storage/tsb-enterprise/
```

The contact form needs the backend at `BACKEND_URL`, by default `http://host.docker.internal:8000` (in dev the Vite proxy adds
`X-Client-ID: client_tsb`; in prod Nginx does it).

## Pages

| Route | Content |
|-------|---------|
| `/` | `Navbar`, `Hero`, `About`, `Projects`, `Connect` (contact form). |
| `/projects/[id]` | Project page from the `projects` collection. |

`SchemaOrg.astro` adds JSON-LD structured data.

## Projects (content collection)

`src/content/projects/*.md`, schema in `src/content.config.ts`:

| Field | Type | Note |
|-------|------|------|
| `title`, `subtitle`, `description` | string | required |
| `publishDate` | date | required |
| `image` | string | optional, e.g. `/img/projects/logo-OWL.svg` |
| `tags` | string[] | default `['Project']` |
| `status` | string | optional |
| `isFeatured` | boolean | default `false` |

## Dynamic form

`DynamicSynapseForm.vue` (in `Connect.astro`) builds the form from the backend schema:

1. `GET {apiUrl}/schema` – field definitions.
2. `POST {apiUrl}/signal` – submit the data as JSON.

`apiUrl` defaults to `/api/v1/synapse`. The backend is not in this repo.
