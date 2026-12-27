# 005: Move site images to object storage (Cloudflare R2)

- **Status:** in-progress
- **Site(s):** all
- **Created:** 2026-12-26

## Goal
Serve images from object storage behind a CDN instead of the Nginx container: smaller Docker image,
faster pages, less traffic on the server.

The request said "R3"; this plan assumes **Cloudflare R2**. With AWS S3 only step 2 changes.

## Initial state (304 tracked files, 192 MB)

| Site | Public images | Size | Note |
|------|---------------|------|------|
| quick-test | 90 | 172 MB | Country / state maps, single SVGs up to 7.6 MB |
| college-website | 44 | 4.4 MB | 22 more links to `http://bpl.kr.ua`, 2 to Facebook CDN (may expire) |
| uptarget-co | 71 | 4.4 MB | Paths in components and `src/data/*.json` |
| roast-order | 6 | 3.2 MB | Paths in product Markdown |
| auto-body-shop | 21 | 2.5 MB | |
| vlasiuk-me | 6 | 2.0 MB | |
| owl-solution | 12 | 1.8 MB | A copy also lies in the unused `owl-solution-engine/` |
| real-time-speech-translator | 4 | 1.6 MB | |
| olena-vlasiuk-me | 10 | 0.4 MB | |
| tsb-enterprise | 14 | 0.1 MB | |
| dynamic-ui-bridge | 3 | 13 KB | |

11 more files are in `src/assets` (1.5 MB) and are processed by `astro:assets`.

## Decisions
- **Stay on Nginx:** favicons, `src/assets` (Astro already resizes and hashes them), `robots.txt`, sitemaps.
- **Source of truth is git.** Originals move from `projects/<site>/public/img/` to `media/<site>/img/`;
  the bucket is only a deploy target and can be rebuilt at any time.
- **One bucket, one prefix per site:** `<site>/img/...`, public URL `https://<assets-domain>/<site>/img/...`.
- **One helper** `asset('/img/x.png')` builds the URL from `ASSETS_URL`. Data files keep `/img/...` paths.
- **Changed image = new file name**, so files can be cached for a long time.

## Scope

### 1. Clean up (useful even without R2)
- [x] quick-test: convert the 90 maps to WebP (172 MB -> 4 MB) and update the quiz JSON and generators.
- [ ] Compress rasters larger than 300 KB.
- [ ] Review 21 public images with no reference found by file name (771 KB) and delete the unused ones.
- [ ] Download the images hotlinked from `bpl.kr.ua`, Facebook CDN and `cdn.prod.website-files.com`.

### 2. Storage
- [ ] Create the bucket and connect a custom domain (the domain's zone must be in the same Cloudflare
      account). Do not use the `r2.dev` URL in production, it is rate limited.
- [ ] Create an API token limited to this bucket; keep it in the server / CI environment, never in git.
- [ ] Set `Cache-Control: public, max-age=31536000, immutable` and correct content types on upload.
- [ ] Set CORS only if an image is read by JS, `fetch` or a CSS mask.

### 3. Code
- [ ] Add the `asset()` helper and `ASSETS_URL` to the shared config. Move dynamic-ui-bridge, owl-solution,
      quick-test and roast-order to `getBaseConfig` first, so it is set in one place.
- [ ] Dev: serve `media/<site>/` locally when `ASSETS_URL` is empty, so offline work is still possible.
- [ ] Add `scripts/sync-media.sh` (`rclone copy`, no deletes) and run it **before** the site deploy.
- [ ] Exclude `media/` from the Docker build context (`.dockerignore`).

### 4. Migrate site by site
- [ ] Pilot: tsb-enterprise (small, few paths).
- [ ] quick-test (largest gain).
- [ ] uptarget-co, vlasiuk-me, olena-vlasiuk-me, dynamic-ui-bridge.
- [ ] roast-order, owl-solution, auto-body-shop, real-time-speech-translator, college-website.

For each site: upload, replace paths, build, check for broken images, deploy, then remove `public/img/`
one release later.

### 5. Finish
- [ ] Update `docs/ARCHITECTURE.md`, `CLAUDE.md` and the site READMEs.

## Acceptance criteria
- No page requests a missing image (automatic check of all built HTML and JSON paths).
- Old and new screenshots of every home page match.
- `og:image` URLs are absolute and open without cookies.
- A local build works without R2 credentials.

## Rollback
Files stay in `public/img/` for one release: clear `ASSETS_URL` and rebuild.

## Notes
- quick-test: the Slovenia map highlights Slovakia (wrong source file, also before the WebP conversion).
- quick-test: the Spain map does not highlight the country.
- Task 001 (empty Docker output) must be fixed first if the sites are deployed with this Dockerfile.
- Do it after `astro-7` is merged, both change the Astro configs.
- Deleting files does not shrink the git history; rewriting it is a separate decision.
- Open questions: R2 or S3; assets domain; is DNS of that domain on Cloudflare; how production is deployed.
