import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { useCatalog } from './CatalogContext'

const CartContext = createContext(null)
const STORAGE_KEY = 'glowify-cart'

function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    return Array.isArray(saved) ? saved : []
  } catch {
    return []
  }
}

export function CartProvider({ children }) {
  const { products } = useCatalog()
  // items: [{ id, qty }]
  const [items, setItems] = useState(loadCart)
  const [lastOrder, setLastOrder] = useState(null)
  // Promo: { code, discount } — discount backend se verify hota hai
  const [promo, setPromo] = useState(null)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      /* storage na ho to bhi app chalti rahe */
    }
  }, [items])

  const addToCart = (id, qty = 1) =>
    setItems((prev) => {
      const found = prev.find((i) => i.id === id)
      if (found) return prev.map((i) => (i.id === id ? { ...i, qty: i.qty + qty } : i))
      return [...prev, { id, qty }]
    })

  const increase = (id) => setItems((prev) => prev.map((i) => (i.id === id ? { ...i, qty: i.qty + 1 } : i)))

  // 1 se kam nahi hoti; product hatane ke liye "Remove" use karein
  const decrease = (id) =>
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, qty: Math.max(1, i.qty - 1) } : i)))

  const removeItem = (id) => setItems((prev) => prev.filter((i) => i.id !== id))
  const clearCart = () => { setItems([]); setPromo(null) }

  const value = useMemo(() => {
    const detailed = items
      .map((i) => {
        const product = products.find((p) => p.id === i.id)
        return product ? { ...product, qty: i.qty, lineTotal: product.price * i.qty } : null
      })
      .filter(Boolean)
    const count = detailed.reduce((s, i) => s + i.qty, 0)
    const subtotal = detailed.reduce((s, i) => s + i.lineTotal, 0)
    const shipping = subtotal === 0 || subtotal >= 3000 ? 0 : 250
    // Cart badal jaye to purana discount ghalat ho sakta hai, isliye promo dubara apply karwate hain
    const discount = promo && promo.forSubtotal === subtotal ? promo.discount : 0
    return {
      items: detailed,
      count,
      subtotal,
      shipping,
      discount,
      promoCode: discount ? promo.code : null,
      setPromo,
      total: subtotal - discount + shipping,
      addToCart,
      increase,
      decrease,
      removeItem,
      clearCart,
      lastOrder,
      setLastOrder,
    }
  }, [items, lastOrder, promo, products])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export const useCart = () => useContext(CartContext)
