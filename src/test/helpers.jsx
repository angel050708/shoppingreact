import { render } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { CartProvider } from '../context/CartContext'

export function renderWithProviders(ui, { route = '/' } = {}) {
  return render(
    <CartProvider>
      <MemoryRouter initialEntries={[route]}>{ui}</MemoryRouter>
    </CartProvider>,
  )
}

export const productFixtures = [
  {
    id: 1,
    title: 'Linen Overshirt',
    price: 120,
    image: 'https://example.test/overshirt.jpg',
    category: "men's clothing",
  },
  {
    id: 2,
    title: 'Wool Scarf',
    price: 45.5,
    image: 'https://example.test/scarf.jpg',
    category: 'accessories',
  },
]

export function mockFetchSuccess(products = productFixtures) {
  const fetchMock = vi.fn().mockResolvedValue({
    ok: true,
    status: 200,
    json: async () => products,
  })
  vi.stubGlobal('fetch', fetchMock)
  return fetchMock
}

export function mockFetchFailure({ status = 500 } = {}) {
  const fetchMock = vi.fn().mockResolvedValue({ ok: false, status, json: async () => ({}) })
  vi.stubGlobal('fetch', fetchMock)
  return fetchMock
}
