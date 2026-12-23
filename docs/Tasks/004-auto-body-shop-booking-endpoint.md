# 004: Replace placeholder booking endpoint in auto-body-shop

- **Status:** todo
- **Site(s):** auto-body-shop
- **Created:** 2026-12-23

## Goal
Booking in auto-body-shop does not work:
- `/book-now` (`BookingCalendar.vue`) and `/book-call` (`BookingVideoCall.vue`) collect the data but
  only simulate sending it (`setTimeout` + `alert`).
- `BookingForm.astro` posts to the placeholder `https://your-fastapi-domain.com/api/booking`,
  but no page uses it.
- The Calendly link in `BookingCalendar.vue` is a placeholder (`calendly.com/YOUR_USERNAME/...`).

## Scope
- [ ] Decide where bookings go: the shared backend (`/api/...` behind Nginx, like
      `tsb-enterprise` / `uptarget-co`) or another service. **Open question for the owner.**
- [ ] If the shared backend: use a relative `/api/...` URL; in `nginx/nginx.conf`, add
      `set $client_id "<id>";` and `include site_api_template.inc` to the 8097 block;
      add a Vite dev proxy to `projects/auto-body-shop/astro.config.mjs`.
- [ ] Send the data from `BookingCalendar.vue` and `BookingVideoCall.vue` (including photos).
- [ ] Delete the unused `BookingForm.astro` or wire it up.
- [ ] Replace or remove the Calendly placeholder link.
- [ ] Show success and error states in the form.
- [ ] Remove the item from "Known issues" in `docs/ARCHITECTURE.md`.

## Acceptance criteria
- Submitting the form sends the request to the real endpoint, in dev and in prod.
- The user sees a clear message on success and on failure.

## Notes
