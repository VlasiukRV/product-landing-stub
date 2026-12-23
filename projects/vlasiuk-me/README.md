# vlasiuk-me

Family business-card page: short profiles of Olena Vlasiuk and Roman Vlasiuk.

- **URL:** https://vlasiuk.me
- **Prod port:** 8094
- **Config:** `getBaseConfig('/vlasiuk-me', …)`

## Run

```bash
SITE_NAME=vlasiuk-me npm run dev     # from the repo root
SITE_NAME=vlasiuk-me npm run build   # -> storage/vlasiuk-me/
```

## Structure

- `pages/index.astro` – profile cards (`components/Card.astro`) with texts in the page.
- `layouts/Layout.astro` – HTML shell, meta tags, canonical URL.
- `css/styles.css` – leftover file, not imported anywhere. Styles live in `src/styles/global.css`.

Static only: no Vue islands, no data files, no API calls.
