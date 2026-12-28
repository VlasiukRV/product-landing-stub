#  Astro Platform

A monorepo platform designed to manage multiple Astro-based websites, developed in Docker. Production is deployed by a separate mechanism outside this repository.

## Project Structure
- `/projects`: Source code for each individual website.
- `/nginx`: Nginx configuration files (not used by the development setup).

---

## Development

Only Docker is needed. Start the site you work on, or several at once, by folder name:

```bash
docker compose up vlasiuk-me                 # one site
docker compose up vlasiuk-me uptarget-co     # several sites
```

Each site has its own port (table below), for example `http://localhost:8094` for `vlasiuk-me`.
Use this port, not the `4321` that Astro prints in the log: that one is inside the container.
Edits in `projects/` are picked up without a restart.

```bash
docker compose up -d vlasiuk-me                      # start in the background
docker compose logs -f vlasiuk-me                    # follow its log
docker compose stop vlasiuk-me                       # stop one site
docker compose --profile "*" down                    # stop and remove all sites
docker compose run --rm vlasiuk-me npx astro build   # static build -> storage/vlasiuk-me/

# after package.json changes (the image is shared by all sites)
docker compose build vlasiuk-me && docker compose up -V vlasiuk-me
```

### Backend for forms

The forms of `tsb-enterprise` and `uptarget-co` send `/api` requests to `http://host.docker.internal:8000`,
which is port 8000 on your computer. To use another address, create `.env` in the repository root and run
`docker compose up` again:

```bash
BACKEND_URL=http://host.docker.internal:8010
```

| Port | Site Name         | Source Path                    |
|------|-------------------|--------------------------------|
| 8091 | Owl Solution      | /owl-solution                  |
| 8092 | Dynamic UI        | /dynamic-ui-bridge             |
| 8093 | Speech Translator | /real-time-speech-translator   |
| 8094 | Vlasiuk.me        | /vlasiuk-me                    |
| 8095 | TSB Enterprise    | /tsb-enterprise                |
| 8096 | Olena Vlasiuk     | /olena-vlasiuk-me              |
| 8097 | Auto Body Shop    | /auto-body-shop                |
| 8098 | Uptaget Co        | /uptarget-co                   |
| 8099 | Roast Order       | /roast-order                   |
| 8100 | Quick Test        | /quick-test                    |
| 8101 | College Website   | /college-website               |