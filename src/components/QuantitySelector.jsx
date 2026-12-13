import { Minus, Plus } from 'lucide-react'
import { MAX_CART_QUANTITY } from '../utils/cartHelpers'

/**
 * Reusable accessible quantity selector with min/max bounds.
 */
export default function QuantitySelector({
  quantity,
  onIncrease,
  onDecrease,
  min = 1,
  max = MAX_CART_QUANTITY,
  itemLabel = 'item',
}) {
  return (
    <div className="qty-selector" role="group" aria-label={`Quantity for ${itemLabel}`}>
      <button
        type="button"
        className="qty-btn"
        onClick={onDecrease}
        disabled={quantity <= min}
        aria-label={`Decrease quantity for ${itemLabel}`}
      >
        <Minus size={15} aria-hidden="true" />
      </button>
      <span className="qty-value" aria-live="polite">
        {quantity}
      </span>
      <button
        type="button"
        className="qty-btn"
        onClick={onIncrease}
        disabled={quantity >= max}
        aria-label={`Increase quantity for ${itemLabel}`}
      >
        <Plus size={15} aria-hidden="true" />
      </button>
    </div>
  )
}
