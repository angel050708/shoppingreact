import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { ProductCard } from './ProductCard'
import { Navbar } from './Navbar'
import { productFixtures, renderWithProviders } from '../test/helpers'

const [product] = productFixtures

function renderCard() {
  renderWithProviders(
    <>
      <Navbar />
      <ProductCard product={product} />
    </>,
  )
  return userEvent.setup()
}

const quantityField = () => screen.getByLabelText(`Quantity for ${product.title}`)
const addButton = () => screen.getByRole('button', { name: 'Add to cart' })

describe('ProductCard', () => {
  it('adds the chosen quantity to the cart and updates the navbar count', async () => {
    const user = renderCard()

    expect(screen.getByRole('link', { name: /cart, empty/i })).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /increase quantity/i }))
    await user.click(addButton())

    expect(screen.getByRole('link', { name: /cart, 2 items/i })).toBeInTheDocument()
    expect(quantityField()).toHaveValue(1)
  })

  it('accumulates units across repeated adds', async () => {
    const user = renderCard()

    await user.click(addButton())
    await user.click(addButton())

    expect(screen.getByRole('link', { name: /cart, 2 items/i })).toBeInTheDocument()
  })

  it('accepts a typed quantity', async () => {
    const user = renderCard()

    await user.clear(quantityField())
    await user.type(quantityField(), '7')
    expect(quantityField()).toHaveValue(7)

    await user.click(addButton())
    expect(screen.getByRole('link', { name: /cart, 7 items/i })).toBeInTheDocument()
  })

  it('rejects a negative quantity and restores the last valid value on blur', async () => {
    const user = renderCard()

    await user.clear(quantityField())
    await user.type(quantityField(), '-3')
    await user.tab()

    expect(quantityField()).toHaveValue(1)

    await user.click(addButton())
    expect(screen.getByRole('link', { name: /cart, 1 items/i })).toBeInTheDocument()
  })

  it('disables the decrease button at the minimum quantity', async () => {
    const user = renderCard()

    const decrease = screen.getByRole('button', { name: /decrease quantity/i })
    expect(decrease).toBeDisabled()

    await user.click(screen.getByRole('button', { name: /increase quantity/i }))
    expect(decrease).toBeEnabled()

    await user.click(decrease)
    expect(quantityField()).toHaveValue(1)
    expect(decrease).toBeDisabled()
  })
})
