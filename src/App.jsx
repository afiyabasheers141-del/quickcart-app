import { useState } from 'react'
import Header from './components/Header'
import ProductList from './components/ProductList'
import CartSidebar from './components/CartSidebar'
import './App.css'

function App() {
  const [cartOpen, setCartOpen] = useState(false)
  const [cart, setCart] = useState([])

  // Sample products (Part 1 Product List)
  const [products] = useState([
    { id: 1, name: 'Laptop', price: 999.99, image: '💻' },
    { id: 2, name: 'Smartphone', price: 599.99, image: '📱' },
    { id: 3, name: 'Headphones', price: 199.99, image: '🎧' },
    { id: 4, name: 'Smartwatch', price: 299.99, image: '⌚' },
    { id: 5, name: 'Tablet', price: 449.99, image: '📱' },
    { id: 6, name: 'Camera', price: 799.99, image: '📷' },
  ])

  // Add product to cart or increment quantity if already exists
  const handleAddToCart = (product) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id)
      
      if (existingItem) {
        // Product already in cart, increment quantity
        return prevCart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      } else {
        // New product, add it to cart with quantity 1
        return [...prevCart, { ...product, quantity: 1 }]
      }
    })
  }

  // Update item quantity
  const handleUpdateQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      handleRemoveFromCart(productId)
      return
    }

    setCart(prevCart =>
      prevCart.map(item =>
        item.id === productId
          ? { ...item, quantity: newQuantity }
          : item
      )
    )
  }

  // Remove item from cart
  const handleRemoveFromCart = (productId) => {
    setCart(prevCart => prevCart.filter(item => item.id !== productId))
  }

  // Calculate total price
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

  // Calculate total items
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <div className="app">
      <Header
        cartItemCount={totalItems}
        onCartClick={() => setCartOpen(!cartOpen)}
      />
      
      <main className="main-content">
        <ProductList
          products={products}
          onAddToCart={handleAddToCart}
        />
      </main>

      {cartOpen && (
        <CartSidebar
          cartItems={cart}
          totalPrice={totalPrice}
          totalItems={totalItems}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveFromCart}
          onClose={() => setCartOpen(false)}
        />
      )}
    </div>
  )
}

export default App
