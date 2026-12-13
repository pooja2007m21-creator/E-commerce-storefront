import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ShoppingBag } from 'lucide-react'
import { fetchCategories } from '../services/api'
import { formatCategoryLabel } from '../utils/formatCurrency'

/**
 * Application footer with dynamic category links and academic project notice.
 */
export default function Footer() {
  const currentYear = new Date().getFullYear()
  const [categories, setCategories] = useState([])

  useEffect(() => {
    const controller = new AbortController()
    let isMounted = true

    fetchCategories(controller.signal)
      .then((data) => {
        if (isMounted) setCategories(data)
      })
      .catch(() => {
        if (isMounted) setCategories([])
      })

    return () => {
      isMounted = false
      controller.abort()
    }
  }, [])

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link
              to="/"
              className="brand-logo"
              style={{ color: '#ffffff', marginBottom: '0.75rem' }}
            >
              <span className="brand-mark" aria-hidden="true">
                <ShoppingBag size={18} />
              </span>
              <span>
                Shop<span style={{ color: '#60a5fa' }}>Sphere</span>
              </span>
            </Link>
            <p style={{ fontSize: '0.9rem', color: '#94a3b8', maxWidth: '34ch' }}>
              A modern React storefront built for Milestone Project 2 using the public Fake Store API.
            </p>
          </div>

          <div>
            <h3 className="footer-heading">Storefront</h3>
            <ul className="footer-links">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/products">All Products</Link>
              </li>
              <li>
                <Link to="/wishlist">Wishlist</Link>
              </li>
              <li>
                <Link to="/cart">Shopping Cart</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Categories</h3>
            <ul className="footer-links">
              {categories.length > 0 ? (
                categories.map((cat) => (
                  <li key={cat}>
                    <Link to={`/products?category=${encodeURIComponent(cat)}`}>
                      {formatCategoryLabel(cat)}
                    </Link>
                  </li>
                ))
              ) : (
                <li>
                  <Link to="/products">Explore Catalog</Link>
                </li>
              )}
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Academic Demo Notice</h3>
            <p style={{ fontSize: '0.86rem', color: '#94a3b8', lineHeight: 1.6 }}>
              API prices are converted from USD to Indian Rupees (₹) at an illustrative rate (1 USD = ₹83). Checkout, newsletter, and delivery estimates are frontend academic demonstrations only.
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <span>&copy; {currentYear} ShopSphere. React Milestone Project 2.</span>
          <span>Powered by Fake Store API (fakestoreapi.com)</span>
        </div>
      </div>
    </footer>
  )
}
