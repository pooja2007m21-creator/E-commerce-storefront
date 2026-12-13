import { Link } from 'react-router-dom'
import { ShoppingBag } from 'lucide-react'
import { useCart } from '../context/CartContext'

/**
 * Guards the checkout route when the shopping cart is empty,
 * displaying a clear call-to-action to return to shopping.
 */
export default function ProtectedCheckout({ children }) {
  const { cartItems } = useCart()

  if (cartItems.length === 0) {
    return (
      <section className="section">
        <div className="container">
          <div className="state-box">
            <ShoppingBag
              size={48}
              color="var(--color-text-muted)"
              aria-hidden="true"
            />
            <div>
              <h1 style={{ fontSize: '1.5rem', marginBottom: '0.4rem' }}>
                Your cart is empty
              </h1>
              <p style={{ color: 'var(--color-text-muted)' }}>
                Add at least one product to your shopping cart before proceeding to checkout.
              </p>
            </div>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', justifyContent: 'center' }}>
              <Link to="/products" className="btn btn-primary">
                Browse Products
              </Link>
              <Link to="/wishlist" className="btn btn-outline">
                View Wishlist
              </Link>
            </div>
          </div>
        </div>
      </section>
    )
  }

  return children
}
