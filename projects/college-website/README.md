# college-website

Multi-page website for a vocational lyceum (college). All content is in **Ukrainian**.

- **URL:** https://college-website.tsb-enterprise.com
- **Prod port:** 8101
- **Config:** `getBaseConfig('/college-website', …)`

## Run

```bash
SITE_NAME=college-website npm run dev     # from the repo root
SITE_NAME=college-website npm run build   # -> storage/college-website/
```

## Pages

| Route | Content |
|-------|---------|
| `/` | Hero, quick links, news list, news feed (`NewsFeed.vue`), link grid. |
| `/admission`, `/education`, `/career`, `/history`, `/director`, `/contacts`, `/psychology`, `/sports` | Static info pages. |
| `/methodical-*` | Methodical work section (cabinet, commissions, creative labs, professional schools). |
| `/professions`, `/professions/[slug]` | Professions list and detail pages. |
| `/schedule`, `/schedule/[group]` | Group schedules with day tabs. |
| `/staff`, `/staff/[id]` | Staff list and personal pages. |

Layouts: `BaseLayout.astro` (header/footer, SEO tags) and `PageLayout.astro` (inner pages with breadcrumbs).
Pass `title` and `description` to `PageLayout`; use `metaTitle` when the page title must differ from the visible one.

## Data (`src/data/`)

| File | Used by | Format |
|------|---------|--------|
| `news.json` | `NewsList.astro` | `{ id, title, slug, date, rawDate, category, excerpt, … }` |
| `fb-news.json` | `NewsFeed.vue` | Posts imported from Facebook: `{ id, text, image, … }`. Facebook image links expire, so save images to `public/images/` or leave `image` empty. |
| `staff.ts` | `/staff` | `{ id, name, position, category, department, email, phone, bio, image }` |
| `groups.json` | `/schedule`, `getStaticPaths` | `[{ id, name }]` – `id` must match a file in `schedule/` |
| `schedule/<group-id>.json` | `/schedule/[group]` | `{ id, name, schedule: { monday: [{ time, subject, teacher, room }], … } }` |
| `professions/index.json` | `/professions` | `[{ icon, slug, title, shortDescription, … }]` |
| `professions/<slug>.json` | `/professions/[slug]` | Detail data for one profession. |

**Adding a group:** add `{ id, name }` to `groups.json` and create `schedule/<id>.json`.
**Adding a profession:** add an entry to `professions/index.json` and create `professions/<slug>.json`.

## Components

- `components/blocks/` – page sections (Hero, NewsList, ScheduleTabs, StaffGrid, …).
- `components/navigation/` – Header, Footer, NavEntry, Breadcrumbs.
- `components/professions/` – profession page parts.
- `components/schedule/` – `GroupSelector.vue`, `DaySwitcher.vue` (Vue islands).
- `components/ui/` – Button, Card, Container, Section, FileList.

## Tools

`download_images.py` – one-off migration script: finds image URLs of the old site (`bpl.kr.ua`)
in `src/`, downloads them to `public/images/converted/` with transliterated file names and rewrites the links.
Needs Python + `requests`; run from this folder.

## Known issues

- Both `schedule/group-a.json` and `schedule/group-b.json` contain `"id": "group-b"`, `"name": "Group B"`.
- Staff e-mails and phones are placeholders (`example.com`, `+38 (0XX) …`).
