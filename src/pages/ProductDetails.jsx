
import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'

function ProductDetails() {
  const { id } = useParams()

  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function fetchProduct() {
      try {
        setLoading(true)
        setError('')

        const response = await fetch(
          `https://dummyjson.com/products/${id}`
        )

        if (!response.ok) {
          throw new Error('Product not found')
        }

        const data = await response.json()
        setProduct(data)

      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchProduct()
  }, [id])

  if (loading) {
    return <p>Loading product details...</p>
  }

  if (error) {
    return (
      <div className="product-error">
        <h2>{error}</h2>
        <Link to="/">Back to Products</Link>
      </div>
    )
  }

  return (
    <div className="product-details">

      <Link to="/" className="back-link">
        ← Back to Products
      </Link>

      {/* Main Product Information */}
      <div className="details-container">

        <div className="details-image">
          <img src={product.thumbnail} alt={product.title} />
        </div>

        <div className="details-info">
          <h1>{product.title}</h1>

          <p>{product.description}</p>

          <h3>Price: ${product.price}</h3>

          <p>Rating: ⭐ {product.rating}</p>
          <p>Brand: {product.brand || 'Not specified'}</p>
          <p>Category: {product.category}</p>
          <p>Stock: {product.stock}</p>
          <p>Discount: {product.discountPercentage}%</p>
          <p>Availability: {product.availabilityStatus}</p>
        </div>

      </div>

      {/* Additional Product Information */}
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
            <p>{product.weight ?? 'Not available'}{product.weight != null ? ' g' : ''}</p>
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

      {/* Customer Reviews */}
      <section className="customer-reviews">

        <h2>Customer Reviews</h2>

        {product.reviews && product.reviews.length > 0 ? (
          product.reviews.map((review, index) => (
            <div className="review-card" key={index}>
              <h4>{review.reviewerName}</h4>
              <p>⭐ {review.rating} / 5</p>
              <p>{review.comment}</p>
              <small>{review.date}</small>
            </div>
          ))
        ) : (
          <p>No customer reviews available.</p>
        )}

      </section>

    </div>
  )
}

export default ProductDetails
