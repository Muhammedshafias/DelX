
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'

function Checkout() {
  const { cart, cartTotal, clearCart } = useCart()
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    pincode: ''
  })

  const [paymentMethod, setPaymentMethod] = useState('cod')
  const [orderPlaced, setOrderPlaced] = useState(false)
  const [orderNumber, setOrderNumber] = useState('')
  const [placedOrder, setPlacedOrder] = useState(null)

  // Handle delivery form changes
  const handleChange = (event) => {
    const { name, value } = event.target

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }))
  }

  // Place order
  const handleSubmit = (event) => {
    event.preventDefault()

    if (cart.length === 0) {
      alert('Your cart is empty!')
      return
    }

    const generatedOrderNumber =
      'DELX' + Date.now().toString().slice(-8)

    // Create order information
    const newOrder = {
      orderId: generatedOrderNumber,
      createdAt: new Date().toISOString(),

      customer: {
        ...formData
      },

      items: cart.map((product) => ({
        ...product
      })),

      paymentMethod,
      subtotal: cartTotal,
      shipping: 0,
      total: cartTotal,
      status: 'Pending'
    }

    // Read existing orders
    let existingOrders = []

    try {
      const savedOrders = localStorage.getItem('delx-orders')

      existingOrders = savedOrders
        ? JSON.parse(savedOrders)
        : []

      if (!Array.isArray(existingOrders)) {
        existingOrders = []
      }
    } catch (error) {
      console.error('Could not read saved orders:', error)
      alert('Unable to read previous orders. Please try again.')
      return
    }

    // Save order before clearing cart
    try {
      existingOrders.push(newOrder)

      localStorage.setItem(
        'delx-orders',
        JSON.stringify(existingOrders)
      )
    } catch (error) {
      console.error('Could not save order:', error)
      alert('Unable to save your order. Please try again.')
      return
    }

    // Update confirmation screen
    setOrderNumber(generatedOrderNumber)
    setPlacedOrder(newOrder)
    setOrderPlaced(true)

    // Clear cart only after successful order save
    try {
      clearCart()
    } catch (error) {
      console.error('Could not clear cart:', error)
      localStorage.setItem('delx-cart', JSON.stringify([]))
      alert('Your order was saved, but please refresh the cart.')
    }
  }

  // Empty cart screen
  if (cart.length === 0 && !orderPlaced) {
    return (
      <div className="checkout-empty">
        <h2>Your cart is empty!</h2>

        <p>
          Add products before proceeding to checkout.
        </p>

        <Link to="/" className="details-button">
          Explore Products
        </Link>
      </div>
    )
  }

  // Order success screen
  if (orderPlaced) {
    return (
      <div className="order-success">
        <div className="success-icon">✓</div>

        <h1>Order Placed Successfully!</h1>

        <p>Thank you for shopping with DelX.</p>

        <h3>Order ID: {orderNumber}</h3>

        <p>
          Payment method:{' '}
          {placedOrder.paymentMethod.toUpperCase()}
        </p>

        <p>
          Total Amount: ${placedOrder.total.toFixed(2)}
        </p>

        <p>
          Order Status: <strong>{placedOrder.status}</strong>
        </p>

        <button
          className="details-button"
          onClick={() => navigate('/')}
        >
          Continue Shopping
        </button>
      </div>
    )
  }

  return (
    <div className="checkout-page">

      <div className="checkout-heading">
        <h1>Checkout</h1>

        <p>
          Complete your delivery information and review your order.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="checkout-layout"
      >

        {/* Delivery Information */}
        <section className="checkout-section">

          <h2>Delivery Information</h2>

          <div className="checkout-form-grid">

            <div className="checkout-field">
              <label>Full Name</label>

              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Enter your full name"
                required
              />
            </div>

            <div className="checkout-field">
              <label>Email Address</label>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="checkout-field">
              <label>Phone Number</label>

              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Enter phone number"
                pattern="[0-9]{10}"
                required
              />
            </div>

            <div className="checkout-field">
              <label>PIN Code</label>

              <input
                type="text"
                name="pincode"
                value={formData.pincode}
                onChange={handleChange}
                placeholder="Enter PIN code"
                pattern="[0-9]{6}"
                required
              />
            </div>

            <div className="checkout-field full-width">
              <label>Delivery Address</label>

              <textarea
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="Enter your delivery address"
                rows="3"
                required
              />
            </div>

            <div className="checkout-field full-width">
              <label>City</label>

              <input
                type="text"
                name="city"
                value={formData.city}
                onChange={handleChange}
                placeholder="Enter your city"
                required
              />
            </div>

          </div>

          {/* Payment Methods */}
          <div className="payment-method">

            <h2>Choose Payment Method</h2>

            <label
              className={`payment-option ${
                paymentMethod === 'cod' ? 'selected' : ''
              }`}
            >
              <input
                type="radio"
                name="payment"
                value="cod"
                checked={paymentMethod === 'cod'}
                onChange={(event) =>
                  setPaymentMethod(event.target.value)
                }
              />

              <span className="payment-icon">💵</span>

              <span className="payment-details">
                <strong>Cash on Delivery</strong>
                <small>Pay when your order arrives</small>
              </span>

              <span className="payment-tag">Available</span>
            </label>

            <label
              className={`payment-option ${
                paymentMethod === 'upi' ? 'selected' : ''
              }`}
            >
              <input
                type="radio"
                name="payment"
                value="upi"
                checked={paymentMethod === 'upi'}
                onChange={(event) =>
                  setPaymentMethod(event.target.value)
                }
              />

              <span className="payment-icon">📱</span>

              <span className="payment-details">
                <strong>UPI Payment</strong>
                <small>Google Pay, PhonePe and more</small>
              </span>

              <span className="payment-tag demo-tag">Demo</span>
            </label>

            <label
              className={`payment-option ${
                paymentMethod === 'card' ? 'selected' : ''
              }`}
            >
              <input
                type="radio"
                name="payment"
                value="card"
                checked={paymentMethod === 'card'}
                onChange={(event) =>
                  setPaymentMethod(event.target.value)
                }
              />

              <span className="payment-icon">💳</span>

              <span className="payment-details">
                <strong>Credit / Debit Card</strong>
                <small>Visa, Mastercard and more</small>
              </span>

              <span className="payment-tag demo-tag">Demo</span>
            </label>

            {paymentMethod !== 'cod' && (
              <p className="demo-notice">
                This is a demonstration payment option.
                No payment will be processed.
              </p>
            )}

          </div>
        </section>

        {/* Order Review */}
        <section className="checkout-summary">

          <h2>Order Review</h2>

          {cart.map((product) => (
            <div
              className="checkout-product"
              key={product.id}
            >
              <img
                src={product.thumbnail}
                alt={product.title}
              />

              <div>
                <h4>{product.title}</h4>

                <p>Quantity: {product.quantity}</p>

                <strong>
                  ${(product.price * product.quantity).toFixed(2)}
                </strong>
              </div>
            </div>
          ))}

          <div className="checkout-total-row">
            <span>Subtotal</span>
            <span>${cartTotal.toFixed(2)}</span>
          </div>

          <div className="checkout-total-row">
            <span>Shipping</span>
            <span>Free</span>
          </div>

          <div className="checkout-grand-total">
            <span>Total</span>
            <strong>${cartTotal.toFixed(2)}</strong>
          </div>

          <button
            type="submit"
            className="place-order-button"
          >
            Place Demo Order
          </button>

          <Link to="/cart" className="back-to-cart">
            ← Back to Cart
          </Link>

        </section>

      </form>
    </div>
  )
}

export default Checkout
