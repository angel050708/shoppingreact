# Napkin Runbook

## Curation Rules
- Re-prioritize on every read.
- Keep recurring, high-value notes only.
- Max 10 items per category.
- Each item includes date + "Do instead".

## Execution & Validation (Highest Priority)
1. **[2026-07-27] `PLAN.md` is the single source of truth for scope**
   Do instead: read it before touching code; update it when reality diverges, don't write a second plan doc.
2. **[2026-07-27] Tests must never hit the FakeStore API**
   Do instead: `vi.stubGlobal('fetch', ...)` via the `mockFetchSuccess`/`mockFetchFailure` helpers in `src/test/helpers.jsx`.
3. **[2026-07-27] Verify in a real browser before calling UI work done**
   Do instead: `npm run dev -- --port 5199 --strictPort` + Playwright; assert badge count, console errors, and `scrollWidth` at 390px.
4. **[2026-07-27] Gates before "done": `npm test`, `npm run lint`, `npm run build`**
   Do instead: run all three; the one accepted lint warning is `only-export-components` in `CartContext.jsx`.

## Shell & Command Reliability
1. **[2026-07-27] Port 5173 is occupied by an unrelated local app**
   Do instead: always pass `--port 5199 --strictPort`; otherwise `with_server.py` reuses the other app and tests assert against the wrong page.
2. **[2026-07-27] `full_page` screenshots of short pages look absurdly tall**
   Do instead: `min-height: 100dvh` re-evaluates against the expanded capture viewport — confirm with `document.documentElement.scrollHeight` at a fixed viewport before debugging.
3. **[2026-07-27] `create-vite` wiped `.claude/` when scaffolding into the repo root**
   Do instead: write scaffold-adjacent files (napkin, notes) *after* running `npm create vite`, not before.
4. **[2026-07-27] Windows + PowerShell 7, Node v24.12.0, npm 11.7.0**
   Do instead: use `npm create vite@latest . -- --template react --overwrite ignore` to scaffold into a non-empty repo.

## Domain Behavior Guardrails
1. **[2026-07-27] `updateQuantity` with `quantity <= 0` deletes the line item**
   Do instead: keep that rule inside `cartReducer`; `CartRow` reaches it by passing `min={0}` to `QuantityInput`.
2. **[2026-07-27] `QuantityInput` needs its `draft` buffer**
   Do instead: don't "simplify" it away — rejecting the empty string outright makes the field impossible to clear and retype, and breaks `user.clear()`.
3. **[2026-07-27] Navbar badge hidden when the cart is empty**
   Do instead: render it only when `totalUnits > 0`; the accessible name still says "Cart, empty" via a visually-hidden span.
4. **[2026-07-27] `useProducts` must abort on cleanup and swallow `AbortError`**
   Do instead: `AbortController` per effect + `if (err.name === 'AbortError') return`.

## Testing Conventions
1. **[2026-07-27] Never test react-router itself**
   Do instead: render components directly inside `MemoryRouter`; MemoryRouter exists only so `Link`/`NavLink` don't throw.
2. **[2026-07-27] Simultaneously-mounted pages produce duplicate accessible labels**
   Do instead: each page's `<main>` has `aria-labelledby`; scope with `within(screen.getByRole('main', { name: 'Your bag' }))`.
3. **[2026-07-27] Cart tests seed state by clicking through `<Shop/>`**
   Do instead: accept the coupling — `cartReducer` is private on purpose. Add an `initialItems` prop to `CartProvider` only if the suite outgrows it.
4. **[2026-07-27] Query by role/label/visible text, not test ids or classes**
   Do instead: the sole exception is `totalRow()`'s `.closest('.cart-total')`, needed when a subtotal and the order total render the same amount.

## User Directives
1. **[2026-07-27] Token economy**
   Do instead: write to disk, summarize in 3–5 lines, never dump whole files into chat.
2. **[2026-07-27] No over-engineering**
   Do instead: no Redux/Zustand, no TypeScript, no single-use abstraction layers, no TODOs or placeholder components.
3. **[2026-07-27] Display type starts bold on light backgrounds**
   Do instead: Bodoni Moda at 700+; load the weight in the Google Fonts `<link>`, not just `font-weight` (avoids synthesized fake-bold).
4. **[2026-07-27] Editorial fashion aesthetic, never an AI template**
   Do instead: paper/ink neutrals with one rust accent, hairline rules over floating cards, zero purple gradients / decorative emoji / generic shadows.
