
import {
  createContext,
  useContext,
  useEffect,
  useState
} from 'react'

const CartContext = createContext()

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    try {
      const savedCart = localStorage.getItem('delx-cart')
      return savedCart ? JSON.parse(savedCart) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem('delx-cart', JSON.stringify(cart))
  }, [cart])

  const addToCart = (product) => {
    setCart((previous) => {
      const existingProduct = previous.find(
        (item) => item.id === product.id
      )

      if (existingProduct) {
        return previous.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }

      return [...previous, { ...product, quantity: 1 }]
    })
  }

  const removeFromCart = (productId) => {
    setCart((previous) =>
      previous.filter((item) => item.id !== productId)
    )
  }

  const updateQuantity = (productId, quantity) => {
    if (quantity < 1) return

    setCart((previous) =>
      previous.map((item) =>
        item.id === productId
          ? { ...item, quantity }
          : item
      )
    )
  }

  // Clear all products from cart
  const clearCart = () => {
    setCart([])
  }

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  )

  const cartTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  )

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartCount,
        cartTotal
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)

  if (!context) {
    throw new Error('useCart must be used inside CartProvider')
  }

  return context
}
