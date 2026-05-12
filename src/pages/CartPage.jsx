import { useCart } from '../context/CartContext'
import './CartPage.css'

function CartPage() {
  const {
    cartItems,
    totalItems,
    totalPrice,
    updateItemQuantity,
    removeItemFromCart,
    clearCart
  } = useCart()

  return (
    <section className="cart-page">
      <div className="page-header-row">
        <div>
          <p className="eyebrow">Your Bag</p>
          <h2>Shopping Cart</h2>
        </div>
        <button className="secondary-button" onClick={clearCart} disabled={cartItems.length === 0}>
          Clear Cart
        </button>
      </div>

      {cartItems.length === 0 ? (
        <div className="empty-state">
          <h3>Your cart is empty</h3>
          <p>Add some products to see them here.</p>
        </div>
      ) : (
        <div className="cart-page-grid">
          <div className="cart-items-panel">
            {cartItems.map(item => (
              <article key={item.id} className="cart-item-card">
                <div className="cart-item-image">{item.image}</div>
                <div className="cart-item-details">
                  <div>
                    <h3>{item.name}</h3>
                    <p>{item.category}</p>
                    <p className="cart-item-price">${item.price.toFixed(2)}</p>
                  </div>
                  <div className="quantity-row">
                    <button
                      className="quantity-btn"
                      onClick={() => updateItemQuantity(item.id, item.quantity - 1)}
                    >
                      −
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      className="quantity-btn"
                      onClick={() => updateItemQuantity(item.id, item.quantity + 1)}
                    >
                      +
                    </button>
                  </div>
                </div>
                <div className="cart-item-actions">
                  <p className="cart-item-total">
                    ${ (item.price * item.quantity).toFixed(2) }
                  </p>
                  <button className="remove-link" onClick={() => removeItemFromCart(item.id)}>
                    Remove
                  </button>
                </div>
              </article>
            ))}
          </div>

          <aside className="cart-summary-panel">
            <div className="summary-box">
              <h3>Order Summary</h3>
              <dl>
                <div className="summary-row">
                  <dt>Items</dt>
                  <dd>{totalItems}</dd>
                </div>
                <div className="summary-row total-row">
                  <dt>Total</dt>
                  <dd>${totalPrice.toFixed(2)}</dd>
                </div>
              </dl>
              <button className="primary-button">Proceed to Checkout</button>
            </div>
          </aside>
        </div>
      )}
    </section>
  )
}

export default CartPage
