import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import HomePage from './pages/HomePage'
import CategoryPage from './pages/CategoryPage'
import CartPage from './pages/CartPage'
import './App.css'

function App() {
  const [searchQuery, setSearchQuery] = useState('')

  return (
    <div className="app">
      <Header searchQuery={searchQuery} onSearch={setSearchQuery} />

      <main className="main-content">
        <Routes>
          <Route path="/" element={<HomePage searchQuery={searchQuery} />} />
          <Route path="/category/:categoryName" element={<CategoryPage searchQuery={searchQuery} />} />
          <Route path="/cart" element={<CartPage />} />
          <Route
            path="*"
            element={
              <div className="empty-state not-found">
                <h3>Page not found</h3>
                <p>The page you are looking for does not exist.</p>
              </div>
            }
          />
        </Routes>
      </main>
    </div>
  )
}

export default App
