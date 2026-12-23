# owl-solution

One-page product landing for **OWL** – a business automation / IoT platform
("Eyes on your devices, brains in the cloud").

- **URL:** https://owl-solution.tsb-enterprise.com
- **Prod port:** 8091
- **Config:** full config in `astro.config.mjs` (not `getBaseConfig`, same settings).

## Run

```bash
SITE_NAME=owl-solution npm run dev     # from the repo root
SITE_NAME=owl-solution npm run build   # -> storage/owl-solution/
```

## Structure

- `pages/index.astro` – page built from `Header`, `Hero`, `Section`, `FeatureCard`, `StepCard`, `Footer`.
- `layouts/Layout.astro` – HTML shell, meta tags.
- `owl-solution-engine/` – **legacy** hand-written HTML (`index.html`, `index_01.html`,
  `presentation.html`) and CSS. Not part of the Astro build and not served.

Static only: no Vue islands, no data files, no API calls.

## Notes

- Decide whether `owl-solution-engine/` is still needed; if not, delete it.
- Can be moved to `getBaseConfig('/owl-solution', 'https://owl-solution.tsb-enterprise.com/')`.
