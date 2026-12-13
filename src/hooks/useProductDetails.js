import { useState, useEffect, useCallback } from 'react'
import { fetchProductById, fetchProductsByCategory } from '../services/api'

/**
 * Fetches a single product by ID along with related products from the same category.
 */
export function useProductDetails(id) {
  const [product, setProduct] = useState(null)
  const [relatedProducts, setRelatedProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [reloadToken, setReloadToken] = useState(0)

  const refetch = useCallback(() => {
    setReloadToken((prev) => prev + 1)
  }, [])

  useEffect(() => {
    const controller = new AbortController()
    let isMounted = true

    async function loadProductAndRelated() {
      setLoading(true)
      setError(null)
      setProduct(null)
      setRelatedProducts([])

      try {
        const item = await fetchProductById(id, controller.signal)
        if (!isMounted) return

        setProduct(item)

        if (item.category) {
          try {
            const categoryItems = await fetchProductsByCategory(
              item.category,
              controller.signal
            )
            if (isMounted) {
              setRelatedProducts(
                categoryItems.filter((related) => related.id !== item.id).slice(0, 4)
              )
            }
          } catch (relatedErr) {
            if (relatedErr.name !== 'AbortError' && isMounted) {
              setRelatedProducts([])
            }
          }
        }
      } catch (err) {
        if (err.name !== 'AbortError' && isMounted) {
          setError(err.message || 'Unable to load product details.')
        }
      } finally {
        if (isMounted) {
          setLoading(false)
        }
      }
    }

    loadProductAndRelated()
    return () => {
      isMounted = false
      controller.abort()
    }
  }, [id, reloadToken])

  return { product, relatedProducts, loading, error, refetch }
}
