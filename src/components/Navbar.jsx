
import { useState } from 'react'

function Navbar() {
  const [showProfile, setShowProfile] = useState(false)

  return (
    <nav className="navbar">

      <div className="logo">
        Del<span>X</span>
      </div>

      <div className="nav-links">
        <a href="/">Home</a>
        <a href="/#products">Products</a>
        <a href="/#about">About</a>
      </div>

      <div className="nav-actions">

        <div className="cart">
          🛒 Cart
        </div>

        <div className="profile-container">

          <button
            className="profile-button"
            onClick={() => setShowProfile(!showProfile)}
            aria-label="Open profile menu"
            aria-expanded={showProfile}
          >
            <span>👤</span>
          </button>

          {showProfile && (
            <div className="profile-dropdown">
              <h3>Welcome to DelX</h3>

              <a href="/#about">About DelX</a>
              <a href="mailto:support@delx.com">Contact Information</a>
              <a href="mailto:support@delx.com">Help & Support</a>
            </div>
          )}

        </div>

      </div>

    </nav>
  )
}

export default Navbar
