# Atelier

A small storefront built on the [FakeStore API](https://fakestoreapi.com/): browse a collection,
set quantities, and manage a cart. Three routes, one shared layout, no checkout.

## Running it

```bash
npm install
npm run dev      # http://localhost:5173
npm test         # Vitest + React Testing Library
npm run build
npm run lint
```

## How it fits together

| Path | Role |
| --- | --- |
| `src/routes.jsx` | `/` Home, `/shop` Shop, `/cart` Cart under the `App` layout |
| `src/context/CartContext.jsx` | Cart state as a reducer; `useCart` throws outside its provider |
| `src/hooks/useProducts.js` | Fetches the catalog, aborts on unmount, surfaces `loading` / `error` |
| `src/components/` | `Navbar`, `ProductCard`, `QuantityInput`, `CartRow`, `StatusMessage` |
| `src/styles/index.css` | The whole visual layer — design tokens, layout, states |

The cart provider wraps the router, so items survive navigation. The navbar badge reads
`totalUnits` straight from context and disappears when the cart is empty. Dropping a quantity to
zero removes the line item — that rule lives in the reducer, not in the components.

`PLAN.md` documents the design decisions in more detail.

## Tests

Tests exercise user-visible behavior and never hit the network: `fetch` is stubbed per test and
routed components render inside `MemoryRouter`.
