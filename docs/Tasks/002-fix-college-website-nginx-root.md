# 002: Fix Cyrillic character in college-website Nginx root

- **Status:** done
- **Site(s):** college-website, infra
- **Created:** 2026-12-23

## Goal
In `nginx/nginx.conf`, the `server` block on port 8101 has
`root /usr/share/nginx/html/сollege-website;`, where the first letter is the Cyrillic `с`
(U+0441), not the Latin `c`. The path does not match the `college-website` build folder,
so the site cannot be served.

## Scope
- [x] Replace the root with `/usr/share/nginx/html/college-website` (Latin characters only).
- [x] Check `nginx/` for other non-ASCII characters in paths, e.g. `grep -nP '[^\x00-\x7F]' nginx/*`.
- [x] Remove the item from "Known issues" in `docs/ARCHITECTURE.md`.

## Acceptance criteria
- `grep -nP '[^\x00-\x7F]' nginx/nginx.conf` returns nothing.
- With task 001 done, `http://localhost:8101/` serves the college website.

## Notes
Done 2026-12-23: replaced the Cyrillic `с` with Latin `c` in the 8101 root. `nginx/` now contains only ASCII. Serving on 8101 not checked end-to-end: it depends on task 001.
