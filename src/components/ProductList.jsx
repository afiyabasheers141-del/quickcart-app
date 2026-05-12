import ProductCard from './ProductCard'
import './ProductList.css'

function ProductList({ products }) {
  return (
    <section className="product-list-section">
      <h2>Available Products</h2>
      {products.length === 0 ? (
        <div className="empty-state">
          <h3>No products found</h3>
          <p>Try a different search or change category.</p>
        </div>
      ) : (
        <div className="products-grid">
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  )
}

export default ProductList
