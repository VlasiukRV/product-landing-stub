# 003: Add port 8101 to Dockerfile and README

- **Status:** done
- **Site(s):** college-website, infra
- **Created:** 2026-12-23

## Goal
`college-website` is served on port 8101 (`nginx/nginx.conf`, `docker-compose.yml` maps
`8091-8101`), but:
- the `Dockerfile` has `EXPOSE 8091-8100`;
- the root `README.md` port table has no 8101 row, and its text says "ports 8091–8097".

## Scope
- [x] Change `EXPOSE` in the `Dockerfile` to `8091-8101`.
- [x] Add `8101 | College Website | /college-website` to the root `README.md` table.
- [x] Fix the port range in the `README.md` text to `8091–8101`.
- [x] Remove the items from "Known issues" in `docs/ARCHITECTURE.md`.

## Acceptance criteria
- Ports in `nginx/nginx.conf`, `docker-compose.yml`, `Dockerfile`, `README.md` and
  `docs/ARCHITECTURE.md` all match.

## Notes
Done 2026-12-23: `EXPOSE 8091-8101` in the Dockerfile; added the 8101 row and fixed the port range in the root README.md.
