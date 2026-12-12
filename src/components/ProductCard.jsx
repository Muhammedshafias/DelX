
import { useNavigate } from 'react-router-dom'
import { useShortlist } from '../context/ShortlistContext'
import { useCart } from '../context/CartContext'

function ProductCard({ product }) {
  const navigate = useNavigate()

  const {
    addToShortlist,
    removeFromShortlist,
    isShortlisted
  } = useShortlist()

  const { addToCart } = useCart()

  const saved = isShortlisted(product.id)

  const originalPrice =
    product.price / (1 - product.discountPercentage / 100)

  const openProductDetails = () => {
    navigate(`/products/${product.id}`)
  }

  const handleShortlist = (event) => {
    event.stopPropagation()

    if (saved) {
      removeFromShortlist(product.id)
    } else {
      addToShortlist(product)
    }
  }

  const handleAddToCart = (event) => {
    event.stopPropagation()

    addToCart(product)
    alert('Product added to cart!')
  }

  // Buy Now: add product and go directly to checkout
  const handleBuyNow = (event) => {
    event.stopPropagation()

    if (product.stock <= 0) return

    addToCart(product)
    navigate('/checkout')
  }

  const handleCardKeyDown = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      openProductDetails()
    }
  }

  return (
    <div
      className="product-card"
      onClick={openProductDetails}
      onKeyDown={handleCardKeyDown}
      role="link"
      tabIndex={0}
      aria-label={`View details for ${product.title}`}
    >

      <div className="product-image-container">

        <img
          src={product.thumbnail}
          alt={product.title}
          className="product-image"
        />

        <span className="product-discount-badge">
          {Math.round(product.discountPercentage)}% OFF
        </span>

        <button
          className={`product-heart ${saved ? 'active' : ''}`}
          onClick={handleShortlist}
          aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          {saved ? '♥' : '♡'}
        </button>

      </div>

      <div className="product-info">

        <span className="product-category">
          {product.category.replace(/-/g, ' ')}
        </span>

        <h3>{product.title}</h3>

        <p className="description">
          {product.description}
        </p>

        <div className="rating">
          ⭐ {product.rating} / 5
        </div>

        <div className="product-price-section">

          <span className="price">
            ${product.price.toFixed(2)}
          </span>

          <span className="original-price">
            ${originalPrice.toFixed(2)}
          </span>

        </div>

        <p className={`stock ${product.stock > 0 ? 'in-stock' : 'out-stock'}`}>
          {product.stock > 0
            ? `In Stock (${product.stock})`
            : 'Out of Stock'}
        </p>

        <div className="product-card-actions">

          <button
            className="add-cart-button"
            onClick={handleAddToCart}
            disabled={product.stock <= 0}
          >
            🛒 Add to Cart
          </button>

          <button
            className="buy-now-button"
            onClick={handleBuyNow}
            disabled={product.stock <= 0}
          >
            Buy Now
          </button>

        </div>

      </div>
    </div>
  )
}

export default ProductCard
