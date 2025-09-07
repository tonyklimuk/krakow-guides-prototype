import React from 'react'
import Header from '../ui/Header.jsx'
import { useApp } from '../context.jsx'
import { MOCK_GUIDES_MAP } from '../utils/data.js'

export default function CartPage() {
  const { cart, changeQty, removeFromCart, completePurchase } = useApp()

  const total = cart.reduce((acc, i) => {
    const g = MOCK_GUIDES_MAP[i.id]
    return acc + (g ? g.pricePLN * i.qty : 0)
  }, 0)

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="container mx-auto px-4 py-8 flex-1">
        <h2 className="text-2xl font-semibold mb-4">Корзина</h2>
        {cart.length === 0 ? <p className="text-gray-600">Ваша корзина пуста.</p> : (
          <div className="space-y-4">
            {cart.map(item => {
              const g = MOCK_GUIDES_MAP[item.id]
              return (
                <div key={item.id} className="flex items-center justify-between bg-white p-4 rounded-lg shadow">
                  <div>
                    <h3 className="font-semibold">{g?.title}</h3>
                    <p className="text-sm text-gray-500">{g?.pricePLN} zł × {item.qty}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button onClick={() => changeQty(item.id, -1)} className="px-3 py-1 bg-gray-100 rounded">-</button>
                    <span>{item.qty}</span>
                    <button onClick={() => changeQty(item.id, 1)} className="px-3 py-1 bg-gray-100 rounded">+</button>
                    <button onClick={() => removeFromCart(item.id)} className="ml-4 text-red-500">Удалить</button>
                  </div>
                </div>
              )
            })}
            <div className="text-right">
              <div className="text-xl font-bold">Итого: {total} zł</div>
              <div className="mt-3 flex justify-end gap-3">
                <button onClick={completePurchase} className="bg-green-600 text-white px-4 py-2 rounded">Оформить заказ</button>
                <a href="/my-guides" className="px-4 py-2 border rounded">Мои гайды</a>
              </div>
            </div>
          </div>
        )}
      </main>
      <footer className="bg-white border-t py-6 text-center text-sm text-gray-500">© 2025 Kraków Guides</footer>
    </div>
  )
}
