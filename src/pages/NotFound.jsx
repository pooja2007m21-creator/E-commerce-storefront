import { Link } from 'react-router-dom'
import { Compass, ArrowLeft } from 'lucide-react'

/**
 * Custom 404 Not Found page for unmatched routes.
 */
export default function NotFound() {
  return (
    <section className="section">
      <div className="container">
        <div className="state-box">
          <Compass size={56} color="var(--color-secondary)" aria-hidden="true" />
          <div>
            <span className="section-eyebrow">Error 404</span>
            <h1 className="section-title" style={{ marginBottom: '0.5rem' }}>
              Page Not Found
            </h1>
            <p style={{ color: 'var(--color-text-muted)', maxWidth: '46ch' }}>
              The page you requested does not exist or may have been moved. Return to the storefront or browse our product catalog.
            </p>
          </div>
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', justifyContent: 'center' }}>
            <Link to="/" className="btn btn-primary">
              <ArrowLeft size={16} aria-hidden="true" />
              Go to Home
            </Link>
            <Link to="/products" className="btn btn-outline">
              Browse Shop
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
