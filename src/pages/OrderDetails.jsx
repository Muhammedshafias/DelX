
import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'

function OrderDetails() {
  const { orderId } = useParams()

  const [order] = useState(() => {
    try {
      const savedOrders = JSON.parse(
        localStorage.getItem('delx-orders') || '[]'
      )

      return savedOrders.find(
        (item) => item.orderId === orderId
      ) || null
    } catch (error) {
      console.error('Unable to load order:', error)
      return null
    }
  })

  if (!order) {
    return (
      <div className="order-details-page">
        <div className="order-not-found">
          <h2>Order Not Found</h2>
          <p>We couldn't find this order.</p>
          <Link to="/profile" className="details-button">
            Back to My Account
          </Link>
        </div>
      </div>
    )
  }

  const formatDate = (date) => {
    return new Date(date).toLocaleString('en-IN', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const steps = [
    'Pending',
    'Processing',
    'Shipped',
    'Delivered'
  ]

  const currentStep = steps.indexOf(order.status)

  return (
    <div className="order-details-page">

      <div className="order-details-heading">
        <div>
          <h1>Order Details</h1>
          <p>Review your order information and delivery details.</p>
        </div>

        <Link to="/profile" className="back-link">
          ← Back to My Account
        </Link>
      </div>

      {/* Order Overview */}
      <section className="order-detail-card">

        <div className="order-detail-header">
          <div>
            <span>Order ID</span>
            <h2>{order.orderId}</h2>
          </div>

          <span className="order-status">
            {order.status}
          </span>
        </div>

        <p className="order-date">
          Ordered on: {formatDate(order.createdAt)}
        </p>

      </section>

      {/* Order Tracking */}
      <section className="order-detail-card">

        <h2>Order Tracking</h2>

        <div className="order-tracking">

          {steps.map((step, index) => (
            <div
              className={`tracking-step ${
                currentStep >= index ? 'completed' : ''
              }`}
              key={step}
            >
              <div className="tracking-circle">
                {currentStep >= index ? '✓' : index + 1}
              </div>

              <span>{step}</span>
            </div>
          ))}

        </div>

        {currentStep === -1 && (
          <p className="tracking-note">
            Your order status is currently {order.status}.
          </p>
        )}

      </section>

      {/* Ordered Products */}
      <section className="order-detail-card">

        <h2>Ordered Products</h2>

        <div className="order-detail-products">

          {order.items.map((item, index) => (
            <div
              className="order-detail-product"
              key={`${item.id}-${index}`}
            >
              <img
                src={item.thumbnail}
                alt={item.title}
              />

              <div className="order-product-info">
                <h3>{item.title}</h3>
                <p>Quantity: {item.quantity}</p>
                <p>Unit Price: ${item.price.toFixed(2)}</p>
              </div>

              <strong>
                ${(item.price * item.quantity).toFixed(2)}
              </strong>
            </div>
          ))}

        </div>

      </section>

      {/* Customer and Delivery Information */}
      <section className="order-detail-card">

        <h2>Delivery Information</h2>

        <div className="order-customer-info">

          <p>
            <strong>Name:</strong> {order.customer.fullName}
          </p>

          <p>
            <strong>Email:</strong> {order.customer.email}
          </p>

          <p>
            <strong>Phone:</strong> {order.customer.phone}
          </p>

          <p>
            <strong>Address:</strong> {order.customer.address}
          </p>

          <p>
            <strong>City:</strong> {order.customer.city}
          </p>

          <p>
            <strong>PIN Code:</strong> {order.customer.pincode}
          </p>

        </div>

      </section>

      {/* Payment Summary */}
      <section className="order-detail-card">

        <h2>Payment Summary</h2>

        <div className="order-payment-row">
          <span>Payment Method</span>
          <strong>{order.paymentMethod.toUpperCase()}</strong>
        </div>

        <div className="order-payment-row">
          <span>Subtotal</span>
          <span>${order.subtotal.toFixed(2)}</span>
        </div>

        <div className="order-payment-row">
          <span>Shipping</span>
          <span>Free</span>
        </div>

        <div className="order-payment-total">
          <strong>Total Amount</strong>
          <strong>${order.total.toFixed(2)}</strong>
        </div>

        <p className="order-demo-note">
          This is a demonstration order. No real payment was processed.
        </p>

      </section>

    </div>
  )
}

export default OrderDetails
