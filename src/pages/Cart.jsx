
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'

function Cart() {
  const {
    cart,
    removeFromCart,
    updateQuantity,
    cartTotal
  } = useCart()

  const navigate = useNavigate()

  return (
    <div className="cart-page">

      <div className="cart-heading">
        <h1>My Shopping Cart</h1>
        <p>Review your selected products before checkout.</p>
      </div>

      {cart.length === 0 ? (
        <div className="empty-cart">
          <div className="cart-icon">🛒</div>
          <h2>Your cart is empty!</h2>
          <p>
            Looks like you haven't added any products yet.
            Explore our collection and find something you love.
          </p>
          <Link to="/" className="details-button">
            Explore Products
          </Link>
        </div>
      ) : (
        <div className="cart-layout">

          <div className="cart-items">
            {cart.map((product) => (
              <div className="cart-item" key={product.id}>

                <img
                  src={product.thumbnail}
                  alt={product.title}
                />

                <div className="cart-item-info">
                  <h3>{product.title}</h3>
                  <p className="cart-item-price">
                    ${product.price.toFixed(2)}
                  </p>

                  <div className="quantity-control">
                    <button
                      onClick={() =>
                        updateQuantity(
                          product.id,
                          product.quantity - 1
                        )
                      }
                      disabled={product.quantity <= 1}
                    >
                      −
                    </button>

                    <span>{product.quantity}</span>

                    <button
                      onClick={() =>
                        updateQuantity(
                          product.id,
                          product.quantity + 1
                        )
                      }
                    >
                      +
                    </button>
                  </div>

                  <button
                    className="remove-cart-button"
                    onClick={() => removeFromCart(product.id)}
                  >
                    Remove
                  </button>
                </div>

                <div className="cart-item-subtotal">
                  ${(product.price * product.quantity).toFixed(2)}
                </div>

              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h2>Order Summary</h2>

            <div className="summary-row">
              <span>Subtotal</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>

            <div className="summary-row">
              <span>Shipping</span>
              <span>Free</span>
            </div>

            <div className="summary-total">
              <span>Total</span>
              <strong>${cartTotal.toFixed(2)}</strong>
            </div>

            <button
                className="checkout-button"
                onClick={() => navigate('/checkout')}
                >
                Proceed to Checkout
            </button>

            <button
              className="continue-shopping"
              onClick={() => navigate('/')}
            >
              Continue Shopping
            </button>
          </div>

        </div>
      )}

    </div>
  )
}

export default Cart
