import { useState, useEffect, useCallback } from 'react'
import {
  fetchProducts,
  fetchCategories,
  fetchProductsByCategory,
} from '../services/api'

/**
 * Fetches product list (all or by category) and available categories
 * with AbortController cleanup and manual refetch support.
 */
export function useProducts(selectedCategory = 'all') {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [categoriesLoading, setCategoriesLoading] = useState(true)
  const [error, setError] = useState(null)
  const [reloadToken, setReloadToken] = useState(0)

  const refetch = useCallback(() => {
    setReloadToken((prev) => prev + 1)
  }, [])

  // Fetch categories once on mount (or when retried)
  useEffect(() => {
    const controller = new AbortController()
    let isMounted = true

    async function loadCategories() {
      setCategoriesLoading(true)
      try {
        const data = await fetchCategories(controller.signal)
        if (isMounted) {
          setCategories(data)
        }
      } catch (err) {
        if (err.name !== 'AbortError' && isMounted) {
          setCategories([])
        }
      } finally {
        if (isMounted) {
          setCategoriesLoading(false)
        }
      }
    }

    loadCategories()
    return () => {
      isMounted = false
      controller.abort()
    }
  }, [reloadToken])

  // Fetch products whenever selectedCategory or reloadToken changes
  useEffect(() => {
    const controller = new AbortController()
    let isMounted = true

    async function loadProducts() {
      setLoading(true)
      setError(null)
      try {
        const data =
          selectedCategory && selectedCategory !== 'all'
            ? await fetchProductsByCategory(selectedCategory, controller.signal)
            : await fetchProducts(controller.signal)

        if (isMounted) {
          setProducts(data)
        }
      } catch (err) {
        if (err.name !== 'AbortError' && isMounted) {
          setError(err.message || 'Unable to load products right now.')
          setProducts([])
        }
      } finally {
        if (isMounted) {
          setLoading(false)
        }
      }
    }

    loadProducts()
    return () => {
      isMounted = false
      controller.abort()
    }
  }, [selectedCategory, reloadToken])

  return {
    products,
    categories,
    loading,
    categoriesLoading,
    error,
    refetch,
  }
}
