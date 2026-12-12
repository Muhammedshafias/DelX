
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useShortlist } from '../context/ShortlistContext'
import { useCart } from '../context/CartContext'

function Profile() {
  const { shortlist } = useShortlist()
  const { cartCount } = useCart()

  // Load saved orders from LocalStorage
  const [orders] = useState(() => {
    try {
      const savedOrders = localStorage.getItem('delx-orders')
      const parsedOrders = savedOrders
        ? JSON.parse(savedOrders)
        : []

      return Array.isArray(parsedOrders) ? parsedOrders : []
    } catch (error) {
      console.error('Unable to load orders:', error)
      return []
    }
  })

  // Format order date
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    })
  }

  return (
    <div className="profile-page">

      <div className="profile-heading">
        <h1>My Account</h1>
        <p>Manage your DelX account and shopping activity.</p>
      </div>

      <div className="profile-layout">

        {/* Profile Overview */}
        <div className="profile-card">
          <div className="profile-avatar">👤</div>
          <h2>Guest User</h2>
          <p>Welcome to DelX!</p>
          <span className="guest-badge">Guest Account</span>
        </div>

        {/* Account Information */}
        <div className="account-content">

          <section className="account-section">
            <h2>Account Overview</h2>

            <p>
              Explore products and manage your shopping
              activity from one place.
            </p>

            <div className="account-stats">

              <div className="account-stat">
                <span>❤️</span>
                <h3>{shortlist.length}</h3>
                <p>Wishlist Products</p>
                <Link to="/wishlist">View Wishlist</Link>
              </div>

              <div className="account-stat">
                <span>🛒</span>
                <h3>{cartCount}</h3>
                <p>Cart Items</p>
                <Link to="/cart">View Cart</Link>
              </div>

              <div className="account-stat">
                <span>📦</span>
                <h3>{orders.length}</h3>
                <p>Total Orders</p>
              </div>

            </div>
          </section>

          {/* Personal Information */}
          <section className="account-section">
            <h2>Personal Information</h2>

            <div className="account-info">
              <p><strong>Account Type:</strong> Guest</p>
              <p><strong>Name:</strong> Not provided</p>
              <p><strong>Email:</strong> Not provided</p>
              <p><strong>Phone:</strong> Not provided</p>
            </div>
          </section>

          {/* Order History */}
          <section className="account-section">

            <h2>Order History</h2>

            {orders.length === 0 ? (

              <div className="account-empty">
                <span>📦</span>
                <h3>No orders yet</h3>
                <p>Your completed orders will appear here.</p>

                <Link to="/" className="details-button">
                  Start Shopping
                </Link>
              </div>

            ) : (

              <div className="profile-orders">

                {orders.slice().reverse().map((order) => (

                  <div className="profile-order-card" key={order.orderId}>

                    <div className="profile-order-header">
                      <div>
                        <h3>{order.orderId}</h3>
                        <p>
                          Ordered on {formatDate(order.createdAt)}
                        </p>
                      </div>

                      <span className="order-status">
                        {order.status}
                      </span>
                    </div>

                    <div className="profile-order-products">

                      {order.items.map((item, index) => (
                        <div
                          className="profile-order-product"
                          key={`${item.id}-${index}`}
                        >
                          <img
                            src={item.thumbnail}
                            alt={item.title}
                          />

                          <div>
                            <h4>{item.title}</h4>
                            <p>Quantity: {item.quantity}</p>
                            <strong>
                              ${(item.price * item.quantity).toFixed(2)}
                            </strong>
                          </div>
                        </div>
                      ))}

                    </div>

                    <div className="profile-order-footer">

                      <div>
                        <span>Total Amount</span>
                        <strong>${order.total.toFixed(2)}</strong>
                      </div>

                      <Link
                        to={`/orders/${order.orderId}`}
                        className="details-button"
                      >
                        View Order Details
                      </Link>

                    </div>

                  </div>

                ))}

              </div>

            )}

          </section>

          {/* Account Settings */}
          <section className="account-section">
            <h2>Account Settings</h2>

            <p>
              Account registration and profile editing
              are not available yet.
            </p>
          </section>

        </div>
      </div>
    </div>
  )
}

export default Profile
