import { useEffect, useState } from 'react'

const PRODUCTS_URL = 'https://fakestoreapi.com/products'

export function useProducts() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const controller = new AbortController()

    async function load() {
      try {
        const response = await fetch(PRODUCTS_URL, { signal: controller.signal })
        if (!response.ok) {
          throw new Error(`Could not load products (${response.status})`)
        }
        setProducts(await response.json())
        setLoading(false)
      } catch (err) {
        if (err.name === 'AbortError') return
        setError(err.message)
        setLoading(false)
      }
    }

    load()
    return () => controller.abort()
  }, [])

  return { products, loading, error }
}
