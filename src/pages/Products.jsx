import { useState, useMemo, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { RotateCcw, PackageSearch } from 'lucide-react'
import { useProducts } from '../hooks/useProducts'
import SearchBar from '../components/SearchBar'
import CategoryFilter from '../components/CategoryFilter'
import SortDropdown from '../components/SortDropdown'
import ProductGrid from '../components/ProductGrid'
import Pagination from '../components/Pagination'
import LoadingSpinner from '../components/LoadingSpinner'
import ErrorMessage from '../components/ErrorMessage'
import { formatCategoryLabel } from '../utils/formatCurrency'

const ITEMS_PER_PAGE = 8

/**
 * Product listing page supporting dynamic API category fetching, live search,
 * price range filtering, rating filtering, sorting, and frontend pagination.
 */
export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams()

  const initialCategory = searchParams.get('category') || 'all'
  const initialQuery = searchParams.get('q') || ''
  const initialSort = searchParams.get('sort') || 'featured'

  const [selectedCategory, setSelectedCategory] = useState(initialCategory)
  const [searchQuery, setSearchQuery] = useState(initialQuery)
  const [sortOrder, setSortOrder] = useState(initialSort)
  const [minPrice, setMinPrice] = useState('')
  const [maxPrice, setMaxPrice] = useState('')
  const [minRating, setMinRating] = useState('0')
  const [currentPage, setCurrentPage] = useState(1)

  // Keep local state synchronized when URL query params change via navbar/footer links
  useEffect(() => {
    const paramCategory = searchParams.get('category') || 'all'
    const paramQuery = searchParams.get('q') || ''
    const paramSort = searchParams.get('sort') || 'featured'
    setSelectedCategory(paramCategory)
    setSearchQuery(paramQuery)
    setSortOrder(paramSort)
    setCurrentPage(1)
  }, [searchParams])

  const {
    products,
    categories,
    loading,
    categoriesLoading,
    error,
    refetch,
  } = useProducts(selectedCategory)

  function handleCategoryChange(category) {
    setSelectedCategory(category)
    setCurrentPage(1)
    const nextParams = new URLSearchParams(searchParams)
    if (category === 'all') {
      nextParams.delete('category')
    } else {
      nextParams.set('category', category)
    }
    setSearchParams(nextParams, { replace: true })
  }

  function handleSearchChange(value) {
    setSearchQuery(value)
    setCurrentPage(1)
  }

  function handleSortChange(value) {
    setSortOrder(value)
    setCurrentPage(1)
  }

  function handleMinPriceChange(value) {
    setMinPrice(value)
    setCurrentPage(1)
  }

  function handleMaxPriceChange(value) {
    setMaxPrice(value)
    setCurrentPage(1)
  }

  function handleRatingChange(value) {
    setMinRating(value)
    setCurrentPage(1)
  }

  function handleClearFilters() {
    setSelectedCategory('all')
    setSearchQuery('')
    setSortOrder('featured')
    setMinPrice('')
    setMaxPrice('')
    setMinRating('0')
    setCurrentPage(1)
    setSearchParams({}, { replace: true })
  }

  const filteredAndSortedProducts = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase()
    const parsedMinPrice = minPrice !== '' ? Number(minPrice) : null
    const parsedMaxPrice = maxPrice !== '' ? Number(maxPrice) : null
    const parsedMinRating = Number(minRating) || 0

    const filtered = products.filter((product) => {
      if (
        normalizedQuery &&
        !product.title.toLowerCase().includes(normalizedQuery)
      ) {
        return false
      }

      if (
        parsedMinPrice !== null &&
        Number.isFinite(parsedMinPrice) &&
        product.price < parsedMinPrice
      ) {
        return false
      }

      if (
        parsedMaxPrice !== null &&
        Number.isFinite(parsedMaxPrice) &&
        product.price > parsedMaxPrice
      ) {
        return false
      }

      if (parsedMinRating > 0 && (product.rating?.rate ?? 0) < parsedMinRating) {
        return false
      }

      return true
    })

    const sorted = [...filtered]
    switch (sortOrder) {
      case 'price-asc':
        sorted.sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        sorted.sort((a, b) => b.price - a.price)
        break
      case 'rating-desc':
        sorted.sort((a, b) => (b.rating?.rate ?? 0) - (a.rating?.rate ?? 0))
        break
      case 'name-asc':
        sorted.sort((a, b) => a.title.localeCompare(b.title))
        break
      default:
        break
    }

    return sorted
  }, [products, searchQuery, minPrice, maxPrice, minRating, sortOrder])

  const totalPages = Math.max(
    1,
    Math.ceil(filteredAndSortedProducts.length / ITEMS_PER_PAGE)
  )
  const safePage = Math.min(currentPage, totalPages)
  const paginatedProducts = useMemo(() => {
    const start = (safePage - 1) * ITEMS_PER_PAGE
    return filteredAndSortedProducts.slice(start, start + ITEMS_PER_PAGE)
  }, [filteredAndSortedProducts, safePage])

  const hasActiveFilters =
    selectedCategory !== 'all' ||
    searchQuery.trim() !== '' ||
    sortOrder !== 'featured' ||
    minPrice !== '' ||
    maxPrice !== '' ||
    minRating !== '0'

  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="section-eyebrow">Live Catalog</span>
            <h1 className="section-title">
              {selectedCategory === 'all'
                ? 'All Products'
                : formatCategoryLabel(selectedCategory)}
            </h1>
            <p className="section-subtitle">
              Browse real-time catalog items from Fake Store API with search, category, price, rating, and sorting filters.
            </p>
          </div>
        </div>

        <div className="shop-layout">
          {/* Sidebar Filters */}
          <aside className="filters-panel" aria-label="Product filters">
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.5rem',
              }}
            >
              <h2 style={{ fontSize: '1.1rem' }}>Filters</h2>
              {hasActiveFilters && (
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={handleClearFilters}
                >
                  <RotateCcw size={14} aria-hidden="true" />
                  Clear all
                </button>
              )}
            </div>

            <CategoryFilter
              categories={categories}
              selectedCategory={selectedCategory}
              onSelectCategory={handleCategoryChange}
              loading={categoriesLoading}
            />

            <div className="filter-group">
              <span className="filter-label">Price Range (INR ₹)</span>
              <div className="price-inputs-row">
                <div>
                  <label htmlFor="min-price" className="sr-only">
                    Minimum price in INR
                  </label>
                  <input
                    id="min-price"
                    type="number"
                    min="0"
                    step="100"
                    className="form-input"
                    placeholder="Min ₹"
                    value={minPrice}
                    onChange={(e) => handleMinPriceChange(e.target.value)}
                  />
                </div>
                <div>
                  <label htmlFor="max-price" className="sr-only">
                    Maximum price in INR
                  </label>
                  <input
                    id="max-price"
                    type="number"
                    min="0"
                    step="100"
                    className="form-input"
                    placeholder="Max ₹"
                    value={maxPrice}
                    onChange={(e) => handleMaxPriceChange(e.target.value)}
                  />
                </div>
              </div>
            </div>

            <div className="filter-group">
              <label htmlFor="rating-filter" className="filter-label">
                Minimum Rating
              </label>
              <select
                id="rating-filter"
                className="form-select"
                value={minRating}
                onChange={(e) => handleRatingChange(e.target.value)}
              >
                <option value="0">All Ratings</option>
                <option value="4">4.0 stars &amp; up</option>
                <option value="3">3.0 stars &amp; up</option>
                <option value="2">2.0 stars &amp; up</option>
              </select>
            </div>

            <button
              type="button"
              className="btn btn-outline btn-block btn-sm"
              onClick={handleClearFilters}
              disabled={!hasActiveFilters}
            >
              Clear All Filters
            </button>
          </aside>

          {/* Main Product Area */}
          <div>
            <div className="shop-toolbar">
              <SearchBar value={searchQuery} onChange={handleSearchChange} />
              <SortDropdown value={sortOrder} onChange={handleSortChange} />
            </div>

            {!loading && !error && (
              <div className="results-meta">
                <span>
                  Showing <strong>{paginatedProducts.length}</strong> of{' '}
                  <strong>{filteredAndSortedProducts.length}</strong> matching products
                </span>
                <span>
                  Frontend pagination: Page <strong>{safePage}</strong> of{' '}
                  <strong>{totalPages}</strong> ({ITEMS_PER_PAGE} per page)
                </span>
              </div>
            )}

            {loading ? (
              <LoadingSpinner message="Fetching products from Fake Store API..." />
            ) : error ? (
              <ErrorMessage
                title="Unable to load products"
                message={error}
                onRetry={refetch}
              />
            ) : filteredAndSortedProducts.length === 0 ? (
              <div className="state-box">
                <PackageSearch
                  size={44}
                  color="var(--color-text-muted)"
                  aria-hidden="true"
                />
                <div>
                  <h2 style={{ fontSize: '1.25rem', marginBottom: '0.35rem' }}>
                    No matching products found
                  </h2>
                  <p style={{ color: 'var(--color-text-muted)' }}>
                    Try adjusting your search keywords, price bounds, rating filter, or category.
                  </p>
                </div>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={handleClearFilters}
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <>
                <ProductGrid products={paginatedProducts} />
                <Pagination
                  currentPage={safePage}
                  totalPages={totalPages}
                  onPageChange={(page) => {
                    setCurrentPage(page)
                    window.scrollTo({ top: 0, behavior: 'smooth' })
                  }}
                />
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
