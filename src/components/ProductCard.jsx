import { useCart } from '../context/CartContext'
import './ProductCard.css'

function ProductCard({ product }) {
  const { addItemToCart } = useCart()

  return (
    <div className="product-card">
      <div className="product-image">{product.image}</div>
      <h3 className="product-name">{product.name}</h3>
      <p className="product-description">{product.description}</p>
      <p className="product-category">{product.category}</p>
      <p className="product-price">${product.price.toFixed(2)}</p>
      <button className="add-to-cart-btn" onClick={() => addItemToCart(product)}>
        Add to Cart
      </button>
    </div>
  )
}

export default ProductCard
