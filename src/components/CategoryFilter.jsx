import { formatCategoryLabel } from '../utils/formatCurrency'

/**
 * Displays dynamically fetched categories with an "All Categories" option.
 */
export default function CategoryFilter({
  categories,
  selectedCategory,
  onSelectCategory,
  loading = false,
}) {
  return (
    <div className="filter-group">
      <span className="filter-label">Category</span>
      <div className="category-chip-list" role="radiogroup" aria-label="Filter by category">
        <button
          type="button"
          className={`category-chip ${selectedCategory === 'all' ? 'active' : ''}`}
          onClick={() => onSelectCategory('all')}
          aria-pressed={selectedCategory === 'all'}
        >
          All Categories
        </button>
        {loading && categories.length === 0 ? (
          <span style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', padding: '0.4rem 0.75rem' }}>
            Loading categories...
          </span>
        ) : (
          categories.map((category) => (
            <button
              key={category}
              type="button"
              className={`category-chip ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => onSelectCategory(category)}
              aria-pressed={selectedCategory === category}
            >
              {formatCategoryLabel(category)}
            </button>
          ))
        )}
      </div>
    </div>
  )
}
