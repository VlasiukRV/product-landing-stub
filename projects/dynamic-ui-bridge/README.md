# dynamic-ui-bridge

One-page product landing for **Dynamic UI Bridge**.

- **URL:** https://dynamic-ui.tsb-enterprise.com
- **Prod port:** 8092
- **Config:** full config in `astro.config.mjs` (not `getBaseConfig`, same settings).

## Run

```bash
SITE_NAME=dynamic-ui-bridge npm run dev     # from the repo root
SITE_NAME=dynamic-ui-bridge npm run build   # -> storage/dynamic-ui-bridge/
```

## Structure

- `pages/index.astro` – `Ribbon`, `Hero`, `Footer`.
- `layouts/Layout.astro` – HTML shell, meta tags.
- `public/img/lending-hero-background-layer.webp` – hero background.

Static only: no Vue islands, no data files, no API calls. All texts are in the components.

## Notes

- Can be moved to `getBaseConfig('/dynamic-ui-bridge', 'https://dynamic-ui.tsb-enterprise.com/')`.
