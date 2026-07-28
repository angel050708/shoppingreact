# PLAN — Atelier, shopping cart (Vite + React)

Estado: construido y verificado. Este documento refleja el código real en `src/`.

## Stack
Vite 8, React 19, react-router-dom 7, Vitest 4 + React Testing Library + jsdom + user-event.
Sin Redux/Zustand, sin TypeScript, sin framework de CSS: una hoja global en `src/styles/index.css`.

## Estructura
```
src/
  main.jsx                    createRoot → CartProvider → RouterProvider
  routes.jsx                  createBrowserRouter
  App.jsx                     layout: skip-link + <Navbar/> + <Outlet/> + footer
  context/CartContext.jsx     CartProvider + cartReducer (privado) + useCart
  hooks/useProducts.js        fetch FakeStore con AbortController
  lib/formatPrice.js          Intl.NumberFormat USD
  pages/Home.jsx  Shop.jsx  Cart.jsx
  components/Navbar.jsx  ProductCard.jsx  QuantityInput.jsx  CartRow.jsx  StatusMessage.jsx
  styles/index.css
  test/setup.js  test/helpers.jsx
```

## Rutas
`/` Home · `/shop` Shop · `/cart` Cart, las tres bajo el layout `App`.
`CartProvider` envuelve al router, así que el carrito sobrevive a la navegación.

## Contratos de props
- `ProductCard({ product, priority })` — `priority` sólo controla `loading`/`fetchPriority` de la imagen
  (las 4 primeras del grid cargan en `eager`). Cantidad en estado local; al enviar el form llama
  `add(product, quantity)` y vuelve a 1.
- `QuantityInput({ id, itemName, value, onChange, min = 1 })` — controlado con buffer `draft`
  para poder vaciar el campo mientras se reescribe; en `blur` restaura el último valor válido.
  Rechaza no enteros y valores `< min`. `−` deshabilitado cuando `value <= min`.
- `CartRow({ item })` — usa `min={0}`, de modo que bajar de 1 elimina la línea vía reducer.
- `StatusMessage({ title, description, action })` — presentacional, `role="status"`.
- `Navbar()` — lee `totalUnits` de `useCart`.

## Estado del carrito
`state = { items: [{ id, title, price, image, quantity }] }`. `cartReducer`:
- `add` → suma si el id ya existe, si no inserta; ignora `quantity <= 0`.
- `updateQuantity` → `quantity <= 0` elimina la línea; si no, la fija.
- `remove` → filtra por id.
`useCart()` expone `{ items, totalUnits, totalPrice, add, updateQuantity, remove }` y lanza
`useCart must be used within a CartProvider` fuera del provider. Acciones en `useCallback`,
totales en `useMemo`.

## useProducts
`{ products, loading, error }`. `AbortController` por efecto, `!res.ok` ⇒ `Error` con el status,
`AbortError` ignorado, `abort()` en cleanup.

## UI por estado
- Shop: cargando → `Loading the collection…`; error → título + mensaje + `Refresh the page to try again.`;
  lista vacía → `Nothing in stock`; éxito → grid.
- Navbar: badge sólo si `totalUnits > 0`; el nombre accesible del enlace dice `Cart, N items` / `Cart, empty`.
- Cart: vacío → mensaje + enlace a `/shop`; con ítems → filas, subtotal por línea y total.

## Diseño
Editorial de moda: Bodoni Moda (display) + Archivo (UI), paleta papel/tinta con un solo acento óxido
(`--paper #f7f4ef`, `--ink #16120d`, `--accent #8f3a15`). Reglas de 1px en lugar de cards flotantes,
imágenes sobre plinto con `mix-blend-mode: multiply`, nav sticky con subrayado animado, numeración
editorial `01/02/03` en Home. Responsive con `clamp()` y `auto-fill`; el carrito se reordena por
`grid-template-areas` bajo 48rem. `:focus-visible`, estados `disabled`, `prefers-reduced-motion`,
`color-scheme: light`, skip link y objetivos táctiles de 44px.

## Tests (16, `npm test`)
`fetch` mockeado con `vi.stubGlobal`; router siempre en `MemoryRouter`; helper `renderWithProviders`.
- Shop: loading → lista, error con status, lista vacía, abort en unmount.
- ProductCard: añadir actualiza el contador del navbar, adiciones acumulativas, cantidad tecleada,
  rechazo de negativos, `−` deshabilitado en el mínimo.
- Cart: subtotales y total, recálculo al cambiar cantidad, cantidad tecleada, eliminar, cantidad 0 elimina.
- `useCart` fuera del provider lanza.

## Verificación aplicada
ai-slop-cleaner (export muerto, clases CSS sin uso, estado redundante en el efecto) → code-review
(salto de jerarquía h1→h3, objetivos táctiles <44px) → web-design-guidelines (ellipsis en loading,
prioridad de imágenes above-the-fold, `text-wrap: balance`, `touch-action`, `theme-color`,
`translate="no"`, `autocomplete`, `scroll-margin-top`, estado vacío del catálogo, mensaje de error
con siguiente paso). Verificado en navegador: 3 rutas navegan, contador en vivo, sin errores de
consola, sin scroll horizontal a 390px.
