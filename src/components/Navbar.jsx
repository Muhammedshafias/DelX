
import { Link } from 'react-router-dom'
import { useShortlist } from '../context/ShortlistContext'
import { useCart } from '../context/CartContext'

function Navbar() {
  const { shortlist } = useShortlist()
  const { cartCount } = useCart()

  const scrollToSection = (event, sectionId) => {
    if (window.location.pathname === '/') {
      event.preventDefault()

      document.getElementById(sectionId)?.scrollIntoView({
        behavior: 'smooth'
      })
    }
  }

  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        Del<span>X</span>
      </Link>

      <div className="nav-links">
        <Link to="/">Home</Link>

        <a
          href="/#products"
          onClick={(e) => scrollToSection(e, 'products')}
        >
          Products
        </a>

        <a
          href="/#about"
          onClick={(e) => scrollToSection(e, 'about')}
        >
          About
        </a>

        <Link to="/login">Login</Link>
      </div>

      <div className="nav-actions">
        <Link to="/wishlist" className="cart">
          ❤️ Wishlist ({shortlist.length})
        </Link>

        <Link to="/cart" className="cart">
          🛒 Cart ({cartCount})
        </Link>

        <Link
          to="/profile"
          className="profile-button"
          aria-label="My Account"
        >
          👤
        </Link>
      </div>
    </nav>
  )
}

export default Navbar
