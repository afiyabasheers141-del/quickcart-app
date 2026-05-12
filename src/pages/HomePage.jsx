import { Link } from 'react-router-dom'
import ProductList from '../components/ProductList'
import { products } from '../data/products'

const categories = [...new Set(products.map(product => product.category))]

function normalizeQuery(value) {
  return value.trim().toLowerCase()
}

function HomePage({ searchQuery }) {
  const normalizedQuery = normalizeQuery(searchQuery)

  const filteredProducts = products.filter(product => {
    const searchText = `${product.name} ${product.description} ${product.category}`.toLowerCase()
    return searchText.includes(normalizedQuery)
  })

  return (
    <section className="page-section">
      <div className="page-intro">
        <div>
          <p className="eyebrow">Discover the best deals</p>
          <h2>Shop products across categories</h2>
          <p className="page-copy">
            Search and browse products instantly. Click a category to view only those items.
          </p>
        </div>
      </div>

      <div className="category-list">
        {categories.map(category => (
          <Link
            key={category}
            to={`/category/${encodeURIComponent(category)}`}
            className="category-card"
          >
            <span>{category}</span>
            <small>
              {products.filter(product => product.category === category).length} items
            </small>
          </Link>
        ))}
      </div>

      {filteredProducts.length === 0 ? (
        <div className="empty-state">
          <h3>No products match your search.</h3>
          <p>Try a different keyword or explore a category.</p>
        </div>
      ) : (
        <ProductList products={filteredProducts} />
      )}
    </section>
  )
}

export default HomePage
