import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import {
  ArrowLeft,
  Heart,
  ShoppingCart,
  Star,
  CheckCircle2,
} from 'lucide-react'
import { useProductDetails } from '../hooks/useProductDetails'
import { useRecentlyViewed } from '../hooks/useRecentlyViewed'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import { useToast } from '../context/ToastContext'
import QuantitySelector from '../components/QuantitySelector'
import ProductGrid from '../components/ProductGrid'
import LoadingSpinner from '../components/LoadingSpinner'
import ErrorMessage from '../components/ErrorMessage'
import { formatCurrency, formatCategoryLabel } from '../utils/formatCurrency'
import { MAX_CART_QUANTITY } from '../utils/cartHelpers'

const FALLBACK_IMAGE =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='400' height='400' viewBox='0 0 400 400'><rect width='400' height='400' fill='%23f1f5f9'/><text x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%2364748b' font-family='sans-serif' font-size='18'>Image Unavailable</text></svg>"

/**
 * Product Details page fetching GET /products/:id and related category items.
 * Handles invalid IDs, quantity selection, cart/wishlist updates, and recently viewed tracking.
 */
export default function ProductDetails() {
  const { id } = useParams()
  const { product, relatedProducts, loading, error, refetch } =
    useProductDetails(id)
  const { recentItems, addRecentlyViewed } = useRecentlyViewed()
  const { addToCart } = useCart()
  const { isInWishlist, toggleWishlist } = useWishlist()
  const { showToast } = useToast()

  const [quantity, setQuantity] = useState(1)
  const [imgSrc, setImgSrc] = useState(FALLBACK_IMAGE)

  useEffect(() => {
    setQuantity(1)
  }, [id])

  useEffect(() => {
    if (product) {
      setImgSrc(product.image || FALLBACK_IMAGE)
      addRecentlyViewed(product)
    }
  }, [product, addRecentlyViewed])

  if (loading) {
    return (
      <section className="section">
        <div className="container">
          <LoadingSpinner message="Loading product details..." />
        </div>
      </section>
    )
  }

  if (error || !product) {
    return (
      <section className="section">
        <div className="container">
          <ErrorMessage
            title="Product Not Found"
            message={
              error ||
              'We could not find a product matching this ID in the catalog.'
            }
            onRetry={refetch}
            actionNode={
              <Link to="/products" className="btn btn-outline">
                <ArrowLeft size={16} aria-hidden="true" />
                Back to Shop
              </Link>
            }
          />
        </div>
      </section>
    )
  }

  const wishlisted = isInWishlist(product.id)
  const ratingRate = product.rating?.rate ?? 0
  const ratingCount = product.rating?.count ?? 0
  const otherRecent = recentItems
    .filter((item) => item.id !== product.id)
    .slice(0, 4)

  function handleAddToCart() {
    addToCart(product, quantity)
    showToast(
      `Added ${quantity} × "${product.title.slice(0, 28)}..." to cart`,
      'success'
    )
  }

  function handleWishlistToggle() {
    const added = toggleWishlist(product)
    showToast(
      added ? 'Added to your wishlist' : 'Removed from wishlist',
      'info'
    )
  }

  return (
    <section className="section">
      <div className="container">
        <div style={{ marginBottom: '1.5rem' }}>
          <Link to="/products" className="btn btn-outline btn-sm">
            <ArrowLeft size={16} aria-hidden="true" />
            Back to Shop
          </Link>
        </div>

        <div className="details-card">
          <div className="details-image-box">
            <img
              src={imgSrc}
              alt={product.title}
              onError={() => setImgSrc(FALLBACK_IMAGE)}
            />
          </div>

          <div className="details-info">
            <Link
              to={`/products?category=${encodeURIComponent(product.category)}`}
              className="product-category-pill"
            >
              {formatCategoryLabel(product.category)}
            </Link>

            <h1 className="details-title">{product.title}</h1>

            <div className="product-rating-row" style={{ fontSize: '0.95rem' }}>
              <span className="star-rating">
                <Star size={17} fill="currentColor" aria-hidden="true" />
                <span>{ratingRate.toFixed(1)}</span>
              </span>
              <span>({ratingCount} customer ratings)</span>
            </div>

            <div className="details-price">{formatCurrency(product.price)}</div>

            <p className="details-description">{product.description}</p>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                color: 'var(--color-success)',
                fontSize: '0.9rem',
                fontWeight: 600,
              }}
            >
              <CheckCircle2 size={17} aria-hidden="true" />
              <span>Available in live Fake Store API catalog</span>
            </div>

            <div className="details-purchase-row">
              <QuantitySelector
                quantity={quantity}
                onDecrease={() => setQuantity((q) => Math.max(1, q - 1))}
                onIncrease={() =>
                  setQuantity((q) => Math.min(MAX_CART_QUANTITY, q + 1))
                }
                itemLabel={product.title}
              />

              <button
                type="button"
                className="btn btn-primary btn-lg"
                onClick={handleAddToCart}
              >
                <ShoppingCart size={18} aria-hidden="true" />
                Add to Cart
              </button>

              <button
                type="button"
                className="btn btn-outline btn-lg"
                onClick={handleWishlistToggle}
                aria-pressed={wishlisted}
              >
                <Heart
                  size={18}
                  fill={wishlisted ? '#dc2626' : 'none'}
                  color={wishlisted ? '#dc2626' : 'currentColor'}
                  aria-hidden="true"
                />
                {wishlisted ? 'Wishlisted' : 'Add to Wishlist'}
              </button>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div style={{ marginTop: '4rem' }}>
            <div className="section-header">
              <div>
                <span className="section-eyebrow">Similar Items</span>
                <h2 className="section-title">
                  Related in {formatCategoryLabel(product.category)}
                </h2>
              </div>
              <Link
                to={`/products?category=${encodeURIComponent(product.category)}`}
                className="btn btn-outline btn-sm"
              >
                View Category
              </Link>
            </div>
            <ProductGrid products={relatedProducts} />
          </div>
        )}

        {/* Recently Viewed */}
        {otherRecent.length > 0 && (
          <div style={{ marginTop: '4rem' }}>
            <div className="section-header">
              <div>
                <span className="section-eyebrow">History</span>
                <h2 className="section-title">Recently Viewed Products</h2>
              </div>
            </div>
            <ProductGrid products={otherRecent} />
          </div>
        )}
      </div>
    </section>
  )
}
