import React, { createContext, useContext, useEffect, useState } from 'react'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [user, setUser] = useState(null)
  const [currency, setCurrency] = useState('PLN')
  const [cart, setCart] = useState([]) // {id, qty}
  const [purchases, setPurchases] = useState([]) // purchased guide ids
  const [aiPass, setAiPass] = useState(false)
  const [aiQuota, setAiQuota] = useState(20)

  useEffect(() => {
    const s = localStorage.getItem('krk_state')
    if (s) {
      try {
        const p = JSON.parse(s)
        setUser(p.user); setCurrency(p.currency); setCart(p.cart || []); setPurchases(p.purchases || []); setAiPass(p.aiPass || false); setAiQuota(p.aiQuota || 20)
      } catch {}
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('krk_state', JSON.stringify({ user, currency, cart, purchases, aiPass, aiQuota }))
  }, [user, currency, cart, purchases, aiPass, aiQuota])

  const addToCart = (id) => setCart(c => {
    const found = c.find(x => x.id === id)
    if (found) return c.map(x => x.id === id ? { ...x, qty: x.qty + 1 } : x)
    return [...c, { id, qty: 1 }]
  })
  const removeFromCart = (id) => setCart(c => c.filter(x => x.id !== id))
  const changeQty = (id, delta) => setCart(c => c.map(x => x.id === id ? { ...x, qty: Math.max(1, x.qty + delta) } : x))
  const emptyCart = () => setCart([])
  const completePurchase = () => {
    const bought = cart.map(i => i.id)
    setPurchases(prev => Array.from(new Set([...prev, ...bought])))
    emptyCart()
  }

  return (
    <AppContext.Provider value={{ user, setUser, currency, setCurrency, cart, addToCart, removeFromCart, changeQty, emptyCart, purchases, aiPass, setAiPass, aiQuota, setAiQuota, completePurchase }}>
      {children}
    </AppContext.Provider>
  )
}

export const useApp = () => useContext(AppContext)
