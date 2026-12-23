# auto-body-shop

Demo landing for an auto body repair shop ("Auto Body Atelier", Battle Ground, WA) with online
booking and video-call request pages.

- **URL:** https://auto-body-shop.tsb-enterprise.com
- **Prod port:** 8097
- **Config:** `getBaseConfig('/auto-body-shop', …)`

## Run

```bash
SITE_NAME=auto-body-shop npm run dev     # from the repo root
SITE_NAME=auto-body-shop npm run build   # -> storage/auto-body-shop/
```

## Pages

| Route | File | Content |
|-------|------|---------|
| `/` | `pages/index.astro` | Hero, Services, Before/After, Testimonials, CTA. |
| `/book-now` | `pages/book-now.astro` | Repair booking: `BookingCalendar.vue`. |
| `/book-call` | `pages/book-call.astro` | Video consultation request: `BookingVideoCall.vue`. |

## Interactive parts (Vue islands)

- `BeforeAfterSlider.vue` – drag slider comparing before/after photos (`public/img/before-*`, `after-*`);
  used by `BeforeAfter.astro` for body repair and paint jobs.
- `BookingCalendar.vue` – service, time slot, contact data and photo upload.
  The selected slot is stored in `stores/bookingStore.js` (`$selectedSlot`, nanostores).
- `BookingVideoCall.vue` – video-call request (Zoom, Telegram or WhatsApp).

## Content

All texts are hard-coded in the components. Images: `public/img/` (served as-is) and
`src/assets/img/` (optimized by Astro).

## Known issues

- **Booking does not send data anywhere.** `BookingCalendar.vue` and `BookingVideoCall.vue` collect
  the form data but do not send it: they show a success `alert` after a `setTimeout`. See `docs/Tasks/004-auto-body-shop-booking-endpoint.md`.
- `BookingForm.astro` is not used by any page and posts to a placeholder URL
  (`https://your-fastapi-domain.com/api/booking`).
- The Calendly link in `BookingCalendar.vue` is a placeholder (`calendly.com/YOUR_USERNAME/...`).
- Nginx block 8097 has no `/api/` proxy.
