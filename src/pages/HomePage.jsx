import React from 'react'
import Header from '../ui/Header.jsx'
import { MOCK_GUIDES } from '../utils/data.js'
import GuideCard from '../ui/GuideCard.jsx'

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-8">
        <section className="max-w-3xl mx-auto text-center mb-10">
          <h1 className="text-4xl font-extrabold">Kraków Guides</h1>
          <p className="mt-3 text-gray-600">Портал с готовыми платными гидами по Кракову. Адаптируйте гайды с помощью AI-персонализатора.</p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">AI Персонализатор — главный продукт</h2>
          <div className="rounded-xl bg-white p-6 shadow">
            <p className="text-gray-700">Получите персонального AI-помощника, который адаптирует купленные гайды под ваши даты и интересы. Ограничение запросов показывается после покупки.</p>
            <div className="mt-4 flex gap-3">
              <a href="/ai" className="inline-block bg-indigo-600 text-white px-4 py-2 rounded-lg">Перейти в AI</a>
              <a href="/account" className="inline-block border border-gray-200 px-4 py-2 rounded-lg">Мой аккаунт</a>
            </div>
          </div>
        </section>

        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-semibold">Маркетплейс гайдов</h2>
            <div className="text-sm text-gray-500">Показывать: <strong>Наборы</strong> / Одиночные</div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {MOCK_GUIDES.map(g => <GuideCard key={g.id} guide={g} />)}
          </div>
        </section>
      </main>
      <footer className="bg-white border-t py-6 text-center text-sm text-gray-500">© 2025 Kraków Guides</footer>
    </div>
  )
}
