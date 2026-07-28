import { useState } from 'react'
import { useCart } from '../context/CartContext'
import { QuantityInput } from './QuantityInput'
import { formatPrice } from '../lib/formatPrice'

export function ProductCard({ product, priority = false }) {
  const { add } = useCart()
  const [quantity, setQuantity] = useState(1)

  function handleSubmit(event) {
    event.preventDefault()
    add(product, quantity)
    setQuantity(1)
  }

  return (
    <article className="card">
      <div className="card__media">
        <img
          className="card__image"
          src={product.image}
          alt={product.title}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
        />
      </div>
      <div className="card__body">
        <p className="card__category">{product.category}</p>
        <h2 className="card__title">{product.title}</h2>
        <p className="card__price">{formatPrice(product.price)}</p>
        <form className="card__form" onSubmit={handleSubmit}>
          <QuantityInput
            id={`quantity-${product.id}`}
            itemName={product.title}
            value={quantity}
            onChange={setQuantity}
          />
          <button type="submit" className="button button--solid">
            Add to cart
          </button>
        </form>
      </div>
    </article>
  )
}
