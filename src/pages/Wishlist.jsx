import { Link } from 'react-router-dom'
import { Heart, ShoppingCart, Trash2, ArrowRight, Star } from 'lucide-react'
import { useWishlist } from '../context/WishlistContext'
import { useCart } from '../context/CartContext'
import { useToast } from '../context/ToastContext'
import { formatCurrency, formatCategoryLabel } from '../utils/formatCurrency'

/**
 * Wishlist page displaying saved products with actions to move items
 * into the shopping cart or remove them from the wishlist.
 */
export default function Wishlist() {
  const { wishlistItems, removeFromWishlist, clearWishlist } = useWishlist()
  const { addToCart } = useCart()
  const { showToast } = useToast()

  function handleMoveToCart(item) {
    addToCart(item, 1)
    removeFromWishlist(item.id)
    showToast(`Moved "${item.title.slice(0, 28)}..." to cart`, 'success')
  }

  function handleRemove(item) {
    removeFromWishlist(item.id)
    showToast('Removed from wishlist', 'info')
  }

  if (wishlistItems.length === 0) {
    return (
      <section className="section">
        <div className="container">
          <div className="state-box">
            <Heart size={52} color="var(--color-text-muted)" aria-hidden="true" />
            <div>
              <h1 style={{ fontSize: '1.6rem', marginBottom: '0.45rem' }}>
                Your wishlist is empty
              </h1>
              <p style={{ color: 'var(--color-text-muted)', maxWidth: '46ch' }}>
                Tap the heart icon on any product card to save favorites here for quick access later.
              </p>
            </div>
            <Link to="/products" className="btn btn-primary btn-lg">
              Explore Products
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="section-eyebrow">Saved Items</span>
            <h1 className="section-title">My Wishlist</h1>
            <p className="section-subtitle">
              {wishlistItems.length} saved {wishlistItems.length === 1 ? 'product' : 'products'} stored locally in your browser.
            </p>
          </div>
          <button
            type="button"
            className="btn btn-danger-outline btn-sm"
            onClick={() => {
              clearWishlist()
              showToast('Wishlist cleared', 'info')
            }}
          >
            <Trash2 size={15} aria-hidden="true" />
            Clear Wishlist
          </button>
        </div>

        <div className="product-grid">
          {wishlistItems.map((item) => (
            <article key={item.id} className="product-card">
              <div className="product-card-media">
                <Link
                  to={`/product/${item.id}`}
                  style={{
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <img src={item.image} alt={item.title} />
                </Link>
              </div>

              <div className="product-card-body">
                <span className="product-category-pill">
                  {formatCategoryLabel(item.category)}
                </span>

                <Link to={`/product/${item.id}`} className="product-card-title">
                  {item.title}
                </Link>

                <div className="product-rating-row">
                  <span className="star-rating">
                    <Star size={15} fill="currentColor" aria-hidden="true" />
                    <span>{(item.rating?.rate ?? 0).toFixed(1)}</span>
                  </span>
                  <span>({item.rating?.count ?? 0} reviews)</span>
                </div>

                <div className="product-card-price">
                  {formatCurrency(item.price)}
                </div>

                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.5rem',
                    paddingTop: '0.5rem',
                  }}
                >
                  <button
                    type="button"
                    className="btn btn-primary btn-sm btn-block"
                    onClick={() => handleMoveToCart(item)}
                  >
                    <ShoppingCart size={15} aria-hidden="true" />
                    Move to Cart
                  </button>
                  <button
                    type="button"
                    className="btn btn-danger-outline btn-sm btn-block"
                    onClick={() => handleRemove(item)}
                  >
                    <Trash2 size={15} aria-hidden="true" />
                    Remove
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
