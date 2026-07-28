import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { Cart } from './Cart'
import { Shop } from './Shop'
import { Navbar } from '../components/Navbar'
import { mockFetchSuccess, productFixtures, renderWithProviders } from '../test/helpers'

const [overshirt, scarf] = productFixtures

afterEach(() => vi.unstubAllGlobals())

const cartRegion = () => within(screen.getByRole('main', { name: 'Your bag' }))
const totalRow = () => cartRegion().getByText('Total').closest('.cart-total')

async function seedCart(items) {
  mockFetchSuccess()
  const user = userEvent.setup()
  renderWithProviders(
    <>
      <Navbar />
      <Shop />
      <Cart />
    </>,
  )
  const shop = within(await screen.findByRole('main', { name: 'The Collection' }))

  for (const { product, quantity } of items) {
    const field = shop.getByLabelText(`Quantity for ${product.title}`)
    await user.clear(field)
    await user.type(field, String(quantity))
    const card = field.closest('.card')
    await user.click(within(card).getByRole('button', { name: 'Add to cart' }))
  }
  return user
}

describe('Cart', () => {
  it('shows an empty state with a link to the shop', () => {
    renderWithProviders(<Cart />)

    expect(screen.getByText('Your bag is empty')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Browse the collection' })).toBeInTheDocument()
  })

  it('lists items with per-item subtotals and a total', async () => {
    await seedCart([
      { product: overshirt, quantity: 2 },
      { product: scarf, quantity: 1 },
    ])
    const cart = cartRegion()

    expect(cart.getByText('$240.00')).toBeInTheDocument()
    expect(cart.getByText('$45.50')).toBeInTheDocument()
    expect(totalRow()).toHaveTextContent('$285.50')
    expect(cart.getByText('3 items')).toBeInTheDocument()
  })

  it('recalculates the total when a quantity changes', async () => {
    const user = await seedCart([{ product: overshirt, quantity: 2 }])

    await user.click(
      cartRegion().getByRole('button', { name: `Increase quantity for ${overshirt.title}` }),
    )

    expect(totalRow()).toHaveTextContent('$360.00')
    expect(screen.getByRole('link', { name: /cart, 3 items/i })).toBeInTheDocument()
  })

  it('accepts a typed quantity on a cart row', async () => {
    const user = await seedCart([{ product: overshirt, quantity: 2 }])
    const field = cartRegion().getByLabelText(`Quantity for ${overshirt.title}`)

    await user.clear(field)
    await user.type(field, '4')

    expect(totalRow()).toHaveTextContent('$480.00')
  })

  it('removes an item with the remove button', async () => {
    const user = await seedCart([{ product: overshirt, quantity: 1 }])

    await user.click(
      cartRegion().getByRole('button', { name: `Remove ${overshirt.title} from cart` }),
    )

    expect(cartRegion().getByText('Your bag is empty')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /cart, empty/i })).toBeInTheDocument()
  })

  it('removes an item when its quantity drops to zero', async () => {
    const user = await seedCart([{ product: overshirt, quantity: 1 }])

    await user.click(
      cartRegion().getByRole('button', { name: `Decrease quantity for ${overshirt.title}` }),
    )

    expect(cartRegion().getByText('Your bag is empty')).toBeInTheDocument()
  })
})
