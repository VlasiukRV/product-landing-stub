# 001: Fix build output path in the production Docker image

- **Status:** cancelled
- **Site(s):** infra
- **Created:** 2026-12-23

## Goal
The production image must contain the built sites. Today every site builds to
`storage/<site>/` (`outDir: ../../storage/<site>` in `projects/base-astro.config.mjs` and in the
four copy-pasted configs), but the `Dockerfile` `builder` stage creates an empty `public_html/`
and the `prod` stage copies `/app/public_html` into `/usr/share/nginx/html`. `docker-compose.yml`
mounts no volumes for `nginx-prod`, so Nginx most likely serves empty roots.

## Scope
- [ ] Confirm the problem: build `--target prod` and list `/usr/share/nginx/html` in the image.
- [ ] Choose one output folder (`storage/` or `public_html/`) and use it in the Dockerfile
      (`rm -rf` / `mkdir` and `COPY --from=builder`).
- [ ] Check that `.gitignore` covers the chosen folder.
- [ ] Update "Build & run" in `docs/ARCHITECTURE.md` and remove the item from "Known issues".

## Acceptance criteria
- `docker build --target prod -t astro-prod:local .` succeeds.
- `/usr/share/nginx/html/<site>/index.html` exists in the image for every folder in `projects/`.
- `docker-compose up -d nginx-prod` serves each site on its port.

## Notes
Cancelled 2026-12-27: production is deployed by a separate mechanism, so the `builder` and `prod` stages and
the `nginx-prod` service were removed. The Docker setup is now for development only.
