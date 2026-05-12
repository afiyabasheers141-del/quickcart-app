import { NavLink } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import './Header.css'

function Header({ searchQuery, onSearch }) {
  const { totalItems } = useCart()

  return (
    <header className="header">
      <div className="header-content">
        <div className="brand-group">
          <h1 className="logo">🛒 QuickCart</h1>
          <nav className="nav-links">
            <NavLink to="/" end className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
              Home
            </NavLink>
            <NavLink to="/cart" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
              Cart
            </NavLink>
          </nav>
        </div>

        <div className="header-actions">
          <label htmlFor="search" className="sr-only">
            Search products
          </label>
          <input
            id="search"
            className="search-input"
            type="search"
            value={searchQuery}
            onChange={event => onSearch(event.target.value)}
            placeholder="Search products, categories..."
          />

          <NavLink to="/cart" className="cart-button">
            <span className="cart-icon">🛍️</span>
            {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
          </NavLink>
        </div>
      </div>
    </header>
  )
}

export default Header
