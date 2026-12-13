import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Heart, ShoppingCart, Star, Eye } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import { useToast } from '../context/ToastContext'
import { formatCurrency, formatCategoryLabel } from '../utils/formatCurrency'

const FALLBACK_IMAGE =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300' viewBox='0 0 300 300'><rect width='300' height='300' fill='%23f1f5f9'/><text x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%2364748b' font-family='sans-serif' font-size='16'>Image Unavailable</text></svg>"

/**
 * Reusable product card displaying API product details, rating,
 * wishlist toggle, View Details link, and Add to Cart action.
 */
export default function ProductCard({ product }) {
  const { addToCart } = useCart()
  const { isInWishlist, toggleWishlist } = useWishlist()
  const { showToast } = useToast()
  const [imgSrc, setImgSrc] = useState(product.image || FALLBACK_IMAGE)

  const wishlisted = isInWishlist(product.id)
  const ratingRate = product.rating?.rate ?? 0
  const ratingCount = product.rating?.count ?? 0

  function handleAddToCart() {
    addToCart(product, 1)
    showToast(`Added "${product.title.slice(0, 32)}..." to cart`, 'success')
  }

  function handleToggleWishlist() {
    const added = toggleWishlist(product)
    showToast(
      added ? 'Saved to your wishlist' : 'Removed from wishlist',
      'info'
    )
  }

  return (
    <article className="product-card">
      <div className="product-card-media">
        <Link
          to={`/product/${product.id}`}
          aria-label={`View details for ${product.title}`}
          style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <img
            src={imgSrc}
            alt={product.title}
            loading="lazy"
            onError={() => setImgSrc(FALLBACK_IMAGE)}
          />
        </Link>

        <button
          type="button"
          className={`wishlist-float-btn ${wishlisted ? 'active' : ''}`}
          onClick={handleToggleWishlist}
          aria-label={
            wishlisted
              ? `Remove ${product.title} from wishlist`
              : `Add ${product.title} to wishlist`
          }
          aria-pressed={wishlisted}
        >
          <Heart
            size={18}
            fill={wishlisted ? 'currentColor' : 'none'}
            aria-hidden="true"
          />
        </button>
      </div>

      <div className="product-card-body">
        <span className="product-category-pill">
          {formatCategoryLabel(product.category)}
        </span>

        <Link to={`/product/${product.id}`} className="product-card-title">
          {product.title}
        </Link>

        <div className="product-rating-row" aria-label={`Rated ${ratingRate} out of 5 from ${ratingCount} reviews`}>
          <span className="star-rating">
            <Star size={15} fill="currentColor" aria-hidden="true" />
            <span>{ratingRate.toFixed(1)}</span>
          </span>
          <span>({ratingCount} reviews)</span>
        </div>

        <div className="product-card-price">{formatCurrency(product.price)}</div>

        <div className="product-card-actions">
          <Link to={`/product/${product.id}`} className="btn btn-outline btn-sm">
            <Eye size={15} aria-hidden="true" />
            Details
          </Link>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={handleAddToCart}
          >
            <ShoppingCart size={15} aria-hidden="true" />
            Add
          </button>
        </div>
      </div>
    </article>
  )
}
