
import { Link, useNavigate } from 'react-router-dom'
import { useShortlist } from '../context/ShortlistContext'

function Wishlist() {
  const { shortlist, removeFromShortlist } = useShortlist()
  const navigate = useNavigate()

  return (
    <div className="wishlist-page">

      <h1>My Wishlist ❤️</h1>
      <p>Your favourite products in one place.</p>

      {shortlist.length === 0 ? (
        <div className="empty-wishlist">
          <h2>Your wishlist is empty!</h2>
          <p>Add products you like to see them here.</p>
          <Link to="/" className="details-button">
            Explore Products
          </Link>
        </div>
      ) : (
        <div className="wishlist-grid">
          {shortlist.map((product) => (
            <div className="product-card" key={product.id}>

              <img src={product.thumbnail} alt={product.title} />

              <div className="product-info">
                <h3>{product.title}</h3>

                <p className="price">${product.price}</p>

                <p className="rating">
                  ⭐ {product.rating}
                </p>

                <button
                  className="shortlist-button saved"
                  onClick={() => removeFromShortlist(product.id)}
                >
                  ♥ Remove from Wishlist
                </button>

                <button
                  className="details-button"
                  onClick={() => navigate(`/products/${product.id}`)}
                >
                  View Details
                </button>
              </div>

            </div>
          ))}
        </div>
      )}

    </div>
  )
}

export default Wishlist
