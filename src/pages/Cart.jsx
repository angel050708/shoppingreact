import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { CartRow } from '../components/CartRow'
import { StatusMessage } from '../components/StatusMessage'
import { formatPrice } from '../lib/formatPrice'

export function Cart() {
  const { items, totalUnits, totalPrice } = useCart()

  if (items.length === 0) {
    return (
      <main className="page" aria-labelledby="cart-title">
        <h1 className="page__title" id="cart-title">
          Your bag
        </h1>
        <StatusMessage
          title="Your bag is empty"
          description="Nothing here yet."
          action={
            <Link className="button button--solid" to="/shop">
              Browse the collection
            </Link>
          }
        />
      </main>
    )
  }

  return (
    <main className="page" aria-labelledby="cart-title">
      <header className="page__header">
        <h1 className="page__title" id="cart-title">
          Your bag
        </h1>
        <p className="page__lede">
          {totalUnits} {totalUnits === 1 ? 'item' : 'items'}
        </p>
      </header>

      <ul className="cart-list">
        {items.map((item) => (
          <CartRow key={item.id} item={item} />
        ))}
      </ul>

      <footer className="cart-total">
        <span className="cart-total__label">Total</span>
        <span className="cart-total__value">{formatPrice(totalPrice)}</span>
      </footer>
    </main>
  )
}
