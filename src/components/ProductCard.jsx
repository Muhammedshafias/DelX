
import { useNavigate } from 'react-router-dom'

function ProductCard({ product }) {

  const navigate = useNavigate()

  return (
    <div className="product-card">

      <img
        src={product.thumbnail}
        alt={product.title}
      />

      <div className="product-info">

        <h3>{product.title}</h3>

        <p className="description">
          {product.description}
        </p>

        <div className="rating">
          ⭐ {product.rating}
        </div>

        <div className="price">
          ${product.price}
        </div>

        <p className="stock">
          Stock: {product.stock}
        </p>

        <p className="discount">
          {product.discountPercentage}% OFF
        </p>

        <button
          className="details-button"
          onClick={() => navigate(`/products/${product.id}`)}
        >
          View Details
        </button>

      </div>
    </div>
  )
}

export default ProductCard
