import { useState, useEffect, useRef } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import {
  ShoppingBag,
  ShoppingCart,
  Heart,
  Search,
  ChevronDown,
  Menu,
  X,
  Sun,
  Moon,
} from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import { useTheme } from '../context/ThemeContext'
import { fetchCategories } from '../services/api'
import { formatCategoryLabel } from '../utils/formatCurrency'

/**
 * Persistent top navigation bar with live cart/wishlist badges,
 * dynamic categories dropdown, search access, theme toggle, and mobile drawer.
 */
export default function Navbar() {
  const { totalQuantity } = useCart()
  const { wishlistCount } = useWishlist()
  const { isDark, toggleTheme } = useTheme()
  const navigate = useNavigate()

  const [categories, setCategories] = useState([])
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [navSearch, setNavSearch] = useState('')
  const dropdownRef = useRef(null)

  useEffect(() => {
    const controller = new AbortController()
    let isMounted = true

    fetchCategories(controller.signal)
      .then((data) => {
        if (isMounted) setCategories(data)
      })
      .catch(() => {
        // Categories dropdown gracefully falls back to All Products link
      })

    return () => {
      isMounted = false
      controller.abort()
    }
  }, [])

  useEffect(() => {
    function handleOutsideClick(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false)
      }
    }
    function handleEscape(event) {
      if (event.key === 'Escape') {
        setDropdownOpen(false)
        setMobileMenuOpen(false)
      }
    }

    document.addEventListener('mousedown', handleOutsideClick)
    document.addEventListener('keydown', handleEscape)
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [])

  function handleSearchSubmit(event) {
    event.preventDefault()
    const trimmed = navSearch.trim()
    setMobileMenuOpen(false)
    if (trimmed) {
      navigate(`/products?q=${encodeURIComponent(trimmed)}`)
    } else {
      navigate('/products')
    }
  }

  function handleCategoryNavigate(category) {
    setDropdownOpen(false)
    setMobileMenuOpen(false)
    if (category === 'all') {
      navigate('/products')
    } else {
      navigate(`/products?category=${encodeURIComponent(category)}`)
    }
  }

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand-logo" aria-label="ShopSphere Home">
          <span className="brand-mark" aria-hidden="true">
            <ShoppingBag size={19} />
          </span>
          <span>
            Shop<span className="brand-accent">Sphere</span>
          </span>
        </Link>

        <nav className="nav-links" aria-label="Main navigation">
          <NavLink
            to="/"
            end
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            Home
          </NavLink>
          <NavLink
            to="/products"
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            Shop
          </NavLink>

          <div className="nav-dropdown" ref={dropdownRef}>
            <button
              type="button"
              className="nav-link"
              onClick={() => setDropdownOpen((prev) => !prev)}
              aria-expanded={dropdownOpen}
              aria-haspopup="menu"
            >
              Categories
              <ChevronDown size={15} aria-hidden="true" />
            </button>

            {dropdownOpen && (
              <div className="nav-dropdown-menu" role="menu">
                <button
                  type="button"
                  role="menuitem"
                  className="nav-dropdown-item"
                  onClick={() => handleCategoryNavigate('all')}
                >
                  All Products
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    role="menuitem"
                    className="nav-dropdown-item"
                    onClick={() => handleCategoryNavigate(cat)}
                  >
                    {formatCategoryLabel(cat)}
                  </button>
                ))}
              </div>
            )}
          </div>
        </nav>

        <form className="nav-search-form" onSubmit={handleSearchSubmit} role="search">
          <label htmlFor="navbar-search-input" className="sr-only">
            Search catalog
          </label>
          <input
            id="navbar-search-input"
            type="search"
            className="nav-search-input"
            placeholder="Search products..."
            value={navSearch}
            onChange={(e) => setNavSearch(e.target.value)}
          />
          <button
            type="submit"
            className="nav-search-btn"
            aria-label="Submit search"
          >
            <Search size={16} aria-hidden="true" />
          </button>
        </form>

        <div className="nav-actions">
          <button
            type="button"
            className="icon-btn"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {isDark ? (
              <Sun size={19} aria-hidden="true" />
            ) : (
              <Moon size={19} aria-hidden="true" />
            )}
          </button>

          <Link
            to="/wishlist"
            className="icon-btn"
            aria-label={`Wishlist with ${wishlistCount} items`}
          >
            <Heart size={19} aria-hidden="true" />
            {wishlistCount > 0 && (
              <span className="badge-count">{wishlistCount}</span>
            )}
          </Link>

          <Link
            to="/cart"
            className="icon-btn"
            aria-label={`Shopping cart with ${totalQuantity} items`}
          >
            <ShoppingCart size={19} aria-hidden="true" />
            {totalQuantity > 0 && (
              <span className="badge-count">{totalQuantity}</span>
            )}
          </Link>

          <button
            type="button"
            className="icon-btn mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open mobile menu"
            aria-expanded={mobileMenuOpen}
          >
            <Menu size={20} aria-hidden="true" />
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          className="drawer-backdrop"
          onClick={() => setMobileMenuOpen(false)}
          role="presentation"
        >
          <aside
            className="mobile-drawer"
            aria-label="Mobile navigation"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mobile-drawer-header">
              <span className="brand-logo" style={{ fontSize: '1.1rem' }}>
                Shop<span className="brand-accent">Sphere</span>
              </span>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close mobile menu"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <form onSubmit={handleSearchSubmit} role="search">
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <input
                  type="search"
                  className="form-input"
                  placeholder="Search products..."
                  value={navSearch}
                  onChange={(e) => setNavSearch(e.target.value)}
                  aria-label="Search products on mobile"
                />
                <button type="submit" className="btn btn-primary btn-sm" aria-label="Go">
                  <Search size={16} aria-hidden="true" />
                </button>
              </div>
            </form>

            <div className="mobile-drawer-links">
              <span className="mobile-drawer-section-title">Navigation</span>
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  `mobile-drawer-link ${isActive ? 'active' : ''}`
                }
                onClick={() => setMobileMenuOpen(false)}
              >
                Home
              </NavLink>
              <NavLink
                to="/products"
                className={({ isActive }) =>
                  `mobile-drawer-link ${isActive ? 'active' : ''}`
                }
                onClick={() => setMobileMenuOpen(false)}
              >
                Shop All Products
              </NavLink>
              <NavLink
                to="/wishlist"
                className={({ isActive }) =>
                  `mobile-drawer-link ${isActive ? 'active' : ''}`
                }
                onClick={() => setMobileMenuOpen(false)}
              >
                <span>Wishlist</span>
                <span>{wishlistCount}</span>
              </NavLink>
              <NavLink
                to="/cart"
                className={({ isActive }) =>
                  `mobile-drawer-link ${isActive ? 'active' : ''}`
                }
                onClick={() => setMobileMenuOpen(false)}
              >
                <span>Shopping Cart</span>
                <span>{totalQuantity}</span>
              </NavLink>
            </div>

            <div className="mobile-drawer-links">
              <span className="mobile-drawer-section-title">Categories</span>
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className="mobile-drawer-link"
                  style={{ border: 'none', background: 'transparent', textAlign: 'left' }}
                  onClick={() => handleCategoryNavigate(cat)}
                >
                  {formatCategoryLabel(cat)}
                </button>
              ))}
            </div>
          </aside>
        </div>
      )}
    </header>
  )
}
