export const MAX_CART_QUANTITY = 99
export const FREE_SHIPPING_THRESHOLD = 999
export const ILLUSTRATIVE_SHIPPING_FEE = 99

/**
 * Validates and clamps a cart item quantity between 1 and MAX_CART_QUANTITY.
 */
export function sanitizeQuantity(quantity) {
  const parsed = Number.parseInt(quantity, 10)
  if (!Number.isFinite(parsed) || parsed < 1) {
    return 1
  }
  return Math.min(parsed, MAX_CART_QUANTITY)
}

/**
 * Calculates subtotal for a single cart item in INR.
 */
export function calculateItemSubtotal(price, quantity) {
  const safePrice = Number(price) || 0
  const safeQty = sanitizeQuantity(quantity)
  return Math.round(safePrice * safeQty)
}

/**
 * Calculates sum of all item subtotals in the cart.
 */
export function calculateCartSubtotal(items) {
  if (!Array.isArray(items)) return 0
  const total = items.reduce(
    (sum, item) => sum + calculateItemSubtotal(item.price, item.quantity),
    0
  )
  return Math.round(total)
}

/**
 * Illustrative shipping rule for India demo:
 * Free standard delivery on orders of ₹999 or more; ₹99 otherwise.
 */
export function calculateShippingEstimate(subtotal) {
  if (!subtotal || subtotal <= 0) return 0
  return subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : ILLUSTRATIVE_SHIPPING_FEE
}

/**
 * Calculates grand total including illustrative shipping estimate.
 */
export function calculateGrandTotal(subtotal, shipping) {
  return Math.round(subtotal + shipping)
}

/**
 * Returns total unit count across all cart items.
 */
export function getTotalCartQuantity(items) {
  if (!Array.isArray(items)) return 0
  return items.reduce((sum, item) => sum + (Number(item.quantity) || 0), 0)
}
