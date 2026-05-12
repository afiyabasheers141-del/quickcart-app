import { Link, useParams } from 'react-router-dom'
import ProductList from '../components/ProductList'
import { products } from '../data/products'

function normalizeQuery(value) {
  return value.trim().toLowerCase()
}

function CategoryPage({ searchQuery }) {
  const { categoryName } = useParams()
  const decodedCategory = decodeURIComponent(categoryName || '')
  const normalizedQuery = normalizeQuery(searchQuery)

  const categoryProducts = products.filter(
    product => product.category.toLowerCase() === decodedCategory.toLowerCase()
  )

  const filteredProducts = categoryProducts.filter(product => {
    const searchText = `${product.name} ${product.description}`.toLowerCase()
    return searchText.includes(normalizedQuery)
  })

  return (
    <section className="page-section">
      <div className="page-header-row">
        <div>
          <p className="eyebrow">Category</p>
          <h2>{decodedCategory || 'Category not found'}</h2>
        </div>
        <Link to="/" className="secondary-button">
          View All Products
        </Link>
      </div>

      {categoryProducts.length === 0 ? (
        <div className="empty-state">
          <h3>We couldn’t find that category.</h3>
          <p>Try another category or visit the home page to see all available products.</p>
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="empty-state">
          <h3>No products match your search in this category.</h3>
          <p>Clear the search term or pick a different category.</p>
        </div>
      ) : (
        <ProductList products={filteredProducts} />
      )}
    </section>
  )
}

export default CategoryPage
