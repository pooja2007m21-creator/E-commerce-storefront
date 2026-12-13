const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
})

/**
 * Formats a numeric amount into Indian Rupees (₹) using the Indian numbering system.
 */
export function formatCurrency(amount) {
  const safeAmount = Number.isFinite(Number(amount)) ? Number(amount) : 0
  return inrFormatter.format(Math.round(safeAmount))
}

/**
 * Formats an API category slug into Title Case for display.
 */
export function formatCategoryLabel(category) {
  if (!category || typeof category !== 'string') return ''
  return category
    .split(' ')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}
