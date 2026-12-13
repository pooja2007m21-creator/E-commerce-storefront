import { createContext, useContext, useCallback, useMemo } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import {
  MAX_CART_QUANTITY,
  sanitizeQuantity,
  calculateCartSubtotal,
  calculateShippingEstimate,
  calculateGrandTotal,
  getTotalCartQuantity,
} from '../utils/cartHelpers'

const CartContext = createContext(null)

/**
 * Provides global shopping cart state backed by localStorage.
 * Handles adding, updating, removing, clearing, and order totals.
 */
export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useLocalStorage('shopsphere_cart_inr', [])

  const addToCart = useCallback(
    (product, quantity = 1) => {
      if (!product || !product.id) return
      const validQuantity = sanitizeQuantity(quantity)

      setCartItems((prev) => {
        const existingIndex = prev.findIndex((item) => item.id === product.id)
        if (existingIndex !== -1) {
          return prev.map((item, idx) =>
            idx === existingIndex
              ? {
                  ...item,
                  quantity: Math.min(
                    item.quantity + validQuantity,
                    MAX_CART_QUANTITY
                  ),
                }
              : item
          )
        }

        return [
          ...prev,
          {
            id: product.id,
            title: product.title,
            price: product.price,
            image: product.image,
            category: product.category,
            quantity: validQuantity,
          },
        ]
      })
    },
    [setCartItems]
  )

  const removeFromCart = useCallback(
    (productId) => {
      setCartItems((prev) => prev.filter((item) => item.id !== productId))
    },
    [setCartItems]
  )

  const updateQuantity = useCallback(
    (productId, nextQuantity) => {
      const parsed = Number.parseInt(nextQuantity, 10)
      if (!Number.isFinite(parsed) || parsed < 1) {
        return
      }
      const clamped = Math.min(parsed, MAX_CART_QUANTITY)
      setCartItems((prev) =>
        prev.map((item) =>
          item.id === productId ? { ...item, quantity: clamped } : item
        )
      )
    },
    [setCartItems]
  )

  const increaseQuantity = useCallback(
    (productId) => {
      setCartItems((prev) =>
        prev.map((item) =>
          item.id === productId
            ? {
                ...item,
                quantity: Math.min(item.quantity + 1, MAX_CART_QUANTITY),
              }
            : item
        )
      )
    },
    [setCartItems]
  )

  const decreaseQuantity = useCallback(
    (productId) => {
      setCartItems((prev) =>
        prev
          .map((item) =>
            item.id === productId
              ? { ...item, quantity: item.quantity - 1 }
              : item
          )
          .filter((item) => item.quantity > 0)
      )
    },
    [setCartItems]
  )

  const clearCart = useCallback(() => {
    setCartItems([])
  }, [setCartItems])

  const summary = useMemo(() => {
    const subtotal = calculateCartSubtotal(cartItems)
    const shipping = calculateShippingEstimate(subtotal)
    const grandTotal = calculateGrandTotal(subtotal, shipping)
    const totalQuantity = getTotalCartQuantity(cartItems)
    const uniqueItemCount = cartItems.length

    return {
      subtotal,
      shipping,
      grandTotal,
      totalQuantity,
      uniqueItemCount,
    }
  }, [cartItems])

  const value = {
    cartItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    increaseQuantity,
    decreaseQuantity,
    clearCart,
    ...summary,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return context
}
