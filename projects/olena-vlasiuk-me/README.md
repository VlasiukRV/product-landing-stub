# olena-vlasiuk-me

Personal CV / portfolio site of Olena Vlasiuk.

- **URL:** https://olena.vlasiuk.me
- **Prod port:** 8096
- **Config:** `getBaseConfig('/olena-vlasiuk-me', …)`

## Run

```bash
SITE_NAME=olena-vlasiuk-me npm run dev     # from the repo root
SITE_NAME=olena-vlasiuk-me npm run build   # -> storage/olena-vlasiuk-me/
```

## Pages

| Route | Data source |
|-------|-------------|
| `/` | `data/about.ts` (`aboutContent`, `projects`) |
| `/experience` | `data/experience.ts` (`experiences: ExperienceItem[]`) |
| `/education` | `data/education.ts` (`educationData: EducationItem[]`) |
| `/expertise` | `data/expertise.ts` (`expertiseData`) |
| `/tech-ventures/[slug]` | one page per item of `projects` in `data/about.ts` |

## Editing content

All content is in typed TS files in `src/data/`, so the markup does not need to change:
- new job → add an `ExperienceItem` to `experience.ts`;
- new venture → add an item with a unique `slug` to `projects` in `about.ts` (the page is generated).

Shared UI: `components/InfoTile.astro`, `layouts/MainLayout.astro`. Icons: `public/images/*.svg`.

Font: Golos Text through the Astro `fonts` option in `astro.config.mjs` (downloaded from Google at build time, served
from the site). Pages pass their own `description` to `MainLayout`; without it the general one is used.
