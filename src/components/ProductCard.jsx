import './ProductCard.css'

function ProductCard({ product }) {
  return (
    <div className="product-card">
      <div className="product-image">{product.image}</div>
      <h3 className="product-name">{product.name}</h3>
      <p className="product-description">{product.description}</p>
      <p className="product-category">Category: {product.category}</p>
      <p className="product-price">${product.price.toFixed(2)}</p>
    </div>
  )
}

export default ProductCard
