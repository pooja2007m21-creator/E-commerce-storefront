/**
 * Controlled sort selector supporting price, rating, and alphabetical sorting.
 */
export default function SortDropdown({ value, onChange }) {
  return (
    <div className="sort-row">
      <label
        htmlFor="sort-select"
        style={{ fontSize: '0.875rem', fontWeight: 600, whiteSpace: 'nowrap' }}
      >
        Sort by:
      </label>
      <select
        id="sort-select"
        className="form-select"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{ minWidth: '190px' }}
      >
        <option value="featured">Default Order</option>
        <option value="price-asc">Price: Low to High</option>
        <option value="price-desc">Price: High to Low</option>
        <option value="rating-desc">Rating: Highest First</option>
        <option value="name-asc">Name: A to Z</option>
      </select>
    </div>
  )
}
