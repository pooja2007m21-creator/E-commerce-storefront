import { useMemo } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { CheckCircle2, ArrowRight, ShoppingBag } from 'lucide-react'
import { formatCurrency } from '../utils/formatCurrency'
import { calculateItemSubtotal } from '../utils/cartHelpers'

/**
 * Order confirmation page shown after a successful simulated checkout.
 */
export default function OrderSuccess() {
  const location = useLocation()

  const order = useMemo(() => {
    if (location.state?.order) {
      return location.state.order
    }
    try {
      const saved = window.sessionStorage.getItem('shopsphere_last_order')
      return saved ? JSON.parse(saved) : null
    } catch {
      return null
    }
  }, [location.state])

  if (!order) {
    return (
      <section className="section">
        <div className="container">
          <div className="state-box">
            <ShoppingBag
              size={48}
              color="var(--color-secondary)"
              aria-hidden="true"
            />
            <div>
              <h1 style={{ fontSize: '1.5rem', marginBottom: '0.4rem' }}>
                No Recent Order Found
              </h1>
              <p style={{ color: 'var(--color-text-muted)' }}>
                Place a simulated order from your cart to view an order confirmation summary.
              </p>
            </div>
            <Link to="/products" className="btn btn-primary">
              Browse Products
            </Link>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="section">
      <div className="container" style={{ maxWidth: '820px' }}>
        <div className="summary-card" style={{ padding: '2rem' }}>
          <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
            <CheckCircle2
              size={56}
              color="var(--color-success)"
              style={{ marginInline: 'auto', marginBottom: '0.75rem' }}
              aria-hidden="true"
            />
            <span className="section-eyebrow">Simulated Order Confirmed</span>
            <h1 className="section-title" style={{ marginBottom: '0.5rem' }}>
              Thank you, {order.customer.fullName}!
            </h1>
            <p style={{ color: 'var(--color-text-muted)' }}>
              Order Reference: <strong>{order.orderId}</strong> &bull; Frontend Academic Demo
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '1rem',
              padding: '1rem',
              borderRadius: 'var(--radius-md)',
              backgroundColor: 'var(--color-surface-alt)',
            }}
          >
            <div>
              <h2 style={{ fontSize: '0.9rem', marginBottom: '0.35rem' }}>
                Shipping Destination
              </h2>
              <p style={{ fontSize: '0.88rem', color: 'var(--color-text-muted)' }}>
                {order.customer.address}
                <br />
                {order.customer.city}, {order.customer.state}{' '}
                {order.customer.postalCode}
                <br />
                {order.customer.email} &bull; {order.customer.phone}
              </p>
            </div>

            <div>
              <h2 style={{ fontSize: '0.9rem', marginBottom: '0.35rem' }}>
                Payment Method
              </h2>
              <p style={{ fontSize: '0.88rem', color: 'var(--color-text-muted)' }}>
                {order.paymentMethod}
                <br />
                No real charge was made.
              </p>
            </div>
          </div>

          <div>
            <h2 style={{ fontSize: '1.05rem', marginBottom: '0.75rem' }}>
              Items Ordered
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              {order.items.map((item) => (
                <div key={item.id} className="summary-row">
                  <span>
                    {item.title} × {item.quantity}
                  </span>
                  <strong>
                    {formatCurrency(
                      calculateItemSubtotal(item.price, item.quantity)
                    )}
                  </strong>
                </div>
              ))}
            </div>
          </div>

          <div className="summary-row summary-total">
            <span>Total Paid (Simulated)</span>
            <span>{formatCurrency(order.grandTotal)}</span>
          </div>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.75rem',
              justifyContent: 'center',
              marginTop: '0.5rem',
            }}
          >
            <Link to="/products" className="btn btn-primary">
              Continue Shopping
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <Link to="/" className="btn btn-outline">
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
