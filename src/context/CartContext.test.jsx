import { render } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { useCart } from './CartContext'

function Consumer() {
  useCart()
  return null
}

describe('useCart', () => {
  it('throws when used outside a CartProvider', () => {
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {})

    expect(() => render(<Consumer />)).toThrow('useCart must be used within a CartProvider')

    consoleError.mockRestore()
  })
})
