
import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'

import { useCart } from '../context/CartContext'
import { useShortlist } from '../context/ShortlistContext'

function ProductDetails() {
  const { id } = useParams()

  const { addToCart } = useCart()

  const {
    addToShortlist,
    removeFromShortlist,
    isShortlisted
  } = useShortlist()

  const [product, setProduct] = useState(null)
  const [selectedImage, setSelectedImage] = useState('')
  const [showImage, setShowImage] = useState(false)
  const [quantity, setQuantity] = useState(1)

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Fetch product details using product ID
  useEffect(() => {
    let active = true

    async function fetchProduct() {
      setLoading(true)
      setError('')
      setProduct(null)
      setQuantity(1)
      setSelectedImage('')
      setShowImage(false)

      try {
        const response = await fetch(
          `https://dummyjson.com/products/${id}`
        )

        if (!response.ok) {
          throw new Error('Product not found.')
        }

        const data = await response.json()

        if (!data || !data.id || !data.title) {
          throw new Error('Invalid product information.')
        }

        if (active) {
          setProduct(data)
          setSelectedImage(data.images?.[0] || data.thumbnail)
        }

      } catch (err) {
        if (active) {
          setError(err.message || 'Unable to load product.')
        }
      } finally {
        if (active) {
          setLoading(false)
        }
      }
    }

    fetchProduct()

    return () => {
      active = false
    }
  }, [id])

  // Image popup: Escape key and background scroll
  useEffect(() => {
    if (!showImage) return

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setShowImage(false)
      }
    }

    document.addEventListener('keydown', handleEscape)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = ''
    }
  }, [showImage])

  // Loading state
  if (loading) {
    return (
      <div className="product-details-status">
        <h2>Loading product details...</h2>
      </div>
    )
  }

  // Error and invalid product state
  if (error || !product) {
    return (
      <div className="product-details-status product-error">
        <h2>{error || 'Product not found.'}</h2>

        <p>
          The product may not exist or could not be loaded.
        </p>

        <Link to="/" className="details-button">
          Back to Products
        </Link>
      </div>
    )
  }

  const saved = isShortlisted(product.id)

  const images =
    product.images?.length > 0
      ? product.images
      : [product.thumbnail]

  // Calculate original price
  const originalPrice =
    product.price / (1 - product.discountPercentage / 100)

  // Wishlist functionality
  const handleWishlist = () => {
    if (saved) {
      removeFromShortlist(product.id)
    } else {
      addToShortlist(product)
    }
  }

  // Cart functionality
  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product)
    }

    alert(`${quantity} item(s) added to cart!`)
  }

  return (
    <div className="product-details">

      <Link to="/" className="back-link">
        ← Back to Products
      </Link>

      {/* MAIN PRODUCT SECTION */}
      <div className="details-container">

        {/* Product Image Gallery */}
        <div className="details-image">

          <div className="main-product-image">

            <span className="details-discount">
              {Math.round(product.discountPercentage)}% OFF
            </span>

            <img
              src={selectedImage || product.thumbnail}
              alt={product.title}
              className="clickable-product-image"
              onClick={() => setShowImage(true)}
            />

            <p className="image-zoom-hint">
              Click image to enlarge
            </p>

          </div>

          {/* Image Thumbnails */}
          <div className="product-thumbnail-list">

            {images.map((image, index) => (
              <button
                key={`${product.id}-${index}`}
                className={`thumbnail-button ${
                  selectedImage === image ? 'active' : ''
                }`}
                onClick={() => setSelectedImage(image)}
                aria-label={`View product image ${index + 1}`}
              >
                <img
                  src={image}
                  alt={`${product.title} view ${index + 1}`}
                />
              </button>
            ))}

          </div>

        </div>

        {/* Product Information */}
        <div className="details-info">

          <span className="details-category">
            {product.category.replace(/-/g, ' ')}
          </span>

          <h1>{product.title}</h1>

          <div className="details-rating">
            ⭐ {product.rating} / 5
            <span>
              ({product.reviews?.length || 0} reviews)
            </span>
          </div>

          <p className="details-description">
            {product.description}
          </p>

          {/* Price Information */}
          <div className="details-price-section">

            <h2>${product.price.toFixed(2)}</h2>

            <span className="details-original-price">
              ${originalPrice.toFixed(2)}
            </span>

            <span className="details-save">
              Save {Math.round(product.discountPercentage)}%
            </span>

          </div>

          {/* Stock Information */}
          <p className={`details-stock ${
            product.stock > 0 ? 'available' : 'unavailable'
          }`}>
            {product.stock > 0
              ? `In Stock (${product.stock} available)`
              : 'Currently Out of Stock'}
          </p>

          {/* Quantity Selector */}
          <div className="quantity-section">

            <strong>Quantity:</strong>

            <div className="quantity-control">

              <button
                onClick={() => setQuantity(q => Math.max(1, q - 1))}
                disabled={quantity <= 1}
                aria-label="Decrease quantity"
              >
                −
              </button>

              <span>{quantity}</span>

              <button
                onClick={() => setQuantity(q =>
                  Math.min(product.stock, q + 1)
                )}
                disabled={quantity >= product.stock}
                aria-label="Increase quantity"
              >
                +
              </button>

            </div>

          </div>

          {/* Action Buttons */}
          <div className="details-actions">

            <button
              className="details-add-cart"
              onClick={handleAddToCart}
              disabled={product.stock <= 0}
            >
              🛒 Add to Cart
            </button>

            <button
              className={`details-wishlist ${saved ? 'saved' : ''}`}
              onClick={handleWishlist}
            >
              {saved ? '♥ Remove from Wishlist' : '♡ Add to Wishlist'}
            </button>

          </div>

          {/* Additional Product Information */}
          <div className="details-highlights">

            <p>
              <strong>Brand:</strong> {product.brand || 'Not specified'}
            </p>

            <p>
              <strong>SKU:</strong> {product.sku || 'Not available'}
            </p>

            <p>
              <strong>Availability:</strong> {product.availabilityStatus || 'Not specified'}
            </p>

          </div>

        </div>

      </div>

      {/* PRODUCT SPECIFICATIONS */}
      <section className="additional-details">

        <h2>Product Information</h2>

        <div className="information-grid">

          <div>
            <strong>Warranty</strong>
            <p>{product.warrantyInformation || 'Not available'}</p>
          </div>

          <div>
            <strong>Shipping</strong>
            <p>{product.shippingInformation || 'Not available'}</p>
          </div>

          <div>
            <strong>Return Policy</strong>
            <p>{product.returnPolicy || 'Not available'}</p>
          </div>

          <div>
            <strong>Weight</strong>
            <p>{product.weight ?? 'Not available'}</p>
          </div>

          <div>
            <strong>Dimensions</strong>
            <p>
              {product.dimensions
                ? `${product.dimensions.width} × ${product.dimensions.height} × ${product.dimensions.depth}`
                : 'Not available'}
            </p>
          </div>

          <div>
            <strong>Minimum Order Quantity</strong>
            <p>{product.minimumOrderQuantity ?? 'Not available'}</p>
          </div>

        </div>

      </section>

      {/* CUSTOMER REVIEWS */}
      <section className="customer-reviews">

        <h2>Customer Reviews</h2>

        {product.reviews?.length > 0 ? (

          product.reviews.map((review, index) => (

            <div className="review-card" key={index}>

              <h4>{review.reviewerName}</h4>

              <p>⭐ {review.rating} / 5</p>

              <p>{review.comment}</p>

              <small>
                {new Date(review.date).toLocaleDateString()}
              </small>

            </div>

          ))

        ) : (

          <p>No customer reviews available.</p>

        )}

      </section>

      {/* SINGLE IMAGE LIGHTBOX */}
      {showImage && (
        <div
          className="image-lightbox"
          onClick={() => setShowImage(false)}
        >
          <button
            className="lightbox-close"
            onClick={() => setShowImage(false)}
            aria-label="Close image preview"
          >
            &times;
          </button>

          <img
            src={selectedImage || product.thumbnail}
            alt={product.title}
            onClick={(event) => event.stopPropagation()}
          />
        </div>
      )}

    </div>
  )
}

export default ProductDetails
