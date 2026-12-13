const API_BASE_URL = 'https://fakestoreapi.com'

// Illustrative USD-to-INR conversion factor for displaying Fake Store API prices in Indian Rupees.
export const USD_TO_INR_RATE = 83

/**
 * Parses and validates a fetch Response safely.
 * Fake Store API returns an empty response body for non-existent IDs,
 * so reading text first prevents SyntaxError on response.json().
 */
async function parseJsonResponse(response, notFoundMessage = 'Requested resource was not found.') {
  if (!response.ok) {
    throw new Error(`API request failed with status ${response.status}`)
  }

  const rawText = await response.text()
  if (!rawText || !rawText.trim()) {
    throw new Error(notFoundMessage)
  }

  let data
  try {
    data = JSON.parse(rawText)
  } catch {
    throw new Error('Received invalid JSON data from the API.')
  }

  if (!data) {
    throw new Error(notFoundMessage)
  }

  return data
}

/**
 * Validates that a product object contains the required fields.
 */
function isValidProduct(product) {
  return (
    product &&
    typeof product === 'object' &&
    typeof product.id === 'number' &&
    typeof product.title === 'string' &&
    typeof product.price === 'number' &&
    typeof product.image === 'string'
  )
}

/**
 * Converts API USD product price to Indian Rupees (INR) so filtering,
 * sorting, and cart totals operate consistently in ₹.
 */
function normalizeProductForIndia(product) {
  return {
    ...product,
    priceUsd: product.price,
    price: Math.max(1, Math.round(product.price * USD_TO_INR_RATE)),
  }
}

/**
 * Fetch all products from GET /products.
 */
export async function fetchProducts(signal) {
  const response = await fetch(`${API_BASE_URL}/products`, { signal })
  const data = await parseJsonResponse(response, 'No products returned from API.')

  if (!Array.isArray(data)) {
    throw new Error('Unexpected products response format.')
  }

  return data.filter(isValidProduct).map(normalizeProductForIndia)
}

/**
 * Fetch limited/sorted products from GET /products?limit=...&sort=...
 */
export async function fetchLimitedProducts(limit = 4, sort = 'desc', signal) {
  const response = await fetch(
    `${API_BASE_URL}/products?limit=${encodeURIComponent(limit)}&sort=${encodeURIComponent(sort)}`,
    { signal }
  )
  const data = await parseJsonResponse(response, 'No products returned from API.')

  if (!Array.isArray(data)) {
    throw new Error('Unexpected products response format.')
  }

  return data.filter(isValidProduct).map(normalizeProductForIndia)
}

/**
 * Fetch a single product from GET /products/:id.
 */
export async function fetchProductById(id, signal) {
  const numericId = Number(id)
  if (!Number.isInteger(numericId) || numericId <= 0) {
    throw new Error('Invalid product ID.')
  }

  const response = await fetch(`${API_BASE_URL}/products/${numericId}`, { signal })
  const data = await parseJsonResponse(response, 'Product not found.')

  if (!isValidProduct(data)) {
    throw new Error('Product data is incomplete or unavailable.')
  }

  return normalizeProductForIndia(data)
}

/**
 * Fetch all product categories from GET /products/categories.
 */
export async function fetchCategories(signal) {
  const response = await fetch(`${API_BASE_URL}/products/categories`, { signal })
  const data = await parseJsonResponse(response, 'No categories returned from API.')

  if (!Array.isArray(data)) {
    throw new Error('Unexpected categories response format.')
  }

  return data.filter((item) => typeof item === 'string' && item.trim().length > 0)
}

/**
 * Fetch products for a specific category from GET /products/category/:categoryName.
 */
export async function fetchProductsByCategory(categoryName, signal) {
  if (!categoryName || typeof categoryName !== 'string') {
    throw new Error('Category name is required.')
  }

  const encodedCategory = encodeURIComponent(categoryName)
  const response = await fetch(`${API_BASE_URL}/products/category/${encodedCategory}`, { signal })
  const data = await parseJsonResponse(response, 'Category not found.')

  if (!Array.isArray(data)) {
    throw new Error('Unexpected category products response format.')
  }

  return data.filter(isValidProduct).map(normalizeProductForIndia)
}
