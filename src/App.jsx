
import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar'
import Hero from './components/hero'
import ProductCard from './components/ProductCard'
import ProductDetails from './pages/ProductDetails'

import { getProducts } from './services/productAPI'

import './App.css'

function Home() {

  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function loadProducts() {
      try {
        const data = await getProducts()
        setProducts(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    loadProducts()
  }, [])

  return (
    <>
      <Navbar />
      <Hero />

      <main>
        <section id="products">
          <h2>Trending Products</h2>

          {loading && <p>Loading products...</p>}
          {error && <p>{error}</p>}

          {!loading && !error && products.length === 0 && (
            <p>No products found.</p>
          )}

          <div className="product-grid">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}
          </div>
        </section>
      </main>
    </>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/products/:id"
          element={
            <>
              <Navbar />
              <ProductDetails />
            </>
          }
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App
