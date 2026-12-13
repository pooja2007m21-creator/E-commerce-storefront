import { useCallback } from 'react'
import { useLocalStorage } from './useLocalStorage'

const MAX_RECENT_ITEMS = 6

/**
 * Tracks recently viewed products in localStorage without duplicates.
 */
export function useRecentlyViewed() {
  const [recentItems, setRecentItems] = useLocalStorage('shopsphere_recent_inr', [])

  const addRecentlyViewed = useCallback(
    (product) => {
      if (!product || !product.id) return
      setRecentItems((prev) => {
        const filtered = prev.filter((item) => item.id !== product.id)
        return [product, ...filtered].slice(0, MAX_RECENT_ITEMS)
      })
    },
    [setRecentItems]
  )

  const clearRecentlyViewed = useCallback(() => {
    setRecentItems([])
  }, [setRecentItems])

  return {
    recentItems,
    addRecentlyViewed,
    clearRecentlyViewed,
  }
}
