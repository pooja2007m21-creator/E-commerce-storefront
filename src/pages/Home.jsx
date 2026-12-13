import { useState, useMemo, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ShieldCheck,
  SearchCheck,
  ShoppingCart,
  Smartphone,
  Sparkles,
  Laptop,
  Gem,
  Shirt,
  Tag,
  CheckCircle2,
} from 'lucide-react'
import { useProducts } from '../hooks/useProducts'
import { useRecentlyViewed } from '../hooks/useRecentlyViewed'
import { fetchLimitedProducts } from '../services/api'
import ProductGrid from '../components/ProductGrid'
import LoadingSpinner from '../components/LoadingSpinner'
import ErrorMessage from '../components/ErrorMessage'
import { formatCurrency, formatCategoryLabel } from '../utils/formatCurrency'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function getCategoryIcon(category) {
  const lower = category.toLowerCase()
  if (lower.includes('electronic')) return <Laptop size={22} aria-hidden="true" />
  if (lower.includes('jewel')) return <Gem size={22} aria-hidden="true" />
  if (lower.includes('clothing')) return <Shirt size={22} aria-hidden="true" />
  return <Tag size={22} aria-hidden="true" />
}

/**
 * Storefront landing page featuring hero showcase, dynamic categories,
 * featured products, promotional collections, value propositions, and newsletter UI.
 */
export default function Home() {
  const { products, categories, loading, categoriesLoading, error, refetch } =
    useProducts('all')
  const { recentItems } = useRecentlyViewed()

  const [heroShowcaseProducts, setHeroShowcaseProducts] = useState([])
  const [heroLoading, setHeroLoading] = useState(true)
  const [newsletterEmail, setNewsletterEmail] = useState('')
  const [newsletterError, setNewsletterError] = useState('')
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false)

  useEffect(() => {
    const controller = new AbortController()
    let isMounted = true

    fetchLimitedProducts(4, 'desc', controller.signal)
      .then((items) => {
        if (isMounted) setHeroShowcaseProducts(items)
      })
      .catch(() => {
        if (isMounted) setHeroShowcaseProducts([])
      })
      .finally(() => {
        if (isMounted) setHeroLoading(false)
      })

    return () => {
      isMounted = false
      controller.abort()
    }
  }, [])

  const featuredProducts = useMemo(() => {
    return [...products]
      .sort((a, b) => (b.rating?.rate ?? 0) - (a.rating?.rate ?? 0))
      .slice(0, 4)
  }, [products])

  function handleNewsletterSubmit(event) {
    event.preventDefault()
    const trimmed = newsletterEmail.trim()
    if (!trimmed) {
      setNewsletterError('Please enter your email address.')
      setNewsletterSubscribed(false)
      return
    }
    if (!EMAIL_REGEX.test(trimmed)) {
      setNewsletterError('Please enter a valid email address (e.g., aarav@example.in).')
      setNewsletterSubscribed(false)
      return
    }
    setNewsletterError('')
    setNewsletterSubscribed(true)
    setNewsletterEmail('')
  }

  return (
    <>
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container hero-grid">
          <div>
            <span className="hero-pill">
              <Sparkles size={15} aria-hidden="true" />
              Live Catalog in INR (₹) &bull; Free Delivery ₹999+
            </span>
            <h1 className="hero-title">
              Thoughtful Essentials for Everyday Living.
            </h1>
            <p className="hero-subtitle">
              Discover electronics, jewelry, and modern apparel with Indian Rupee (₹) pricing, instant search, and persistent cart management powered by the Fake Store API.
            </p>
            <div className="hero-actions">
              <Link to="/products" className="btn btn-lg hero-btn-primary">
                Shop Now
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <a href="#categories" className="btn btn-lg btn-outline hero-btn-secondary">
                Explore Categories
              </a>
            </div>
          </div>

          <div className="hero-showcase" aria-label="Live catalog preview">
            {heroLoading ? (
              <div style={{ padding: '3rem 1rem', textAlign: 'center', color: '#ffffff' }}>
                Loading live catalog preview...
              </div>
            ) : heroShowcaseProducts.length === 0 ? (
              <div style={{ padding: '2rem 1rem', textAlign: 'center', color: '#fde68a' }}>
                Live preview unavailable right now. Browse the shop or retry below.
              </div>
            ) : (
              <div className="hero-showcase-grid">
                {heroShowcaseProducts.map((item) => (
                  <Link
                    key={item.id}
                    to={`/product/${item.id}`}
                    className="hero-showcase-card"
                  >
                    <div className="hero-showcase-img">
                      <img src={item.image} alt={item.title} />
                    </div>
                    <span className="hero-showcase-title">{item.title}</span>
                    <span className="hero-showcase-price">
                      {formatCurrency(item.price)}
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section id="categories" className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-eyebrow">Browse by Department</span>
              <h2 className="section-title">Shop by Category</h2>
              <p className="section-subtitle">
                Categories are fetched dynamically from the API. Select any collection to filter the catalog.
              </p>
            </div>
            <Link to="/products" className="btn btn-outline btn-sm">
              View All Products
            </Link>
          </div>

          {categoriesLoading && categories.length === 0 ? (
            <LoadingSpinner message="Fetching categories..." />
          ) : categories.length === 0 ? (
            <p style={{ color: 'var(--color-text-muted)' }}>
              Categories could not be loaded right now.{' '}
              <Link to="/products" style={{ color: 'var(--color-secondary)', fontWeight: 600 }}>
                Open full catalog
              </Link>
              .
            </p>
          ) : (
            <div className="category-grid">
              {categories.map((category) => (
                <Link
                  key={category}
                  to={`/products?category=${encodeURIComponent(category)}`}
                  className="category-card"
                >
                  <div className="category-icon-box">{getCategoryIcon(category)}</div>
                  <h3 className="category-card-title">
                    {formatCategoryLabel(category)}
                  </h3>
                  <span className="category-card-link">
                    Explore collection
                    <ArrowRight size={15} aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Featured Products */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-eyebrow">Community Favorites</span>
              <h2 className="section-title">Featured Top-Rated Products</h2>
              <p className="section-subtitle">
                Selected from the live API catalog based on customer rating scores.
              </p>
            </div>
            <Link to="/products" className="btn btn-primary btn-sm">
              Browse Full Catalog
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          {loading ? (
            <LoadingSpinner message="Loading featured products..." />
          ) : error ? (
            <ErrorMessage
              title="Could not load products"
              message={error}
              onRetry={refetch}
            />
          ) : (
            <ProductGrid products={featuredProducts} />
          )}
        </div>
      </section>

      {/* Promotional Collections Section */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="promo-grid">
            <div className="promo-card promo-card-primary">
              <div>
                <span className="promo-badge">Curated Showcase</span>
                <h3 style={{ fontSize: '1.6rem', marginTop: '0.75rem', marginBottom: '0.5rem' }}>
                  {categories[0]
                    ? `Spotlight: ${formatCategoryLabel(categories[0])}`
                    : 'Featured Department Spotlight'}
                </h3>
                <p style={{ opacity: 0.9 }}>
                  Explore live catalog selections directly from our dynamic API-powered department collection.
                </p>
              </div>
              <div>
                <Link
                  to={
                    categories[0]
                      ? `/products?category=${encodeURIComponent(categories[0])}`
                      : '/products'
                  }
                  className="btn hero-btn-primary"
                >
                  {categories[0]
                    ? `Browse ${formatCategoryLabel(categories[0])}`
                    : 'Browse Collection'}
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="promo-card promo-card-secondary">
              <div>
                <span className="promo-badge">Seasonal Edit</span>
                <h3 style={{ fontSize: '1.6rem', marginTop: '0.75rem', marginBottom: '0.5rem' }}>
                  Apparel &amp; Fine Accessories
                </h3>
                <p style={{ color: 'var(--color-text-muted)' }}>
                  Discover curated wardrobe staples and jewelry pieces with instant wishlist saving and live cart updates.
                </p>
              </div>
              <div>
                <Link to="/products?sort=rating-desc" className="btn btn-navy">
                  Explore Top Rated
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Recently Viewed (if user has browsed product details) */}
      {recentItems.length > 0 && (
        <section className="section" style={{ paddingTop: 0 }}>
          <div className="container">
            <div className="section-header">
              <div>
                <span className="section-eyebrow">Pick Up Where You Left Off</span>
                <h2 className="section-title">Recently Viewed</h2>
              </div>
            </div>
            <ProductGrid products={recentItems.slice(0, 4)} />
          </div>
        </section>
      )}

      {/* Why Shop With Us */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-eyebrow">Built for Clarity</span>
              <h2 className="section-title">Why Shop With ShopSphere</h2>
            </div>
          </div>

          <div className="trust-grid">
            <div className="trust-card">
              <div className="trust-icon">
                <ShieldCheck size={22} aria-hidden="true" />
              </div>
              <h3 style={{ fontSize: '1.05rem' }}>Transparent Frontend Flow</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>
                Validated forms, clear order summaries, and honest demonstration labels with zero hidden steps.
              </p>
            </div>

            <div className="trust-card">
              <div className="trust-icon">
                <SearchCheck size={22} aria-hidden="true" />
              </div>
              <h3 style={{ fontSize: '1.05rem' }}>Easy Product Discovery</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>
                Instant title search, category filtering, price bounds, rating filters, and sorting controls.
              </p>
            </div>

            <div className="trust-card">
              <div className="trust-icon">
                <ShoppingCart size={22} aria-hidden="true" />
              </div>
              <h3 style={{ fontSize: '1.05rem' }}>Persistent Cart &amp; Wishlist</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>
                Your cart items, quantities, and saved wishlist items stay preserved across page reloads via localStorage.
              </p>
            </div>

            <div className="trust-card">
              <div className="trust-icon">
                <Smartphone size={22} aria-hidden="true" />
              </div>
              <h3 style={{ fontSize: '1.05rem' }}>Responsive Everywhere</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>
                Crafted for mobile phones, tablets, laptops, and wide desktop displays with light and dark themes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter UI */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="newsletter-box">
            <div>
              <span className="section-eyebrow">Stay Updated</span>
              <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>
                Join the ShopSphere Mailing List
              </h2>
              <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem' }}>
                Receive storefront announcements and new collection highlights.
              </p>
            </div>

            <form className="newsletter-form" onSubmit={handleNewsletterSubmit} noValidate>
              <div className="newsletter-input-row">
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  className={`newsletter-input ${newsletterError ? 'input-error' : ''}`}
                  placeholder="Enter your email address"
                  value={newsletterEmail}
                  onChange={(e) => {
                    setNewsletterEmail(e.target.value)
                    if (newsletterError) setNewsletterError('')
                    if (newsletterSubscribed) setNewsletterSubscribed(false)
                  }}
                />
                <button type="submit" className="btn btn-primary">
                  Subscribe
                </button>
              </div>

              {newsletterError && (
                <span className="field-error" role="alert">
                  {newsletterError}
                </span>
              )}

              {newsletterSubscribed && (
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    color: 'var(--color-success)',
                    fontSize: '0.9rem',
                    fontWeight: 600,
                  }}
                  role="status"
                >
                  <CheckCircle2 size={17} aria-hidden="true" />
                  <span>
                    Email validated! Note: This newsletter subscription is a frontend academic demonstration only.
                  </span>
                </div>
              )}

              <p className="newsletter-note">
                Frontend demonstration only — emails are validated client-side and not sent to an external mailing server.
              </p>
            </form>
          </div>
        </div>
      </section>
    </>
  )
}
