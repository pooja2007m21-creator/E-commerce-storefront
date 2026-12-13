import { Link } from 'react-router-dom'
import { ShoppingBag, Trash2, ArrowRight, Info } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useToast } from '../context/ToastContext'
import QuantitySelector from '../components/QuantitySelector'
import { formatCurrency, formatCategoryLabel } from '../utils/formatCurrency'
import {
  calculateItemSubtotal,
  FREE_SHIPPING_THRESHOLD,
} from '../utils/cartHelpers'

/**
 * Shopping Cart page displaying persisted items, quantity controls,
 * individual subtotals, illustrative shipping rules, and checkout navigation.
 */
export default function Cart() {
  const {
    cartItems,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart,
    subtotal,
    shipping,
    grandTotal,
    totalQuantity,
    uniqueItemCount,
  } = useCart()
  const { showToast } = useToast()

  function handleRemove(item) {
    removeFromCart(item.id)
    showToast(`Removed "${item.title.slice(0, 28)}..." from cart`, 'info')
  }

  function handleClearCart() {
    clearCart()
    showToast('Shopping cart cleared', 'info')
  }

  if (cartItems.length === 0) {
    return (
      <section className="section">
        <div className="container">
          <div className="state-box">
            <ShoppingBag
              size={54}
              color="var(--color-text-muted)"
              aria-hidden="true"
            />
            <div>
              <h1 style={{ fontSize: '1.6rem', marginBottom: '0.45rem' }}>
                Your shopping cart is empty
              </h1>
              <p style={{ color: 'var(--color-text-muted)', maxWidth: '46ch' }}>
                Looks like you have not added any items yet. Explore our live catalog to find electronics, apparel, and accessories.
              </p>
            </div>
            <Link to="/products" className="btn btn-primary btn-lg">
              Continue Shopping
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    )
  }

  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal)

  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="section-eyebrow">Your Bag</span>
            <h1 className="section-title">Shopping Cart</h1>
            <p className="section-subtitle">
              {uniqueItemCount} individual {uniqueItemCount === 1 ? 'item' : 'items'} ({totalQuantity} total {totalQuantity === 1 ? 'unit' : 'units'}) saved in your browser.
            </p>
          </div>
          <button
            type="button"
            className="btn btn-danger-outline btn-sm"
            onClick={handleClearCart}
          >
            <Trash2 size={15} aria-hidden="true" />
            Clear Cart
          </button>
        </div>

        <div className="cart-layout">
          <div className="cart-list">
            {cartItems.map((item) => {
              const itemSubtotal = calculateItemSubtotal(item.price, item.quantity)
              return (
                <article key={item.id} className="cart-item">
                  <Link to={`/product/${item.id}`} className="cart-item-img">
                    <img src={item.image} alt={item.title} />
                  </Link>

                  <div className="cart-item-details">
                    <span className="product-category-pill">
                      {formatCategoryLabel(item.category)}
                    </span>
                    <Link
                      to={`/product/${item.id}`}
                      style={{ fontWeight: 600, fontSize: '1rem' }}
                    >
                      {item.title}
                    </Link>
                    <span style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>
                      Unit price: <strong>{formatCurrency(item.price)}</strong>
                    </span>
                  </div>

                  <div className="cart-item-controls">
                    <QuantitySelector
                      quantity={item.quantity}
                      onIncrease={() => increaseQuantity(item.id)}
                      onDecrease={() => decreaseQuantity(item.id)}
                      itemLabel={item.title}
                    />

                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)' }}>
                        Subtotal
                      </div>
                      <div style={{ fontWeight: 700, fontSize: '1.1rem' }}>
                        {formatCurrency(itemSubtotal)}
                      </div>
                    </div>

                    <button
                      type="button"
                      className="btn btn-danger-outline btn-sm"
                      onClick={() => handleRemove(item)}
                      aria-label={`Remove ${item.title} from cart`}
                    >
                      <Trash2 size={15} aria-hidden="true" />
                      Remove
                    </button>
                  </div>
                </article>
              )
            })}
          </div>

          <aside className="summary-card" aria-label="Order summary">
            <h2 style={{ fontSize: '1.25rem' }}>Order Summary</h2>

            <div className="summary-row">
              <span style={{ color: 'var(--color-text-muted)' }}>
                Individual items ({uniqueItemCount}) / Total units ({totalQuantity})
              </span>
            </div>

            <div className="summary-row">
              <span>Subtotal</span>
              <strong>{formatCurrency(subtotal)}</strong>
            </div>

            <div className="summary-row">
              <span>Illustrative Shipping Estimate</span>
              <strong>
                {shipping === 0 ? 'Free' : formatCurrency(shipping)}
              </strong>
            </div>

            <div className="demo-notice">
              <Info size={17} style={{ flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
              <span>
                {remainingForFreeShipping > 0
                  ? `Illustrative India delivery rule: Add ${formatCurrency(remainingForFreeShipping)} more for free shipping (orders under ₹${FREE_SHIPPING_THRESHOLD} carry ₹99 delivery).`
                  : `Illustrative India delivery rule: Your order qualifies for free standard delivery (₹${FREE_SHIPPING_THRESHOLD}+).`}
              </span>
            </div>

            <div className="summary-row summary-total">
              <span>Grand Total</span>
              <span>{formatCurrency(grandTotal)}</span>
            </div>

            <Link to="/checkout" className="btn btn-primary btn-lg btn-block">
              Proceed to Checkout
              <ArrowRight size={18} aria-hidden="true" />
            </Link>

            <Link to="/products" className="btn btn-outline btn-block">
              Continue Shopping
            </Link>
          </aside>
        </div>
      </div>
    </section>
  )
}
