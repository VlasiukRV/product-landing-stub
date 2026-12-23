# real-time-speech-translator

One-page product landing for a **real-time speech translator**.

- **URL:** https://speech-translator.tsb-enterprise.com
- **Prod port:** 8093
- **Config:** `getBaseConfig('/real-time-speech-translator', …)`

## Run

```bash
SITE_NAME=real-time-speech-translator npm run dev     # from the repo root
SITE_NAME=real-time-speech-translator npm run build   # -> storage/real-time-speech-translator/
```

## Structure

`pages/index.astro` is built from these sections (in `components/`):
`Navbar` → `Hero` → `Features` → `Architecture` → `Performance` → `Footer`.

Static only: no Vue islands, no data files, no API calls. All texts are in the components.
