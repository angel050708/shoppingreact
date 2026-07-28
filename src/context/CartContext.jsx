import { createContext, useCallback, useContext, useMemo, useReducer } from 'react'

const CartContext = createContext(undefined)

function cartReducer(state, action) {
  switch (action.type) {
    case 'add': {
      const { product, quantity } = action
      if (quantity <= 0) return state
      const existing = state.items.find((item) => item.id === product.id)
      if (existing) {
        return {
          items: state.items.map((item) =>
            item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item,
          ),
        }
      }
      return {
        items: [
          ...state.items,
          {
            id: product.id,
            title: product.title,
            price: product.price,
            image: product.image,
            quantity,
          },
        ],
      }
    }
    case 'updateQuantity': {
      if (action.quantity <= 0) {
        return { items: state.items.filter((item) => item.id !== action.id) }
      }
      return {
        items: state.items.map((item) =>
          item.id === action.id ? { ...item, quantity: action.quantity } : item,
        ),
      }
    }
    case 'remove':
      return { items: state.items.filter((item) => item.id !== action.id) }
    default:
      throw new Error(`Unknown cart action: ${action.type}`)
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [] })

  const add = useCallback((product, quantity = 1) => {
    dispatch({ type: 'add', product, quantity })
  }, [])

  const updateQuantity = useCallback((id, quantity) => {
    dispatch({ type: 'updateQuantity', id, quantity })
  }, [])

  const remove = useCallback((id) => {
    dispatch({ type: 'remove', id })
  }, [])

  const value = useMemo(() => {
    const totalUnits = state.items.reduce((sum, item) => sum + item.quantity, 0)
    const totalPrice = state.items.reduce((sum, item) => sum + item.price * item.quantity, 0)
    return { items: state.items, totalUnits, totalPrice, add, updateQuantity, remove }
  }, [state.items, add, updateQuantity, remove])

  return <CartContext value={value}>{children}</CartContext>
}

export function useCart() {
  const context = useContext(CartContext)
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return context
}
