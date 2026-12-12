
import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar'
import Hero from './components/hero'
import ProductCard from './components/ProductCard'

import ProductDetails from './pages/ProductDetails'
import Wishlist from './pages/Wishlist'
import Cart from './pages/Cart'
import Profile from './pages/Profile'
import Checkout from './pages/Checkout'
import Login from './pages/Login'
import Register from './pages/Register'
import OrderDetails from './pages/OrderDetails'

import {
  getProducts,
  searchProducts,
  getCategories,
  getProductsByCategory
} from './services/productAPI'

import { ShortlistProvider } from './context/ShortlistContext'
import { CartProvider } from './context/CartContext'

import './App.css'

// =================================
// HOME PAGE
// =================================

function Home() {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])

  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const [sort, setSort] = useState('default')

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [categoryError, setCategoryError] = useState('')

  // Fetch categories
  useEffect(() => {
    async function loadCategories() {
      try {
        const data = await getCategories()
        setCategories(data)
        setCategoryError('')
      } catch (err) {
        setCategoryError('Unable to load categories.')
      }
    }

    loadCategories()
  }, [])

  // Fetch products based on search and category
  useEffect(() => {
    let active = true

    async function loadProducts() {
      setLoading(true)
      setError('')

      try {
        let data

        if (search.trim()) {
          data = await searchProducts(search.trim())

          if (category) {
            data = data.filter(
              product => product.category === category
            )
          }
        } else if (category) {
          data = await getProductsByCategory(category)
        } else {
          data = await getProducts()
        }

        if (active) {
          setProducts(data)
        }
      } catch (err) {
        if (active) {
          setError(err.message || 'Something went wrong.')
          setProducts([])
        }
      } finally {
        if (active) {
          setLoading(false)
        }
      }
    }

    const timer = setTimeout(loadProducts, 400)

    return () => {
      active = false
      clearTimeout(timer)
    }
  }, [search, category])

  // Sort products
  const sortedProducts = [...products].sort((a, b) => {
    if (sort === 'price-low') return a.price - b.price
    if (sort === 'price-high') return b.price - a.price
    if (sort === 'rating') return b.rating - a.rating

    return 0
  })

  // Clear all filters
  const clearFilters = () => {
    setSearch('')
    setCategory('')
    setSort('default')
  }

  return (
    <>
      <Navbar />
      <Hero />

      <main>
        {/* PRODUCT SECTION */}
        <section id="products">

          <h2>Trending Products</h2>

          {/* Search and Filter Controls */}
          <div className="product-controls">

            <input
              type="search"
              className="product-search"
              placeholder="Search products..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />

            {/* Category Filter */}
            <select
              className="product-filter"
              value={category}
              onChange={e => setCategory(e.target.value)}
            >
              <option value="">All Categories</option>

              {categories.map(item => (
                <option key={item} value={item}>
                  {item.replace(/-/g, ' ')}
                </option>
              ))}
            </select>

            {/* Sorting */}
            <select
              className="product-filter"
              value={sort}
              onChange={e => setSort(e.target.value)}
            >
              <option value="default">Sort By</option>
              <option value="price-low">
                Price: Low to High
              </option>
              <option value="price-high">
                Price: High to Low
              </option>
              <option value="rating">
                Highest Rating
              </option>
            </select>

            {/* Clear Filters */}
            <button
              className="clear-filter-button"
              onClick={clearFilters}
            >
              Clear Filters
            </button>

          </div>

          {/* Category Error */}
          {categoryError && (
            <p className="error-message">
              {categoryError}
            </p>
          )}

          {/* Loading State */}
          {loading && (
            <p>Loading products...</p>
          )}

          {/* API Error State */}
          {!loading && error && (
            <p className="error-message">
              {error}
            </p>
          )}

          {/* Empty Products State */}
          {!loading && !error && sortedProducts.length === 0 && (
            <div className="empty-products">

              <h3>Oops! No products found.</h3>

              <p>
                We couldn't find "{search || category}".
                Try another keyword or explore all products.
              </p>

              <button
                className="clear-filter-button"
                onClick={clearFilters}
              >
                Show All Products
              </button>

            </div>
          )}

          {/* Product Grid */}
          {!loading && !error && sortedProducts.length > 0 && (
            <div className="product-grid">

              {sortedProducts.map(product => (
                <ProductCard
                  key={product.id}
                  product={product}
                />
              ))}

            </div>
          )}

        </section>

        {/* ABOUT DELX SECTION */}
        <section id="about" className="about-section">

          <div className="about-content">

            <span className="about-tag">
              ABOUT DELX
            </span>

            <h2>
              Discover. Shop. <span>Upgrade.</span>
            </h2>

            <p>
              DelX is a modern technology product discovery
              platform designed to help users explore the
              latest gadgets and technology products.
            </p>

            <p>
              We bring product information, specifications,
              ratings and customer reviews together in one
              convenient place to make product exploration
              easier.
            </p>

          </div>

        </section>

      </main>
    </>
  )
}

// =================================
// MAIN APPLICATION
// =================================

function App() {
  return (
    <ShortlistProvider>
      <CartProvider>

        <BrowserRouter>
          <Routes>

            {/* Home */}
            <Route
              path="/"
              element={<Home />}
            />

            {/* Product Details */}
            <Route
              path="/products/:id"
              element={
                <>
                  <Navbar />
                  <ProductDetails />
                </>
              }
            />

            {/* Wishlist */}
            <Route
              path="/wishlist"
              element={
                <>
                  <Navbar />
                  <Wishlist />
                </>
              }
            />

            {/* Cart */}
            <Route
              path="/cart"
              element={
                <>
                  <Navbar />
                  <Cart />
                </>
              }
            />

            {/* Profile */}
            <Route
              path="/profile"
              element={
                <>
                  <Navbar />
                  <Profile />
                </>
              }
            />

            {/* Checkout */}
            <Route
              path="/checkout"
              element={
                <>
                  <Navbar />
                  <Checkout />
                </>
              }
            />

            {/* Login */}
            <Route
              path="/login"
              element={
                <>
                  <Navbar />
                  <Login />
                </>
              }
            />

            {/* Register */}
            <Route
              path="/register"
              element={
                <>
                  <Navbar />
                  <Register />
                </>
              }
            />

            {/* Order Details */}
            <Route
              path="/orders/:orderId"
              element={
                <>
                  <Navbar />
                  <OrderDetails />
                </>
              }
            />

          </Routes>
        </BrowserRouter>

      </CartProvider>
    </ShortlistProvider>
  )
}

export default App
