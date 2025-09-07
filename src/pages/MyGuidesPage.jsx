import React from 'react'
import Header from '../ui/Header.jsx'
import { useApp } from '../context.jsx'
import { MOCK_GUIDES_MAP } from '../utils/data.js'
import { Link } from 'react-router-dom'

export default function MyGuidesPage() {
  const { purchases } = useApp()

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="container mx-auto px-4 py-8 flex-1">
        <h2 className="text-2xl font-semibold mb-4">Мои гайды</h2>
        {purchases.length === 0 ? <p className="text-gray-600">У вас пока нет купленных гайдов.</p> : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {purchases.map(id => {
              const g = MOCK_GUIDES_MAP[id]
              return (
                <Link key={id} to={'/guide/' + id} className="block bg-white p-4 rounded-lg shadow">
                  <h3 className="font-semibold">{g?.title}</h3>
                  <p className="text-sm text-gray-500">{g?.desc}</p>
                </Link>
              )
            })}
          </div>
        )}
      </main>
      <footer className="bg-white border-t py-6 text-center text-sm text-gray-500">© 2025 Kraków Guides</footer>
    </div>
  )
}
