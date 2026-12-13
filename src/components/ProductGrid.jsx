import ProductCard from './ProductCard'

/**
 * Responsive grid container rendering a list of ProductCard items.
 */
export default function ProductGrid({ products }) {
  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}
