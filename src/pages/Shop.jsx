import { useProducts } from '../hooks/useProducts'
import { ProductCard } from '../components/ProductCard'
import { StatusMessage } from '../components/StatusMessage'

export function Shop() {
  const { products, loading, error } = useProducts()

  return (
    <main className="page" aria-labelledby="shop-title">
      <header className="page__header">
        <h1 className="page__title" id="shop-title">
          The Collection
        </h1>
        <p className="page__lede">
          Everything in stock right now, from the everyday layers to the pieces you keep for years.
        </p>
      </header>

      {loading && <StatusMessage title="Loading the collection…" description="One moment." />}

      {error && (
        <StatusMessage
          title="We could not load the collection"
          description={error}
          action={<p className="status__hint">Refresh the page to try again.</p>}
        />
      )}

      {!loading && !error && products.length === 0 && (
        <StatusMessage
          title="Nothing in stock"
          description="The collection is empty right now. Check back after the next drop."
        />
      )}

      {!loading && !error && products.length > 0 && (
        <ul className="grid">
          {products.map((product, index) => (
            <li key={product.id}>
              <ProductCard product={product} priority={index < 4} />
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}
