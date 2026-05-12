import './Header.css'

function Header({ cartItemCount, onCartClick }) {
  return (
    <header className="header">
      <div className="header-content">
        <h1 className="logo">🛒 QuickCart</h1>
        <button className="cart-button" onClick={onCartClick}>
          <span className="cart-icon">🛍️</span>
          {cartItemCount > 0 && (
            <span className="cart-badge">{cartItemCount}</span>
          )}
        </button>
      </div>
    </header>
  )
}

export default Header
