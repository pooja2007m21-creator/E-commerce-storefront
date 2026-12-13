import { createContext, useContext, useCallback } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'

const WishlistContext = createContext(null)

/**
 * Provides global wishlist state backed by localStorage.
 * Prevents duplicate entries and supports toggling/removal.
 */
export function WishlistProvider({ children }) {
  const [wishlistItems, setWishlistItems] = useLocalStorage(
    'shopsphere_wishlist_inr',
    []
  )

  const isInWishlist = useCallback(
    (productId) => wishlistItems.some((item) => item.id === productId),
    [wishlistItems]
  )

  const addToWishlist = useCallback(
    (product) => {
      if (!product || !product.id) return false
      let added = false
      setWishlistItems((prev) => {
        if (prev.some((item) => item.id === product.id)) {
          return prev
        }
        added = true
        return [
          ...prev,
          {
            id: product.id,
            title: product.title,
            price: product.price,
            image: product.image,
            category: product.category,
            rating: product.rating || { rate: 0, count: 0 },
          },
        ]
      })
      return added
    },
    [setWishlistItems]
  )

  const removeFromWishlist = useCallback(
    (productId) => {
      setWishlistItems((prev) => prev.filter((item) => item.id !== productId))
    },
    [setWishlistItems]
  )

  const toggleWishlist = useCallback(
    (product) => {
      if (!product || !product.id) return false
      const exists = wishlistItems.some((item) => item.id === product.id)
      if (exists) {
        removeFromWishlist(product.id)
        return false
      }
      addToWishlist(product)
      return true
    },
    [wishlistItems, addToWishlist, removeFromWishlist]
  )

  const clearWishlist = useCallback(() => {
    setWishlistItems([])
  }, [setWishlistItems])

  const value = {
    wishlistItems,
    wishlistCount: wishlistItems.length,
    isInWishlist,
    addToWishlist,
    removeFromWishlist,
    toggleWishlist,
    clearWishlist,
  }

  return (
    <WishlistContext.Provider value={value}>
      {children}
    </WishlistContext.Provider>
  )
}

export function useWishlist() {
  const context = useContext(WishlistContext)
  if (!context) {
    throw new Error('useWishlist must be used within a WishlistProvider')
  }
  return context
}
