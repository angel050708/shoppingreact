import { useCart } from '../context/CartContext'
import { QuantityInput } from './QuantityInput'
import { formatPrice } from '../lib/formatPrice'

export function CartRow({ item }) {
  const { updateQuantity, remove } = useCart()

  return (
    <li className="cart-row">
      <img className="cart-row__image" src={item.image} alt={item.title} loading="lazy" />
      <div className="cart-row__info">
        <h2 className="cart-row__title">{item.title}</h2>
        <p className="cart-row__unit">{formatPrice(item.price)} each</p>
      </div>
      <QuantityInput
        id={`cart-quantity-${item.id}`}
        itemName={item.title}
        value={item.quantity}
        onChange={(quantity) => updateQuantity(item.id, quantity)}
        min={0}
      />
      <p className="cart-row__subtotal">{formatPrice(item.price * item.quantity)}</p>
      <button
        type="button"
        className="button button--quiet"
        onClick={() => remove(item.id)}
        aria-label={`Remove ${item.title} from cart`}
      >
        Remove
      </button>
    </li>
  )
}
