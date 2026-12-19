# SimpleStore — React e-commerce storefront

A small but complete shopping flow: browse, search, sort, add to cart, check out and get an order confirmation.
Product data comes from the public [Fake Store API](https://fakestoreapi.com); there is no payment processing and nothing is shipped.

**Live demo:** https://ecommerce-simple-store.netlify.app

![SimpleStore home page](docs/screenshot.png)

## Features

- **Browse & discover** — category navigation, search, and sorting (price, rating). Filters live in the URL (`/?cat=jewelery&q=ring&sort=price-asc`), so views can be shared and survive a refresh. Press `/` to jump to search.
- **Product page** — details, ratings, quantity stepper, *Add to cart* / *Buy now*, and related products.
- **Cart** — quantity steppers (1–10), remove / clear, live totals, and a real free-shipping progress bar (free over ₹100, otherwise ₹5.99).
- **Checkout** — labelled form with per-field validation, focus moved to the first error, then an order confirmation page.
- **Resilient** — loading skeletons, error states with *Try again*, unknown-product and 404 pages; a corrupt `localStorage` cart is ignored instead of crashing the app.
- **Fast** — product/category responses cached in `localStorage` with a TTL, lazy-loaded images.
- **Accessible** — skip link, labelled controls, `aria-live` cart toasts, visible focus rings, `aria-current` navigation, reduced-motion support.

## Tech stack

| Layer   | Technology                               |
| ------- | ---------------------------------------- |
| UI      | React 19 (Create React App)              |
| Routing | React Router 7                           |
| State   | Redux Toolkit (cart persisted to `localStorage`) |
| Styling | Tailwind CSS 3                           |
| HTTP    | axios                                    |
| Tests   | Jest + React Testing Library             |

## Getting started

```bash
npm install
npm start        # http://localhost:3000
npm test         # reducers, utils, and full UI flows
npm run build    # production build in ./build
```

`public/_redirects` makes deep links such as `/product/3` work when hosted on Netlify.

## Project structure

```
src/
  api/          Fake Store API client
  components/   Header, ProductCard, QuantityStepper, OrderSummary, Toast, skeletons, ErrorState
  hooks/        useDocumentTitle
  pages/        Home, Product, Cart, Checkout, OrderConfirmed, NotFound
  store/        productSlice (async thunks + status), cartSlice (pure reducers), store setup & persistence
  utils/        cache (TTL localStorage), cart (totals, shipping), format (currency)
```

## Design notes

- Reducers are pure; the cart is persisted by a store subscription (`src/store/index.js`).
- Prices from the API are plain numbers; display currency is configured in one place (`src/utils/format.js`).
- The router is mounted in `index.js`, so `App` can be rendered in tests under a `MemoryRouter`.
- `package.json` maps `react-router` modules for Jest, because CRA's Jest 27 does not read package `exports` maps.
