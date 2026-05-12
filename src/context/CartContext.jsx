import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const CartContext = createContext(null)

function getSavedCart() {
  try {
    const data = window.localStorage.getItem('quickcart-cart')
    return data ? JSON.parse(data) : []
  } catch (error) {
    console.error('Could not read cart from localStorage', error)
    return []
  }
}

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(getSavedCart)

  useEffect(() => {
    try {
      window.localStorage.setItem('quickcart-cart', JSON.stringify(cartItems))
    } catch (error) {
      console.error('Could not save cart to localStorage', error)
    }
  }, [cartItems])

  const totalItems = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  )

  const totalPrice = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cartItems]
  )

  const addItemToCart = product => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === product.id)
      if (existingItem) {
        return prevItems.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }
      return [...prevItems, { ...product, quantity: 1 }]
    })
  }

  const updateItemQuantity = (productId, quantity) => {
    setCartItems(prevItems =>
      prevItems
        .map(item =>
          item.id === productId
            ? { ...item, quantity: Math.max(quantity, 0) }
            : item
        )
        .filter(item => item.quantity > 0)
    )
  }

  const removeItemFromCart = productId => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== productId))
  }

  const clearCart = () => {
    setCartItems([])
  }

  return (
    <CartContext.Provider
      value={{
        cartItems,
        totalItems,
        totalPrice,
        addItemToCart,
        updateItemQuantity,
        removeItemFromCart,
        clearCart
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used inside a CartProvider')
  }
  return context
}
