# uptarget-co

Company and careers website of **Uptarget** (dedicated teams): landing, team page, vacancies,
a private welcome page and contact forms driven by the backend.

- **URL:** https://uptarget.co
- **Prod port:** 8098
- **API client id:** `client_uptarget_co`
- **Config:** `getBaseConfig('/uptarget-co', …)` + Vite dev proxy for `/api` + `@reference "tailwindcss"` for CSS.
- **Fonts:** Golos Text and Unbounded through the Astro `fonts` option in `astro.config.mjs`. They are downloaded from
  Google at build time (the build needs internet access) and served from `/_astro/fonts/`; `Layout.astro` preloads the Latin files.

## Run

```bash
SITE_NAME=uptarget-co npm run dev     # from the repo root
SITE_NAME=uptarget-co npm run build   # -> storage/uptarget-co/
```

Forms need the backend at `BACKEND_URL`, by default `http://host.docker.internal:8000` (in dev the Vite proxy adds
`X-Client-ID: client_uptarget_co`; in prod Nginx does it).

## Pages

| Route | Content | Form (`formName`) |
|-------|---------|-------------------|
| `/` | Hero, video, benefits, careers, testimonials. | `contact_form` (modal) |
| `/team` | Team, culture, team testimonials. | `contact_form` (modal) |
| `/careers` | Careers hero, perks, vacancies list. | `careers_contact_form` (modal) |
| `/careers/[id]` | Vacancy page. | `careers_contact_form` |
| `/welcome` | Private content behind `AuthGuard`. | `page_auth_form` |

## Data

- `src/data/*.json` – benefits, culture, people, perks, team, testimonials.
- Client portraits (`public/img/clients/*-Person.webp`): 680 px wide, transparent background, shown at 340 px.
- Hero photo: `Cover-Hero.webp` plus `-800`, `-1200` and `-1600` versions; recreate all of them when the photo changes.
- Video: `VideoSection.astro` shows `Video-Cover.webp` and loads the YouTube player on click. To change the video,
  update `videoId` and replace the cover image.
- Loaded on demand: the contact modal (`client:visible`, so Vue and the form schema load when it is opened) and
  the testimonials carousel (`src/scripts/testimonials-swiper.ts`, loaded when the section is near the screen).
- **Vacancies** – content collection `careers` from `src/content/careers/**/*.md`
  (files starting with `_` are skipped). Schema: `title`, `isHot` (default false), `publish` (default false).
  Only `publish: true` vacancies are built.

`src/content/careers/` is **git-ignored**. On the server it is synced from Google Drive by
`sync_gdrive_content.sh` (rclone) in the repo root. To build vacancies locally, put `.md` files there yourself.

## Forms

- `ContactForm.vue` – loads fields from `GET {apiUrl}/schema?form_name=<formName>` and posts to
  `POST {apiUrl}/signal?form_name=<formName>`. Field `confirm_email` is a honeypot: if it is filled,
  the form is not sent. On success it emits `success` with `actions_executed` from the response.
- `ContactModal.vue` – the form in a modal.
- `apiUrl` defaults to `/api/v1/synapse`.

## Private page (`/welcome`)

`AuthGuard.vue` (`client:only`) shows `page_auth_form`. The backend answers with an `auth_check`
action that contains a JWT; it is saved in `localStorage` as `uptarget_auth_<page>`. The token is valid
when `exp` is in the future and `payload.page` matches the current page.

> This is a soft gate only: the token signature is not checked in the browser, and `WelcomeContent.vue`
> is part of the public JS bundle. Do not put secret content there.
