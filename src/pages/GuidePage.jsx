import React from 'react'
import Header from '../ui/Header.jsx'
import { useParams } from 'react-router-dom'
import { MOCK_GUIDES_MAP } from '../utils/data.js'

export default function GuidePage() {
  const { id } = useParams()
  const g = MOCK_GUIDES_MAP[id]
  if (!g) return (
    <div className="min-h-screen"><Header /><div className="p-6">Гайд не найден</div></div>
  )
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="container mx-auto px-4 py-8 flex-1">
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-2xl font-bold mb-2">{g.title}</h2>
          <p className="text-gray-600 mb-4">{g.desc}</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h3 className="font-semibold">Маршрут</h3>
              <p className="text-sm text-gray-500">Длительность: {g.hours} ч — объектов: {g.spots}</p>
            </div>
            <div>
              <h3 className="font-semibold">Ссылки и изображения</h3>
              <p className="text-sm text-gray-500">Тут можно разместить изображения, внешние ссылки и полезные советы.</p>
            </div>
          </div>
        </div>
      </main>
      <footer className="bg-white border-t py-6 text-center text-sm text-gray-500">© 2025 Kraków Guides</footer>
    </div>
  )
}
