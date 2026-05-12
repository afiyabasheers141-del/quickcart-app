import ProductCard from './ProductCard'
import './ProductList.css'

function ProductList({ products, onAddToCart }) {
  return (
    <section className="product-list-section">
      <h2>Available Products</h2>
      <div className="products-grid">
        {products.map(product => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={onAddToCart}
          />
        ))}
      </div>
    </section>
  )
}

export default ProductList
