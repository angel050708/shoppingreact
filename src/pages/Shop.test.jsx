import { screen, waitForElementToBeRemoved } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { Shop } from './Shop'
import {
  mockFetchFailure,
  mockFetchSuccess,
  productFixtures,
  renderWithProviders,
} from '../test/helpers'

afterEach(() => vi.unstubAllGlobals())

describe('Shop', () => {
  it('shows a loading state and then the product list', async () => {
    mockFetchSuccess()
    renderWithProviders(<Shop />)

    expect(screen.getByText('Loading the collection…')).toBeInTheDocument()
    await waitForElementToBeRemoved(() => screen.queryByText('Loading the collection…'))

    for (const product of productFixtures) {
      expect(screen.getByRole('heading', { name: product.title })).toBeInTheDocument()
    }
    expect(screen.getByAltText('Linen Overshirt')).toHaveAttribute(
      'src',
      'https://example.test/overshirt.jpg',
    )
    expect(screen.getByText('$120.00')).toBeInTheDocument()
  })

  it('shows an error message when the request fails', async () => {
    mockFetchFailure({ status: 503 })
    renderWithProviders(<Shop />)

    expect(await screen.findByText('We could not load the collection')).toBeInTheDocument()
    expect(screen.getByText('Could not load products (503)')).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'Linen Overshirt' })).not.toBeInTheDocument()
  })

  it('shows an empty state when the API returns no products', async () => {
    mockFetchSuccess([])
    renderWithProviders(<Shop />)

    expect(await screen.findByText('Nothing in stock')).toBeInTheDocument()
  })

  it('aborts the request when unmounted', async () => {
    const fetchMock = mockFetchSuccess()
    const { unmount } = renderWithProviders(<Shop />)
    await screen.findByRole('heading', { name: 'Linen Overshirt' })

    const { signal } = fetchMock.mock.calls[0][1]
    expect(signal.aborted).toBe(false)
    unmount()
    expect(signal.aborted).toBe(true)
  })
})
