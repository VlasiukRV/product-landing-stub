# dynamic-ui-bridge

One-page product landing for **DynamicUI Bridge** – a self-hosted tool that reads a PostgreSQL / MySQL
database and builds lists, forms, dashboards and a REST API from its metadata.

- **URL:** https://dynamic-ui.tsb-enterprise.com
- **Prod port:** 8092
- **Config:** full config in `astro.config.mjs` (not `getBaseConfig`, same settings).
- **Design source:** `input/dynamic-ui-bridge/index.html` (static HTML mock-up + images).

## Run

```bash
SITE_NAME=dynamic-ui-bridge npm run dev     # from the repo root
SITE_NAME=dynamic-ui-bridge npm run build   # -> storage/dynamic-ui-bridge/
```

## Structure

`pages/index.astro` assembles the page from section components:

| Component | Section (anchor) |
|-----------|------------------|
| `Header.astro` | Sticky header: logo, section nav, "Open the app". |
| `Hero.astro` | Hero with chips and the app icon, waves at the bottom. |
| `HowItWorks.astro` | `#how` – three steps + "the loop closes" card. |
| `Screens.astro` | `#screens` – tabs with app screenshots (small inline script, arrow keys supported). |
| `Features.astro` | `#features` – eight feature cards. |
| `Access.astro` | `#access` – access checklist and the demo role table. |
| `RunIt.astro` | `#run` – tech stack and three facts. |
| `FinalCall.astro` | Final call to action with waves. |
| `Footer.astro` | TSB company logo, year, links. |
| `Wave.astro`, `SvgSprite.astro` | Shared decorative waves and the `#waves` / `#check` SVG symbols. |

Texts live in arrays at the top of each component (steps, features, checks, role rows, stack, facts).

- `src/data/site.ts` – `APP_URL` (target of every "Open the app" / "Sign in" link) and the nav items.
- `layouts/Layout.astro` – meta tags, canonical URL, Open Graph (image generated from `app-icon.png`), favicon.

## Styling

The design is hand-written CSS, kept as is for a 1:1 match:
- `src/styles/global.css` – design tokens (`--accent`, `--line`, …) and shared blocks
  (`.wrap`, `.btn`, `.card`, `.eyebrow`, `.lead`, `section.block`, `.band`, …);
- each component has a scoped `<style>` for its own section.

Tailwind is imported only for its reset; its preflight removes the default `<p>` margin, which the hero
lead paragraph restores explicitly.

## Images

- `src/assets/img/` – `app-icon.png` and the four screenshots; Astro converts them to responsive WebP.
- `public/img/` – `logo.svg`, `mark.svg` (favicon), `tsb-logo-dark.svg` (footer), served as-is.

## Notes

- `APP_URL` is `/app/`, as in the design. The Nginx block for port 8092 has no `/app/` location, so on this
  site the link falls back to the landing until the app is routed there (or `APP_URL` is changed).
