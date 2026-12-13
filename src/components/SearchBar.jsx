import { Search, X } from 'lucide-react'

/**
 * Controlled live search bar for filtering products by title.
 */
export default function SearchBar({
  value,
  onChange,
  placeholder = 'Search products by title...',
}) {
  return (
    <div className="search-bar-box">
      <Search size={17} className="search-bar-icon" aria-hidden="true" />
      <label htmlFor="product-search-input" className="sr-only">
        Search products
      </label>
      <input
        id="product-search-input"
        type="search"
        className="search-bar-input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
      {value && (
        <button
          type="button"
          className="search-bar-clear"
          onClick={() => onChange('')}
          aria-label="Clear search query"
        >
          <X size={16} aria-hidden="true" />
        </button>
      )}
    </div>
  )
}
