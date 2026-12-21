import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { useAuth } from './AuthContext'
import { isSupabaseConfigured, supabase } from '../lib/supabase'

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const [items, setItems] = useState([])
  const { user } = useAuth()
  const itemCount = items.reduce((total, item) => total + item.quantity, 0)

  useEffect(() => {
    if (!user || !isSupabaseConfigured) return
    supabase
      .from('cart_items')
      .select('quantity,product:products(*)')
      .eq('user_id', user.id)
      .then(({ data }) => setItems((data || []).filter((row) => row.product).map((row) => ({ ...row.product, quantity: row.quantity }))))
  }, [user])

  function addItem(product, quantity = 1) {
    const existing = items.find((item) => item.id === product.id)
    const nextQuantity = existing
      ? Math.min(existing.quantity + quantity, product.stock)
      : Math.min(quantity, product.stock)
    setItems((current) => {
      const currentItem = current.find((item) => item.id === product.id)
      if (currentItem) {
        return current.map((item) => item.id === product.id
          ? { ...item, quantity: Math.min(item.quantity + quantity, product.stock) }
          : item)
      }
      return [...current, { ...product, quantity: Math.min(quantity, product.stock) }]
    })
    if (user && isSupabaseConfigured) {
      supabase.from('cart_items').upsert({
        user_id: user.id,
        product_id: product.id,
        quantity: nextQuantity,
      }, { onConflict: 'user_id,product_id' }).then(() => {})
    }
  }

  function updateQuantity(productId, quantity) {
    const item = items.find((current) => current.id === productId)
    const nextQuantity = Math.max(0, Math.min(quantity, item?.stock || quantity))
    setItems((current) => current
      .map((item) => item.id === productId ? { ...item, quantity: nextQuantity } : item)
      .filter((item) => item.quantity > 0))
    if (user && isSupabaseConfigured) {
      if (nextQuantity > 0) {
        supabase.from('cart_items').update({ quantity: nextQuantity }).eq('user_id', user.id).eq('product_id', productId).then(() => {})
      } else {
        supabase.from('cart_items').delete().eq('user_id', user.id).eq('product_id', productId).then(() => {})
      }
    }
  }

  function removeItem(productId) {
    setItems((current) => current.filter((item) => item.id !== productId))
    if (user && isSupabaseConfigured) {
      supabase.from('cart_items').delete().eq('user_id', user.id).eq('product_id', productId).then(() => {})
    }
  }

  const value = useMemo(() => ({
    items,
    setItems,
    itemCount,
    addItem,
    updateQuantity,
    removeItem,
  }), [items, itemCount])
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart must be used inside CartProvider')
  return context
}
