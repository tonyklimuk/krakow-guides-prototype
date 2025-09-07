import React from 'react'
import Header from '../ui/Header.jsx'
import { useApp } from '../context.jsx'

export default function AccountPage() {
  const { user, setUser, aiPass, setAiPass, aiQuota } = useApp()
  const loginMock = () => setUser({ name: 'Traveler', email: 'traveler@example.com' })
  const buyAi = () => {
    setAiPass(true)
    alert('AI персонализатор куплен (mock). Вам начислено 20 запросов.')
  }
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="container mx-auto px-4 py-8 flex-1">
        <h2 className="text-2xl font-semibold mb-4">Мой аккаунт</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-4 rounded shadow">
            <h3 className="font-semibold">Профиль</h3>
            {user ? (
              <div className="mt-2">
                <div><strong>Имя:</strong> {user.name}</div>
                <div><strong>Email:</strong> {user.email}</div>
              </div>
            ) : (
              <div className="mt-2">
                <p className="text-gray-600">Вы не вошли.</p>
                <button onClick={loginMock} className="mt-3 bg-blue-600 text-white px-3 py-1 rounded">Войти (mock)</button>
              </div>
            )}
          </div>
          <div className="bg-white p-4 rounded shadow">
            <h3 className="font-semibold">AI Персонализатор</h3>
            <div className="mt-2 text-sm text-gray-600">Статус: {aiPass ? 'Куплен' : 'Не куплен'}</div>
            <div className="mt-2">
              <button onClick={buyAi} className="bg-indigo-600 text-white px-3 py-1 rounded">Купить AI (mock)</button>
              <div className="mt-2 text-xs text-gray-500">После покупки вы получите N запросов — используйте их разумно.</div>
            </div>
            {aiPass && <div className="mt-3 text-sm">Осталось запросов: {aiQuota}</div>}
          </div>
        </div>
      </main>
      <footer className="bg-white border-t py-6 text-center text-sm text-gray-500">© 2025 Kraków Guides</footer>
    </div>
  )
}
