# roast-order

Demo online coffee shop: roasted coffee and brewing equipment, a multi-step order flow and a cart.

- **URL:** https://roast-order.tsb-enterprise.com
- **Prod port:** 8099
- **Config:** full config in `astro.config.mjs` (not `getBaseConfig`, same settings).

## Run

```bash
SITE_NAME=roast-order npm run dev     # from the repo root
SITE_NAME=roast-order npm run build   # -> storage/roast-order/
```

## Pages

| Route | Content |
|-------|---------|
| `/` | Landing with `CoffeeShop.vue` (`client:only`). |
| `/shop` | Product list from the `products` collection. |
| `/shop/[id]` | Product page (`ProductCard.astro`, "add to cart"). |
| `/cart` | Cart. |

`CartIcon.vue` shows the number of items in the header.

## Products (content collection)

`src/content/products/*.md`, schema in `src/content.config.ts`:

```yaml
name: Colombia Huila
price: 20.5
description: 'Balanced body, notes of caramel, cocoa, and a hint of citrus.'
image: '/img/roast-coffee-beans.jpg'   # optional, path in public/
category: Roasted Coffee               # must match a flow key (see below)
isBestSeller: true                     # default false
```

**Adding a product:** add a `.md` file. The `id` is the file name.

## Order flow engine

`components/vue/` holds a small step engine:

- `flows/*.js` – flow config per category: `FLOW_CONFIG = { 'Roasted Coffee': [...steps], 'Equipment': [...steps] }`.
  Each step has `key`, `component`, `label`, `getProps(ctx)`, `getEvents(ctx)`, optional
  `navigation`, `beforeEnter` / `afterLeave` hooks. `commonFlow.js` contains shared steps (cart, checkout).
- `composables/useFlow.js` – current category/step, `nextStep`, `prevStep`, `goToStep`, hooks.
- `CoffeeShop.vue` – holds the shared context (cart, roast level, packaging, …) and renders the current step.
- `components/` – step components: `ShopCatalog`, `RoastSelector`, `PackagingSelector`, `CartView`,
  `CheckoutForm`, `StepProgress`, …

**Adding a category:** create `flows/<name>Flow.js`, export it from `flows/index.js`, and use the
same key as `category` in the product files.

## State

The cart is stored in `localStorage` under the key `cart` (shared by `CoffeeShop.vue`,
`ProductCard.astro` and `CartIcon.vue`).

## Known issues

- Checkout is simulated: "pay" waits 2 seconds (`setTimeout`) and shows a notification. No order is sent.
